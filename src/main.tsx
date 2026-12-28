import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { store } from "./app/store.ts";
import { isClientError } from "./utils/errors.ts";
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // A 404 stays a 404, so show it right away; retry only other failures.
      retry: (failureCount, error) => !isClientError(error) && failureCount < 2,
    },
  },
});
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);
