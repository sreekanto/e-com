import { apiClient } from "./api";
import type { ProductType } from "./products.types";

export const fetchProduct = async (productId: string): Promise<ProductType> => {
  const { data } = await apiClient.get<ProductType>(
    `products/${encodeURIComponent(productId)}`,
  );
  return data;
};
