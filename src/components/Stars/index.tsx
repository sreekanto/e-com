const STARS = "★★★★★";

/** Five stars filled to match the rating, including part-stars (4.1 → 82%). */
const Stars = ({
  rating,
  className = "",
}: {
  rating: number;
  className?: string;
}) => (
  <span
    role="img"
    aria-label={`${rating} out of 5 stars`}
    className={`relative inline-block leading-none whitespace-nowrap text-gray-300 ${className}`}
  >
    {STARS}
    <span
      className="absolute inset-y-0 left-0 overflow-hidden text-amber-400"
      style={{ width: `${(Math.min(Math.max(rating, 0), 5) / 5) * 100}%` }}
    >
      {STARS}
    </span>
  </span>
);

export default Stars;
