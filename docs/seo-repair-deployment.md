# SEO repair deployment notes

## Source changes ready for review

- English /services title: Dietary Supplement OEM/ODM & Private Label | MINGRI HEALTH
- English /faq title: Dietary Supplement OEM/ODM FAQ | MINGRI HEALTH
- SEO-only descriptions: 18 Chinese non-blog pages plus the English and Russian manufacturer pages. Descriptions live separately from visible copy and Service schema text.
- All non-blog public pages receive Open Graph images and Twitter sharing metadata. The existing capsule image is reused as a fallback; no image is added to page bodies.
- Homepage navigation group labels use paragraphs with the same CSS declarations as their previous headings.
- Hidden anti-spam form field receives an accessible name. Visible form controls already have wrapping labels.
- Cloudflare Pages _headers sets immutable one-year browser caching only for content-hashed Vite /assets/* output. HTML and fixed-name public images retain existing caching behavior.
- Blog metadata, content, URLs, canonical/hreflang and existing structured data are unchanged.

## Validation completed locally

- 27 tests and production build passed.
- Metadata build check validates 22 targeted pages and their share fields.
- All 95 generated page bodies match the pre-change baseline after normalizing the intended navigation and hidden-field attributes and excluding the existing nondeterministic map SVG.
- Browser checks after hydration passed for services, FAQ, Chinese/Russian manufacturer pages, a Chinese product page and article 28.
- Existing visible H1s, copy, links and structured data are unchanged.

## Cloudflare work still pending

No Cloudflare account settings have been changed by this branch. Publishing code alone does not fix DNS.

### www DNS and redirect

A public Cloudflare DNS-over-HTTPS query on 2026-11-05 returned Status 3 (NXDOMAIN) for www.mingrihealth.com. Fix this before treating the audit as resolved.

Follow the Pages www-to-apex guide: https://developers.cloudflare.com/pages/how-to/www-redirect/

1. In the correct mingrihealth.com Cloudflare zone, add a proxied www DNS record using the target recommended by the Pages guide/current project setup; retain the working apex records.
2. Create one redirect limited to hostname www.mingrihealth.com, destination https://mingrihealth.com, status 301, preserving the request path and query string. Use Redirect Rules or Bulk Redirects as appropriate for the account. Ensure the www HTTPS certificate is active.
3. Verify https://www.mingrihealth.com/services?source=test redirects once to https://mingrihealth.com/services?source=test and loads successfully. Verify HTTP www also reaches HTTPS apex without loops.
4. Do not change canonical URLs, existing apex routes or Pages preview domains.

### Compression and IPv6: verify before changing

- Requests from this environment received a 403 or TLS failure; these do not establish whether compression or IPv6 is disabled.
- Inspect the actual zone Network/Compression Rules settings. Current Cloudflare compression supports Brotli, Gzip and Zstandard; a missing legacy Brotli toggle is not proof of a problem.
- Check GET responses with supported Accept-Encoding values. Do not infer disabled compression from a HEAD request or a compressed-image response alone.
- Confirm AAAA resolution and an IPv6 HTTPS connection before/after any adjustment.
- Reference: https://developers.cloudflare.com/rules/compression-rules/

### Email protection

- No /cdn-cgi/l/email-protection placeholder exists in the source output. Any such links originate in Cloudflare response transformation.
- Inspect the deployed page with JavaScript enabled and check that Email us still works. Inspect any reported 404 before disabling Email Address Obfuscation for the zone.
- Keep current mailto content and visible contact details unchanged.

### After the user deploys

- Check _headers is present in the deployed build. Confirm /assets/*.js and /assets/*.css have the new Cache-Control, while HTML and fixed-name images do not receive immutable caching.
- Check www redirect, canonical/hreflang and non-blog sharing cards on the production domain.
- Re-run the crawl; compare actual findings rather than expecting a particular audit score or ranking change.
- Search Console URL inspection and LinkedIn share-cache refresh require the relevant account.

## Rollback

Revert this branch's source commit and redeploy to undo source metadata/caching changes. Any Cloudflare dashboard change must be reverted separately in the same account. Keep a record of prior DNS and rule values before making dashboard changes.
