"use client";

import {
  countCountryRegion,
  type CountryFilterProduct,
  type CountryLandingConfig,
} from "@/lib/tours/country-landing";

interface CountryTourFiltersProps {
  landing: CountryLandingConfig;
  products: CountryFilterProduct[];
  selectedRegion: string;
  selectedTheme: string | null;
  onRegionChange: (region: string) => void;
  onThemeChange: (theme: string | null) => void;
}

export function CountryTourFilters({
  landing,
  products,
  selectedRegion,
  selectedTheme,
  onRegionChange,
  onThemeChange,
}: CountryTourFiltersProps) {
  return (
    <div className="space-y-3">
      {landing.regions.length > 0 && (
        <div
          className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide md:flex-wrap md:overflow-visible"
          role="tablist"
          aria-label={`${landing.id} 지역 필터`}
        >
          {landing.regions.map((region) => {
            const count = countCountryRegion(products, landing, region.id);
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
      )}

      <div
        className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide md:flex-nowrap"
        aria-label={`${landing.id} 테마 필터`}
      >
        {landing.themes.map((theme) => {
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
