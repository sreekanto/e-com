import { Link } from "react-router";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import type { ProductType } from "../../../services/products.types";

// Looping shows up to 3 slides at once and needs spare slides to wrap around.
const MIN_SLIDES_TO_LOOP = 6;

const ProductsRelated = ({ products }: { products: ProductType[] }) => {
  if (products.length === 0) return null;
  const canLoop = products.length >= MIN_SLIDES_TO_LOOP;

  return (
    <section className="mt-10 border-t border-gray-100 pt-6">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-lg font-semibold text-gray-900">
          Related products
        </h2>
        <p className="text-sm text-gray-500">From the same category</p>
      </div>
      <Swiper
        modules={[Autoplay]}
        speed={canLoop ? 12000 : 300}
        autoplay={canLoop ? { delay: 0, disableOnInteraction: false } : false}
        loop={canLoop}
        spaceBetween={16}
        slidesPerView={1.15}
        breakpoints={{ 640: { slidesPerView: 2 }, 1024: { slidesPerView: 3 } }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id}>
            <Link
              to={`/products/${product.category}/${product.id}`}
              className="group flex gap-4 rounded-2xl border border-gray-100 bg-white p-4 transition-shadow hover:shadow-md"
            >
              <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl bg-gray-50">
                <img
                  src={product.thumbnail}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex min-w-0 flex-1 flex-col justify-between">
                <div>
                  {product.brand && (
                    <p className="mb-1 truncate text-xs tracking-[0.16em] text-gray-400 uppercase">
                      {product.brand}
                    </p>
                  )}
                  <h3 className="mb-1 line-clamp-1 text-sm font-medium text-gray-900">
                    {product.title}
                  </h3>
                  <p className="mb-2 line-clamp-2 text-xs text-gray-500">
                    {product.description}
                  </p>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <p className="font-semibold text-gray-900">
                      ${product.price}
                    </p>
                    {product.discountPercentage >= 1 && (
                      <p className="font-medium text-emerald-600">
                        -{Math.round(product.discountPercentage)}%
                      </p>
                    )}
                  </div>
                  <div className="text-right text-gray-400">
                    <p>
                      <span className="text-[13px] text-amber-500">★</span>{" "}
                      {product.rating}
                    </p>
                    <p className="text-[11px]">Stock: {product.stock}</p>
                  </div>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default ProductsRelated;
