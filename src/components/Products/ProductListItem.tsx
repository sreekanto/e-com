import { Link } from "react-router";
import type { ProductType } from "../../services/products.types";
import { useAddToCart } from "../../hooks/useAddToCart";
import { formatLabel } from "../../utils/productFilters";
import Stars from "../Stars";
import WishlistButton from "../WishlistButton";

const stockColor = (stock: number) => {
  if (stock === 0) return "text-red-700";
  return stock < 10 ? "text-amber-700" : "text-emerald-700";
};

/** One full-width row of the list view, with more details than a grid card. */
const ProductListItem = ({ product }: { product: ProductType }) => {
  const addToCart = useAddToCart();
  const isOutOfStock = product.stock === 0;

  return (
    <article className="group relative flex gap-4 rounded-xl bg-white p-3 shadow-sm ring-1 ring-gray-100 transition-shadow hover:shadow-md sm:gap-6 sm:p-4">
      {/* Covers the whole row so any click opens the product. Buttons sit above it (z-10). */}
      <Link
        to={`/products/${product.category}/${product.id}`}
        className="absolute inset-0 z-[1]"
        aria-label={product.title}
      />

      <div className="relative w-28 shrink-0 self-start overflow-hidden rounded-lg bg-gray-100 sm:w-48">
        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="aspect-square w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <WishlistButton
          product={product}
          className="absolute top-2 right-2 z-10"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-3 md:flex-row md:gap-6">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-gray-500">
            {[product.brand, formatLabel(product.category)]
              .filter(Boolean)
              .join(" · ")}
          </p>
          <h3 className="mt-0.5 font-semibold text-gray-900">
            {product.title}
          </h3>
          <p className="mt-1 flex items-center gap-2 text-sm text-gray-600">
            <Stars rating={product.rating} />
            {product.rating.toFixed(1)}
          </p>
          <p className="mt-2 line-clamp-2 text-sm text-gray-600">
            {product.description}
          </p>
          <ul className="mt-3 hidden flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500 sm:flex">
            <li>{product.shippingInformation}</li>
            <li>{product.warrantyInformation}</li>
            <li>{product.returnPolicy}</li>
          </ul>
        </div>

        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 md:w-36 md:flex-col md:items-end md:justify-start">
          <div className="md:text-right">
            <p className="text-lg font-semibold text-gray-900">
              ${product.price}
            </p>
            {product.discountPercentage >= 1 && (
              <p className="text-xs font-medium text-emerald-700">
                Save {Math.round(product.discountPercentage)}%
              </p>
            )}
            <p className={`mt-1 text-xs font-medium ${stockColor(product.stock)}`}>
              {isOutOfStock
                ? "Out of stock"
                : `${product.availabilityStatus} · ${product.stock}`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => addToCart(product)}
            disabled={isOutOfStock}
            aria-label={`Add ${product.title} to cart`}
            className="relative z-10 rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 disabled:cursor-not-allowed disabled:bg-gray-300 md:mt-auto md:w-full"
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductListItem;
