# Shopify Migration Checklist

This folder contains converted components from React into Shopify Liquid, CSS, and JavaScript.

## Copy Files Into Your Shopify Theme

- `shopify/sections/hero-slider.liquid` -> `sections/hero-slider.liquid`
- `shopify/sections/nav-header.liquid` -> `sections/nav-header.liquid`
- `shopify/sections/product-grid.liquid` -> `sections/product-grid.liquid`
- `shopify/sections/main-collection-custom.liquid` -> `sections/main-collection-custom.liquid`
- `shopify/snippets/product-card.liquid` -> `snippets/product-card.liquid`
- `shopify/assets/hero-slider.css` -> `assets/hero-slider.css`
- `shopify/assets/hero-slider.js` -> `assets/hero-slider.js`
- `shopify/assets/nav-header.css` -> `assets/nav-header.css`
- `shopify/assets/nav-header.js` -> `assets/nav-header.js`
- `shopify/assets/product-grid.css` -> `assets/product-grid.css`
- `shopify/assets/main-collection-custom.css` -> `assets/main-collection-custom.css`
- `shopify/assets/main-collection-custom.js` -> `assets/main-collection-custom.js`
- `shopify/templates/collection.json` -> `templates/collection.json`

## Theme Editor Setup

1. Add **Navigation header** section:
   - Configure logo, menu, region flag image, and region URL.
2. Add **Hero slider** section:
   - Add slide blocks and upload slide images.
3. Add **Product grid** section:
   - Choose collection and products-to-show.
4. Collection page:
   - Ensure collection template uses `collection.json` with `main-collection-custom`.

## Shopify Prerequisites

- Create/select menus for:
  - Header navigation
  - Collection tabs (used by `main-collection-custom`)
- Configure storefront filters in Shopify Search & Discovery.
- Assign the collection template to target collections.

## Notes

- Collection filters, sorting, pagination, active filter chips, and mobile filter drawer are included in `main-collection-custom`.
- Product cards use native Shopify product data and product form add-to-cart behavior.
