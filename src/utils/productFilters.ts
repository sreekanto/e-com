import type { ProductFilters, SortOrder } from "../hooks/useProductFilters";
import type { ProductType } from "../services/products.types";

export const RATING_OPTIONS = [4.5, 4, 3];
export const DISCOUNT_OPTIONS = [15, 10, 5];

/** "mens-shirts" → "Mens Shirts" */
export const formatLabel = (slug: string) =>
  slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

export interface FilterOption {
  name: string;
  count: number;
}

const matchesSearch = (product: ProductType, query: string) => {
  const haystack = [
    product.title,
    product.brand,
    product.category,
    ...(product.tags ?? []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
  return haystack.includes(query);
};

/** Returns the products that pass every active filter. */
export function filterProducts(
  products: ProductType[],
  filters: ProductFilters,
): ProductType[] {
  const query = filters.q.trim().toLowerCase();

  return products.filter((p) => {
    if (query && !matchesSearch(p, query)) return false;
    if (filters.category && p.category !== filters.category) return false;
    if (filters.brands.length && !filters.brands.includes(p.brand))
      return false;
    if (filters.minPrice !== null && p.price < filters.minPrice) return false;
    if (filters.maxPrice !== null && p.price > filters.maxPrice) return false;
    if (filters.minRating !== null && p.rating < filters.minRating)
      return false;
    if (
      filters.minDiscount !== null &&
      p.discountPercentage < filters.minDiscount
    )
      return false;
    if (filters.inStock && p.stock <= 0) return false;
    return true;
  });
}

const getSortValue = (p: ProductType, sortBy: string): string | number => {
  switch (sortBy) {
    case "price":
      return p.price;
    case "rating":
      return p.rating;
    case "id":
      return p.id;
    case "meta.createdAt":
      return p.meta?.createdAt ?? "";
    default:
      return p.title ?? "";
  }
};

/** Returns a sorted copy; the input array is not changed. */
export function sortProducts(
  products: ProductType[],
  sortBy: string,
  order: SortOrder,
): ProductType[] {
  const direction = order === "desc" ? -1 : 1;
  return [...products].sort((a, b) => {
    const av = getSortValue(a, sortBy);
    const bv = getSortValue(b, sortBy);
    const result =
      typeof av === "number" && typeof bv === "number"
        ? av - bv
        : String(av).localeCompare(String(bv));
    return result * direction;
  });
}

// Counts products per value of a field, sorted by name. Empty values are skipped.
function countBy(
  products: ProductType[],
  getKey: (p: ProductType) => string | undefined,
): FilterOption[] {
  const counts = new Map<string, number>();
  for (const p of products) {
    const key = getKey(p);
    if (!key) continue;
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  return [...counts]
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** Every category in the catalogue, with how many products each has. */
export const getCategoryOptions = (products: ProductType[]) =>
  countBy(products, (p) => p.category);

/**
 * Brands available in the chosen category (or all products), with how many
 * products each has. Products without a brand are skipped.
 */
export const getBrandOptions = (
  products: ProductType[],
  category: string | null,
) =>
  countBy(
    category ? products.filter((p) => p.category === category) : products,
    (p) => p.brand,
  );
