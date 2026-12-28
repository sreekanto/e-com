import { Link, NavLink } from "react-router";
import { IoHeartOutline } from "react-icons/io5";
import { useAddToCart } from "../../hooks/useAddToCart";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { showToast } from "../../components/Toaster/toastSlice";
import { useAppDispatch } from "../../app/useAppDispatch";
import { useAppSelector } from "../../app/useAppSelector";
import {
  clearWishlist,
  removeFromWishlist,
  selectWishlist,
} from "./wishlistSlice";
import type { ProductType } from "../../services/products.types";

const WishlistPage = () => {
  useDocumentTitle("Wishlist");
  const dispatch = useAppDispatch();
  const addToCart = useAddToCart();
  const items = useAppSelector(selectWishlist);

  // If the cart already holds all the stock, the item stays in the wishlist.
  const moveToCart = (product: ProductType) => {
    const wasAdded = addToCart(product);
    if (wasAdded) dispatch(removeFromWishlist(product.id));
    return wasAdded;
  };

  // Out-of-stock items can't go to the cart, so they stay in the wishlist.
  const inStockItems = items.filter((product) => product.stock !== 0);
  const moveAllToCart = () => {
    const moved = inStockItems.filter(moveToCart).length;
    if (moved > 0)
      dispatch(
        showToast(`${moved} ${moved === 1 ? "item" : "items"} moved to cart`),
      );
  };

  return (
    <div className="my-8 lg:my-12">
      <nav className="mb-6 text-sm text-gray-500">
        <ul className="flex items-center gap-2">
          <li>
            <NavLink to="/" className="hover:text-gray-800">
              Home
            </NavLink>
          </li>
          <li>/</li>
          <li className="font-medium text-gray-800">Wishlist</li>
        </ul>
      </nav>

      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Wishlist
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {items.length} {items.length === 1 ? "item" : "items"} saved
          </p>
        </div>
        {items.length > 0 && (
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => dispatch(clearWishlist())}
              className="text-sm font-medium text-gray-500 hover:text-gray-800"
            >
              Clear wishlist
            </button>
            <button
              type="button"
              onClick={moveAllToCart}
              disabled={inStockItems.length === 0}
              className="rounded-full bg-gray-900 px-5 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
            >
              Move all to cart
            </button>
          </div>
        )}
      </div>

      {items.length === 0 ? (
        <div className="rounded-xl bg-white px-6 py-16 text-center shadow-sm ring-1 ring-gray-100">
          <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-rose-50">
            <IoHeartOutline className="size-7 text-rose-500" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-gray-900">
            Your wishlist is empty
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Tap the heart on any product to save it for later.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Browse products
          </Link>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((product) => (
            <li
              key={product.id}
              className="flex flex-col overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-gray-100"
            >
              <Link
                to={`/products/${product.category}/${product.id}`}
                className="block bg-gray-100"
              >
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition duration-300 hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-4">
                <p className="text-xs uppercase tracking-wide text-gray-400">
                  {product.brand || product.category.replace(/-/g, " ")}
                </p>
                <Link
                  to={`/products/${product.category}/${product.id}`}
                  className="mt-1 line-clamp-1 text-sm font-medium text-gray-900 hover:underline"
                >
                  {product.title}
                </Link>
                <p className="mt-1 text-sm font-semibold text-gray-900">
                  ${product.price}
                </p>
                {product.stock === 0 && (
                  <p className="mt-1 text-xs font-medium text-red-600">
                    Out of stock
                  </p>
                )}
                <div className="mt-auto flex gap-2 pt-4">
                  <button
                    type="button"
                    onClick={() => moveToCart(product)}
                    disabled={product.stock === 0}
                    className="flex-1 rounded-full bg-gray-900 px-3 py-2 text-xs font-medium text-white hover:bg-gray-800 disabled:cursor-not-allowed disabled:bg-gray-300"
                  >
                    Move to cart
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch(removeFromWishlist(product.id))}
                    className="rounded-full border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default WishlistPage;
