import { Link } from "react-router";

const links = [
  { to: "/", label: "Shop" },
  { to: "/wishlist", label: "Wishlist" },
  { to: "/cart", label: "Cart" },
];

const Footer = () => (
  <footer className="mt-8 border-t border-gray-200 bg-white">
    <div className="container flex flex-col items-center justify-between gap-4 py-6 text-sm text-gray-500 sm:flex-row">
      <p>© {new Date().getFullYear()} e-com. All rights reserved.</p>
      <nav aria-label="Footer">
        <ul className="flex gap-6">
          {links.map(({ to, label }) => (
            <li key={to}>
              <Link to={to} className="hover:text-indigo-600">
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  </footer>
);

export default Footer;
