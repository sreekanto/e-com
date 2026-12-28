import { useState } from "react";
import type {
  FilterUpdates,
  ProductFilters,
} from "../../hooks/useProductFilters";
import DebouncedInput from "../DebouncedInput";
import {
  DISCOUNT_OPTIONS,
  RATING_OPTIONS,
  formatLabel,
  type FilterOption,
} from "../../utils/productFilters";

interface SidebarProps {
  filters: ProductFilters;
  categoryOptions: FilterOption[];
  brandOptions: FilterOption[];
  activeFilterCount: number;
  resultCount: number;
  onChange: (updates: FilterUpdates, options?: { replace?: boolean }) => void;
  onClear: () => void;
  /** Closes the panel on small screens, where it covers the results. */
  onClose: () => void;
  className?: string;
}

// How many rows a long list shows before "Show more".
const VISIBLE_ROWS = 6;
// Brand lists longer than this get their own search box.
const BRAND_SEARCH_THRESHOLD = 8;

/* ---------- Small building blocks ---------- */

const ChevronIcon = () => (
  <svg
    viewBox="0 0 20 20"
    fill="currentColor"
    aria-hidden="true"
    className="size-4 text-gray-400 transition-transform group-open:rotate-180"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
    />
  </svg>
);

/** A collapsible section. Native <details> gives keyboard support for free. */
const FilterSection = ({
  title,
  isActive = false,
  children,
}: {
  title: string;
  isActive?: boolean;
  children: React.ReactNode;
}) => (
  <details open className="group border-t border-gray-100 py-4">
    <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
      <span className="flex items-center gap-2">
        {title}
        {isActive && (
          <span
            className="size-1.5 rounded-full bg-indigo-600"
            aria-label="(active)"
          />
        )}
      </span>
      <ChevronIcon />
    </summary>
    <div className="mt-3">{children}</div>
  </details>
);

const CountBadge = ({ count }: { count: number }) => (
  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-[11px] font-medium text-gray-500">
    {count}
  </span>
);

/** A pill button that toggles on and off. */
const Chip = ({
  isActive,
  onClick,
  children,
}: {
  isActive: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    aria-pressed={isActive}
    onClick={onClick}
    className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
      isActive
        ? "border-indigo-600 bg-indigo-600 text-white"
        : "border-gray-200 bg-white text-gray-700 hover:border-gray-400"
    }`}
  >
    {children}
  </button>
);

const ShowMoreButton = ({
  isExpanded,
  hiddenCount,
  onClick,
}: {
  isExpanded: boolean;
  hiddenCount: number;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className="mt-2 px-2 text-xs font-medium text-indigo-600 hover:text-indigo-500"
  >
    {isExpanded ? "Show less" : `Show ${hiddenCount} more`}
  </button>
);

const PriceInput = ({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) => (
  <div className="relative flex-1">
    <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm text-gray-400">
      $
    </span>
    <DebouncedInput
      type="number"
      min={0}
      inputMode="decimal"
      value={value}
      onCommit={onChange}
      placeholder={label}
      aria-label={`${label} price`}
      className="input bg-white pl-6"
    />
  </div>
);

/* ---------- Sidebar ---------- */

const Sidebar = ({
  filters,
  categoryOptions,
  brandOptions,
  activeFilterCount,
  resultCount,
  onChange,
  onClear,
  onClose,
  className = "",
}: SidebarProps) => {
  const [showAllCategories, setShowAllCategories] = useState(false);
  const [showAllBrands, setShowAllBrands] = useState(false);
  const [brandQuery, setBrandQuery] = useState("");

  // Brands differ per category, so a category change clears the brand choice.
  const selectCategory = (category: string | null) => {
    onChange({ category, brand: null });
    setBrandQuery("");
  };

  const toggleBrand = (brand: string) => {
    const next = filters.brands.includes(brand)
      ? filters.brands.filter((b) => b !== brand)
      : [...filters.brands, brand];
    onChange({ brand: next });
  };

  // Long lists show the first rows; the selected item always stays visible.
  const visibleCategories = showAllCategories
    ? categoryOptions
    : categoryOptions.filter(
        (c, i) => i < VISIBLE_ROWS || c.name === filters.category,
      );

  const brandMatches = brandOptions.filter((b) =>
    b.name.toLowerCase().includes(brandQuery.trim().toLowerCase()),
  );
  const visibleBrands =
    showAllBrands || brandQuery
      ? brandMatches
      : brandMatches.filter(
          (b, i) => i < VISIBLE_ROWS || filters.brands.includes(b.name),
        );

  const hasPrice = filters.minPrice !== null || filters.maxPrice !== null;

  return (
    <aside
      aria-label="Product filters"
      className={`self-start rounded-xl bg-white px-5 pt-5 pb-1 shadow-sm ring-1 ring-gray-100 ${className}`}
    >
      <div className="flex items-center justify-between pb-4">
        <h2 className="text-base font-semibold text-gray-900">Filters</h2>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-500"
          >
            Clear all
          </button>
        )}
      </div>

      <div className="relative pb-4">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          className="pointer-events-none absolute left-3 top-2.5 size-4 text-gray-400"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>
        <DebouncedInput
          type="search"
          value={filters.q}
          onCommit={(q) => onChange({ q }, { replace: true })}
          placeholder="Search products"
          aria-label="Search products"
          className="input bg-white pl-9"
        />
      </div>

      <FilterSection title="Category" isActive={filters.category !== null}>
        <ul className="space-y-0.5">
          <li>
            <CategoryRow
              label="All categories"
              isActive={filters.category === null}
              onClick={() => selectCategory(null)}
            />
          </li>
          {visibleCategories.map(({ name, count }) => (
            <li key={name}>
              <CategoryRow
                label={formatLabel(name)}
                count={count}
                isActive={filters.category === name}
                onClick={() => selectCategory(name)}
              />
            </li>
          ))}
        </ul>
        {categoryOptions.length > VISIBLE_ROWS && (
          <ShowMoreButton
            isExpanded={showAllCategories}
            hiddenCount={categoryOptions.length - visibleCategories.length}
            onClick={() => setShowAllCategories((v) => !v)}
          />
        )}
      </FilterSection>

      {brandOptions.length > 0 && (
        <FilterSection title="Brand" isActive={filters.brands.length > 0}>
          {brandOptions.length > BRAND_SEARCH_THRESHOLD && (
            <input
              type="search"
              value={brandQuery}
              onChange={(e) => setBrandQuery(e.target.value)}
              placeholder={`Find among ${brandOptions.length} brands`}
              aria-label="Find a brand"
              className="input mb-2 bg-white py-1.5 text-xs"
            />
          )}
          <ul className="space-y-0.5">
            {visibleBrands.map(({ name, count }) => (
              <li key={name}>
                <label className="flex cursor-pointer items-center gap-2.5 rounded-md px-2 py-1.5 text-sm text-gray-700 hover:bg-gray-50">
                  <input
                    type="checkbox"
                    className="size-4 accent-indigo-600"
                    checked={filters.brands.includes(name)}
                    onChange={() => toggleBrand(name)}
                  />
                  <span className="flex-1 truncate">{name}</span>
                  <CountBadge count={count} />
                </label>
              </li>
            ))}
          </ul>
          {brandQuery && brandMatches.length === 0 && (
            <p className="px-2 text-xs text-gray-500">No brands found.</p>
          )}
          {!brandQuery && brandOptions.length > VISIBLE_ROWS && (
            <ShowMoreButton
              isExpanded={showAllBrands}
              hiddenCount={brandOptions.length - visibleBrands.length}
              onClick={() => setShowAllBrands((v) => !v)}
            />
          )}
        </FilterSection>
      )}

      <FilterSection title="Price" isActive={hasPrice}>
        <div className="flex items-center gap-2">
          <PriceInput
            label="Min"
            value={filters.minPriceText}
            onChange={(v) => onChange({ minPrice: v }, { replace: true })}
          />
          <span className="text-gray-300">–</span>
          <PriceInput
            label="Max"
            value={filters.maxPriceText}
            onChange={(v) => onChange({ maxPrice: v }, { replace: true })}
          />
        </div>
      </FilterSection>

      <FilterSection title="Rating" isActive={filters.minRating !== null}>
        <div className="flex flex-wrap gap-2">
          {RATING_OPTIONS.map((rating) => {
            const isActive = filters.minRating === rating;
            return (
              <Chip
                key={rating}
                isActive={isActive}
                onClick={() =>
                  onChange({ rating: isActive ? null : String(rating) })
                }
              >
                <span className={isActive ? "" : "text-amber-400"}>★</span>{" "}
                {rating}+
              </Chip>
            );
          })}
        </div>
      </FilterSection>

      <FilterSection title="Discount" isActive={filters.minDiscount !== null}>
        <div className="flex flex-wrap gap-2">
          {DISCOUNT_OPTIONS.map((discount) => {
            const isActive = filters.minDiscount === discount;
            return (
              <Chip
                key={discount}
                isActive={isActive}
                onClick={() =>
                  onChange({ discount: isActive ? null : String(discount) })
                }
              >
                {discount}%+ off
              </Chip>
            );
          })}
        </div>
      </FilterSection>

      <div className="border-t border-gray-100 py-4">
        <label className="flex cursor-pointer items-center justify-between text-sm font-semibold text-gray-900">
          In stock only
          <input
            type="checkbox"
            className="peer sr-only"
            checked={filters.inStock}
            onChange={(e) =>
              onChange({ inStock: e.target.checked ? "1" : null })
            }
          />
          <span
            aria-hidden="true"
            className="relative h-5 w-9 rounded-full bg-gray-200 transition-colors after:absolute after:top-0.5 after:left-0.5 after:size-4 after:rounded-full after:bg-white after:shadow after:transition-transform peer-checked:bg-indigo-600 peer-checked:after:translate-x-4 peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-300"
          />
        </label>
      </div>

      <div className="sticky bottom-0 -mx-5 border-t border-gray-100 bg-white px-5 py-3 lg:hidden">
        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-white"
        >
          Show {resultCount} {resultCount === 1 ? "product" : "products"}
        </button>
      </div>
    </aside>
  );
};

const CategoryRow = ({
  label,
  count,
  isActive,
  onClick,
}: {
  label: string;
  count?: number;
  isActive: boolean;
  onClick: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={isActive}
    className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-sm capitalize transition-colors ${
      isActive
        ? "bg-indigo-50 font-medium text-indigo-700"
        : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
    }`}
  >
    <span className="truncate">{label}</span>
    {count !== undefined && <CountBadge count={count} />}
  </button>
);

export default Sidebar;
