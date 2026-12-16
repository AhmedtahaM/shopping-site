# Shopping Site

An online shop built with React and Vite. Shoppers can browse products, categories and brands, open a product page, add items to the cart or wishlist, check out, and see their past orders.

## Features

- Product list, product details, categories and brands pages.
- Cart and wishlist (signed-in users).
- Checkout: the app asks the store service for a payment session and then sends the shopper to it. After payment, the shopper comes back to this site.
- Account: register, log in, forgot password and verification code pages.
- Order history page.

## What you need

- Node.js 18 or newer and npm.
- An internet connection, because products, cart and orders come from the external store service.

## Run it locally

```bash
npm ci
npm run dev
```

Then open the address Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm ci
npm run build           # output goes to dist/
npm run preview         # optional: check the built app locally
```

## Checkout return address

After checkout, the store sends the shopper back to the address the site is running on (`window.location.origin`). So the same build works on your local address and on your live domain, with no change needed.
