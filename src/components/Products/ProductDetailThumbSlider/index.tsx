import { useState } from "react";
import { Navigation, Thumbs } from "swiper/modules";
import type { ProductType } from "../../../services/products.types";
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/navigation";

const ProductDetailThumbSlider = ({ product }: { product: ProductType }) => {
  const [thumbsSlider, setThumbsSlider] = useState<SwiperType | null>(null);
  const { images } = product;
  
  return (
    <>
      {/* min-w-0 lets the grid cell shrink; without it the slider grows forever on phones. */}
      <div className="w-full min-w-0">
        <Swiper
          modules={[Navigation, Thumbs]}
          navigation
          thumbs={{
            swiper:
              thumbsSlider && !thumbsSlider.destroyed ? thumbsSlider : null,
          }}
          spaceBetween={40}
        >
          {images?.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="aspect-[4/4] bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center">
                <img
                  src={item}
                  // src={`https://dummyimage.com/280x380/400/fff&text=${product?.brand}`}
                  alt={product.title}
                  className="h-full w-full object-contain"
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {images && images.length > 1 && (
          <div className="w-full mt-4">
            <Swiper
              onSwiper={setThumbsSlider}
              modules={[Thumbs]}
              watchSlidesProgress
              spaceBetween={12}
              slidesPerView={4}
            >
              {images?.map((item, index) => (
                <SwiperSlide key={index}>
                  <div className="aspect-[5/4] bg-gray-100 rounded-xl overflow-hidden flex items-center justify-center">
                    <img
                      src={item}
                      // src={`https://dummyimage.com/280x380/400/fff&text=${product?.brand}`}
                      alt={product.title}
                      className="h-full w-full object-contain"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        )}
      </div>
    </>
  );
};

export default ProductDetailThumbSlider;
