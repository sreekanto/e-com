import type { ReviewsType } from "../../../services/products.types";
import { formatDate } from "../../../utils";
import Stars from "../../Stars";

const getInitials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

const ProductReviews = ({ reviews = [] }: { reviews?: ReviewsType[] }) => {
  const totalRating = reviews.reduce((acc, review) => acc + review.rating, 0);
  const avgRating = Number((totalRating / reviews.length).toFixed(2));

  return (
    <section className="mt-10 border-t border-gray-100 pt-6">
      <h2 className="mb-2 text-2xl font-bold text-gray-900">
        Customer reviews
      </h2>
      {reviews.length === 0 ? (
        <p className="text-sm text-gray-500">No reviews yet.</p>
      ) : (
        <>
          <div className="mb-10 flex items-center gap-3">
            <span className="text-3xl font-bold text-gray-900">
              {avgRating}
            </span>
            <Stars rating={avgRating} className="text-lg" />
            <div className="h-8 w-px bg-gray-200"></div>
            <p className="text-sm font-medium text-gray-900">
              {reviews.length} {reviews.length === 1 ? "review" : "reviews"}
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {reviews.map((review, index) => (
              <div
                // One person can review twice and reviews have no id. The list
                // is never reordered, so the index is a safe key here.
                key={index}
                className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:shadow-md"
              >
                <div className="mb-2 flex items-center gap-2">
                  <Stars rating={review.rating} className="text-2xl" />
                  <span className="text-xs font-medium text-gray-600">
                    {review.rating}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-gray-700 italic">
                  {review.comment}
                </p>
                <div className="mt-4 flex items-start gap-4">
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-400 to-purple-500 text-sm font-semibold text-white"
                  >
                    {getInitials(review.reviewerName)}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold text-gray-900">
                      {review.reviewerName}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-gray-500">
                      {review.reviewerEmail}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {formatDate(review.date)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default ProductReviews;
