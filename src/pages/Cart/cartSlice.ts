import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartItemType } from "../../services/products.types";

type WithStock = { stock?: number };

/** Most units of a product that can be bought. Unknown stock means no limit. */
export const maxQuantity = ({ stock }: WithStock) => stock ?? Infinity;

const isCartItem = (value: unknown): value is CartItemType => {
  const item = value as Partial<CartItemType> | null;
  return (
    typeof item === "object" &&
    item !== null &&
    typeof item.id === "number" &&
    typeof item.title === "string" &&
    typeof item.price === "number" &&
    typeof item.quantity === "number" &&
    item.quantity > 0
  );
};

// localStorage can hold anything (old versions of the app, manual edits), so
// keep only valid items and never more than what is in stock.
const loadCart = (): CartItemType[] => {
  try {
    const data: unknown = JSON.parse(localStorage.getItem("cart") ?? "[]");
    if (!Array.isArray(data)) return [];
    return data
      .filter(isCartItem)
      .map((item) => ({
        ...item,
        quantity: Math.min(item.quantity, maxQuantity(item)),
      }))
      .filter((item) => item.quantity > 0);
  } catch (error) {
    console.error("Could not read the saved cart", error);
    return [];
  }
};
const saveCart = (state: CartItemType[]) => {
  const str = JSON.stringify(state);
  localStorage.setItem("cart", str);
};
const initialState: CartItemType[] = loadCart();
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (
      state,
      action: PayloadAction<Omit<CartItemType, "quantity">>,
    ) => {
      const item = state.find((item) => item.id === action.payload.id);
      if ((item?.quantity ?? 0) >= maxQuantity(action.payload)) return;

      if (item) {
        item.quantity++;
      } else {
        state.push({ ...action.payload, quantity: 1 });
      }
      saveCart(state);
    },
    onIncrement: (state, action: PayloadAction<number>) => {
      const item = state.find((i) => i.id === action.payload);
      if (item && item.quantity < maxQuantity(item)) {
        item.quantity++;
      }
      saveCart(state);
    },
    onDecrement: (state, action: PayloadAction<number>) => {
      const item = state.find((i) => i.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity--;
      }
      saveCart(state);
    },
    onRemove: (state, action: PayloadAction<number>) => {
      const items = state.filter((i) => i.id !== action.payload);
      saveCart(items);
      return items;
    },
    clearCart: () => {
      saveCart([]);
      return [];
    },
  },
});
export const { addToCart, onIncrement, onDecrement, onRemove, clearCart } =
  cartSlice.actions;
export default cartSlice.reducer;
