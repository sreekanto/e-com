import { Outlet, ScrollRestoration, useNavigation } from "react-router";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Toaster from "../components/Toaster";

const MainLayout = () => {
  // "loading" while the next page's code downloads; the old page stays visible.
  const isNavigating = useNavigation().state === "loading";

  return (
    <>
      {isNavigating && (
        <div
          role="progressbar"
          aria-label="Loading page"
          className="fixed inset-x-0 top-0 z-50 h-1 animate-pulse bg-indigo-600"
        />
      )}
      {/* Full-height column: keeps the footer at the bottom on short pages. */}
      <div className="flex min-h-screen flex-col">
        <Header />
        <div className="flex-1">
          <div className="container">
            <Outlet />
          </div>
        </div>
        <Footer />
      </div>
      <Toaster />
      {/* New pages open at the top; Back returns to the old scroll position. */}
      <ScrollRestoration />
    </>
  );
};

export default MainLayout;
