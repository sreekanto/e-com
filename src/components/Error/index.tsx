import { getErrorMessage } from "../../utils/errors";

interface ErrorStateProps {
  error: unknown;
  onRetry?: () => void;
}

// Not named "Error": that would hide JavaScript's built-in Error in this file.
export default function ErrorState({ error, onRetry }: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="my-8 rounded-xl bg-white px-6 py-16 text-center shadow-sm lg:my-12"
    >
      <h1 className="text-lg font-semibold text-gray-900">
        This page couldn't be loaded
      </h1>
      <p className="mt-1 text-sm text-gray-500">{getErrorMessage(error)}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-6 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Try again
        </button>
      )}
    </div>
  );
}
