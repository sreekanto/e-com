import { useSelector } from "react-redux";
import type { TypedUseSelectorHook } from "react-redux";
import type { RootState } from "./store";
import { createSelector } from "@reduxjs/toolkit";

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const selectCartItems = (state: RootState) => state.cart;
export const cartSubTotal = createSelector([selectCartItems], (cart) =>
  cart.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2),
);
export const cartShippingCost = createSelector(
  [cartSubTotal],
  (subtotal) => Number(subtotal) * 0.10
);
export const cartTaxCost = createSelector(
  [cartSubTotal],
  (subtotal) => Number(subtotal) * 0.18
);
export const cartTotalCost = createSelector(
  [cartSubTotal, cartShippingCost, cartTaxCost],
  (subtotal, shipping, taxes) => Number(subtotal) + Number(shipping) + Number(taxes)
);
export const cartSummary = createSelector(
  [cartSubTotal, cartShippingCost, cartTaxCost, cartTotalCost],
  (subtotal, shipping, tax, total) => ({
    subtotal,
    shipping,
    tax,
    total,
  })
);