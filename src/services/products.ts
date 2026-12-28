import { apiClient } from "./api";
import type { ProductsType, ProductType } from "./products.types";

// Fields the product grid and the filters need. Keep this in sync with
// what <Product />, <ProductListItem /> and utils/productFilters.ts read.
const LIST_FIELDS = [
  "id",
  "title",
  "price",
  "category",
  "rating",
  "tags",
  "brand",
  "meta",
  "thumbnail",
  "discountPercentage",
  "stock",
  "availabilityStatus",
  "description",
  "shippingInformation",
  "warrantyInformation",
  "returnPolicy",
].join(",");

// dummyjson can only filter by category or search text on the server, so we
// load the whole catalogue once (194 products, limit=0 means "all") and
// filter, sort and paginate in the browser.
export const fetchAllProducts = async (): Promise<ProductType[]> => {
  const { data } = await apiClient.get<ProductsType>(
    `products?limit=0&select=${LIST_FIELDS}`,
  );
  return data.products;
};

export const fetchProductsByCategory = async (
  category: string,
): Promise<ProductType[]> => {
  const { data } = await apiClient.get<ProductsType>(
    `products/category/${encodeURIComponent(category)}?limit=0`,
  );
  return data.products;
};
