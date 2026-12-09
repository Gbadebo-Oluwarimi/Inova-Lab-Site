# Backend and workflow guide

## Architecture overview

This repository is a public, frontend-only Next.js App Router website. The application routes live in `app/`; reusable UI lives in `components/`; SEO helpers live in `lib/seo/`. Next.js 16.4.5 renders the site and serves static assets. The website has no API route handlers (`route.ts`), server actions (`"use server"`), database client, schema/migrations, authentication provider, or server-side external-service client in the repository. No database writes or reads are implemented here. The CheckLab demo keeps its deliberately fictional state in React component memory only.

`app/layout.tsx` provides the shared font, global `SiteHeader`, `SiteFooter`, `AppointmentExperience`, smooth-scroll wrapper, metadata defaults and JSON-LD. `app/page.tsx` composes the home page. Informational pages are served by `app/[...slug]/page.tsx`; the patient demo is `app/checklab/page.tsx`; blog listing is `app/blog/page.tsx`. `components/site-header.tsx` owns the desktop and mobile mega-menu configuration. `components/appointment-experience.tsx` and `components/appointment-wizard.tsx` provide a client-side appointment enquiry that creates an email link; it does not submit to a backend.

## API reference by feature

### HTTP API routes

There are no API endpoints in this repository. No route handler accepts HTTP inputs, performs permission checks, queries a database, calls an external service, or returns API error responses. The Next.js page routes return rendered UI, not a data API.

### Appointment enquiries

There is no API endpoint. The caller is `components/appointment-experience.tsx`; it opens `components/appointment-wizard.tsx`. The wizard collects enquiry details in client state, then builds a `mailto:info@inovamedlab.com` link. Inputs remain in the browser; there is no server validation, persistence, permission check, delivery confirmation, or backend error handling. The user’s email client must send the message. No booking is created by this website.

### Patient results and CheckLab

There is no API endpoint, account system, or patient database integration. `app/checklab/page.tsx` holds `signedIn` and selected report ID in React state. “Try demo portal” switches the local UI to a hard-coded fictional patient and three hard-coded test records. Selecting a released test shows hard-coded measurements. The processing test has no report action. Sign-out resets the component state. Refreshing the page resets the demo. There are no credentials, permission checks, database queries, external service calls, persistence, or backend error responses; this demo must not be used for real patient data.

### Blog and content

`app/blog/page.tsx` reads local in-repository content from `lib/blog-posts.ts` (no database call). Blog category menu links are served by `app/[...slug]/page.tsx` as locally authored informational pages; there is no category API or CMS integration.

## Catalogue, lab orders and results lifecycle

These entities and workflows are not implemented in this repository. The public site describes testing but has no test catalogue table or model, lab order table or model, patient/result table or model, API routes, server actions, or direct database calls. Consequently there are no record IDs, collections/tables, query filters, changed fields, status transitions, deletion behavior, permission checks, or persistence side effects to trace. Catalogue create/read/update/delete: **unimplemented**. Lab order create/read/update/delete: **unimplemented**. Patient result create/read/update/delete: **unimplemented**. The CheckLab sample records are in-file demo constants, not persisted records; their deletion and updates are **unimplemented**.

The staff LIS link in `components/site-header.tsx` points to `https://lis.inovadiagnosticsng.com/`, an external system outside this repository. Its APIs, database behavior and permissions cannot be documented from this source tree.

## Where do I make this change?

| Maintenance task | Source |
| --- | --- |
| Change desktop/mobile navigation labels, links, featured cards or dropdown groups | `components/site-header.tsx` (`navigation`, `menuData`) |
| Change global header/footer or shared shell | `app/layout.tsx`, `components/site-header.tsx`, `components/site-footer.tsx` |
| Add or edit an informational destination | `app/[...slug]/page.tsx` (`known` page data and page template) |
| Change Patient Portal demo, test statuses, measurements or sign-in/sign-out UI | `app/checklab/page.tsx` (fictional client-side data only) |
| Change appointment enquiry interaction | `components/appointment-experience.tsx`, `components/appointment-wizard.tsx` |
| Change blog content | `lib/blog-posts.ts`, `app/blog/page.tsx` |
| Change SEO defaults or canonical metadata | `lib/seo/metadata.ts`, `lib/seo/config.ts`, `lib/seo/canonical.ts` |
| Add a real booking, catalogue, order or results backend | No implementation exists; add the chosen authenticated API/service and persistence layer before connecting production patient data |
