import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../../app/store";
import type { ProductType } from "../../services/products.types";

const STORAGE_KEY = "wishlist";

const isSavedProduct = (value: unknown): value is ProductType => {
  const item = value as Partial<ProductType> | null;
  return (
    typeof item === "object" &&
    item !== null &&
    typeof item.id === "number" &&
    typeof item.title === "string" &&
    typeof item.price === "number" &&
    typeof item.category === "string"
  );
};

const loadWishlist = (): ProductType[] => {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    // Saved data can be damaged or from an old version: keep only usable items.
    return Array.isArray(data) ? data.filter(isSavedProduct) : [];
  } catch {
    return [];
  }
};

/** Called from store.subscribe, so the reducers below stay pure. */
export const saveWishlist = (items: ProductType[]) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage full or blocked (e.g. private mode): the wishlist still works for this visit.
  }
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: loadWishlist,
  reducers: {
    /** Adds the product, or removes it if it is already saved. */
    toggleWishlist: (state, action: PayloadAction<ProductType>) => {
      const index = state.findIndex((p) => p.id === action.payload.id);
      if (index >= 0) {
        state.splice(index, 1);
      } else {
        state.push(action.payload);
      }
    },
    removeFromWishlist: (state, action: PayloadAction<number>) =>
      state.filter((p) => p.id !== action.payload),
    clearWishlist: () => [],
  },
});

export const { toggleWishlist, removeFromWishlist, clearWishlist } =
  wishlistSlice.actions;

export const selectWishlist = (state: RootState) => state.wishlist;
export const selectIsWishlisted = (id: number) => (state: RootState) =>
  state.wishlist.some((p) => p.id === id);

export default wishlistSlice.reducer;
