import type { ProductType } from "../../services/products.types";

import { Link } from "react-router";
import { CiShoppingCart } from "react-icons/ci";

import { useAddToCart } from "../../hooks/useAddToCart";
import { formatLabel } from "../../utils/productFilters";
import WishlistButton from "../WishlistButton";

const Product = ({ product }: { product: ProductType }) => {
  const addToCart = useAddToCart();
  const isOutOfStock = product.stock === 0;

  return (
    <div className="group relative">
      {/* Covers the whole card so any click opens the product. Buttons sit above it (z-10). */}
      <Link
        to={`/products/${product.category}/${product.id}`}
        className="absolute inset-0 z-[1]"
        aria-label={product.title}
      />

      <div className="relative overflow-hidden rounded-md">
        {isOutOfStock ? (
          <div className="absolute left-3 top-3 z-10 rounded-full bg-gray-900/80 px-2.5 py-1 text-[11px] font-semibold text-white">
            Out of stock
          </div>
        ) : (
          product.discountPercentage >= 1 && (
            <div className="absolute left-3 top-3 z-10 inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
              -{Math.round(product.discountPercentage)}%
            </div>
          )
        )}

        <WishlistButton
          product={product}
          className="absolute right-3 top-3 z-10"
        />

        {/* Slides in on hover only where hover exists; always visible on touch screens. */}
        {!isOutOfStock && (
          <button
            onClick={() => addToCart(product)}
            type="button"
            aria-label={`Add ${product.title} to cart`}
            title="Add to cart"
            className="absolute bottom-3 right-3 z-10 flex size-9 items-center justify-center rounded-full bg-gray-900 text-white shadow-sm transition duration-200 hover:bg-gray-700 focus-visible:translate-y-0 group-hover:translate-y-0 [@media(hover:hover)]:translate-y-14"
          >
            <CiShoppingCart className="size-5" />
          </button>
        )}

        <img
          src={product.thumbnail}
          alt={product.title}
          loading="lazy"
          className="aspect-square w-full bg-gray-200 object-cover transition duration-300 group-hover:scale-105 lg:aspect-auto lg:h-80"
        />
      </div>

      <div className="mt-4 flex justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-gray-900">
            {product.title}
          </h3>
          <p className="mt-1 flex items-center gap-2 text-sm text-gray-500">
            <span className="truncate">
              {product.brand || formatLabel(product.category)}
            </span>
            {product.rating !== undefined && (
              <span className="shrink-0 text-xs">
                <span className="text-amber-400">★</span>{" "}
                {product.rating.toFixed(1)}
              </span>
            )}
          </p>
        </div>
        <p className="text-sm font-semibold text-gray-900">${product.price}</p>
      </div>
    </div>
  );
};

export default Product;
