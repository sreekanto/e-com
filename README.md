# e-com

A demo online store built with React and TypeScript. You can browse and filter products, save them to a wishlist, fill a cart and go through checkout.

It is a learning project. Product data comes from the free [DummyJSON](https://dummyjson.com/) API, there is no backend, and **no real payment is taken**.

## Getting started

You need Node.js 20.19+ or 22.12+, and an internet connection for the product data. There are no environment variables to set.

```bash
npm install
npm run dev
```

Then open the address shown in the terminal, usually http://localhost:5173.

To try the checkout, use card number `4242 4242 4242 4242`, any future expiry date and any 3-digit CVC. Don't enter real card details.

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Checks types and builds the app into `dist/` |
| `npm run preview` | Serves the built app locally |
| `npm run lint` | Runs ESLint |

There are no automated tests yet.

## Features

- **Catalogue:** search, filters (category, brand, price, rating, discount, stock), sorting, pages, and grid or list view
- **Shareable views:** filters, sorting and page are kept in the URL
- **Product page:** image slider, reviews and related products
- **Cart and wishlist:** saved in the browser, with quantities limited to the available stock
- **Checkout:** form validation, with shipping and tax added to the total
- **Loading and errors:** clear messages, a retry button and a "not found" page

## Built with

| Purpose | Library |
| --- | --- |
| UI | React 19, TypeScript, Tailwind CSS 4 |
| Build | Vite 7 |
| Routing | React Router 7 |
| Server data | TanStack Query, Axios |
| Cart, wishlist and notifications | Redux Toolkit |
| Forms | React Hook Form, Zod |
| Slider and icons | Swiper, React Icons |

## Pages

| Path | Page |
| --- | --- |
| `/` | Catalogue with filters |
| `/products/:categoryName` | All products in a category |
| `/products/:categoryName/:productId` | Product details |
| `/wishlist` | Wishlist |
| `/cart` | Cart |
| `/checkout` | Checkout (goes to the cart if it is empty) |
| `/thank-you` | Order confirmation |

Example of a filtered link: `/?category=smartphones&brand=Apple&rating=4&sortBy=price&order=asc`

## Project structure

```
src/
├── app/          Store, router and typed Redux hooks
├── components/   Reusable UI
├── hooks/        Shared logic (URL filters, add to cart, page title)
├── layouts/      Header and page frame
├── pages/        One folder per page; the cart and wishlist slices live here too
├── schema/       Checkout validation rules
├── services/     API calls and data types
└── utils/        Filtering, sorting and formatting helpers
```

## How it works

- **Filtering happens in the browser.** DummyJSON can only filter by category or search text, so the home page loads the whole catalogue (about 200 products) once and does the rest itself. A larger store would need filtering on the server.
- **The URL holds the filter state.** Read and change it through `useProductFilters`; don't copy it into component state.
- **Add to cart through `useAddToCart`.** It applies the stock limit and shows the confirmation message.
- **Most pages load on demand.** They are set up with `lazyPage` in `src/app/router.tsx`. The home and thank-you pages are in the main bundle.
- **Shipping (10%) and tax (18%) are fixed rates**, set in `src/app/useAppSelector.ts`.

## Known limitations

- Orders are not stored anywhere. The confirmation page only shows what checkout passed to it.
- "Most Popular" sorts by product ID, because DummyJSON has no sales data.
- Product weight has no unit, because the API doesn't state one.
