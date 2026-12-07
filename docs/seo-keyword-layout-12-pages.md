# 12-page English SEO keyword layout

Implemented December 7, 2026 from the supplied keyword-layout proposal. URLs, Chinese/Russian copy, blog articles and inquiry delivery remain unchanged.

## Implemented

- Unique proposal titles, descriptions and H1s for the homepage, three core service pages, five dosage-form pages, Products, Services and Quality.
- Shared metadata used by production prerendering and browser metadata updates. Service headings and Service schema use the same copy.
- Homepage service and dosage-form navigation uses clearer manufacturing/formulation language. The existing brand statement remains in the introduction.
- Existing service workflows, sample approval stages, FAQs and conditional timing statements retained. Added ingredient/cost/market review, repeat-order planning, private-label audience and multi-SKU guidance.
- Dosage-form pages explain relevant formulation, packaging and specification considerations. These are project-review topics, not blanket production or efficacy guarantees.
- Quality page retains the existing evidence stages and explains product-specific applicability of COA, TDS, SDS, test reports and batch records.
- Contextual links connect products, services and quality. Existing published project articles provide case context without inventing new results. The Saudi distributor case is not presented as proof of a pharmacy-owned brand project.
- Long English hero headings have responsive typography. The existing components, images and visual language are retained.

## Facts still requiring customer evidence

- Which dosage forms are routinely manufacturable versus feasibility-review directions; effervescent tablets have not been added as an established capability.
- Actual shell/gelling material options, ingredient specifications and permissible product claims by destination market.
- MOQ by formula, dosage form, ingredients and packaging; no new numerical minimum order has been invented.
- Sampling and manufacturing lead-time ranges and their applicable conditions; existing conditional timings have not been broadened.
- Public, redacted COA/TDS/SDS examples, test reports and batch records, including their product and batch scope.
- Certificate holder, certificate number, validity and scope; no new GMP-certified statement or capacity figure has been added.

## Verification and deployment

- `npm test`: 31 tests passed.
- `npm run build`: passed, including 45 blog article pages, multilingual knowledge pages and SEO metadata validation for 32 targeted pages.
- The SEO build check verifies all 12 proposed visible H1s, canonical URLs and generated local link targets.
- `git diff --check`: passed.
- Browser preview was unavailable in this environment. Desktop/mobile visual acceptance remains to be done in the deployment preview, particularly long hero headings and inquiry buttons.
- Changes are not committed, pushed or deployed by the agent. Deploy the branch to a preview first, then review and merge using the existing GitHub/Cloudflare Pages workflow.
- No URL migration is needed. Existing sitemap generation continues to include the unchanged URLs.
- After deployment, inspect representative URLs in GSC and monitor page/keyword groups in GSC/Semrush. Supplied search volume/KD estimates were not independently revalidated, and ranking gains are not guaranteed.
- CMS, analytics instrumentation and external account changes are outside this change.

## Packaging specification update

Customer confirmed 30, 60, 90, 120, 150 and 180 units per bottle across softgel and hard-capsule products. Displayed on all corresponding catalog product cards, format-page product cards and format introductions in English, Chinese and Russian. These counts do not establish capsule fill weight, ingredient potency or MOQ.

Powder market references shown: 250 g, 500 g and 1 kg tubs/pouches; 10 g sachets in a 10-sachet box. These are packaging discussion references, not claims of stock availability or recommended serving amounts. Final formula/material compatibility is confirmed per project.

Sources checked: Myprotein Impact Whey (250 g / 1 kg / 2.5 kg / 5 kg): https://www.myprotein.com/p/sports-nutrition/myprotein-impact-whey-protein-v2-rocky-road-2.5kg/12309362/ ; Myprotein Impact Plant Protein page listing 500 g creatine: https://www.myprotein.com/p/sports-nutrition/vegan-protein-blend/11776868/?variation=17882479 ; Vital Proteins collagen sachets (10 x 10 g): https://www.vitalproteins.co.uk/collagen-peptides-uk.html . No competitor efficacy or nutritional claims were imported.
