"use client";

import {
  JAPAN_REGIONS,
  JAPAN_THEMES,
  countJapanRegion,
  type JapanFilterProduct,
  type JapanRegionId,
  type JapanThemeId,
} from "@/lib/tours/japan-filters";

interface JapanTourFiltersProps {
  products: JapanFilterProduct[];
  selectedRegion: JapanRegionId;
  selectedTheme: JapanThemeId | null;
  onRegionChange: (region: JapanRegionId) => void;
  onThemeChange: (theme: JapanThemeId | null) => void;
}

export function JapanTourFilters({
  products,
  selectedRegion,
  selectedTheme,
  onRegionChange,
  onThemeChange,
}: JapanTourFiltersProps) {
  return (
    <div className="space-y-3">
      <div
        className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide md:flex-wrap md:overflow-visible"
        role="tablist"
        aria-label="일본 지역 필터"
      >
        {JAPAN_REGIONS.map((region) => {
          const count = countJapanRegion(products, region.id);
          const active = selectedRegion === region.id;
          return (
            <button
              key={region.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onRegionChange(region.id)}
              className={`shrink-0 rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-[color:var(--fg)] text-white"
                  : "bg-white text-[color:var(--fg)] border border-[color:var(--border)] hover:border-[color:var(--fg)]"
              }`}
            >
              {region.label} {count}
            </button>
          );
        })}
      </div>

      <div
        className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide md:flex-nowrap"
        aria-label="일본 테마 필터"
      >
        {JAPAN_THEMES.map((theme) => {
          const active = selectedTheme === theme.id;
          return (
            <button
              key={theme.id}
              type="button"
              aria-pressed={active}
              onClick={() => onThemeChange(active ? null : theme.id)}
              className={`shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                active
                  ? "bg-[color:var(--brand,#0066ff)] text-white"
                  : "bg-[color:var(--surface)] text-[color:var(--muted)] hover:text-[color:var(--fg)]"
              }`}
            >
              {theme.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
