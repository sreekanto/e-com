import { Link } from "react-router";

interface EmptyStateProps {
  title: string;
  message: string;
  linkText?: string;
  linkTo?: string;
}

/** A message with a way forward, for pages that have nothing to show. */
const EmptyState = ({
  title,
  message,
  linkText = "Browse products",
  linkTo = "/",
}: EmptyStateProps) => (
  <div className="my-8 rounded-xl bg-white px-6 py-16 text-center shadow-sm lg:my-12">
    <h1 className="text-lg font-semibold text-gray-900">{title}</h1>
    <p className="mt-1 text-sm text-gray-500">{message}</p>
    <Link
      to={linkTo}
      className="mt-6 inline-flex rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
    >
      {linkText}
    </Link>
  </div>
);

export default EmptyState;
