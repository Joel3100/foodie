# Foodie — React Food Delivery Landing Page Template

A multi-page, fully responsive food delivery / restaurant template built with
React 19, TypeScript, Vite, Tailwind CSS v4, and React Router.

## Features

- 4 pages: Home, Menu, About Us, Contact Us
- Fully responsive, including a mobile hamburger nav and a swipeable
  "Why Choose Us" carousel on small screens
- 3 built-in color themes (swap in one line — see **Theming** below)
- Menu page with category filtering
- Simulated cart, account registration/login, and order status flow
  (see **Important: Simulated Backend** below — read this before deploying)
- Fully typed with TypeScript, strict mode enabled

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
```

## Customizing

Almost everything you'd want to change lives in two folders — you shouldn't
need to edit component files for basic rebranding:

- **`src/config/site.ts`** — brand name, tagline, description, contact info,
  social links, currency symbol, and the hero/about image URLs.
- **`src/data/`** — menu items, "Why Choose Us" features, and testimonials.
  Each is a typed array; add, remove, or edit entries directly.

## Theming

Three ready-made color themes live in `src/themes/`:

| Theme             | File          | Style                              |
| ----------------- | ------------- | ---------------------------------- |
| Classic (default) | `classic.css` | Orange — casual dining / fast food |
| Fresh             | `fresh.css`   | Green — vegan / healthy branding   |
| Bold              | `bold.css`    | Red — high-energy fast food        |

To switch, open `src/index.css` and change which theme file is imported
(comment/uncomment). Only one theme should stay active at a time. No component
edits needed — every `brand-*` color class throughout the app updates
automatically.

```css
@import "./themes/classic.css";
/* @import "./themes/fresh.css"; */
/* @import "./themes/bold.css"; */
```

Want a custom color? Copy any theme file, replace the hex values, and import
your version instead.

## Important: Simulated Backend

The cart, account registration/login, and order status features in this
template are **frontend-only simulations** using the browser's
`localStorage`. This is intentional — it lets you demo a full ordering flow
without requiring a database or server, so the template stays a simple,
static, deploy-anywhere product.

This means:

- "Accounts" are stored in the visitor's own browser, not a real database.
  Passwords are **not hashed** — do not treat this as real authentication.
- Orders aren't sent anywhere; order status auto-advances from
  "Order Placed" to "Order In Progress" a few seconds after checkout, purely
  to demonstrate the UI.
- Data is per-browser. Clearing browser storage or switching devices loses
  the demo account/cart/orders.

**If you need real accounts and order processing**, you'll need to connect
a backend (e.g. Node/Express + a database) and replace the logic in
`src/context/AuthContext.tsx`, `CartContext.tsx`, and `OrdersContext.tsx`
with real API calls. The component UI itself won't need to change much —
only what's inside these three context files.

The Contact page form is similarly a UI-only placeholder — wire it to a
service like EmailJS or Formspree, or your own backend, to actually receive
messages.

## Deployment

This is a single-page app using client-side routing, so your host needs to
be told to serve `index.html` for every route (otherwise refreshing `/menu`
directly will 404). Config for the two most common hosts is already
included:

- **Vercel** — `vercel.json` is included, works out of the box.
- **Netlify** — `public/_redirects` is included, works out of the box.

## Tech Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router

## Image Credits

Placeholder images are sourced from Unsplash via their standard hotlink
URLs (permitted under the Unsplash License). Replace them with your own
food photography before using this for a real business — see
`src/config/site.ts` and `src/data/menu.ts`.

## License

[Add your chosen license terms here before distributing — e.g. personal
use only, commercial use, resale restrictions, etc.]
