import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";
import {
  IoBagOutline,
  IoCloseOutline,
  IoHeartOutline,
  IoSearchOutline,
} from "react-icons/io5";

import { useAppSelector } from "../../app/useAppSelector";

interface SearchFormProps {
  /** The search currently shown on the page, if any. */
  query: string;
  onSearch: (query: string) => void;
  autoFocus?: boolean;
  className?: string;
}

const SearchForm = ({
  query,
  onSearch,
  autoFocus,
  className = "",
}: SearchFormProps) => (
  <form
    role="search"
    onSubmit={(e) => {
      e.preventDefault();
      const value = new FormData(e.currentTarget).get("q");
      onSearch(String(value ?? "").trim());
    }}
    className={`relative ${className}`}
  >
    <button
      type="submit"
      aria-label="Search"
      className="absolute top-0 left-0 flex h-9.5 w-10 items-center justify-center text-gray-400 hover:text-indigo-600"
    >
      <IoSearchOutline aria-hidden="true" className="size-5" />
    </button>
    {/* The key refills the box when the search changes elsewhere (sidebar, Back). */}
    <input
      key={query}
      type="search"
      name="q"
      defaultValue={query}
      autoFocus={autoFocus}
      placeholder="Search all products"
      aria-label="Search all products"
      className="input bg-gray-50 pl-10"
    />
  </form>
);

const Header = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const cartCount = useAppSelector((state) =>
    state.cart.reduce((sum, item) => sum + item.quantity, 0),
  );
  const wishlistCount = useAppSelector((state) => state.wishlist.length);

  const query = searchParams.get("q") ?? "";
  const search = (value: string) => {
    navigate(value ? `/?q=${encodeURIComponent(value)}` : "/");
    setIsMobileSearchOpen(false);
  };

  const iconLinkClass =
    "group flex items-center gap-2 text-sm font-medium text-gray-700";

  return (
    <header className="bg-white">
      <nav aria-label="Top" className="container">
        <div className="flex h-16 items-center gap-6">
          <Link
            to="/"
            aria-label="e-com home page"
            className="flex shrink-0 items-center gap-2"
          >
            <img src="/favicon.svg" alt="" className="size-9" />
            <span className="text-xl font-bold tracking-tight text-gray-900">
              e-com
            </span>
          </Link>

          <SearchForm
            query={query}
            onSearch={search}
            className="mx-auto hidden w-full max-w-2xl md:block"
          />

          <div className="ml-auto flex shrink-0 items-center gap-5 md:ml-0">
            <button
              type="button"
              onClick={() => setIsMobileSearchOpen((open) => !open)}
              aria-expanded={isMobileSearchOpen}
              aria-label={isMobileSearchOpen ? "Close search" : "Open search"}
              className="text-gray-400 hover:text-gray-500 md:hidden"
            >
              {isMobileSearchOpen ? (
                <IoCloseOutline aria-hidden="true" className="size-6" />
              ) : (
                <IoSearchOutline aria-hidden="true" className="size-6" />
              )}
            </button>
            <Link to="/wishlist" className={iconLinkClass}>
              <IoHeartOutline
                aria-hidden="true"
                className="size-6 text-gray-400 group-hover:text-rose-500"
              />
              <span>{wishlistCount}</span>
              <span className="sr-only">items in wishlist</span>
            </Link>
            <Link to="/cart" className={iconLinkClass}>
              <IoBagOutline
                aria-hidden="true"
                className="size-6 text-gray-400 group-hover:text-indigo-600"
              />
              <span>{cartCount}</span>
              <span className="sr-only">items in cart, view bag</span>
            </Link>
          </div>
        </div>

        {isMobileSearchOpen && (
          <SearchForm
            query={query}
            onSearch={search}
            autoFocus
            className="pb-4 md:hidden"
          />
        )}
      </nav>
    </header>
  );
};

export default Header;
