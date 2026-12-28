import { Navigate, useParams } from "react-router";

/** /products/category/smartphones → the home page filtered by that category. */
const CategoryRedirect = () => {
  const { categoryName = "" } = useParams();
  return (
    <Navigate to={`/?category=${encodeURIComponent(categoryName)}`} replace />
  );
};

export default CategoryRedirect;
