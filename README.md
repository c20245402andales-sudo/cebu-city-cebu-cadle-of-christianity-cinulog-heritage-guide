# Cebu City Heritage Guide

A responsive four-page cultural heritage and tourism guide for Cebu City, Cebu. The website presents the city's Christian origins, historic landmarks, Sinulog culture, civic celebrations, visitor information, and respectful travel guidance.

## Technologies

- Astro
- Tailwind CSS v4
- GSAP with ScrollTrigger
- JavaScript
- Vercel deployment

## Main Features

- Four accessible, independently routed pages
- Shared layout, header, footer, page header, section, and card components
- Structured landmark, festival, and highlight data
- Landmark search, category filtering, and grid/list views
- Editorial Sinulog feature and heritage-led home storytelling
- Persistent light/dark theme with `localStorage`
- GSAP page and scroll reveal animations
- Scroll progress indicator
- Reduced-motion support
- Resend-powered visitor inquiry form with server-side validation and spam controls
- Responsive local WebP imagery with JPEG fallbacks and descriptive alternative text

## Routes

- `/` — Home
- `/landmarks` — Heritage & Landmarks
- `/festivals` — Festivals & Cultural Events
- `/visit` — Visitor Guide & Tourism Desk

## Project Structure

```text
src/
├── components/
├── data/
├── layouts/
├── pages/
├── scripts/
└── styles/
public/
└── images/
```

## Installation

Use Node.js 22.23.4 or newer.

```sh
npm install
```

## Development

```sh
npm run dev
```

Astro serves the site locally at `http://localhost:4321`.

The Vercel adapter does not support `astro preview`. For convenience, `npm run preview` runs the same Astro development server; it does not serve or emulate the production Vercel build. Use `npm run build` to verify the production build.

## Production Build

```sh
npm run build
```

## Type Checking

```sh
npm run check
```

Open Graph metadata, canonical URLs, and the sitemap use the configured production site origin. Set `SITE_URL` to the real HTTPS origin at build time, or let Vercel provide `VERCEL_PROJECT_PRODUCTION_URL`. Until one is configured, canonical and sitemap output are omitted rather than generated with a placeholder domain.

## Contact Form Email Setup

The contact form submits to an Astro server route and uses Resend. The website pages remain statically generated; only `/api/contact` runs on demand through the Vercel adapter. Use `npm run dev` to test the form locally; `npm run preview` is an alias for that same server, not a production-function emulator.

1. Copy `.env.example` to `.env` for local testing. Restart the dev server after changing `.env`.
2. Set `RESEND_API_KEY` to a private Resend API key.
3. Set `CONTACT_TO_EMAIL` to your inbox and `CONTACT_CC_EMAIL` to the teacher's inbox.
4. Verify a domain you own in Resend, then set `RESEND_FROM_EMAIL` to a sender address on that verified domain. Do not use a Gmail address as the sender.
5. Add all four values to the Vercel project's Environment Variables for the deployment environments you use, then redeploy.

Each accepted inquiry is sent to `CONTACT_TO_EMAIL` and copied to `CONTACT_CC_EMAIL`; the visitor's address is used only as `replyTo`. The former test sender, `onboarding@resend.dev`, is not used because Resend restricts it to the account email. A verified sender domain is needed to send reliably to both inboxes. Do not commit `.env` files or API keys. The included `.env.example` contains placeholders only.

## Deployment

The project is configured for Vercel with `@astrojs/vercel`.

- GitHub repository: `https://github.com/c20245402andales-sudo/cebu-city-cebu-cadle-of-christianity-cinulog-heritage-guide`
- No production URL is configured in this repository yet. Configure the actual Vercel production domain before relying on canonical URLs or the generated sitemap.
