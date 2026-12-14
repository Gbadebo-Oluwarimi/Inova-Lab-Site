# SEO and production setup

The site uses Next.js 16.4.5 App Router pages, server-rendered route content, the Next.js Metadata API, an indexable-route registry, and Schema.org JSON-LD. The production canonical origin defaults to `https://inovadiagnosticsng.com`; `www` and HTTP requests for that host are redirected to HTTPS on the apex host by `proxy.ts`.

## Verified business values currently in code

- Name: Inova Diagnostics
- Address: No 29 Port Harcourt Crescent, Off Gimbiya Street, Opposite FIRS, Garki II Abuja
- Phone and WhatsApp: `+2349035261055`
- Email: `info@inovadiagnosticsng.com`
- Hours supplied: 24 hours every day
- Coordinates: `9.03931152070714, 7.501784199999999`

The test catalogue, service areas, accreditations/licences, named staff and medical reviewers, social profiles, prices, result times, GA4 ID and Search Console verification token were not provided. The code does not emit those missing values as facts. Test and article routes with unconfirmed content are noindex and omitted from the sitemap pending verification/review.

## Environment settings

Set these in the production deployment environment:

```env
NEXT_PUBLIC_SITE_URL=https://inovadiagnosticsng.com
SEO_INDEXING_ENABLED=true
NEXT_PUBLIC_GA4_ID=TODO
NEXT_PUBLIC_GSC_TOKEN=TODO
```

`NEXT_PUBLIC_SITE_URL` defaults to the supplied apex domain and must remain the same canonical HTTPS host. `SEO_INDEXING_ENABLED=false` makes page metadata noindex; do not use it on the public production deployment. `NEXT_PUBLIC_GA4_ID` is ignored unless it matches a GA4 `G-...` measurement ID. `NEXT_PUBLIC_GSC_TOKEN` is ignored unless it resembles a verification token. No real analytics or Search Console credentials were supplied, so these integrations are inactive until configured.

The app-level proxy redirects requests for `inovadiagnosticsng.com` and `www.inovadiagnosticsng.com` to HTTPS `inovadiagnosticsng.com`. The hosting/CDN layer must pass trusted `x-forwarded-host` and `x-forwarded-proto` values, or enforce the same redirect itself. Hosting platform details were not provided; verify this behavior on the actual production host before launch.

## Indexing and routes

- `app/robots.ts` permits crawling and references the canonical sitemap.
- `app/sitemap.ts` emits only entries in `config/seo-routes.json` marked `indexable: true`.
- Add a route to that registry only when it exists, has accurate unique content and metadata, returns successfully, and is intended for Google indexing.
- Keep utility, draft, unverified service, clinical-review-pending, and fictional demo pages noindex and out of the sitemap.
- Route metadata uses `createPageMetadata()` to set a self-canonical, unique title/description, Open Graph and Twitter tags. Blog and draft pages intentionally remain noindex until approval.
- Unknown catch-all paths return the branded `app/not-found.tsx` page rather than generic copy.

## Structured data

The root layout renders Organization, MedicalOrganization/MedicalLaboratory, and WebSite JSON-LD with the supplied name, address, telephone, email, location, opening hours, and logo. Missing price range, service areas and social links are omitted. Breadcrumb JSON-LD is rendered with visible breadcrumbs. FAQPage schema is emitted only beside the matching visible questions. Blog article schema omits an author name until the business supplies one. No review, price, accreditation, or named expert schema is fabricated.

Validate deployed JSON-LD using Schema.org Validator and Google's Rich Results Test. Schema validity does not guarantee a Google rich result.

## Analytics and verification

When a valid `NEXT_PUBLIC_GA4_ID` is configured, the site loads GA4 and records call clicks, WhatsApp clicks, and form submission events without sending field values. The appointment form currently creates a `mailto:` draft; it does not submit data to a server or create a booking. Review consent, cookie, and privacy requirements before enabling analytics.

Set `NEXT_PUBLIC_GSC_TOKEN` only after generating the site's actual Google Search Console HTML-tag token. Do not deploy a TODO value. The draft privacy notice must be completed and approved before enabling analytics.

## Performance and hosting

- `next.config.ts` enables compression, AVIF/WebP image optimization, and week-long revalidation caching for public `/images/` assets. Next.js hashed build assets use the framework's immutable caching behavior.
- The homepage video elements use `preload="none"`; they may play after hydration. `next/font/local` uses one local family with `display: swap`.
- Measure production Core Web Vitals and Lighthouse on a representative mobile device/network. No Lighthouse, CrUX, or Search Console access was available, so no before/after score is claimed.
- The hosting provider was not identified. Configure TLS, trusted forwarding headers, gzip/Brotli, and cache behavior at the deployment/CDN layer, then verify redirects and response headers against the live site.

## Local checks

```sh
npm run seo:validate
npm run lint
npm run build
```

The package has no test script. For live checks after deployment, run:

```sh
SEO_CHECK_URL=https://inovadiagnosticsng.com npm run seo:validate
```

Live endpoint, redirect, and mobile performance checks require a deployed origin. Before publishing service or health content, supply the actual test list, service areas, credentials, current prices/timings if displayed, and a qualified medical reviewer.
