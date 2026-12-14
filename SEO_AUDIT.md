# Technical SEO Audit — Inova Diagnostics

**Audit date:** 14 December 2026  
**Scope:** Next.js App Router source in this repository, current business data supplied in the request, and public Google Search Central / web.dev guidance.  
**Status:** Baseline audit completed before code changes. The user approved proceeding; implementation follow-up is recorded below.

## Executive summary

The project is a Next.js 16.4.5 App Router site with server-rendered route templates, a shared client-side site shell, and local SEO helpers. It is not a CMS or client-rendered SPA. The current code has a usable technical SEO foundation, but its production indexing depends on deployment variables, the sitemap only lists `/`, the catch-all route can render generic content for unknown URLs, and the test/location content is too thin or unverified for the requested search intent. The CheckLab route contains clearly fictional patient and clinical data but is not explicitly marked noindex. The current structured-data generators are not wired to emit local-business data.

The supplied business record has unresolved fields and one material conflict with the current site: this request says the exact name is **Inova Diagnostics** and the hours are **24HRs**, while the code currently uses **Inova Laboratory & Diagnostics Ltd** and Monday–Friday 8am–9pm / Saturday 8am–5pm. This audit treats the latest supplied values as authoritative. City/service areas, the actual test catalogue, accreditation/licence details, and social profile URLs are supplied as placeholders and must remain clearly marked TODO until confirmed.

The findings below describe the code as it existed during the baseline audit. Code changes were made after the audit was shared and approved. Existing URL paths were retained; the blog index and article routes were restored/added because the current request explicitly asks for them.

## Implementation follow-up

| Severity | Baseline issue | Result in code |
| --- | --- | --- |
| High | Placeholder canonical origin, conditional robots policy, and missing host redirects | Canonical default is the supplied apex host; robots permits crawling and references the sitemap; `proxy.ts` redirects the supplied `www` host and HTTP requests to HTTPS apex. Deployment/CDN behavior remains to be verified live. |
| High | Sitemap listed only `/` and generic unknown slugs could render repeated content | Sitemap registry now contains the verified public routes; unknown slugs call `notFound()`. Unconfirmed pages are noindex and excluded. |
| High | Missing service, location and patient-question content; offered test list and coverage areas were placeholders | Added Garki II location, contact, FAQ, and six patient guides. Example test routes remain noindex and explicitly say availability, prices and turnaround require confirmation. The location copy uses only the supplied Garki II location. |
| High | CheckLab demo could be mistaken for real patient data | The demo is noindex, has a prominent fictional-data warning, uses a corrected heading, and no longer loads third-party profile images. |
| High | Unsupported ranking, credential, impact and sample testimonial claims | Unsupported ranking/experience/impact/testimonial claims were removed or replaced with supplied contact/location facts and a feedback invitation. No review markup was added. |
| High | Local business schema generator was unused | Organization, MedicalOrganization/MedicalLaboratory, and WebSite JSON-LD are wired into the shared layout with supplied NAP, coordinates, hours and logo. Unprovided areas, social profiles, price range and credentials are omitted. |
| High | Contact route lacked complete NAP, hours, and map | `/contact` now renders the supplied contact details, click-to-call and WhatsApp links, map, and hours. A separate Garki II location page has the same location facts. |
| Medium | Generic or duplicate metadata, weak local headings and missing canonical/OG metadata | Page metadata now includes per-route titles, bounded descriptions, self-canonicals, robots policy, Open Graph and Twitter cards. Primary headings name the service/location where relevant. |
| Medium | No shared NAP, breadcrumbs or relevant structured data | NAP is centralized and shown in the shared footer (plus the standalone CheckLab demo footer); visible breadcrumbs emit matching BreadcrumbList JSON-LD; the FAQ page emits FAQPage data matching its visible answers. |
| Medium | Analytics and Search Console tags were placeholders | Optional GA4 and GSC environment settings are implemented, with no fabricated IDs. GA4 call, WhatsApp and form events exclude entered form values. The integrations stay inactive until real IDs and privacy approval are supplied. |
| Medium | Homepage videos were eagerly preloaded | Video preload was changed to `none`; mobile CWV impact still needs measurement on the production host. |
| Medium | Language, mobile contact affordance and policy/trust content gaps | Document language is `en-NG`; mobile call/WhatsApp links and draft privacy/terms routes were added. Legal and medical review remain TODO. |
| Low | Setup/architecture documents described an empty site and old email | `SEO_SETUP.md`, `SYSTEM_ARCHITECTURE.md`, and `docs/backend-guide.md` now describe current routes and behavior. |

### Remaining facts and verification

- The test list, service coverage areas, accreditations/licences, qualified reviewer, named author, social links, prices and result turnaround were not supplied. Affected routes remain noindex until business/clinical review is complete.
- The 24-hour hours are interpreted as every day from the latest business brief; confirm that this interpretation matches the operator’s actual schedule.
- The public origin was unavailable to the web fetcher, and no live hosting, Search Console, GA4, Lighthouse or CrUX access was provided. The deployed redirects, live HTML, field performance and indexing state remain unverified.

## Findings

Severity meanings: **High** = blocks accurate indexing, local visibility, or patient trust; **Medium** = material quality or discoverability gap; **Low** = refinement with limited standalone impact.

### High

| Finding | Evidence | Why it matters / recommended work |
| --- | --- | --- |
| Production indexing and canonical origin depend on deployment configuration that is not present in source. | `lib/seo/config.ts:41-72`; `app/robots.ts:5-15`; `lib/seo/canonical.ts:3-18` | If `NEXT_PUBLIC_SITE_URL` or the production flags are absent, the canonical base falls back to `https://example.com`, indexing is disabled, and `robots.txt` omits the sitemap and disallows crawling outside production. This is a safe preview default, but a production deployment must be checked for its real values. HTTP/HTTPS and `www`/non-`www` redirects are not configured in `next.config.ts`; the canonical host choice and hosting platform are not confirmed. The live domain and host redirects could not be inspected from this environment. |
| Sitemap coverage is incomplete. | `config/seo-routes.json`; `app/sitemap.ts:7-17` | The sitemap is generated only from a manual registry, which currently contains `/` only. It omits the public routes in `app/[...slug]/page.tsx` and `/checklab`. Add only published, canonical, indexable pages after their content and indexing policy are settled. |
| The catch-all page serves generic fallback copy for arbitrary unknown paths. | `app/[...slug]/page.tsx:25-39, 226-230` | Unknown paths can return a plausible generic page and repeated metadata instead of a real 404. That creates low-value, potentially crawlable URLs. Keep known content routes explicit and return `notFound()` for unknown slugs. |
| Search-intent content is missing or too thin, and key business facts needed to write it are unprovided. | `app/[...slug]/page.tsx:7-23`; `components/faq-section.tsx`; `SEO_SETUP.md`; request business data | Existing service pages are short template summaries. There are no dedicated pages for the supplied test examples, no location landing pages, no `/privacy-policy` or `/terms`, and the blog routes were removed in the previous requested change. The current request's `Services/tests offered: [LIST]` and `City/areas: [CITY, AREAS]` are placeholders, so the code does not establish which tests or service areas the business actually offers. Do not publish pages asserting unverified availability, prices, turnaround times, collection areas, credentials, or medical advice. Add verified service/location content after the catalogue and areas are confirmed; use explicit TODO markers where the user asked for placeholders. |
| The CheckLab demo exposes fabricated patient and clinical details without a clear demo boundary or page-level noindex policy. | `app/checklab/page.tsx:32-140, 291, 622-670`; `components/site-chrome.tsx:13` | The page includes fictional names, medications, claims, dates, messages, and an Australian street address. It is linked from the public navigation and footer and has no page-specific metadata; it can inherit the root canonical and title. This is a YMYL trust and canonicalization risk. Preserve the feature only with an unmistakable demo label, safe fictional data, and a deliberate `noindex`/canonical policy—or replace it with the real patient portal link if that is the intended function. |
| Prominent experience, credential, and impact claims are unsupported by the supplied facts. | `app/page.tsx:32-34`; `components/home-hero.tsx:16-20, 204-205`; `components/impact-section.tsx:52-70`; `components/testimonials-section.tsx:13-36, 42-46` | Current copy says “Nigeria's No. 1,” “certified specialists,” “1,000+ Lives saved,” “800+ Lives saved,” and “30+ Years of experience.” Testimonials are labeled samples, but still resemble patient endorsements. No evidence, licence, named reviewer, operating history, or approved patient feedback was supplied. Remove or replace unsupported claims with factual copy and clearly marked TODOs; do not add review markup for sample quotes. |
| Local business structured data is not currently emitted. | `app/layout.tsx:5-8, 30-31`; `lib/seo/structured-data.ts:34-81`; `lib/seo/config.ts:75-100` | The layout emits Organization and WebSite JSON-LD only. A LocalBusiness generator exists but is not called; its coordinates, service areas, social profiles, map URL, and logo are environment-dependent and currently unresolved in code. The new request does provide coordinates, which can be used after the entity type and `24HRs` interpretation are confirmed. Add a MedicalBusiness/MedicalLaboratory schema only with visible, verified facts; schema does not guarantee a ranking or rich result. |
| Contact intent is not served by a dedicated, complete contact page. | `app/[...slug]/page.tsx:22, 200-208`; `components/location-section.tsx:17-35` | `/contact` is rendered by the generic catch-all template and has an address, email, phone, and directions link, but its own page does not embed the map or show opening hours/WhatsApp. The map embed is only in the homepage location section. Implement a dedicated contact page with the supplied full NAP, map, hours, and click actions. |

### Medium

| Finding | Evidence | Why it matters / recommended work |
| --- | --- | --- |
| Brand identity, hours, and entity name conflict with the latest supplied business data. | `app/page.tsx:13-17`; `components/site-footer.tsx:67-71, 97`; `components/location-section.tsx:4, 69-72`; `lib/seo/config.ts:55-95` | Current code uses “Inova Laboratory & Diagnostics Ltd” and 8am–9pm / 8am–5pm, while the latest brief says name **Inova Diagnostics** and hours **24HRs**. Reconcile these everywhere, including title, visible NAP, metadata, and JSON-LD. Do not infer whether “24HRs” means every day until confirmed; if it means 24/7, encode the corresponding opening-hours value consistently. |
| Current page metadata is not sufficiently local or action-oriented, and one title is verbose. | `app/page.tsx:12-18`; `app/[...slug]/page.tsx:226-230`; `lib/seo/metadata.ts:33-95`; `app/checklab/page.tsx` | Most route descriptions are short template intros without Abuja/Garki context or a next step. The homepage title is long and begins with the previous legal-name variant. CheckLab lacks a page-specific title/description. Write distinct titles and descriptions that match each page and the approved business facts. Google recommends clear, concise titles and unique, relevant descriptions; the requested 60-character and 150–160-character targets are editorial guardrails, not fixed Google display limits. |
| Headings do not consistently target brand plus location/service intent. | `components/home-hero.tsx:191-199`; `app/[...slug]/page.tsx:58-63`; `app/checklab/page.tsx:291` | The homepage H1 is a rotating slogan with no Abuja/Garki wording; informational-page H1s are route labels; CheckLab's H1 addresses a fictional person. Keep one clear page-level H1 as a content/accessibility convention and make it accurately describe each page. Google does not require a keyword-stuffed H1 or promise a ranking from exact-match headings. |
| Shared NAP is not present as a shared sitewide element. | `components/site-footer.tsx:64-73`; `app/page.tsx:23-38`; `components/site-chrome.tsx:13-21` | The homepage top strip and footer show partial NAP; CheckLab bypasses the shared header/footer. Centralize the approved name, address, hours, phone, email, and WhatsApp URL to avoid drift and use the same values in visible content and schema. |
| Breadcrumbs are not available sitewide and there is no breadcrumb JSON-LD attached to routes. | `app/[...slug]/page.tsx:50-54`; `lib/seo/structured-data.ts:119-139` | The catch-all page has a one-level visual breadcrumb; the homepage and CheckLab do not. Add route-aware visible breadcrumbs where useful and matching structured data on pages with a breadcrumb trail. |
| Structured data generators exist but article, service, FAQ, page, and breadcrumb entities are not connected to live page content. | `lib/seo/structured-data.ts`; `app/layout.tsx:30-31`; `components/faq-section.tsx` | Wire structured data only where the visible page supports it, with accurate NAP and no fabricated price/review/credential values. `SearchAction` is not appropriate unless a real sitewide search feature exists; the FAQ search only filters that page. |
| Social share image and verification/analytics IDs are not configured. | `lib/seo/config.ts:64-65`; `lib/seo/metadata.ts:26-95`; `app/layout.tsx` | Open Graph/Twitter image output is conditional on a configured image; no image is set in code. The request includes `[GA4 ID]` and `[GSC token]`, not actual identifiers. Add approved assets/IDs when provided; do not emit literal placeholder verification values or send analytics events containing patient or form PII. |
| Home-page hero sends two videos with `preload="auto"` and rotates media/copy in client JavaScript. | `components/home-hero.tsx:24-145, 149-176` | Preloading both hero videos can compete with the LCP asset on slow mobile connections. Keep the server-rendered first message, but measure mobile performance and reduce eager media transfer (poster-first / lazy or metadata preload) if the deployed LCP warrants it. No Lighthouse or field CWV baseline is available, so no current score or improvement can be claimed. |
| Client-side animation and smooth-scroll libraries add JavaScript on public routes. | `components/home-hero.tsx:1-5`; `components/site-chrome.tsx:1-21`; `components/smooth-scroll.tsx:1-33`; `package.json` | GSAP and Lenis run in client components. They are not automatically a ranking problem, but they add transfer and main-thread work. Preserve the design and measure INP/JS cost before deciding whether to reduce code or scope effects. |
| Image and third-party delivery have not been measured across all routes. | `components/interactive-gallery.tsx`; `components/impact-section.tsx`; `components/testimonials-section.tsx`; `app/checklab/page.tsx:142-148`; `next.config.ts:21-23` | Next/Image and AVIF/WebP outputs are configured for most marketing imagery, but CheckLab uses raw external avatar `<img>` elements and imported source assets include large PNG/JPEG files. Check actual dimensions, transfer sizes, loading priority, remote requests, and alt text in the production build. The performance target needs lab and field measurement, not source inspection alone. |
| Language and mobile contact affordances need refinement. | `app/layout.tsx:28`; `components/location-section.tsx:63-67`; `components/site-footer.tsx:69-71` | The document language is `en`, not `en-NG`. Call and WhatsApp are present in the footer/location section, but there is no persistent mobile contact action. Set the locale as requested and verify tap target size, labels, contrast, and keyboard behavior during implementation. |
| Policy and trust pages are absent. | Route inventory (`app/`) | `/privacy-policy` and `/terms` do not exist. A visible medical information disclaimer and named/ TODO reviewer byline are also absent. Add accurate policy pages using the actual data practices and mark clinical review as TODO until a qualified reviewer is identified. |

### Low

| Finding | Evidence | Why it matters / recommended work |
| --- | --- | --- |
| Some image alternatives describe the component rather than the image or organization. | `app/checklab/page.tsx:142-148, 186-190`; `components/site-header.tsx:292-300, 540-548` | Several image alts are generic (`Profile`, `Inova`). Improve only when the image communicates content; use empty alt for decorative images. Do not add keywords to alt text where they do not describe the image. |
| The application manifest and some default metadata still use general business descriptions. | `lib/seo/config.ts:55-64`; `app/manifest.ts:5-17` | Once the approved business identity and canonical host are set, use the same site name/description in default metadata, manifest, and social metadata. |
| SEO setup and architecture docs contain stale pre-site / pre-change descriptions. | `SEO_SETUP.md`; `SYSTEM_ARCHITECTURE.md`; `docs/backend-guide.md` | These documents still describe an intentionally blank site, old email, and a blog route that was removed in the prior task. Update them after the implementation scope is settled so operational guidance matches the actual app. |

## Data required before publishable medical/service copy

Use these exact provided values as the source of truth, subject to resolving the name/hours conflict noted above:

- Name in this latest brief: `Inova Diagnostics`
- Address: `No 29 Port Harcourt Crescent, Off Gimbiya street, Opposite FIRS, Garki II Abuja`
- Phone / WhatsApp: `+2349035261055`
- Email: `info@inovadiagnosticsng.com`
- Hours: `24HRs` (confirm whether 24 hours every day)
- Coordinates: `9.03931152070714, 7.501784199999999`

Keep these as visible TODOs until verified by the business:

- City and coverage areas (`[CITY, AREAS]`)
- Tests actually offered (`[LIST]`)
- Accreditations/licences, or confirmation of “none yet”
- Social profile URLs
- GA4 measurement ID and Search Console verification token
- Named medical reviewer, staff qualifications, years of operation, turnaround times, and current prices

The examples in the keyword list are not treated as confirmation that every test is currently available. Avoid a “best”, “24 hour”, home-collection, turnaround, or price claim unless the supplied business data supports it.

## Standards notes

- Google Search Essentials prioritize helpful, reliable, people-first content, crawlable links, and accurate representation. Google gives additional weight to E-E-A-T-aligned signals for topics that can affect health, while E-E-A-T itself is not a single direct ranking factor. See [Search Essentials](https://developers.google.com/search/docs/essentials) and [Creating helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).
- Titles should be clear, concise, and page-specific. Snippets may be generated from page text or a meta description and are truncated to fit; Google specifies no fixed meta-description length. See [title-link guidance](https://developers.google.com/search/docs/appearance/title-link) and [snippet guidance](https://developers.google.com/search/docs/appearance/snippet).
- Canonicals, redirects, and sitemap entries are signals that should agree. The sitemap should contain canonical URLs intended for indexing. See [canonicalization](https://developers.google.com/search/docs/crawling-indexing/canonicalization) and [sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap).
- Current “good” Core Web Vitals thresholds are LCP ≤ 2.5s, INP ≤ 200ms, and CLS ≤ 0.1 at the 75th percentile. They are user-experience thresholds, not a ranking guarantee. See [web.dev Core Web Vitals thresholds](https://web.dev/articles/defining-core-web-vitals-thresholds) and [Google page-experience guidance](https://developers.google.com/search/docs/appearance/page-experience).
- Local results are influenced primarily by relevance, distance, and prominence; the site code cannot guarantee local rankings. Claiming and maintaining the real Business Profile and consistent external listings remain necessary. See [Google's local-ranking guidance](https://support.google.com/business/answer/7091?hl=en-11).
- LocalBusiness structured data can express verified address, contact, hours, and location facts, but Google does not guarantee a rich result. See [Local Business structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business).

## Audit limits

- The public origin was not reachable through the available web fetch, so live HTML, deployed redirects, production headers, robots/sitemap responses, mobile rendering, and real URL status codes were not verified.
- No Google Search Console, GA4, Business Profile, Lighthouse, CrUX, or hosting-platform access was available. Baseline rankings, impressions, traffic, Core Web Vitals field data, indexing state, and deployment cache behavior remain unknown.
- This audit covered the route files, shared layouts/components, SEO helpers/configuration, routing config, package scripts, and architecture/setup documents present in the repository. External LIS behavior is outside this codebase.

## Files reviewed

`app/**`, `components/**`, `lib/seo/**`, `config/seo-routes.json`, `scripts/validate-seo.mjs`, `next.config.ts`, `package.json`, `SEO_SETUP.md`, `SYSTEM_ARCHITECTURE.md`, `docs/backend-guide.md`, `public/**`, and the local font/media assets referenced by the app.
