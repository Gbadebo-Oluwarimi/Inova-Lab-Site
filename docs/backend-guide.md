# Backend and workflow guide

## Architecture overview

This repository is a public, frontend-only Next.js App Router website. The application routes live in `app/`; reusable UI lives in `components/`; SEO helpers live in `lib/seo/`. Next.js 16.4.5 renders the site and serves static assets. The website has no API route handlers (`route.ts`), server actions (`"use server"`), database client, schema/migrations, authentication provider, or server-side external-service client in the repository. No database writes or reads are implemented here. The CheckLab demo keeps its deliberately fictional state in React component memory only.

`app/layout.tsx` provides the shared font, global `SiteHeader`, `SiteFooter`, `AppointmentExperience`, smooth-scroll wrapper, metadata defaults, analytics hook, and JSON-LD. `app/page.tsx` composes the home page. Informational pages are served by `app/[...slug]/page.tsx`; contact, FAQ, location, policy and blog routes have explicit page files. The CheckLab demo is split between `app/checklab/page.tsx` (server metadata) and `app/checklab/checklab-demo.tsx` (fictional client UI). Patient guides are in `lib/blog-content.ts`. `components/site-header.tsx` owns the desktop and mobile mega-menu configuration. The appointment enquiry creates an email draft; it does not submit to a backend.

## API reference by feature

### HTTP API routes

There are no API endpoints in this repository. No route handler accepts HTTP inputs, performs permission checks, queries a database, calls an external service, or returns API error responses. The Next.js page routes return rendered UI, not a data API.

### Appointment enquiries

There is no API endpoint. The caller is `components/appointment-experience.tsx`; it opens `components/appointment-wizard.tsx`. The wizard collects enquiry details in client state, then builds a `mailto:info@inovadiagnosticsng.com` link. The user must follow that link in an email application and send it. There is no server validation, persistence, permission check, delivery confirmation, or backend error handling. No booking is created by this website.

### Patient results and CheckLab

There is no API endpoint, account system, or patient database integration. `app/checklab/checklab-demo.tsx` holds `signedIn` and selected report ID in React state. “Try demo portal” switches the local UI to a hard-coded fictional patient and test records. The page now displays a prominent fictional-data warning and is noindex. There are no credentials, permission checks, database queries, persistence, or backend error responses; the demo must not be used for real patient data.

### Blog and content

`app/blog/page.tsx` and `app/blog/[slug]/page.tsx` read static in-repository content from `lib/blog-content.ts` (no database call). The guides are marked noindex pending clinical review. There is no CMS or category API integration.

## Catalogue, lab orders and results lifecycle

These entities and workflows are not implemented in this repository. The public site describes testing but has no test catalogue table or model, lab order table or model, patient/result table or model, API routes, server actions, or direct database calls. Consequently there are no record IDs, collections/tables, query filters, changed fields, status transitions, deletion behavior, permission checks, or persistence side effects to trace. Catalogue create/read/update/delete: **unimplemented**. Lab order create/read/update/delete: **unimplemented**. Patient result create/read/update/delete: **unimplemented**. The CheckLab sample records are in-file demo constants, not persisted records; their deletion and updates are **unimplemented**.

The staff LIS link in `components/site-header.tsx` points to `https://lis.inovadiagnosticsng.com/`, an external system outside this repository. Its APIs, database behavior and permissions cannot be documented from this source tree.

## Where do I make this change?

| Maintenance task | Source |
| --- | --- |
| Change desktop/mobile navigation labels, links, featured cards or dropdown groups | `components/site-header.tsx` (`navigation`, `menuData`) |
| Change global header/footer or shared shell | `app/layout.tsx`, `components/site-header.tsx`, `components/site-footer.tsx` |
| Add or edit an informational destination | `app/[...slug]/page.tsx` (`known` page data and page template) |
| Change Patient Portal demo, test statuses, measurements or sign-in/sign-out UI | `app/checklab/checklab-demo.tsx` (fictional client-side data only) |
| Change appointment enquiry interaction | `components/appointment-experience.tsx`, `components/appointment-wizard.tsx` |
| Change patient guide content | `lib/blog-content.ts`, `app/blog/page.tsx`, `app/blog/[slug]/page.tsx` |
| Change SEO defaults or canonical metadata | `lib/seo/metadata.ts`, `lib/seo/config.ts`, `lib/seo/canonical.ts` |
| Add a real booking, catalogue, order or results backend | No implementation exists; add the chosen authenticated API/service and persistence layer before connecting production patient data |
