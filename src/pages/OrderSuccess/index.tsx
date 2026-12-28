import { useLocation, useNavigate } from "react-router";
import EmptyState from "../../components/EmptyState";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { isPlacedOrder } from "./order.types";

const OrderSuccess = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const order = isPlacedOrder(state) ? state : null;
  useDocumentTitle(order ? "Order confirmed" : "No order found");

  if (!order)
    return (
      <EmptyState
        title="No order to show"
        message="This page appears after you place an order."
      />
    );

  return (
    <div className="bg-white shadow-xl rounded-2xl w-full max-w-2xl mx-auto my-8 lg:my-12 p-8">
      <div className="flex flex-col items-center text-center">
        <div className="w-20 h-20 flex items-center justify-center rounded-full bg-green-100">
          <svg
            className="w-10 h-10 text-green-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>

        <h1 className="text-3xl font-bold mt-4 text-gray-800">
          Payment Successful 🎉
        </h1>

        <p className="text-gray-500 mt-2">
          Thank you for your purchase. Your order has been confirmed.
        </p>
      </div>

      <div className="mt-8 border rounded-xl p-5 bg-gray-50 space-y-3">
        <div className="flex justify-between">
          <span className="text-gray-500">Order ID</span>
          <span className="font-semibold">{order.orderId}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Payment Status</span>
          <span className="text-green-600 font-semibold">Paid</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Total Amount</span>
          <span className="font-bold text-lg">${order.total.toFixed(2)}</span>
        </div>
      </div>

      <div className="mt-6">
        <h2 className="font-semibold text-lg mb-2">Shipping Address</h2>
        <div className="border rounded-xl p-4 bg-gray-50 text-gray-600 text-sm">
          {order.shipTo.map((line, index) => (
            <p key={index}>{line}</p>
          ))}
        </div>
      </div>

      <div className="mt-8 flex gap-4">

        <button
          onClick={() => navigate("/", { replace: true })}
          className="flex-1 bg-black text-white py-3 rounded-xl hover:opacity-90 transition"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default OrderSuccess;
