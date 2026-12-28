interface SortOption {
  id: number;
  type: "asc" | "desc";
  value: string;
  label: string;
}

export const sortList: SortOption[] = [
  // The default order (see useProductFilters), so the menu always has a selection.
  { id: 0, type: "asc", value: "title", label: "Name: A to Z" },
  { id: 1, type: "asc", value: "id", label: "Most Popular" },
  { id: 2, type: "desc", value: "rating", label: "Best Rating" },
  { id: 3, type: "desc", value: "meta.createdAt", label: "New Arrivals" },
  { id: 4, type: "asc", value: "price", label: "Price: Low to High" },
  { id: 5, type: "desc", value: "price", label: "Price: High to Low" },
];

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
export const createOrderId = () => {
  return "ORD" + Date.now();
};
