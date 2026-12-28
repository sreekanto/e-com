import { useEffect } from "react";
import { useAppDispatch } from "../../app/useAppDispatch";
import { useAppSelector } from "../../app/useAppSelector";
import { hideToast } from "./toastSlice";

const VISIBLE_MS = 2500;

const Toaster = () => {
  const dispatch = useAppDispatch();
  const { id, message } = useAppSelector((state) => state.toast);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => dispatch(hideToast()), VISIBLE_MS);
    return () => clearTimeout(timer);
  }, [id, message, dispatch]);

  // The live region is always rendered, so screen readers announce new text.
  return (
    <div
      role="status"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex justify-center px-4"
    >
      {message && (
        <p className="rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-white shadow-lg">
          {message}
        </p>
      )}
    </div>
  );
};

export default Toaster;
