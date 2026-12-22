import { prisma } from "@/lib/prisma";
import { JAPAN_HERO_FALLBACK_IMAGE } from "@/lib/tours/japan-hero";
import type { CountryLandingId } from "@/lib/tours/country-landing";

const PREFERRED_HERO_IMAGES: Record<CountryLandingId, string> = {
  베트남:
    "https://vngymgrnsgfijcowefjv.supabase.co/storage/v1/object/public/images/products/content/1797910676146-0mhya237k4n.jpg",
  중국:
    "https://vngymgrnsgfijcowefjv.supabase.co/storage/v1/object/public/images/itineraries/1792483177970-7jang0ilj2f.jpg",
  태국:
    "https://vngymgrnsgfijcowefjv.supabase.co/storage/v1/object/public/images/products/1796609747332-2khc45x5y3y.jpg",
  필리핀:
    "https://vngymgrnsgfijcowefjv.supabase.co/storage/v1/object/public/images/itineraries/1789450202931-qmzeebfipaa.jpg",
  라오스:
    "https://vngymgrnsgfijcowefjv.supabase.co/storage/v1/object/public/images/products/1796610054329-nq312ctdk9j.jpg",
  제주:
    "https://vngymgrnsgfijcowefjv.supabase.co/storage/v1/object/public/images/itineraries/1778486277903-bqio6iaz2ip.jpg",
};

function asUrlList(value: unknown): string[] {
  if (typeof value === "string" && value.trim()) return [value.trim()];
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

function isLikelyGolfPhotoUrl(url: string): boolean {
  const lower = url.toLowerCase();
  if (lower.includes("unsplash.com")) return false;
  if (/\.png(\?|$)/i.test(lower)) return false;
  return (
    lower.includes("/itineraries/") ||
    lower.includes("/products/content/") ||
    /\.(jpe?g|webp|jfif)(\?|$)/i.test(lower)
  );
}

export async function getCountryHeroImageUrl(
  country: CountryLandingId,
  fallbackThumbnails: Array<string | null | undefined> = [],
): Promise<string> {
  const preferred = PREFERRED_HERO_IMAGES[country];
  if (preferred) return preferred;

  try {
    const products = await prisma.tourProduct.findMany({
      where: {
        isActive: true,
        destination: { contains: country },
      },
      include: {
        itineraries: { orderBy: { sortOrder: "asc" } },
        images: { orderBy: { sortOrder: "asc" } },
      },
      take: 8,
    });

    for (const product of products) {
      for (const day of product.itineraries) {
        const urls = [...asUrlList(day.imageUrl), ...asUrlList(day.imageUrls)];
        const photo = urls.find(isLikelyGolfPhotoUrl);
        if (photo) return photo;
      }

      const galleryPhoto = product.images
        .map((image) => image.url)
        .find((url) => isLikelyGolfPhotoUrl(url));
      if (galleryPhoto) return galleryPhoto;
    }
  } catch (error) {
    console.error(`${country} 히어로 이미지 조회 실패:`, error);
  }

  const thumbnail = fallbackThumbnails.find(
    (url): url is string => typeof url === "string" && url.trim().length > 0,
  );
  return thumbnail || JAPAN_HERO_FALLBACK_IMAGE;
}
