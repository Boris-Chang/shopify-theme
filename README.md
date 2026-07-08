# Shopify Theme

Custom Shopify theme repository for `Boris-Chang/shopify-theme`.

This theme is based on Shopify's **Atelier** theme, version `4.1.1`, with custom homepage, footer, product-card, and product-template adjustments for an accessories-focused storefront.

## Overview

The current theme direction is built around natural textures, giftable accessories, and clear product discovery. The homepage emphasizes:

- Promotional store promises, including free shipping and first-order discount messaging
- A visual hero for natural-texture accessories
- Category entry points for all accessories, bags, earrings, and gift ideas
- Custom new-arrivals and best-sellers product grids
- Scene-based shopping content
- Brand-story and social-proof sections
- Newsletter signup and expanded footer navigation

## Theme Base

- Theme: Atelier
- Version: 4.1.1
- Author: Shopify
- Platform: Shopify Online Store 2.0

## Project Structure

```text
assets/     Theme JavaScript, CSS, icons, and frontend utilities
blocks/     Reusable Shopify theme blocks
config/     Theme settings schema and store settings data
layout/     Global theme layouts
locales/    Translation and schema locale files
sections/   Shopify sections and section groups
snippets/   Shared Liquid snippets
templates/  JSON and Liquid page templates
```

## Key Customizations

- `templates/index.json`
  - Reworked homepage layout with promo marquee, hero, category tiles, custom product grids, scene content, review/UGC placeholder content, brand story, and newsletter signup.

- `sections/footer-group.json`
  - Expanded footer navigation with Shop, Brand, and Customer Care menus.
  - Updated newsletter copy.
  - Added payment icons.

- `snippets/card-gallery.liquid`
  - Adjusted product-card gallery behavior to show product media in its natural order.

- `templates/product.json`
  - Updated related products to use the `all-products` collection.

## Local Development

This repository does not include a `package.json`; it is intended to be used directly with Shopify CLI.

Install Shopify CLI if needed:

```bash
npm install -g @shopify/cli
```

Preview the theme locally:

```bash
shopify theme dev
```

Push the theme to Shopify:

```bash
shopify theme push
```

Pull changes from Shopify:

```bash
shopify theme pull
```

Run theme checks:

```bash
shopify theme check
```

## Git Workflow

The GitHub remote is configured over SSH:

```text
git@github.com:Boris-Chang/shopify-theme.git
```

Recommended workflow:

```bash
git status
git add README.md
git commit -m "Add project README"
git push
```

## Notes for Review

- Files such as `templates/*.json` and `sections/*-group.json` may be updated by the Shopify admin theme editor.
- The `.shopify-remote-check/` directory is a local temporary check artifact and should not be committed.
- Homepage custom-liquid sections include inline CSS and hard-coded collection/product handles. Confirm those handles exist in the target Shopify store before publishing.
- Some image references use Shopify CDN and `shopify://shop_images/...` paths; confirm the matching assets exist in the store theme files.

## Publishing Checklist

- Confirm the homepage renders correctly on desktop and mobile.
- Confirm all collection links resolve:
  - `/collections/all-products`
  - `/collections/bags`
  - `/collections/earrings`
  - `/collections/gift-ideas`
  - `/collections/new-arrivals`
  - `/collections/best-sellers`
- Confirm hard-coded product handles are available in the Shopify store.
- Confirm newsletter signup works.
- Confirm footer menus exist in Shopify admin:
  - `shop`
  - `brand`
  - `customer-care`
- Run `shopify theme check` before publishing.

