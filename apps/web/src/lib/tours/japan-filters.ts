export type JapanRegionId =
  | "all"
  | "kyushu-north"
  | "kagoshima-miyazaki"
  | "okinawa-miyako"
  | "shizuoka"
  | "matsuyama-takamatsu"
  | "hiroshima"
  | "osaka-tokyo"
  | "hokkaido";

export type JapanThemeId =
  | "winter-warm"
  | "onsen-resort"
  | "city-multi"
  | "spring-sakura"
  | "two-players";

export interface JapanFilterProduct {
  title: string;
  destination: string;
  slug?: string;
  subtitle?: string | null;
  excerpt?: string | null;
  minPeople?: number | null;
  tagList?: Array<{ name: string; slug: string }>;
  category?: { name: string } | null;
}

export interface JapanRegionFilter {
  id: JapanRegionId;
  label: string;
  keywords: string[];
}

export interface JapanThemeFilter {
  id: JapanThemeId;
  label: string;
  keywords: string[];
}

export const JAPAN_REGIONS: JapanRegionFilter[] = [
  { id: "all", label: "전체", keywords: [] },
  {
    id: "kyushu-north",
    label: "구마모토·후쿠오카·오이타",
    keywords: [
      "구마모토",
      "아소",
      "후쿠오카",
      "오이타",
      "쿠주",
      "kumamoto",
      "gumamoto",
      "aso",
      "fukuoka",
      "oita",
      "kuju",
    ],
  },
  {
    id: "kagoshima-miyazaki",
    label: "가고시마·미야자키",
    keywords: [
      "가고시마",
      "미야자키",
      "kagoshima",
      "gagosima",
      "miyazaki",
      "니치난",
      "키타고",
    ],
  },
  {
    id: "okinawa-miyako",
    label: "오키나와·미야코지마",
    keywords: ["오키나와", "미야코지마", "미야코", "okinawa", "miyako"],
  },
  {
    id: "hokkaido",
    label: "북해도",
    keywords: ["북해도", "홋카이도", "삿포로", "hokkaido", "sapporo"],
  },
  {
    id: "shizuoka",
    label: "시즈오카",
    keywords: ["시즈오카", "후지산", "shizuoka", "sijeuoka", "fuji", "hujisan"],
  },
  {
    id: "matsuyama-takamatsu",
    label: "마츠야마·다카마츠",
    keywords: [
      "마츠야마",
      "다카마츠",
      "시코쿠",
      "matsuyama",
      "takamatsu",
      "shikoku",
    ],
  },
  {
    id: "osaka-tokyo",
    label: "오사카·도쿄",
    keywords: [
      "오사카",
      "간사이",
      "고베",
      "교토",
      "나라",
      "도쿄",
      "관동",
      "osaka",
      "kansai",
      "kobe",
      "tokyo",
    ],
  },
  {
    id: "hiroshima",
    label: "히로시마",
    keywords: ["히로시마", "hiroshima", "hirosima"],
  },
];

export const JAPAN_THEMES: JapanThemeFilter[] = [
  {
    id: "winter-warm",
    label: "겨울 따뜻한 라운드",
    keywords: ["오키나와", "가고시마", "미야자키", "미야코지마", "겨울"],
  },
  {
    id: "onsen-resort",
    label: "온천 리조트 체류",
    keywords: [
      "온천",
      "리조트",
      "체류",
      "아소",
      "그린힐",
      "골든팜",
      "키타고",
      "카누차",
      "쿠주",
    ],
  },
  {
    id: "city-multi",
    label: "시내 2~3색",
    keywords: ["시내", "2색", "3색", "72홀"],
  },
  {
    id: "spring-sakura",
    label: "봄 벚꽃 시즌",
    keywords: ["벚꽃", "봄", "아소", "구마모토", "후쿠오카", "규슈"],
  },
  {
    id: "two-players",
    label: "2인 출발 가능",
    keywords: ["2인", "커플", "소인원"],
  },
];

export function isJapanDestination(destination?: string | null): boolean {
  return destination === "일본";
}

export function isJapanProduct(product: JapanFilterProduct): boolean {
  const haystack = productHaystack(product);
  return (
    product.destination.includes("일본") ||
    haystack.includes("일본") ||
    JAPAN_REGIONS.some(
      (region) => region.id !== "all" && matchesKeywords(haystack, region.keywords),
    )
  );
}

export function productHaystack(product: JapanFilterProduct): string {
  const tags = product.tagList?.map((tag) => `${tag.name} ${tag.slug}`).join(" ") ?? "";
  return [
    product.title,
    product.destination,
    product.slug ?? "",
    product.subtitle ?? "",
    product.category?.name ?? "",
    tags,
  ]
    .join(" ")
    .toLowerCase();
}

function matchesKeywords(haystack: string, keywords: string[]): boolean {
  return keywords.some((keyword) => haystack.includes(keyword.toLowerCase()));
}

function isKyushuKujuCopy(haystack: string): boolean {
  return (
    haystack.includes("쿠주") ||
    haystack.includes("kuju") ||
    haystack.includes("큐슈의 북해도")
  );
}

export function matchesJapanRegion(
  product: JapanFilterProduct,
  regionId: JapanRegionId,
): boolean {
  if (regionId === "all") return true;
  const region = JAPAN_REGIONS.find((item) => item.id === regionId);
  if (!region) return true;

  const haystack = productHaystack(product);
  if (regionId === "hokkaido" && isKyushuKujuCopy(haystack)) {
    return false;
  }
  return matchesKeywords(haystack, region.keywords);
}

export function matchesJapanTheme(
  product: JapanFilterProduct,
  themeId: JapanThemeId,
): boolean {
  const theme = JAPAN_THEMES.find((item) => item.id === themeId);
  if (!theme) return true;

  const haystack = productHaystack(product);
  if (matchesKeywords(haystack, theme.keywords)) return true;

  if (themeId === "two-players") {
    const tagHit = product.tagList?.some(
      (tag) => tag.name.includes("2인") || tag.slug.includes("2-people") || tag.slug.includes("2people"),
    );
    if (tagHit) return true;
    if (product.minPeople != null && product.minPeople <= 2) return true;
  }

  return false;
}

export function countJapanRegion(
  products: JapanFilterProduct[],
  regionId: JapanRegionId,
): number {
  return products.filter((product) => matchesJapanRegion(product, regionId)).length;
}
