import { IoHeart, IoHeartOutline } from "react-icons/io5";
import { useAppDispatch } from "../../app/useAppDispatch";
import { useAppSelector } from "../../app/useAppSelector";
import {
  selectIsWishlisted,
  toggleWishlist,
} from "../../pages/Wishlist/wishlistSlice";
import type { ProductType } from "../../services/products.types";

interface WishlistButtonProps {
  product: ProductType;
  /** "icon": round button on product cards. "full": button with text. */
  variant?: "icon" | "full";
  className?: string;
}

const WishlistButton = ({
  product,
  variant = "icon",
  className = "",
}: WishlistButtonProps) => {
  const dispatch = useAppDispatch();
  const isSaved = useAppSelector(selectIsWishlisted(product.id));
  const label = isSaved ? "Remove from wishlist" : "Add to wishlist";
  const Icon = isSaved ? IoHeart : IoHeartOutline;

  const toggle = (e: React.MouseEvent) => {
    // Cards are wrapped in a link; don't open the product page.
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product));
  };

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={toggle}
        aria-pressed={isSaved}
        className={`flex items-center justify-center gap-2 rounded-full border px-6 py-2.5 text-sm font-medium transition-colors ${
          isSaved
            ? "border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100"
            : "border-gray-300 bg-white text-gray-800 hover:bg-gray-50"
        } ${className}`}
      >
        <Icon className={`size-5 ${isSaved ? "text-rose-500" : ""}`} />
        {isSaved ? "Saved to wishlist" : "Add to wishlist"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isSaved}
      aria-label={label}
      title={label}
      className={`flex size-9 items-center justify-center rounded-full bg-white/90 shadow-sm ring-1 ring-black/5 transition hover:scale-110 ${
        isSaved ? "text-rose-500" : "text-gray-500 hover:text-rose-500"
      } ${className}`}
    >
      <Icon className="size-5" />
    </button>
  );
};

export default WishlistButton;
