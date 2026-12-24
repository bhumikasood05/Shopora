# Shopora

**Discover. Shop. Enjoy.**

Shopora is a modern, responsive e-commerce storefront built with **React 19**, **Vite 8**, **React Router 7**, and **Lucide React**. Designed with an editorial aesthetic, full client-side state architecture, accessibility-first interactions, and persistent checkout flows.

## Key Features

- **Editorial Storefront & Typography:** Responsive homepage, category showcase, curated product grids, promo banners, and loaded Google Fonts (`Playfair Display`, `DM Sans`, `Manrope`).
- **Instant Search with Live Suggestions:** Client-side search dropdown with real-time product matching, keyboard `Escape` dismissal, and URL-synced search results.
- **URL-Synced Filtering & Sorting:** Category, price range, customer rating, and sort order (`featured`, `price`, `rating`, `discount`) persisted in query parameters with active filter chips and one-click reset.
- **Interactive Product Detail Page:** Variant selector, gallery view switcher, stock indicators, materials & care specs, related products, and **user-submittable customer reviews** persisted in `localStorage`.
- **Slide-Over Cart Drawer & Toast System:** Instant visual feedback when adding/saving items, accessible modal drawer (`aria-modal`, `Escape` close), and live free-delivery progress bar.
- **Centralized Coupon & Pricing Engine:** Shared subtotal, discount, delivery, and total calculations across Cart Drawer, Cart page, and Checkout (`SHOPORA10`, `WELCOME20`, `FREESHIP`).
- **Validated 4-Step Demo Checkout:** Inline validation (email, phone, 6-digit PIN), saved profile/address autofill, order review, payment selector, and full order confirmation summary.
- **Account, Saved Addresses & Order History:** Editable profile, multiple saved delivery addresses, wishlist management, full order breakdown, and one-click **Reorder**.
- **Production Resilience & Accessibility:** `ErrorBoundary`, `404 NotFound` route, `ScrollToTop`, skip-to-content link, `focus-visible` outlines, ARIA roles/labels, and semantic HTML.

## Demo Coupons

| Code | Benefit | Minimum Order |
| --- | --- | --- |
| `SHOPORA10` | 10% off your entire order | None |
| `WELCOME20` | 20% off your order | ₹2,500 |
| `FREESHIP` | Free express delivery | None |

## Tech Stack

- **UI:** React 19, CSS3 custom properties, responsive CSS Grid/Flexbox
- **Routing:** React Router DOM 7
- **Icons:** Lucide React
- **Build & Lint:** Vite 8, Oxlint
- **Persistence:** Browser `localStorage` (cart, wishlist, orders, coupon, profile, addresses, reviews)

## Run Locally

```bash
npm install
npm run dev
```

Build and lint:

```bash
npm run lint
npm run build
```

*Shopora is a frontend portfolio prototype with demo checkout only — no real payment details are collected or processed.*
