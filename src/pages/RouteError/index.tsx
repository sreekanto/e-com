import ErrorState from "../../components/Error";

// The technical details are already in the console: React Router logs them.
const error = new Error(
  "Something went wrong while opening this page. Check your connection and try again.",
);

/** Shown when a page crashes or its code can't be downloaded. */
const RouteError = () => (
  <ErrorState error={error} onRetry={() => window.location.reload()} />
);

export default RouteError;
