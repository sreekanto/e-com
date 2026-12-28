import type { ProductType } from "../../services/products.types";
import Product from "./Product";
import ProductListItem from "./ProductListItem";

interface ProductsProps {
  products: ProductType[];
  total: number;
  limit: number;
  skip: number;
  view?: "grid" | "list";
  onPageChange: (newSkip: number) => void;
  onClearFilters?: () => void;
}

const pageButtonClass =
  "w-10 h-10 flex items-center justify-center rounded-full cursor-pointer bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed";

const Products = ({
  products,
  total,
  limit,
  skip,
  view = "grid",
  onPageChange,
  onClearFilters,
}: ProductsProps) => {
  if (total === 0) {
    return (
      <div className="rounded-xl bg-white px-6 py-16 text-center shadow-sm">
        <p className="text-base font-medium text-gray-900">
          No products match your filters.
        </p>
        {onClearFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="mt-3 text-sm font-medium text-indigo-600 hover:text-indigo-500"
          >
            Clear filters
          </button>
        )}
      </div>
    );
  }

  const isFirstPage = skip <= 0;
  const isLastPage = skip + limit >= total;

  return (
    <>
      <p className="mb-4 text-sm text-gray-500">
        Showing {skip + 1}–{Math.min(skip + limit, total)} of {total}{" "}
        {total === 1 ? "product" : "products"}
      </p>
      <div
        className={
          view === "list"
            ? "space-y-4"
            : "grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-8"
        }
      >
        {products.map((product) =>
          view === "list" ? (
            <ProductListItem key={product.id} product={product} />
          ) : (
            <Product key={product.id} product={product} />
          ),
        )}
      </div>
      {!(isFirstPage && isLastPage) && (
        <div className="flex gap-2 justify-center mt-6 lg:mt-10">
          <button
            type="button"
            aria-label="Previous page"
            className={pageButtonClass}
            disabled={isFirstPage}
            onClick={() => onPageChange(Math.max(0, skip - limit))}
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next page"
            className={pageButtonClass}
            disabled={isLastPage}
            onClick={() => onPageChange(skip + limit)}
          >
            →
          </button>
        </div>
      )}
    </>
  );
};

export default Products;
