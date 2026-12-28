import { useQuery } from "@tanstack/react-query";
import { NavLink, useParams } from "react-router";
import { fetchProduct } from "../../services/product";
import { fetchProductsByCategory } from "../../services/products";
import { useAddToCart } from "../../hooks/useAddToCart";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";
import { isClientError } from "../../utils/errors";
import { formatLabel } from "../../utils/productFilters";
import EmptyState from "../../components/EmptyState";
import ErrorState from "../../components/Error";
import Stars from "../../components/Stars";
import ProductDetailThumbSlider from "../../components/Products/ProductDetailThumbSlider";
import Loader from "../../components/Loader";
import ProductReviews from "../../components/Products/ProductReviews";
import ProductsRelated from "../../components/Products/ProductsRelated";
import WishlistButton from "../../components/WishlistButton";

const ProductDetails = () => {
  const { productId } = useParams();
  const addToCart = useAddToCart();
  const {
    isLoading: isLoadingProduct,
    isError: isErrorProduct,
    error: productError,
    refetch: refetchProduct,
    data: product,
  } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => fetchProduct(productId!),
    enabled: !!productId,
  });
  const category = product?.category;
  // Optional extra: the page doesn't wait for it, and hides it if it fails.
  const { data: categoryProducts = [] } = useQuery({
    queryKey: ["products", "category", category],
    queryFn: () => fetchProductsByCategory(category!),
    enabled: Boolean(category),
  });
  useDocumentTitle(isErrorProduct ? "Product not found" : product?.title);

  if (isErrorProduct)
    return isClientError(productError) ? (
      <EmptyState
        title="Product not found"
        message="This product doesn't exist or is no longer sold."
      />
    ) : (
      <ErrorState error={productError} onRetry={() => refetchProduct()} />
    );
  if (isLoadingProduct || !product) return <Loader />;

  const relatedProducts = categoryProducts.filter((p) => p.id !== product.id);
  const reviewCount = product.reviews?.length ?? 0;
  const isOutOfStock = product.stock === 0;
  return (
    <>
      <div className="my-8 lg:my-12">
        <nav className="text-sm text-gray-500 mb-6">
          <ul className="flex flex-wrap items-center gap-2">
            <li>
              <NavLink to={"/"} className="hover:text-gray-800">
                Home
              </NavLink>
            </li>
            <li>/</li>
            <li>
              <NavLink
                to={`/products/${product?.category}`}
                className="hover:text-gray-800"
              >
                {formatLabel(product.category)}
              </NavLink>
            </li>
            <li>/</li>
            <li className="text-gray-800 font-medium">{product?.title}</li>
          </ul>
        </nav>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ProductDetailThumbSlider key={product.id} product={product} />

            <div className="flex flex-col gap-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-1">
                  {product?.brand}
                </p>
                <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">
                  {product?.title}
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Stars rating={product.rating} />
                  <span className="ml-1 font-medium text-gray-900">
                    {product.rating}
                  </span>
                  <span className="text-gray-500">
                    ({reviewCount} {reviewCount === 1 ? "review" : "reviews"})
                  </span>
                </div>
                <div className="h-4 w-px bg-gray-200 hidden sm:block"></div>
                <div>
                  <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${isOutOfStock ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-700"}`}>
                    {product?.availabilityStatus} · {product?.stock}
                  </span>
                </div>
              </div>

              <div className="flex items-end gap-3">
                <div>
                  <p className="text-3xl font-semibold text-gray-900">
                    ${product?.price}
                  </p>
                  <p className="text-sm text-emerald-600 font-medium">
                    Save {product?.discountPercentage}% today
                  </p>
                </div>
                <div className="ml-auto text-right text-xs text-gray-500 hidden">
                  Minimum order:{" "}
                  <span className="font-medium text-gray-800">48 pcs</span>
                </div>
              </div>

              <div className="text-sm text-gray-700 leading-relaxed">
                <p>{product?.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs md:text-sm">
                <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
                  <p className="font-medium text-gray-800 mb-1">Shipping</p>
                  <p className="text-gray-600">
                    {product?.shippingInformation}
                  </p>
                </div>
                <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
                  <p className="font-medium text-gray-800 mb-1">Warranty</p>
                  <p className="text-gray-600">
                    {product?.warrantyInformation}
                  </p>
                </div>
                <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
                  <p className="font-medium text-gray-800 mb-1">
                    Return Policy
                  </p>
                  <p className="text-gray-600">{product?.returnPolicy}</p>
                </div>
                <div className="rounded-xl border border-gray-100 bg-gray-50 px-4 py-3">
                  <p className="font-medium text-gray-800 mb-1">Barcode</p>
                  <p className="text-gray-600 break-all">
                    {product?.meta?.barcode}
                  </p>
                </div>
              </div>

              <div className="border border-gray-100 rounded-xl p-4 bg-white">
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-[0.2em] mb-2">
                  Product details
                </p>
                <div className="grid grid-cols-2 gap-3 text-xs md:text-sm">
                  <div>
                    <p className="text-gray-500">Weight</p>
                    <p className="font-medium text-gray-800">
                      {product?.weight}
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-500">Dimensions (W × H × D)</p>
                    <p className="font-medium text-gray-800">
                      {product?.dimensions?.width} ×{" "}
                      {product?.dimensions?.height} ×{" "}
                      {product?.dimensions?.depth} cm
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap justify-between items-center gap-3">
                <div className="flex flex-wrap gap-2">
                 {product?.category &&  <span className="inline-flex items-center rounded-full bg-pink-50 px-3 py-1 capitalize text-xs font-medium text-pink-700">
                    {product?.category.replaceAll("-", " ")}
                  </span>}
                 {product?.brand &&  <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 capitalize text-xs font-medium text-gray-700">
                    {product?.brand.replaceAll("-", " ")}
                  </span>}
                </div>
                <span className="text-xs text-gray-500">
                  SKU: {product?.sku}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                <WishlistButton product={product} variant="full" />
                <button type="button" disabled={isOutOfStock} onClick={() => addToCart(product)} className="disabled:cursor-not-allowed disabled:bg-gray-300 disabled:hover:bg-gray-300 w-full flex items-center justify-center rounded-full bg-gray-900 px-6 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-gray-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gray-900">
                  {isOutOfStock ? "Out of stock" : "Add to cart"}
                </button>
              </div>
            </div>
          </div>
          <ProductReviews reviews={product?.reviews} />
          <ProductsRelated products={relatedProducts} />
        </div>
      </div>
    </>
  );
};

export default ProductDetails;
