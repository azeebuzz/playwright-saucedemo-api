# Playwright SauceDemo API

Playwright practice tests for the SauceDemo storefront and the JSONPlaceholder
REST API.

## Requirements

- Node.js
- npm

## Setup

```bash
npm ci
npx playwright install chromium
```

## Run the tests

```bash
npx playwright test
```

The tests are in `tests/`:

- `saucedemo.spec.ts` covers SauceDemo login, error handling, sorting, and cart
  workflows, plus a complete end-to-end checkout flow using the Page Object
  Model.
- `api_test.spec.ts` covers JSONPlaceholder API requests.

The SauceDemo Page Object classes are in `pages/`:

- `LoginPage.ts` handles navigation and login actions.
- `InventoryPage.ts` handles inventory sorting, adding items, and opening the cart.
- `CartPage.ts` verifies cart contents and starts checkout.
- `CheckoutPage.ts` handles checkout details and order completion.

The browser tests access SauceDemo and the API tests access JSONPlaceholder, so
those services must be reachable when the tests run.

## History note

This repository's initial commit trail was reconstructed from available VS Code
Local History snapshots and file timestamps. It is not the original Git history;
the recorded dates reflect the available local evidence.
