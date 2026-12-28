import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Navigate, useNavigate } from "react-router";
import { checkoutSchema } from "../../schema/checkout.schema";
import type { CheckoutFormData } from "../../schema/checkout.schema";
import FormField from "../../components/FormField";
import { cartSummary, useAppSelector } from "../../app/useAppSelector";
import { useAppDispatch } from "../../app/useAppDispatch";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { createOrderId } from "../../utils";
import { formatLabel } from "../../utils/productFilters";
import { clearCart } from "../Cart/cartSlice";
import type { PlacedOrder } from "../OrderSuccess/order.types";

export default function CheckoutPage() {
  useDocumentTitle("Checkout");
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { subtotal, shipping, tax, total } = useAppSelector(cartSummary);
  const cart = useAppSelector((state) => state.cart);
  // Checked once, on arrival: placing the order also empties the cart, and that
  // must lead to the thank-you page, not back to the cart.
  const [arrivedWithEmptyCart] = useState(cart.length === 0);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(checkoutSchema),
    mode: "onTouched",
  });

  if (arrivedWithEmptyCart) return <Navigate to="/cart" replace />;

  const checkoutSubmit = (data: CheckoutFormData) => {
    const order: PlacedOrder = {
      orderId: createOrderId(),
      total,
      shipTo: [
        `${data.firstname} ${data.lastname}`,
        data.address,
        data.aparname,
        `${data.city}, ${data.state} ${data.postcode}`,
      ].filter(Boolean),
    };
    // replace: Back must not return to a form for an order already placed.
    navigate("/thank-you", { state: order, replace: true });
    dispatch(clearCart());
  };

  /** Connects a FormField to the form: name, handlers and error message. */
  const field = (name: keyof CheckoutFormData) => ({
    ...register(name),
    error: errors[name]?.message,
  });

  return (
    <div className="rounded-xl bg-white shadow-sm grid grid-cols-1 lg:grid-cols-2 overflow-hidden my-8">
      {/* Left: Form */}
      <div className="p-6 lg:p-10">
        <h1 className="mb-6 text-2xl font-bold text-gray-900">Checkout</h1>

        <form
          onSubmit={handleSubmit(checkoutSubmit)}
          noValidate
          className="space-y-4"
        >
          <h2 className="text-lg font-semibold">Contact information</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              {...field("firstname")}
              label="First name"
              autoComplete="given-name"
            />
            <FormField
              {...field("lastname")}
              label="Last name"
              autoComplete="family-name"
            />
          </div>
          <FormField
            {...field("phone")}
            label="Phone number"
            type="tel"
            autoComplete="tel"
          />
          <FormField
            {...field("email")}
            label="Email address"
            type="email"
            autoComplete="email"
          />

          <h2 className="pt-4 text-lg font-semibold">Payment details</h2>
          <FormField
            {...field("cardname")}
            label="Name on card"
            autoComplete="cc-name"
          />
          <FormField
            {...field("cardno")}
            label="Card number"
            inputMode="numeric"
            autoComplete="cc-number"
            placeholder="4242 4242 4242 4242"
          />
          <div className="grid grid-cols-2 gap-4">
            <FormField
              {...field("cardexp")}
              label="Expiry date"
              autoComplete="cc-exp"
              placeholder="12/34"
            />
            <FormField
              {...field("cardcvc")}
              label="CVC"
              inputMode="numeric"
              autoComplete="cc-csc"
              placeholder="123"
              maxLength={4}
            />
          </div>

          <h2 className="pt-4 text-lg font-semibold">Shipping address</h2>
          <FormField
            {...field("address")}
            label="Street address"
            autoComplete="address-line1"
          />
          <FormField
            {...field("aparname")}
            label="Apartment, suite, etc. (optional)"
            autoComplete="address-line2"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <FormField
              {...field("city")}
              label="City"
              autoComplete="address-level2"
            />
            <FormField
              {...field("state")}
              label="State / Province"
              autoComplete="address-level1"
            />
            <FormField
              {...field("postcode")}
              label="Postal code"
              autoComplete="postal-code"
            />
          </div>

          <div className="flex justify-end pt-6">
            <button
              type="submit"
              className="rounded-md bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition"
            >
              Place order
            </button>
          </div>
        </form>
      </div>

      {/* Right: Order Summary */}
      <div className="bg-gray-50 p-6 lg:p-10 border-l border-gray-200">
        <h2 className="text-lg font-semibold mb-6">Order summary</h2>

        <div className="space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-4"
            >
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={item.thumbnail}
                  alt=""
                  className="size-12 shrink-0 rounded-md bg-gray-200 object-cover"
                />
                <div className="min-w-0">
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-gray-500">
                    {formatLabel(item.category)} · Qty {item.quantity}
                  </p>
                </div>
              </div>
              <p className="text-sm font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
            </div>
          ))}

          <div className="border-t border-gray-200 pt-4 mt-6 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>${shipping.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-semibold pt-2 border-t border-gray-200">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
