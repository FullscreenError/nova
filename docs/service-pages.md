# Service detail pages

## URL convention

English uses the existing unprefixed URL convention. Chinese and Russian service details use `/zh/` and `/ru/`. All three versions are generated as static HTML with self-referencing canonical links and reciprocal `en`, `zh-CN`, `ru`, and `x-default` alternatives. Existing overview pages retain their current URLs and language switching; this is not a site-wide locale migration.

The four paths under `/services/` are:

- `custom-formula-supplements`
- `health-supplement-manufacturer`
- `private-label-supplements`
- `global-supplement-delivery`

## Content and publishing

Shared existing service content lives in `src/serviceData.js`; service-specific questions are in `src/serviceQuestions.js`. Do not publish unverified minimum orders, lead times, certificate scope or outcomes.

Run `npm run build`, then `node scripts/check-service-pages.mjs`. The build generates the 12 detail pages and appends them to the output sitemap and llms.txt. Publish the complete build output through the existing deployment workflow. The source sitemap intentionally lists the five existing pages; service routes are generated from the route registry.

The detail pages link to existing company and product information. Product category pages, Contact, certificate evidence pages and locale URLs for existing pages are follow-up work.
