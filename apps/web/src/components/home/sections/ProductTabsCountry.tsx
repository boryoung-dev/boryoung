"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { SectionContainer } from "./_shared/SectionContainer";
import { SectionHeading } from "./_shared/SectionHeading";
import type { ProductTabsCountryConfig } from "./_shared/types";
import type { CurationSection, CurationProductDTO } from "@/lib/home/curations";

const COL_MAP: Record<2 | 3 | 4, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
};

const DEFAULT_COUNTRY_TABS = ["일본", "베트남", "중국", "태국", "필리핀", "라오스", "제주"];

const JAPAN_SUB_REGIONS = [
  "구마모토·후쿠오카·오이타",
  "가고시마·미야자키",
  "오키나와·미야코지마",
  "북해도",
  "시즈오카",
  "마츠야마·다카마츠",
  "오사카·도쿄",
  "히로시마",
] as const;

type JapanSubRegion = (typeof JAPAN_SUB_REGIONS)[number];

const JAPAN_REGION_PROMPT =
  "원하시는 일본 지역을 선택하시면 해당 지역 상품이 표시됩니다.";

const JAPAN_REGION_ALIASES: Record<JapanSubRegion, string[]> = {
  "구마모토·후쿠오카·오이타": [
    "구마모토",
    "아소",
    "후쿠오카",
    "오이타",
    "쿠주",
    "규슈",
    "kumamoto",
    "gumamoto",
    "aso",
    "fukuoka",
    "oita",
    "kuju",
  ],
  "가고시마·미야자키": [
    "가고시마",
    "미야자키",
    "kagoshima",
    "gagosima",
    "miyazaki",
    "니치난",
    "키타고",
  ],
  "오키나와·미야코지마": ["오키나와", "미야코지마", "미야코", "okinawa", "miyako"],
  시즈오카: ["시즈오카", "후지산", "shizuoka", "sijeuoka", "fuji", "hujisan"],
  "마츠야마·다카마츠": [
    "마츠야마",
    "다카마츠",
    "시코쿠",
    "matsuyama",
    "takamatsu",
    "shikoku",
  ],
  히로시마: ["히로시마", "hiroshima", "hirosima"],
  "오사카·도쿄": [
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
  북해도: ["북해도", "홋카이도", "삿포로", "hokkaido", "sapporo"],
};

const JAPAN_EMPTY_MESSAGE =
  "해당 지역 상품을 준비 중입니다. 원하시는 일정은 대표번호(1588-0320)로 문의해 주세요.";

type SearchableProduct = CurationProductDTO & {
  subtitle?: string | null;
  region?: string | null;
  categoryName?: string | null;
  subCategory?: string | null;
  subCategoryName?: string | null;
  category?:
    | string
    | {
        name?: string | null;
        slug?: string | null;
        parent?: { name?: string | null; slug?: string | null } | null;
      }
    | null;
};

function normalizeSearchText(value: string): string {
  return value.normalize("NFC").toLowerCase();
}

function collectCategoryText(product: SearchableProduct): string[] {
  const parts: string[] = [];
  if (typeof product.category === "string") {
    parts.push(product.category);
  } else if (product.category && typeof product.category === "object") {
    if (product.category.name) parts.push(product.category.name);
    if (product.category.slug) parts.push(product.category.slug);
    if (product.category.parent?.name) parts.push(product.category.parent.name);
    if (product.category.parent?.slug) parts.push(product.category.parent.slug);
  }
  if (product.categoryName) parts.push(product.categoryName);
  if (product.subCategory) parts.push(product.subCategory);
  if (product.subCategoryName) parts.push(product.subCategoryName);
  return parts;
}

function productSearchFields(product: CurationProductDTO): {
  structured: string;
  loose: string;
} {
  const p = product as SearchableProduct;
  const structured = [p.destination, p.region, p.subtitle, ...collectCategoryText(p)]
    .filter((value): value is string => Boolean(value && value.trim()))
    .join(" ");
  const loose = [p.title, p.subtitle, p.slug]
    .filter((value): value is string => Boolean(value && value.trim()))
    .join(" ");
  return {
    structured: normalizeSearchText(structured),
    loose: normalizeSearchText(loose),
  };
}

function isGenericJapanPlace(value: string): boolean {
  const compact = normalizeSearchText(value).replace(/[\s·・]/g, "");
  return (
    !compact ||
    compact === "일본" ||
    compact === "japan" ||
    compact === "일본골프" ||
    compact === "japangolf"
  );
}

function haystackMatchesAliases(haystack: string, aliases: string[], region: string): boolean {
  let text = haystack;
  if (region === "히로시마") {
    text = text.replace(/키타히로시마|kitahiroshima/g, " ");
  }
  if (region === "북해도") {
    text = text.replace(/큐슈의북해도|규슈의북해도/g, " ");
  }
  return aliases.some((alias) => text.includes(normalizeSearchText(alias)));
}

function productMatchesJapanRegion(product: CurationProductDTO, region: JapanSubRegion): boolean {
  const aliases = JAPAN_REGION_ALIASES[region];
  const { structured, loose } = productSearchFields(product);

  if (haystackMatchesAliases(structured, aliases, region)) return true;

  const destination = product.destination || "";
  const categoryText = collectCategoryText(product as SearchableProduct).join(" ");
  const hasSpecificPlace =
    (!!destination && !isGenericJapanPlace(destination)) ||
    (!!categoryText && !isGenericJapanPlace(categoryText));

  // Destination/category already names a different place, so keep title nicknames
  // such as "큐슈의 북해도" from leaking into another region.
  if (hasSpecificPlace) return false;

  return haystackMatchesAliases(loose, aliases, region);
}

/** 국가/지역 탭 + 상품 그리드 (탭으로 destination 필터) */
export function ProductTabsCountry({ curation }: { curation: CurationSection }) {
  const cfg = (curation.displayConfig || {}) as ProductTabsCountryConfig;
  const style = cfg.style || {};
  const tabs = useMemo(() => {
    const source = cfg.tabs && cfg.tabs.length > 0 ? cfg.tabs : DEFAULT_COUNTRY_TABS;
    const countryTabs = source.filter((tab) => tab !== "전체");
    return countryTabs.length > 0 ? countryTabs : DEFAULT_COUNTRY_TABS;
  }, [cfg.tabs]);
  const columns = (cfg.columns || 3) as 2 | 3 | 4;
  const products = curation.products;
  const defaultTabIndex = Math.max(
    0,
    tabs.findIndex((tab) => tab === "일본")
  );
  const [activeTab, setActiveTab] = useState(defaultTabIndex);
  const [japanRegion, setJapanRegion] = useState<JapanSubRegion | null>(null);

  const activeCountry = tabs[activeTab] ?? tabs[0] ?? "";
  const isJapanTab = activeCountry === "일본";

  const countryFiltered = useMemo<CurationProductDTO[]>(() => {
    const t = tabs[activeTab] ?? "";
    if (!t) return products;
    return products.filter((p) => (p.destination || "").includes(t));
  }, [products, tabs, activeTab]);

  const japanRegionCounts = useMemo(() => {
    const counts = {} as Record<JapanSubRegion, number>;
    for (const region of JAPAN_SUB_REGIONS) {
      counts[region] = countryFiltered.filter((p) =>
        productMatchesJapanRegion(p, region)
      ).length;
    }
    return counts;
  }, [countryFiltered]);

  const filtered = useMemo<CurationProductDTO[]>(() => {
    if (!isJapanTab) return countryFiltered;
    if (!japanRegion) return [];
    return countryFiltered.filter((p) => productMatchesJapanRegion(p, japanRegion));
  }, [countryFiltered, isJapanTab, japanRegion]);

  if (products.length === 0) return null;

  const isLight = style.textTheme === "light";
  const showJapanPrompt = isJapanTab && !japanRegion;
  const showJapanEmpty = isJapanTab && Boolean(japanRegion) && filtered.length === 0;
  const countryToursHref = `/tours?destination=${encodeURIComponent(activeCountry)}`;

  const handleCountryTab = (index: number) => {
    setActiveTab(index);
    setJapanRegion(null);
  };

  const handleJapanRegion = (region: JapanSubRegion) => {
    setJapanRegion((current) => (current === region ? null : region));
  };

  return (
    <SectionContainer style={style}>
      {(curation.title || curation.subtitle || curation.description) && (
        <div className="mb-6">
          <SectionHeading
            eyebrow={curation.subtitle}
            title={curation.title}
            description={curation.description}
            style={style}
          />
        </div>
      )}

      {/* 탭 */}
      <div className={`flex flex-wrap gap-2 ${isJapanTab ? "mb-3" : "mb-6"}`}>
        {tabs.map((tab, i) => {
          const isActive = i === activeTab;
          return (
            <button
              key={`${tab}-${i}`}
              type="button"
              onClick={() => handleCountryTab(i)}
              className={`px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                isActive
                  ? isLight
                    ? "bg-white text-black border-white"
                    : "bg-[color:var(--fg,#1d1d1f)] text-white border-[color:var(--fg,#1d1d1f)]"
                  : isLight
                    ? "bg-transparent text-white border-white/30 hover:bg-white/10"
                    : "bg-white text-[color:var(--fg,#1d1d1f)] border-[color:var(--border,#d2d2d7)] hover:bg-[color:var(--surface,#f5f5f7)]"
              }`}
            >
              {tab}
            </button>
          );
        })}
      </div>

      {isJapanTab && (
        <div className="mb-6">
          <div
            className="grid grid-cols-2 gap-2 md:grid-cols-4"
            role="tablist"
            aria-label="일본 세부 지역"
          >
            {JAPAN_SUB_REGIONS.map((region) => {
              const isActive = japanRegion === region;
              const count = japanRegionCounts[region] ?? 0;
              return (
                <button
                  key={region}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleJapanRegion(region)}
                  className={`flex min-h-[52px] items-center justify-between gap-2 rounded-2xl border px-3.5 py-3 text-left text-[13px] font-medium transition-colors ${
                    isActive
                      ? isLight
                        ? "border-white bg-white text-black"
                        : "border-[color:var(--fg,#1d1d1f)] bg-[color:var(--fg,#1d1d1f)] text-white"
                      : isLight
                        ? "border-white/25 bg-white/5 text-white hover:bg-white/10"
                        : "border-[color:var(--border,#d2d2d7)] bg-white text-[color:var(--fg,#1d1d1f)] hover:border-[color:var(--fg,#1d1d1f)] hover:bg-[color:var(--surface,#f5f5f7)]"
                  }`}
                >
                  <span className="leading-snug">{region}</span>
                  <span
                    className={`shrink-0 rounded-full px-1.5 py-0.5 text-[11px] font-semibold ${
                      isActive
                        ? isLight
                          ? "bg-black/10 text-black"
                          : "bg-white/20 text-white"
                        : isLight
                          ? "bg-white/15 text-white"
                          : "bg-[color:var(--surface,#f5f5f7)] text-[color:var(--muted,#86868b)]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
          {showJapanPrompt && (
            <p
              className={`mt-4 text-center text-sm leading-relaxed ${
                isLight ? "text-white/75" : "text-[color:var(--muted,#86868b)]"
              }`}
            >
              {JAPAN_REGION_PROMPT}
            </p>
          )}
        </div>
      )}

      {/* 그리드 */}
      {showJapanPrompt ? null : showJapanEmpty ? (
        <div
          className={`rounded-2xl border px-6 py-12 text-center ${
            isLight
              ? "border-white/15 bg-white/5"
              : "border-[color:var(--border,#d2d2d7)] bg-[color:var(--surface,#f5f5f7)]"
          }`}
        >
          <p
            className={`mx-auto max-w-xl text-sm leading-relaxed ${
              isLight ? "text-white/75" : "text-[color:var(--muted,#86868b)]"
            }`}
          >
            {JAPAN_EMPTY_MESSAGE}
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <p
          className={`text-center py-12 text-sm ${
            isLight ? "text-white/70" : "text-[color:var(--muted,#86868b)]"
          }`}
        >
          해당 탭에 상품이 없습니다
        </p>
      ) : (
        <div className={`grid grid-cols-1 ${COL_MAP[columns]} gap-5`}>
          {filtered.map((p, i) => (
            <Link
              key={`${p.slug}-${i}`}
              href={`/tours/${p.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-[color:var(--surface,#f5f5f7)] mb-3">
                {p.imageUrl ? (
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                ) : null}
                {p.badge && (
                  <span className="absolute top-3 left-3 px-2 py-1 bg-red-500 text-white text-[11px] font-bold rounded">
                    {p.badge}
                  </span>
                )}
              </div>
              <p className={`text-xs ${isLight ? "text-white/70" : "text-[color:var(--muted,#86868b)]"}`}>
                {p.destination}
                {p.duration ? ` · ${p.duration}` : ""}
              </p>
              <h3
                className={`text-base font-semibold line-clamp-2 mt-1 ${
                  isLight ? "text-white" : "text-[color:var(--fg,#1d1d1f)]"
                }`}
              >
                {p.title}
              </h3>
              <p
                className={`text-base font-bold mt-2 ${
                  isLight ? "text-white" : "text-[color:var(--fg,#1d1d1f)]"
                }`}
              >
                {p.basePrice ? `${p.basePrice.toLocaleString()}원~` : "가격 문의"}
              </p>
            </Link>
          ))}
        </div>
      )}

      {activeCountry && (
        <div className="mt-8 flex justify-center">
          <Link
            href={countryToursHref}
            className={`inline-flex h-11 items-center justify-center rounded-full px-6 text-sm font-semibold transition-colors ${
              isLight
                ? "bg-white text-black hover:bg-white/90"
                : "bg-[color:var(--fg,#1d1d1f)] text-white hover:opacity-90"
            }`}
          >
            {activeCountry} 상품 전체보기
          </Link>
        </div>
      )}
    </SectionContainer>
  );
}
