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
- Responsive visitor inquiry form
- Locally served, optimized Cebu imagery with descriptive alternative text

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

## Production Build

```sh
npm run build
npm run preview
```

## Deployment

The project is configured for Vercel with `@astrojs/vercel`.

- GitHub repository: `https://github.com/c20245402andales-sudo/cebu-city-cebu-cadle-of-christianity-cinulog-heritage-guide`
- Live Vercel URL: `https://your-project.vercel.app`

Replace both placeholders after publishing.
