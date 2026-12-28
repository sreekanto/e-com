import { createBrowserRouter } from "react-router";
import type { ComponentType } from "react";
import MainLayout from "../layouts/MainLayout";
import Loader from "../components/Loader";
import HomePage from "../pages/Home";
import NotFound from "../pages/NotFound";
import OrderSuccess from "../pages/OrderSuccess";
import RouteError from "../pages/RouteError";
import CategoryRedirect from "../pages/CategoryRedirect";

/**
 * Puts a page in its own file that is downloaded on the first visit. The
 * import() must be written out per page, so Vite can see what to split.
 */
const lazyPage =
  (load: () => Promise<{ default: ComponentType }>) => async () => ({
    Component: (await load()).default,
  });

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    // Shown when the app is opened directly on a page that is still downloading.
    HydrateFallback: Loader,
    children: [
      {
        // Inside the layout, so the header stays usable when a page fails.
        errorElement: <RouteError />,
        children: [
          // Home is the usual first page, so it stays in the main bundle.
          { index: true, element: <HomePage /> },
          {
            path: "products/category/:categoryName",
            element: <CategoryRedirect />,
          },
          {
            path: "products/:categoryName",
            lazy: lazyPage(() => import("../pages/ProductCategory")),
          },
          {
            path: "products/:categoryName/:productId",
            lazy: lazyPage(() => import("../pages/ProductDetails")),
          },
          {
            path: "cart",
            lazy: lazyPage(() => import("../pages/Cart")),
          },
          {
            path: "wishlist",
            lazy: lazyPage(() => import("../pages/Wishlist")),
          },
          {
            path: "checkout",
            lazy: lazyPage(() => import("../pages/Checkout")),
          },
          // Not lazy: nothing should be able to fail to load right after paying.
          { path: "thank-you", element: <OrderSuccess /> },
          { path: "*", element: <NotFound /> },
        ],
      },
    ],
  },
]);
