# Inova Labs website: system architecture

## Scope

This document describes the code in this repository. It is the public Inova Labs marketing website, built with Next.js 16.4.5, React 19, and TypeScript. The cloud laboratory information system (LIS) at <https://lis.inovadiagnosticsng.com/> is a separate application. This repository contains a navigation link to it, but does not contain its implementation, API contract, authentication, hosting configuration, or database schema.

## High-level view

```mermaid
flowchart LR
  Visitor[Public visitor or staff browser] -->|HTTPS page request| Hosting[Next.js website host]
  Hosting -->|renders route and assets| Visitor
  Visitor -->|internal navigation| Site[Inova Labs public website]
  Site -->|Staff LIS link; separate HTTPS session| LIS[Cloud LIS application]
  LIS -->|its own API and data access| LISBackend[External LIS services]
  LISBackend --> LISDB[(External LIS database)]
  Site -. no connection configured in this repository .-> SiteDB[(No website database configured)]
  Visitor -->|appointment form prepares mailto URL| Email[Visitor's email application]
  Email -->|user sends enquiry| Inbox[info@inovamedlab.com]
```

The LIS and its database are shown as an external conceptual flow only. The exact components behind the LIS URL have not been verified from this codebase. The public website has no configured database connection, server-side API route handlers, ORM, or database schema. It should not be described as querying the LIS database.

## Request and rendering flow

1. A browser requests a public URL over HTTPS from the host running this Next.js application.
2. Next.js resolves the App Router route and renders React output. Pages and layouts are server components by default; components that need browser state or event handlers declare `"use client"`.
3. The response includes HTML and the client assets needed for interactive parts. In-app navigation uses Next.js `Link` where appropriate. The external LIS link is a normal HTTPS anchor, opens a separate tab, and does not pass application data or credentials from this website.
4. Static image, video, font, logo, and icon assets are served from the repository's `public/`, `fonts/`, and imported local asset files. Next/Image is used for responsive image rendering.

The root layout (`app/layout.tsx`) supplies global typography and CSS, structured organization and website JSON-LD, smooth scrolling, the site footer, and the appointment dialog experience. The home page (`app/page.tsx`) composes the header and marketing sections. The blog page (`app/blog/page.tsx`) renders the in-repository dataset in `lib/blog-posts.ts`; it does not fetch posts from a CMS or database.

## Routes and API surface

### Pages in this repository

| Path | Implementation | Behavior |
| --- | --- | --- |
| `/` | `app/page.tsx` | Public marketing homepage and site header |
| `/blog` | `app/blog/page.tsx` | Blog/editorial content from `lib/blog-posts.ts` |
| unmatched paths | `app/not-found.tsx` | Branded 404 page |

The header also contains links to paths such as `/services`, `/departments`, `/checklab`, `/contact`, and `/appointment`; those destinations are not implemented as route files in this repository. `/appointment` is intercepted by the client-side appointment experience to open a dialog rather than navigate to a page.

### API routes

There are **no application API routes** in this repository: no `app/api/**/route.ts` handlers and no `pages/api/**` handlers. Consequently, the public site exposes no first-party REST/GraphQL endpoint here for appointments, patient results, staff login, LIS operations, or database reads/writes. The `api` text in the Google Maps URL query parameter is part of Google's external URL and is not an API endpoint implemented by this project.

Next.js metadata endpoints are present (`app/robots.ts`, `app/sitemap.ts`, `app/manifest.ts`, plus `app/icon.svg`). They generate site metadata/resources; they are not business APIs and do not access the LIS or a database.

## Data and persistence

- There is no database driver, ORM, migration, connection string, or database schema in the checked-in project files.
- Blog entries are static TypeScript objects in `lib/blog-posts.ts` and are bundled with the application at build/render time.
- SEO descriptions and canonical settings are local code/configuration (`lib/seo/**` and `config/seo-routes.json`). Structured data is generated in-process.
- The appointment wizard (`components/appointment-wizard.tsx`) reads the entered fields in the browser and constructs a `mailto:info@inovvadiagnosticsng.com` URL. The visitor's email application handles sending. The form does not POST to this website, a server route, or a database, and the website cannot confirm that the visitor sent the email.
- The LIS may persist clinical and laboratory data in its own service/database, but this repository reveals no details about that system's tables, API, access policy, or deployment. Those details require the LIS source, API documentation, or infrastructure configuration.

## Key communication flows

### Staff access to cloud LIS

The header's **Staff LIS** link opens `https://lis.inovadiagnosticsng.com/` in a new tab. The browser then establishes a direct HTTPS session with that host. This website does not proxy the request, authenticate staff, exchange tokens, or send patient/staff data to the LIS. LIS authentication and any subsequent browser-to-LIS API/database communication belong to the external LIS system.

### Appointment enquiry

The global `AppointmentExperience` listens for clicks on links with `/appointment`, opens its dialog, and renders `AppointmentWizard`. On form submit, the wizard creates an encoded email subject/body with the visitor's details and exposes a mail link. The user must follow that link in an email application and send it. There is no backend acknowledgement or persistence in this flow.

### External map

`components/location-section.tsx` embeds a Google Maps iframe and provides a Google Maps search link. These requests go to Google from the visitor's browser; this repository does not provide a maps proxy or store map data.

## Main code areas

| Area | Files | Responsibility |
| --- | --- | --- |
| App Router shell and routes | `app/layout.tsx`, `app/page.tsx`, `app/blog/page.tsx`, `app/not-found.tsx` | Shared document shell and page composition |
| Header and navigation | `components/site-header.tsx` | Desktop/mobile menus, external Staff LIS access, appointment CTA |
| Appointment interaction | `components/appointment-experience.tsx`, `components/appointment-wizard.tsx` | Browser-side dialog and mailto enquiry preparation |
| Homepage sections | `components/*.tsx` | Marketing, service, location, and content sections |
| Blog content | `lib/blog-posts.ts` | Local, static post data |
| SEO | `lib/seo/**`, `app/robots.ts`, `app/sitemap.ts`, `app/manifest.ts` | Metadata, structured data, canonical and crawler resources |
| Runtime configuration | `next.config.ts` | Compression, image formats, caching-related flags, and response security headers |

## Security and trust boundaries

- The website and LIS are separate origins and trust boundaries. The external LIS link uses `target="_blank"` with `rel="noopener noreferrer"`.
- The public website's Next.js config sets `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and production-only HSTS. The hosting platform must still terminate TLS and should be configured consistently with production security requirements.
- No LIS credentials, patient data, tokens, or database secrets should be added to this public-site client bundle. A future integration should use a documented, authenticated server-side API boundary and explicit authorization rules.
- This repository alone cannot establish the LIS's authentication method, session cookie settings, encryption at rest, backups, audit logging, availability, or regulatory controls.

## Operational implications and extension points

The public site can be deployed as a Next.js application using the project's `build` and `start` scripts or a compatible Next.js host. The repository does not declare a database or CMS dependency. Updating the static blog currently requires changing `lib/blog-posts.ts` and redeploying.

If the site later needs to submit appointments directly or retrieve data from another service, add a server-side route handler or server-side data layer and document the upstream API, authentication, validation, error behavior, and data retention. Do not connect a browser component directly to a private database. If LIS integration is desired, first obtain the LIS vendor's supported API and security contract; the current Staff LIS link is a launch link only.
