import EmptyState from "../../components/EmptyState";
import { useDocumentTitle } from "../../hooks/useDocumentTitle";

const NotFound = () => {
  useDocumentTitle("Page not found");
  return (
    <EmptyState
      title="Page not found"
      message="The page you're looking for doesn't exist or has moved."
      linkText="Go to home page"
    />
  );
};

export default NotFound;
