import type {
  FilterUpdates,
  ProductFilters,
} from "../../hooks/useProductFilters";
import { formatLabel } from "../../utils/productFilters";

interface ActiveFiltersProps {
  filters: ProductFilters;
  onChange: (updates: FilterUpdates) => void;
  onClear: () => void;
}

interface Tag {
  key: string;
  label: string;
  remove: FilterUpdates;
}

const priceLabel = (min: number | null, max: number | null) => {
  if (min !== null && max !== null) return `$${min} – $${max}`;
  if (min !== null) return `$${min} and up`;
  return `Up to $${max}`;
};

/** Builds one removable tag per active filter value. */
function getTags(filters: ProductFilters): Tag[] {
  const tags: Tag[] = [];
  if (filters.q.trim())
    tags.push({ key: "q", label: `“${filters.q.trim()}”`, remove: { q: null } });
  if (filters.category)
    tags.push({
      key: "category",
      label: formatLabel(filters.category),
      remove: { category: null, brand: null },
    });
  filters.brands.forEach((brand) =>
    tags.push({
      key: `brand-${brand}`,
      label: brand,
      remove: { brand: filters.brands.filter((b) => b !== brand) },
    }),
  );
  if (filters.minPrice !== null || filters.maxPrice !== null)
    tags.push({
      key: "price",
      label: priceLabel(filters.minPrice, filters.maxPrice),
      remove: { minPrice: null, maxPrice: null },
    });
  if (filters.minRating !== null)
    tags.push({
      key: "rating",
      label: `★ ${filters.minRating}+`,
      remove: { rating: null },
    });
  if (filters.minDiscount !== null)
    tags.push({
      key: "discount",
      label: `${filters.minDiscount}%+ off`,
      remove: { discount: null },
    });
  if (filters.inStock)
    tags.push({ key: "inStock", label: "In stock", remove: { inStock: null } });
  return tags;
}

const ActiveFilters = ({ filters, onChange, onClear }: ActiveFiltersProps) => {
  const tags = getTags(filters);
  if (tags.length === 0) return null;

  return (
    <div className="mb-4 flex flex-wrap items-center gap-2">
      {tags.map((tag) => (
        <span
          key={tag.key}
          className="inline-flex items-center gap-1 rounded-full bg-white py-1 pr-1 pl-3 text-xs font-medium text-gray-700 shadow-sm ring-1 ring-gray-200"
        >
          {tag.label}
          <button
            type="button"
            onClick={() => onChange(tag.remove)}
            aria-label={`Remove filter ${tag.label}`}
            className="flex size-5 items-center justify-center rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            ×
          </button>
        </span>
      ))}
      <button
        type="button"
        onClick={onClear}
        className="ml-1 text-xs font-medium text-indigo-600 hover:text-indigo-500"
      >
        Clear all
      </button>
    </div>
  );
};

export default ActiveFilters;
