import { useQuery } from "@tanstack/react-query";

import { NavLink, useParams } from "react-router";
import { fetchProductsByCategory } from "../../services/products";
import Product from "../../components/Products/Product";
import Loader from "../../components/Loader";
import ErrorState from "../../components/Error";
import EmptyState from "../../components/EmptyState";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { formatLabel } from "../../utils/productFilters";

const ProductCategory = () => {
  const { categoryName = "" } = useParams();
  const title = formatLabel(categoryName);
  useDocumentTitle(title);
  const {
    isLoading,
    isError,
    error,
    refetch,
    data: products = [],
  } = useQuery({
    queryKey: ["products", "category", categoryName],
    queryFn: () => fetchProductsByCategory(categoryName),
    enabled: !!categoryName,
  });
  if (isLoading) return <Loader />;
  if (isError) return <ErrorState error={error} onRetry={() => refetch()} />;
  if (products.length === 0)
    return (
      <EmptyState
        title="No products found"
        message={`We don't have a category called “${title}”.`}
      />
    );
  return (
    <section className="my-8 lg:my-12">
      <nav className="text-sm text-gray-500 mb-6">
        <ul className="flex items-center gap-2">
          <li>
            <NavLink to="/" className="hover:text-gray-800">
              Home
            </NavLink>
          </li>
          <li>/</li>
          <li className="font-medium text-gray-800">{title}</li>
        </ul>
      </nav>
      <h1 className="mb-6 text-3xl font-bold tracking-tight text-gray-900">
        {title}
      </h1>
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 xl:gap-x-8">
        {products.map((product) => (
          <Product key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductCategory;
