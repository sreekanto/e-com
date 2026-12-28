import { useStore } from "react-redux";
import type { RootState } from "../app/store";
import { addToCart, maxQuantity } from "../pages/Cart/cartSlice";
import { showToast } from "../components/Toaster/toastSlice";
import type { ProductType } from "../services/products.types";

/**
 * Adds one unit to the cart and tells the user what happened. Returns false
 * when nothing was added because of the stock limit.
 */
export function useAddToCart() {
  // Reads the cart only on click, so product cards don't re-render when it changes.
  const store = useStore<RootState>();

  return (product: ProductType): boolean => {
    const inCart =
      store.getState().cart.find((i) => i.id === product.id)?.quantity ?? 0;
    const max = maxQuantity(product);

    if (inCart >= max) {
      store.dispatch(
        showToast(
          max <= 0
            ? `${product.title} is out of stock`
            : `All ${max} in stock are already in your cart`,
        ),
      );
      return false;
    }
    store.dispatch(addToCart(product));
    store.dispatch(showToast(`${product.title} added to cart`));
    return true;
  };
}
