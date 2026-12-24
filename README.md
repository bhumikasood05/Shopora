# Shopora

**Discover. Shop. Enjoy.**

Shopora is a modern, editorial e-commerce storefront built with **React 19**, **Vite 8**, **React Router 7**, and **Lucide React**. Designed as a flagship portfolio project, it pairs cohesive studio product photography with standout interactive shopping experiences — all running cleanly client-side with persistent `localStorage` state.

## Why Shopora Stands Out

- **Interactive Bundle & Look Studio (`/studio`):** Mix and match curated themes (*Focus Desk Setup*, *Weekend Minimalist*, *Glow & Calm Ritual*) onto a live visual moodboard. Pairing 3+ items automatically unlocks **15% bundle savings (`BUNDLE15`)** carried seamlessly into Cart Drawer, Cart, and Checkout.
- **Smart Gift & Budget Concierge (`/concierge`):** 3-step guided product finder (*Who / Vibe / Budget*) powered by a transparent client-side match-scoring engine that ranks catalog picks with `% Match` scores and clear match reasons.
- **Side-by-Side Product Comparison:** Compare up to 3 products from any card across studio photo, price, savings %, ratings, options, materials, and highlights in one sticky comparison tray & modal.
- **Quick View Modal:** Inspect product photos, highlights, stock status, and variants directly from the listing grid without reloading the page.

## Core Storefront Features

- **12 Curated Products & 13 Studio Photographs:** High-resolution, color-matched editorial photography across Fashion, Electronics, Beauty, and Home & Living (`public/images/`).
- **Editorial Typography & Instant Search:** Loaded Google Fonts (`Playfair Display`, `DM Sans`, `Manrope`) and a live instant-search suggestion dropdown with keyboard `Escape` dismissal.
- **URL-Synced Filtering & Sorting:** Category, search query, price range, rating, and sort order (`featured`, `price`, `rating`, `discount`) synced to query parameters with active filter chips.
- **Centralized Pricing & Coupon Engine:** Shared subtotal, discount, delivery, and total calculations across Cart Drawer, Cart, and Checkout (`SHOPORA10`, `WELCOME20`, `FREESHIP`, `BUNDLE15`).
- **Validated 4-Step Demo Checkout & Reviews:** Inline validation (email, phone, 6-digit PIN), saved profile/address autofill, order confirmation, one-click **Reorder**, and user-submittable product reviews persisted in `localStorage`.
- **Resilience & Accessibility:** `ErrorBoundary`, `404 NotFound` route, `ScrollToTop`, skip-to-content link, `focus-visible` outlines, ARIA roles/labels, and keyboard modal handling.

## Demo Coupons

| Code | Benefit | Minimum Order |
| --- | --- | --- |
| `SHOPORA10` | 10% off your entire order | None |
| `WELCOME20` | 20% off your order | ₹2,500 |
| `FREESHIP` | Free express delivery | None |
| `BUNDLE15` | 15% off Bundle Studio look (auto-applied on 3+ items) | None |

## Tech Stack

- **UI:** React 19, CSS3 custom properties, responsive CSS Grid/Flexbox
- **Routing:** React Router DOM 7
- **Icons:** Lucide React
- **Build & Lint:** Vite 8, Oxlint
- **Persistence:** Browser `localStorage` with stale-image hydration

## Run Locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

*Shopora is a frontend portfolio prototype with demo checkout only — no real payment details are collected or processed.*
