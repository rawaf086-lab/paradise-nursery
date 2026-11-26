# Paradise Nursery Shopping Application

Paradise Nursery is a responsive online houseplant shop built with React, Redux Toolkit and Vite. Browse 18 plants across three categories, add plants to the cart, change quantities, remove items, and see live totals.

## Run locally

```sh
npm install
npm run dev
```

Open the URL printed by Vite. For a production build, run `npm run build`.

## Project structure

- `App.jsx`, `App.css`: landing page, navigation and styling.
- `AboutUs.jsx`: company introduction.
- `ProductList.jsx`: plant catalogue and Add to Cart controls.
- `CartSlice.jsx`: Redux cart reducers and selectors.
- `CartItem.jsx`: shopping cart, quantity controls and checkout placeholder.
- `store.js`, `main.jsx`: store and application entry point.
- `assets/`: original illustrative plant thumbnails and landing background.

Checkout is a demonstration only; no payments are collected. Prices are in USD.
