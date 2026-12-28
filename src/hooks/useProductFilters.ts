import { useSearchParams } from "react-router";

export type SortOrder = "asc" | "desc";

export interface ProductFilters {
  q: string;
  category: string | null;
  brands: string[];
  minPrice: number | null;
  maxPrice: number | null;
  // What the user typed, for the inputs to show ("1." must not become "1").
  minPriceText: string;
  maxPriceText: string;
  minRating: number | null;
  minDiscount: number | null;
  inStock: boolean;
  sortBy: string;
  order: SortOrder;
  skip: number;
  limit: number;
  view: "grid" | "list";
}

// The URL search param names this hook owns.
export type FilterParam =
  | "q"
  | "category"
  | "brand"
  | "minPrice"
  | "maxPrice"
  | "rating"
  | "discount"
  | "inStock"
  | "sortBy"
  | "order"
  | "skip"
  | "limit"
  | "view";

// null or "" removes the param; an array writes it repeatedly (?brand=a&brand=b).
export type FilterUpdates = Partial<
  Record<FilterParam, string | string[] | null>
>;

const DEFAULT_LIMIT = 6;
const MAX_LIMIT = 48;

// Params that "Clear filters" removes. Sort and page size are kept.
const FILTER_PARAMS: FilterParam[] = [
  "q",
  "category",
  "brand",
  "minPrice",
  "maxPrice",
  "rating",
  "discount",
  "inStock",
];

const toNumberOrNull = (value: string | null): number | null => {
  if (value === null || value.trim() === "") return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
};

/** Page size from the URL: a whole number from 1 to MAX_LIMIT. */
const toLimit = (value: string | null) => {
  const n = Math.trunc(toNumberOrNull(value) ?? 0);
  return n >= 1 ? Math.min(n, MAX_LIMIT) : DEFAULT_LIMIT;
};

/**
 * Keeps every product filter in the URL, so a filtered view survives a
 * refresh and can be shared as a link. The URL is the single source of truth:
 * there is no copy of these values in component state.
 */
export function useProductFilters() {
  const [params, setParams] = useSearchParams();

  const limit = toLimit(params.get("limit"));
  // Snap to the start of a page, so ?skip=3 doesn't show items 4–9.
  const skip =
    Math.floor(Math.max(0, toNumberOrNull(params.get("skip")) ?? 0) / limit) *
    limit;

  const filters: ProductFilters = {
    q: params.get("q") ?? "",
    category: params.get("category"),
    brands: params.getAll("brand"),
    minPrice: toNumberOrNull(params.get("minPrice")),
    maxPrice: toNumberOrNull(params.get("maxPrice")),
    minPriceText: params.get("minPrice") ?? "",
    maxPriceText: params.get("maxPrice") ?? "",
    minRating: toNumberOrNull(params.get("rating")),
    minDiscount: toNumberOrNull(params.get("discount")),
    inStock: params.get("inStock") === "1",
    sortBy: params.get("sortBy") ?? "title",
    order: params.get("order") === "desc" ? "desc" : "asc",
    skip,
    limit,
    view: params.get("view") === "list" ? "list" : "grid",
  };

  const activeFilterCount = FILTER_PARAMS.filter((key) => params.has(key))
    .length;

  /**
   * Updates the given params. Any change goes back to the first page unless
   * resetPage is false (used by the pagination buttons). Use replace for
   * text inputs, so they don't flood the history.
   *
   * Starts from the live URL, not from the params of the last render: two
   * quick updates in a row would otherwise overwrite each other.
   * Only a page change scrolls to the top (see ScrollRestoration in MainLayout).
   */
  const setFilters = (
    updates: FilterUpdates,
    { resetPage = true, replace = false } = {},
  ) => {
    const next = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries(updates)) {
      next.delete(key);
      if (Array.isArray(value)) {
        value.forEach((v) => next.append(key, v));
      } else if (value !== null && value !== undefined && value !== "") {
        next.set(key, value);
      }
    }
    if (resetPage) next.delete("skip");
    setParams(next, { replace, preventScrollReset: resetPage });
  };

  const clearFilters = () => {
    const next = new URLSearchParams(window.location.search);
    FILTER_PARAMS.forEach((key) => next.delete(key));
    next.delete("skip");
    setParams(next, { preventScrollReset: true });
  };

  return { filters, setFilters, clearFilters, activeFilterCount };
}
