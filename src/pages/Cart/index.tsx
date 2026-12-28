import { Link, NavLink } from "react-router";
import { cartSubTotal, useAppSelector } from "../../app/useAppSelector";
import { useAppDispatch } from "../../app/useAppDispatch";
import {
  maxQuantity,
  onDecrement,
  onIncrement,
  onRemove,
} from "../Cart/cartSlice";
import EmptyState from "../../components/EmptyState";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { formatLabel } from "../../utils/productFilters";

const quantityButtonClass =
  "h-9 w-9 rounded-full text-lg hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40";

const CartPage = () => {
  useDocumentTitle("Cart");
  const cart = useAppSelector(({ cart }) => cart);
  const dispatch = useAppDispatch();
  const subTotal = useAppSelector(cartSubTotal);

  if (cart.length === 0)
    return (
      <EmptyState
        title="Your cart is empty"
        message="Add something you like and it will show up here."
      />
    );

  return (
    <div className="my-8 lg:my-12">
      <nav className="text-sm text-gray-500 mb-6">
        <ul className="flex items-center gap-2">
          <li>
            <NavLink to="/" className="hover:text-gray-800">
              Home
            </NavLink>
          </li>
          <li>/</li>
          <li className="font-medium text-gray-800">Cart</li>
        </ul>
      </nav>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
        <div className="mx-auto max-w-2xl">
          <h1 className="text-2xl font-bold text-gray-900 sm:px-6">Cart</h1>
          <ul role="list" className="divide-y divide-gray-200 sm:px-6">
            {cart.map((item) => {
              const productUrl = `/products/${item.category}/${item.id}`;
              const isAtLimit = item.quantity >= maxQuantity(item);
              return (
                <li key={item.id} className="flex py-6">
                  <Link
                    to={productUrl}
                    className="size-24 shrink-0 overflow-hidden rounded-md border border-gray-200 bg-gray-50"
                  >
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="size-full object-cover"
                    />
                  </Link>

                  <div className="ml-4 flex min-w-0 flex-1 flex-col">
                    <div className="flex justify-between gap-4 text-base font-medium text-gray-900">
                      <h2 className="min-w-0">
                        <Link to={productUrl} className="hover:underline">
                          {item.title}
                        </Link>
                      </h2>
                      <p>${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <div className="mt-1 flex justify-between gap-4 text-sm text-gray-500">
                      <p>{item.brand || formatLabel(item.category)}</p>
                      {item.quantity > 1 && <p>${item.price} each</p>}
                    </div>
                    <div className="mt-2 flex flex-1 items-center text-sm">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.title}`}
                        onClick={() => dispatch(onDecrement(item.id))}
                        disabled={item.quantity <= 1}
                        className={quantityButtonClass}
                      >
                        −
                      </button>
                      <span className="w-10 text-center font-semibold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.title}`}
                        onClick={() => dispatch(onIncrement(item.id))}
                        disabled={isAtLimit}
                        className={quantityButtonClass}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        onClick={() => dispatch(onRemove(item.id))}
                        className="ms-auto font-medium text-indigo-600 hover:text-indigo-500"
                      >
                        Remove
                      </button>
                    </div>
                    {isAtLimit && (
                      <p className="mt-1 text-xs text-amber-700">
                        That's all we have in stock ({item.stock}).
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="border-t border-gray-200 py-6 sm:px-6">
            <div className="flex justify-between text-base font-medium text-gray-900">
              <p>Subtotal</p>
              <p>${subTotal}</p>
            </div>
            <p className="mt-0.5 text-sm text-gray-500">
              Shipping and taxes calculated at checkout.
            </p>
            <Link
              to="/checkout"
              className="mt-6 flex w-full items-center justify-center rounded-md bg-indigo-600 px-6 py-3 text-base font-medium text-white shadow-xs hover:bg-indigo-700"
            >
              Checkout
            </Link>
            <p className="mt-6 text-center text-sm text-gray-500">
              or{" "}
              <Link
                to="/"
                className="font-medium text-indigo-600 hover:text-indigo-500"
              >
                Continue Shopping <span aria-hidden="true">&rarr;</span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
