# Shop Explorer

A small React e-commerce application built with the [Platzi Fake Store API](https://fakeapi.platzi.com/). Users can browse products, view product details, manage a shopping cart, and complete a simulated checkout — all with a clean, modern UI.

---

## Features

### 🏠 Product List (Home)
- Fetches and displays products from the Platzi Fake Store API
- **Search** by product title (debounced input)
- **Filter by category** using pill-tab buttons populated dynamically from the API
- **Sort** by Featured, Price (low–high / high–low), or Name (A–Z)
- **Skeleton loaders** while data is fetching
- **Load More** pagination (8 products per page)
- Dynamic hero banner that changes content and gradient per active category

### 📄 Product Detail
- Product image gallery with thumbnail strip (up to 3 images)
- Breadcrumb navigation
- Star rating display
- Color picker (UI)
- **Add to Cart** — uses an **optimistic update** pattern:
  - UI updates immediately before the API responds
  - Automatically rolls back with an alert if the mock API fails (10% chance)
  - Shows a green "Added to Cart!" confirmation on success
- **Buy Now** — adds to cart and navigates directly to the cart page

### 🛒 Cart
- Separate `/cart` route
- Displays all added products with quantity controls
- **Increment / Decrement** quantity (optimistic update)
- **Remove item** (optimistic update)
- Cart state is **persisted in `localStorage`** and survives page reloads
- **Order Summary** sidebar showing:
  - Subtotal
  - Shipping estimate ($15 flat)
  - Tax estimate (8.25%)
  - Grand total
- Proceed to Checkout navigates to the order confirmation page

### ✅ Order Confirmation
- Displays a "Thank You!" card with order number, date, total, and item list
- Cart is cleared automatically after checkout
- "Continue Shopping" and "View Order Status" actions

---

## Tech Stack

| Category | Library / Tool |
|---|---|
| Framework | React 19 |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS v3 |
| Data Fetching & Caching | TanStack React Query v5 |
| Routing | React Router DOM v7 |
| Icons | Lucide React |
| API | Platzi Fake Store (`https://api.escuelajs.co/api/v1`) |
| Cart Persistence | `localStorage` (mock API in `src/api/cartMock.ts`) |

---

## Project Structure

```
src/
├── api/
│   ├── platzi.ts            # fetchProducts, fetchProductById, fetchCategories
│   └── cartMock.ts          # localStorage-backed cart API with simulated latency
├── components/
│   ├── Navbar.tsx           # Sticky header: logo, nav links, search, cart icon badge
│   ├── HeroBanner.tsx       # Dynamic hero section (changes per category)
│   ├── ProductCard.tsx      # Product card with image, rating, price, badge
│   ├── StarRating.tsx       # Star rating display component
│   └── Footer.tsx           # Full footer + compact footer variant
├── hooks/
│   └── useCart.ts           # Cart state via TanStack Query + all optimistic mutations
├── pages/
│   ├── ProductList.tsx      # Home: hero + filters + product grid
│   ├── ProductDetail.tsx    # Product detail: gallery, info, add to cart
│   ├── Cart.tsx             # Cart page: item list + order summary
│   └── OrderConfirmation.tsx # Thank you page
├── types/
│   └── index.ts             # Product, Category, CartItem interfaces
├── App.tsx                  # Route definitions
├── main.tsx                 # App entry point
└── index.css                # Tailwind directives + global base styles
```

---

## State Management

Cart state is managed entirely through **TanStack React Query** using a `['cart']` query key backed by `localStorage`. Every cart mutation (`addToCart`, `updateQty`, `removeItem`, `clearCart`) follows the same **optimistic update pattern**:

```
onMutate  → cancel inflight queries → snapshot current state → apply update immediately
onError   → restore from snapshot (rollback)
onSettled → invalidate ['cart'] query to sync with storage
```

---

## Getting Started

### Prerequisites
- Node.js ≥ 18
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173`.

### Build

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

---

## Routes

| Path | Page |
|---|---|
| `/` | Product List (Home) |
| `/product/:id` | Product Detail |
| `/cart` | Cart |
| `/order-confirmation` | Order Confirmation |

---

## API

All product data is fetched from the **Platzi Fake Store API**:

| Endpoint | Used for |
|---|---|
| `GET /products?title=&categoryId=` | Product list with search + category filter |
| `GET /products/:id` | Product detail |
| `GET /categories` | Category filter pills |

Cart operations are handled locally via `src/api/cartMock.ts` which reads and writes to `localStorage`, simulating real API behavior including a 10% random failure rate on `addToCart` to demonstrate optimistic rollback.
