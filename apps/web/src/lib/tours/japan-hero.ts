import { prisma } from "@/lib/prisma";

export const JAPAN_HERO_FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1535131749006-b7f58c99034b?w=1920&q=80";

function asUrlList(value: unknown): string[] {
  if (typeof value === "string" && value.trim()) return [value.trim()];
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string" && item.trim().length > 0);
}

function isLikelyPhotoUrl(url: string): boolean {
  const lower = url.toLowerCase();
  if (lower.includes("unsplash.com")) return false;
  return (
    lower.includes("/itineraries/") ||
    lower.includes("/products/content/") ||
    /\.(jpe?g|webp)(\?|$)/i.test(lower)
  );
}

export async function getJapanHeroImageUrl(
  fallbackThumbnails: Array<string | null | undefined> = [],
): Promise<string> {
  try {
    const asoProduct = await prisma.tourProduct.findFirst({
      where: {
        isActive: true,
        OR: [
          { title: { contains: "아소", mode: "insensitive" } },
          { title: { contains: "구마모토", mode: "insensitive" } },
          { destination: { contains: "구마모토" } },
          { slug: { contains: "aso", mode: "insensitive" } },
        ],
      },
      include: {
        itineraries: { orderBy: { sortOrder: "asc" } },
        images: { orderBy: { sortOrder: "asc" } },
      },
    });

    if (asoProduct) {
      for (const day of asoProduct.itineraries) {
        const urls = [...asUrlList(day.imageUrl), ...asUrlList(day.imageUrls)];
        const photo = urls.find(isLikelyPhotoUrl);
        if (photo) return photo;
      }

      const galleryPhoto = asoProduct.images
        .map((image) => image.url)
        .find((url) => isLikelyPhotoUrl(url));
      if (galleryPhoto) return galleryPhoto;
    }
  } catch (error) {
    console.error("일본 히어로 이미지 조회 실패:", error);
  }

  const thumbnail = fallbackThumbnails.find(
    (url): url is string => typeof url === "string" && url.trim().length > 0,
  );
  return thumbnail || JAPAN_HERO_FALLBACK_IMAGE;
}
