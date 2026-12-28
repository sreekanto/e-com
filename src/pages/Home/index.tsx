import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Products, Sidebar } from "../../components";
import { fetchAllProducts } from "../../services/products";
import { useProductFilters } from "../../hooks/useProductFilters";
import {
  filterProducts,
  formatLabel,
  getBrandOptions,
  getCategoryOptions,
  sortProducts,
} from "../../utils/productFilters";
import ActiveFilters from "../../components/ActiveFilters";
import SortMenu from "../../components/SortMenu";
import Loader from "../../components/Loader";
import ErrorState from "../../components/Error";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const HomePage = () => {
  const [isFiltersOpen, setIsFiltersOpen] = useState(false);
  const { filters, setFilters, clearFilters, activeFilterCount } =
    useProductFilters();

  const heading = filters.category
    ? formatLabel(filters.category)
    : "New Arrivals";
  useDocumentTitle(filters.category ? heading : "Online store");

  const { isLoading, isError, error, refetch, data: allProducts = [] } = useQuery({
    queryKey: ["products", "list", "all"],
    queryFn: fetchAllProducts,
    staleTime: 5 * 60 * 1000, // the catalogue rarely changes; refetch at most every 5 min
  });

  if (isLoading) return <Loader />;
  if (isError) return <ErrorState error={error} onRetry={() => refetch()} />;

  // 194 products at most, so filtering on every render is cheap: no useMemo needed.
  const results = sortProducts(
    filterProducts(allProducts, filters),
    filters.sortBy,
    filters.order,
  );
  const total = results.length;
  const { limit } = filters;
  // If the URL points past the last page (e.g. an old link), show the last page.
  const skip =
    filters.skip < total
      ? filters.skip
      : Math.max(0, Math.floor((total - 1) / limit) * limit);
  const pageItems = results.slice(skip, skip + limit);
  const categoryOptions = getCategoryOptions(allProducts);
  const brandOptions = getBrandOptions(allProducts, filters.category);

  const isListView = filters.view === "list";
  const closeFilters = () => {
    setIsFiltersOpen(false);
    window.scrollTo({ top: 0 });
  };

  return (
    <main className="w-full">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-3 border-b border-gray-200 pt-8 lg:pt-12 pb-6">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">
          {heading}
        </h1>

        <div className="ml-auto flex items-center">
          <SortMenu
            sortBy={filters.sortBy}
            order={filters.order}
            onChange={(sortBy, order) => setFilters({ sortBy, order })}
          />

          <button
            type="button"
            onClick={() =>
              setFilters(
                { view: isListView ? null : "list" },
                { resetPage: false },
              )
            }
            title={isListView ? "View grid" : "View list"}
            className="-m-2 ml-5 p-2 text-gray-400 hover:text-gray-500 sm:ml-7"
          >
            <span className="sr-only">
              {isListView ? "View grid" : "View list"}
            </span>
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
              className="size-5"
            >
              <path
                d={
                  isListView
                    ? "M4.25 2A2.25 2.25 0 0 0 2 4.25v2.5A2.25 2.25 0 0 0 4.25 9h2.5A2.25 2.25 0 0 0 9 6.75v-2.5A2.25 2.25 0 0 0 6.75 2h-2.5Zm0 9A2.25 2.25 0 0 0 2 13.25v2.5A2.25 2.25 0 0 0 4.25 18h2.5A2.25 2.25 0 0 0 9 15.75v-2.5A2.25 2.25 0 0 0 6.75 11h-2.5Zm9-9A2.25 2.25 0 0 0 11 4.25v2.5A2.25 2.25 0 0 0 13.25 9h2.5A2.25 2.25 0 0 0 18 6.75v-2.5A2.25 2.25 0 0 0 15.75 2h-2.5Zm0 9A2.25 2.25 0 0 0 11 13.25v2.5A2.25 2.25 0 0 0 13.25 18h2.5A2.25 2.25 0 0 0 18 15.75v-2.5A2.25 2.25 0 0 0 15.75 11h-2.5Z"
                    : "M2 4.75A.75.75 0 0 1 2.75 4h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 4.75Zm0 5A.75.75 0 0 1 2.75 9h14.5a.75.75 0 0 1 0 1.5H2.75A.75.75 0 0 1 2 9.75Zm0 5a.75.75 0 0 1 .75-.75h14.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1-.75-.75Z"
                }
                clipRule="evenodd"
                fillRule="evenodd"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setIsFiltersOpen((open) => !open)}
            aria-expanded={isFiltersOpen}
            className="relative -m-2 ml-4 p-2 text-gray-400 hover:text-gray-500 sm:ml-6 lg:hidden"
          >
            <span className="sr-only">Filters</span>
            <svg
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
              className="size-5"
            >
              <path
                d="M2.628 1.601C5.028 1.206 7.49 1 10 1s4.973.206 7.372.601a.75.75 0 0 1 .628.74v2.288a2.25 2.25 0 0 1-.659 1.59l-4.682 4.683a2.25 2.25 0 0 0-.659 1.59v3.037c0 .684-.31 1.33-.844 1.757l-1.937 1.55A.75.75 0 0 1 8 18.25v-5.757a2.25 2.25 0 0 0-.659-1.591L2.659 6.22A2.25 2.25 0 0 1 2 4.629V2.34a.75.75 0 0 1 .628-.74Z"
                clipRule="evenodd"
                fillRule="evenodd"
              />
            </svg>
            {activeFilterCount > 0 && (
              <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] text-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>
      </div>

      <section aria-labelledby="products-heading" className="pt-8 pb-12">
        <h2 id="products-heading" className="sr-only">
          Products
        </h2>
        <div className="grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-4">
          <Sidebar
            filters={filters}
            categoryOptions={categoryOptions}
            brandOptions={brandOptions}
            activeFilterCount={activeFilterCount}
            resultCount={total}
            onChange={setFilters}
            onClear={clearFilters}
            onClose={closeFilters}
            className={`${isFiltersOpen ? "block" : "hidden"} lg:block`}
          />

          <div className="lg:col-span-3">
            <ActiveFilters
              filters={filters}
              onChange={setFilters}
              onClear={clearFilters}
            />
            <Products
              products={pageItems}
              total={total}
              limit={limit}
              skip={skip}
              view={filters.view}
              onPageChange={(newSkip) =>
                setFilters({ skip: String(newSkip) }, { resetPage: false })
              }
              onClearFilters={activeFilterCount > 0 ? clearFilters : undefined}
            />
          </div>
        </div>
      </section>
    </main>
  );
};

export default HomePage;
