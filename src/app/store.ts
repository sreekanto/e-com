import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../pages/Cart/cartSlice";
import toastReducer from "../components/Toaster/toastSlice";
import wishlistReducer, {
  saveWishlist,
} from "../pages/Wishlist/wishlistSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    toast: toastReducer,
  },
});

// Save the wishlist whenever it changes. Doing this here (not inside the
// reducers) keeps reducers pure. Redux returns a new array only when the
// wishlist actually changed, so comparing references is enough.
let lastWishlist = store.getState().wishlist;
store.subscribe(() => {
  const { wishlist } = store.getState();
  if (wishlist !== lastWishlist) {
    lastWishlist = wishlist;
    saveWishlist(wishlist);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
