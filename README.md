# My Shop

A tiny but real "My Shop" front-end application built with Angular, NgRx, Angular Material, and Storybook. The app consumes a mock API (MSW) and demonstrates state management, authentication, product listing with filters, and product ratings.

## Features

- **Authentication**: Login with username/password, token management with refresh flow
- **Products List**: Paginated and sortable product list with filters (min rating, ordering)
- **Product Rating**: View average rating and count for any product
- **State Management**: NgRx store with auth and products slices, effects, and selectors
- **UI Components**: Angular Material for buttons, inputs, cards, tables, and more
- **Storybook**: Component documentation with 3+ stories showcasing presentational components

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

## Project Structure

```
src/app/
├── components/          # Presentational components (for Storybook)
│   ├── login-form/
│   ├── product-card/
│   └── products-list/
├── pages/              # Container components (pages)
│   ├── login-page/
│   ├── products-page/
│   └── product-rating-page/
├── state/              # NgRx state management
│   ├── auth/           # Auth slice (actions, reducer, effects, selectors)
│   └── products/       # Products slice (actions, reducer, effects, selectors)
├── services/           # API services
│   └── shop-api.service.ts
└── interceptors/       # HTTP interceptors
    └── auth.interceptor.ts
```

## State Management

The app uses NgRx for state management:

- **Auth State**: Stores access/refresh tokens, loading state, and errors
- **Products State**: Stores product list, pagination metadata, filters, and rating data
- **Effects**: Handle API calls for login, token refresh, products loading, and rating fetching
- **Selectors**: Provide reactive access to state slices

State is located in `src/app/state/` with separate slices for auth and products.

## API Endpoints (Mocked via MSW)

- `POST /api/auth/token/` - Login (returns access & refresh tokens)
- `POST /api/auth/token/refresh/` - Refresh access token
- `GET /api/products/` - Get products list (supports pagination, filtering, sorting)
- `GET /api/products/:id/rating/` - Get product rating

Default credentials: `demo` / `demo`

## Building

```bash
npm run build
```

The build artifacts will be stored in the `dist/` directory.

## Development

- **App entry**: `/app` - Main app placeholder with navigation
- **Login**: `/app/login` - Login page
- **Products**: `/app/products` - Products list with filters
- **Rating**: `/app/rating` - Product rating viewer
- **Dev zone**: `/dev` - MSW endpoint testing pages
