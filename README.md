# My Shop

A complete e-commerce front-end application built with Angular, NgRx, Angular Material, and Storybook. The app consumes a mock API (MSW) and demonstrates state management, authentication, product browsing, shopping cart, and checkout flow.

## Features

- **Authentication**: Login with username/password, token management with refresh flow
- **Products List**: Paginated and sortable product list with filters (min rating, ordering)
- **Product Details**: Full product information page with add to cart functionality
- **Shopping Cart**: Add/remove/update items, persistent cart state with localStorage sync
- **Checkout Flow**: Multi-step checkout process (summary → address → confirmation)
- **Product Rating**: View average rating and count for any product
- **State Management**: NgRx store with auth, products, and cart slices, effects, and selectors
- **UI Components**: Angular Material for buttons, inputs, cards, tables, steppers, and more
- **Storybook**: Component documentation with 6+ stories showcasing presentational components

## Tech Stack

- Angular 20
- NgRx (Store, Effects, DevTools)
- Angular Material
- Storybook
- MSW (Mock Service Worker) for API mocking
- TypeScript

## Getting Started

### Prerequisites

- Node.js 20.19+ (or 22.12+)
- npm 8+

### Installation

```bash
npm install
```

### Running the App

```bash
npm start
# or
ng serve
```

Navigate to `http://localhost:4200/`. The app will automatically reload if you change any source files.

### Running Storybook

```bash
npm run storybook
```

Storybook will start on `http://localhost:6006/` with stories for:

- `Shop/ProductCard` - Product card component with rating display
- `Shop/ProductsList` - Products table/list component
- `Shop/LoginForm` - Login form component
- `Shop/CartItem` - Shopping cart item component
- `Shop/CartIcon` - Cart icon with badge showing item count
- `Shop/ProductDetails` - Product details page component

## Project Structure

```
src/app/
├── components/          # Presentational components (for Storybook)
│   ├── login-form/
│   ├── product-card/
│   ├── products-list/
│   ├── cart-icon/
│   └── cart-item/
├── pages/              # Container components (pages)
│   ├── login-page/
│   ├── products-page/
│   ├── product-details-page/
│   ├── cart-page/
│   ├── checkout/
│   └── product-rating-page/
├── state/              # NgRx state management
│   ├── auth/           # Auth slice (actions, reducer, effects, selectors)
│   ├── products/       # Products slice (actions, reducer, effects, selectors)
│   └── cart/           # Cart slice (actions, reducer, effects, selectors)
├── guards/             # Route guards
│   └── auth.guard.ts
├── services/           # API services
│   └── shop-api.service.ts
└── interceptors/       # HTTP interceptors
    └── auth.interceptor.ts
```

## State Management

The app uses NgRx for state management:

- **Auth State**: Stores access/refresh tokens, loading state, and errors
- **Products State**: Stores product list, pagination metadata, filters, and rating data
- **Cart State**: Stores cart items, quantities, with automatic localStorage persistence
- **Effects**: Handle API calls for login, token refresh, products loading, rating fetching, and cart persistence
- **Selectors**: Provide reactive access to state slices (cart items, total, count)

State is located in `src/app/state/` with separate slices for auth, products, and cart. Cart state is automatically synced to localStorage and restored on app initialization.

## API Endpoints (Mocked via MSW)

- `POST /api/auth/token/` - Login (returns access & refresh tokens)
- `POST /api/auth/token/refresh/` - Refresh access token
- `GET /api/products/` - Get products list (supports pagination, filtering, sorting)
- `GET /api/products/:id/` - Get product details
- `GET /api/products/:id/rating/` - Get product rating
- `POST /api/cart/validate/` - Validate cart and return price summary
- `POST /api/order/` - Create order and return confirmation number

Default credentials: `demo` / `demo`

## Building

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Development

### Routes

- **Root**: `/` - Redirects to login page
- **Login**: `/app/login` - Login page (required before accessing shop)
- **Products**: `/app/products` - Products list with filters and add to cart
- **Product Details**: `/app/products/:id` - Full product details with add to cart
- **Cart**: `/app/cart` - Shopping cart page with quantity management
- **Checkout**: `/app/checkout` - Multi-step checkout flow (summary → address → confirmation)
- **Rating**: `/app/rating` - Product rating viewer
- **Dev zone**: `/dev` - MSW endpoint testing pages

### Cart Features

- Add items to cart from products list or product details page
- Update quantities in cart page
- Remove items from cart
- Persistent cart state (survives page reload via localStorage)
- Cart icon in header with item count badge
- Empty cart state with call-to-action

### Checkout Flow

1. **Step 1 - Summary**: Review cart items and total
2. **Step 2 - Address**: Enter delivery information
3. **Step 3 - Confirmation**: Confirm order and receive order number
