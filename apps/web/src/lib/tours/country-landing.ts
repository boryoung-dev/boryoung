export type CountryLandingId =
  | "베트남"
  | "중국"
  | "태국"
  | "필리핀"
  | "라오스"
  | "제주";

export interface CountryFilterProduct {
  title: string;
  destination: string;
  slug?: string;
  subtitle?: string | null;
  excerpt?: string | null;
  minPeople?: number | null;
  tagList?: Array<{ name: string; slug: string }>;
  category?: { name: string } | null;
}

export interface CountryRegionFilter {
  id: string;
  label: string;
  keywords: string[];
}

export interface CountryThemeFilter {
  id: string;
  label: string;
  keywords: string[];
}

export interface CountryLandingConfig {
  id: CountryLandingId;
  title: string;
  subtitle: string;
  emoji: string;
  regions: CountryRegionFilter[];
  themes: CountryThemeFilter[];
}

const ALL_REGION: CountryRegionFilter = { id: "all", label: "전체", keywords: [] };

export const COUNTRY_LANDINGS: Record<CountryLandingId, CountryLandingConfig> = {
  베트남: {
    id: "베트남",
    title: "베트남 골프투어",
    subtitle: "5성급 호텔과 명문 코스, 미식·휴양까지 즐기는 베트남 라운드",
    emoji: "🇻🇳",
    regions: [
      ALL_REGION,
      {
        id: "hanoi-bacninh",
        label: "하노이·박닌",
        keywords: ["하노이", "박닌", "hanoi", "bac ninh", "bacninh", "baknin"],
      },
      { id: "danang", label: "다낭", keywords: ["다낭", "danang", "da nang"] },
      {
        id: "nhatrang",
        label: "나트랑",
        keywords: ["나트랑", "nha trang", "nhatrang", "natrang", "nateurang"],
      },
    ],
    themes: [
      { id: "five-star", label: "5성급 호텔", keywords: ["5성급", "호텔", "무엉탄"] },
      { id: "food-leisure", label: "미식·휴양", keywords: ["미식", "휴양", "관광", "해변", "호이안"] },
      { id: "city-multi", label: "시내 3색", keywords: ["3색", "시내"] },
      { id: "premium-course", label: "명문 코스", keywords: ["상급", "명문", "골프장"] },
      { id: "two-players", label: "2인 출발 가능", keywords: ["2인", "커플", "소인원"] },
    ],
  },
  중국: {
    id: "중국",
    title: "중국 골프투어",
    subtitle: "사계절 온화한 기후와 5성급 리조트에서 즐기는 명문 라운드",
    emoji: "🇨🇳",
    regions: [
      ALL_REGION,
      { id: "guangzhou", label: "광저우", keywords: ["광저우", "guangzhou", "광주"] },
      { id: "hainan", label: "하이난", keywords: ["하이난", "hainan"] },
    ],
    themes: [
      { id: "five-star", label: "5성급 리조트", keywords: ["5성급", "리조트", "쉐라톤", "글로리아"] },
      { id: "onsen-resort", label: "온천 리조트", keywords: ["온천"] },
      { id: "winter-round", label: "겨울 라운드", keywords: ["겨울", "18~25", "18-25"] },
      { id: "stay-golf", label: "체류형 골프", keywords: ["체류", "72홀"] },
      { id: "two-players", label: "2인 출발 가능", keywords: ["2인", "커플", "소인원"] },
    ],
  },
  태국: {
    id: "태국",
    title: "태국 골프투어",
    subtitle: "1인 1캐디 여유로운 서비스와 가성비 높은 5성급 라운드",
    emoji: "🇹🇭",
    regions: [
      ALL_REGION,
      { id: "bangkok", label: "방콕", keywords: ["방콕", "bangkok"] },
      { id: "pattaya", label: "파타야", keywords: ["파타야", "pattaya"] },
    ],
    themes: [
      { id: "one-caddie", label: "1인 1캐디", keywords: ["캐디", "1인 1캐디", "1인1캐디"] },
      { id: "five-star", label: "5성급 리조트", keywords: ["5성급"] },
      { id: "city-multi", label: "시내 3색", keywords: ["3색", "시내"] },
      { id: "top-courses", label: "10대 골프장", keywords: ["10대"] },
      { id: "long-stay", label: "장박 라운드", keywords: ["4박", "5박", "90홀", "72홀"] },
    ],
  },
  필리핀: {
    id: "필리핀",
    title: "필리핀 골프투어",
    subtitle: "인천 직항 3시간대, 겨울에도 따뜻한 클락 명문 라운드",
    emoji: "🇵🇭",
    regions: [],
    themes: [
      { id: "winter-golf", label: "겨울 골프", keywords: ["겨울"] },
      { id: "clark", label: "클락 명문", keywords: ["클락", "clark"] },
      { id: "no-guide", label: "노가이드", keywords: ["노가이드"] },
      { id: "fifty-four", label: "54홀 라운드", keywords: ["54홀"] },
    ],
  },
  라오스: {
    id: "라오스",
    title: "라오스 골프투어",
    subtitle: "여유로운 티오프와 합리적인 비용의 비엔티엔 3색 라운드",
    emoji: "🇱🇦",
    regions: [],
    themes: [
      { id: "one-caddie", label: "1인 1캐디", keywords: ["캐디"] },
      { id: "three-course", label: "3색 라운드", keywords: ["3색"] },
      { id: "vientiane", label: "비엔티엔", keywords: ["비엔티엔", "비엔티안", "vientiane"] },
      { id: "fifty-four", label: "54홀 라운드", keywords: ["54홀"] },
    ],
  },
  제주: {
    id: "제주",
    title: "제주 골프투어",
    subtitle: "국내에서 즐기는 사계절 명문 코스 2박 3일 라운드",
    emoji: "🇰🇷",
    regions: [],
    themes: [
      { id: "two-nights", label: "2박 3일", keywords: ["2박", "3일"] },
      { id: "premium-course", label: "명문 코스", keywords: ["명문"] },
      { id: "value", label: "가성비", keywords: ["가성비"] },
      { id: "fifty-four", label: "54홀 라운드", keywords: ["54홀"] },
    ],
  },
};

export function getCountryLanding(
  destination?: string | null,
): CountryLandingConfig | null {
  if (!destination) return null;
  if (destination in COUNTRY_LANDINGS) {
    return COUNTRY_LANDINGS[destination as CountryLandingId];
  }
  return null;
}

export function isCountryLandingDestination(
  destination?: string | null,
): destination is CountryLandingId {
  return Boolean(destination && destination in COUNTRY_LANDINGS);
}

export function productHaystack(product: CountryFilterProduct): string {
  const tags = product.tagList?.map((tag) => `${tag.name} ${tag.slug}`).join(" ") ?? "";
  return [
    product.title,
    product.destination,
    product.slug ?? "",
    product.subtitle ?? "",
    product.excerpt ?? "",
    product.category?.name ?? "",
    tags,
  ]
    .join(" ")
    .toLowerCase();
}

function matchesKeywords(haystack: string, keywords: string[]): boolean {
  return keywords.some((keyword) => haystack.includes(keyword.toLowerCase()));
}

export function isCountryProduct(
  product: CountryFilterProduct,
  country: CountryLandingId,
): boolean {
  const haystack = productHaystack(product);
  return product.destination.includes(country) || haystack.includes(country.toLowerCase());
}

export function matchesCountryRegion(
  product: CountryFilterProduct,
  landing: CountryLandingConfig,
  regionId: string,
): boolean {
  if (regionId === "all") return true;
  const region = landing.regions.find((item) => item.id === regionId);
  if (!region) return true;
  return matchesKeywords(productHaystack(product), region.keywords);
}

export function matchesCountryTheme(
  product: CountryFilterProduct,
  landing: CountryLandingConfig,
  themeId: string,
): boolean {
  const theme = landing.themes.find((item) => item.id === themeId);
  if (!theme) return true;

  const haystack = productHaystack(product);
  if (matchesKeywords(haystack, theme.keywords)) return true;

  if (themeId === "two-players") {
    const tagHit = product.tagList?.some(
      (tag) =>
        tag.name.includes("2인") ||
        tag.slug.includes("2-people") ||
        tag.slug.includes("2people"),
    );
    if (tagHit) return true;
    if (product.minPeople != null && product.minPeople <= 2) return true;
  }

  return false;
}

export function countCountryRegion(
  products: CountryFilterProduct[],
  landing: CountryLandingConfig,
  regionId: string,
): number {
  return products.filter((product) => matchesCountryRegion(product, landing, regionId)).length;
}
