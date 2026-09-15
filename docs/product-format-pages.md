# Product format pages

## Published formats

The first release creates focused pages for powder drinks, tablet candy, functional gummies, softgels and hard capsules. English uses unprefixed paths. Chinese and Russian use `/zh/` and `/ru/`. Existing catalog filters remain available for all 10 formats.

Each page contains a format overview, project considerations, up to 6 existing product directions, 4 visible FAQs, an inquiry action and links to the other published formats. Commercial terms and market suitability remain subject to project review.

## Build output

The production build generates 15 static pages with self-referencing canonical URLs, reciprocal language alternatives, `x-default`, CollectionPage, BreadcrumbList and FAQPage data. The generated sitemap and llms.txt include all product format URLs.

Run:

```text
npm run build
node scripts/check-product-format-pages.mjs
```

Future format pages should be added through `src/productRoutes.js`, using existing verified catalog content. Do not publish minimum orders, lead times, certificate scope or health claims without confirmed source information.
