# 1. Setup and design system

## Stack

React 19.2, Vite 8.2, Mantine 9.5 (`@mantine/core`, `@mantine/hooks`), Tabler icons 3.46, oxlint. No router and no other UI library; the one extra view is chosen from the address hash. `@playwright/test` is a development tool for the browser tests, which are not part of this kit.

## Colors in use

| Token | Hex | Used for |
| --- | --- | --- |
| black | `#000000` | Page, sections, drawer, footer |
| cyan.4 | `#2afaef` | Eyebrows, links, dates, tags, icons, outline button |
| cyan.5 (primary) | `#0af7eb` | Solid buttons, chips, glows, lines, progress bar |
| gray.0 | `#f8f9fa` | Headings and titles |
| gray.2 | `#e9ecef` | Info card values |
| gray.3 | `#dee2e6` | Nav links, hero intro, tech names |
| gray.4 | `#ced4da` | Body text |
| gray.5 | `#adb5bd` | Labels and places |
| gray.6 | `#868e96` | Footer |
| dark.4 | `#3f3f46` | Card borders, dividers |
| dark.8 | `#0d0d0f` | Card background |

## Sizes (Mantine names used in the code)

| Name | xs | sm | md | lg | xl |
| --- | --- | --- | --- | --- | --- |
| Spacing | 10px | 12px | 16px | 20px | 32px |
| Font size | 12px | 14px | 16px | 18px | 20px |
| Radius | 2px | 4px | 8px (default) | 16px | |
| Breakpoint | 576px | 768px | 992px | 1200px | 1408px |

Container `lg` is 1140px wide. Body line height is 1.55.

## Fonts

Space Grotesk (300 to 700) for text and headings; JetBrains Mono (400, 500, 600) for anything with the `mono` class. Both load from Google Fonts in `index.html`.

## Search and sharing

`index.html` holds the title, description and social tags. `seo.js` adds the structured data and writes `robots.txt`. The public address set in `vite.config.js` (or `VITE_SITE_URL`) also gives the canonical link, the sharing image address (`public/img/og.jpg`, 1200 x 630) and `sitemap.xml`.

## Note on the CSS

`index.css` also holds `.glow-ring` and `.scanline`, which nothing uses. `.grid-bg` draws a grid that does **not** show, because the hero's inline `background` replaces it. Keep all of it as written to match the current page.

## Source (use exactly as written)

### `package.json`

````json
{
  "name": "new-portfolio",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "oxlint",
    "preview": "vite preview",
    "test": "node --test \"tests/*.test.js\"",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "@mantine/core": "^9.5.0",
    "@mantine/hooks": "^9.5.0",
    "@tabler/icons-react": "^3.46.0",
    "react": "^19.2.8",
    "react-dom": "^19.2.8"
  },
  "devDependencies": {
    "@playwright/test": "^1.66.0",
    "@types/react": "^19.2.17",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.4",
    "oxlint": "^1.75.0",
    "vite": "^8.2.0"
  }
}
````

### `vite.config.js`

````js
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import seo from "./seo.js";

// The public address, used for search and sharing tags. VITE_SITE_URL overrides it.
const SITE_URL = "https://pauljor.pages.dev";

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
    plugins: [react(), seo(loadEnv(mode, process.cwd(), "VITE_").VITE_SITE_URL || SITE_URL)],
    server: {
        open: true,
    },
}));
````

### `seo.js`

````js
// Structured data, address-dependent tags, robots.txt and sitemap.xml.
// The web address comes from VITE_SITE_URL. Without it, nothing that needs an address is written.
import { profile } from './src/data/portfolioData.js'

export default function seo(siteUrl) {
  const base = (siteUrl ?? '').trim().replace(/\/+$/, '')
  const at = (path) => `${base}${path}`

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    address: { '@type': 'PostalAddress', addressLocality: 'Davao City', addressCountry: 'PH' },
    sameAs: [profile.github],
    knowsAbout: ['React', 'Angular', 'Vue.js', 'Python', 'FastAPI', 'Node.js', 'NestJS', 'PostgreSQL', 'MongoDB', 'Docker', 'Playwright'],
    ...(base && { url: at('/'), image: at(profile.photo) }),
  }

  const meta = (key, name, content) => ({ tag: 'meta', attrs: { [key]: name, content }, injectTo: 'head' })

  return {
    name: 'portfolio-seo',

    transformIndexHtml() {
      const tags = [{ tag: 'script', attrs: { type: 'application/ld+json' }, children: JSON.stringify(person), injectTo: 'head' }]
      if (base)
        tags.push(
          { tag: 'link', attrs: { rel: 'canonical', href: at('/') }, injectTo: 'head' },
          meta('property', 'og:url', at('/')),
          meta('property', 'og:image', at('/img/og.jpg')),
          meta('property', 'og:image:width', '1200'),
          meta('property', 'og:image:height', '630'),
          meta('property', 'og:image:alt', `${profile.name}, ${profile.role}`),
          meta('name', 'twitter:image', at('/img/og.jpg')),
        )
      return tags
    },

    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /', ...(base ? ['', `Sitemap: ${at('/sitemap.xml')}`] : []), ''].join('\n')
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots })
      if (!base) {
        this.warn('VITE_SITE_URL is not set: no canonical link, preview image address or sitemap.xml.')
        return
      }
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${at('/')}</loc></url>
</urlset>
`
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: sitemap })
    },
  }
}
````

### `index.html`

````html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/logo.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Full-stack developer in Davao City, Philippines. I build, test and deploy web apps with React, FastAPI, Node.js and Docker. Open to remote work." />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Paul Jor" />
    <meta property="og:title" content="Paul Jor | Full-Stack Developer" />
    <meta property="og:description" content="I build, test and deploy web apps with React, FastAPI, Node.js and Docker." />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="theme-color" content="#000000" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&family=JetBrains+Mono:wght@400;500;600&display=swap"
      rel="stylesheet"
    />
    <title>Paul Jor | Full-Stack Developer in Davao City, Philippines</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
````

### `src/main.jsx`

````jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@mantine/core/styles.css'
import { MantineProvider, createTheme } from '@mantine/core'
import './index.css'
import App from './App.jsx'

const theme = createTheme({
  primaryColor: 'cyan',
  primaryShade: 5,
  colors: {
    cyan: [
      '#e3fffd',
      '#b0fffa',
      '#7dfff6',
      '#4afdf3',
      '#2afaef',
      '#0af7eb',
      '#00d9ce',
      '#00b0a6',
      '#00877f',
      '#005e58',
    ],
    dark: [
      '#d4d4d8',
      '#a1a1aa',
      '#71717a',
      '#52525b',
      '#3f3f46',
      '#27272a',
      '#18181b',
      '#131316',
      '#0d0d0f',
      '#000000',
    ],
  },
  fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
  fontFamilyMonospace: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
  headings: { fontFamily: "'Space Grotesk', sans-serif", fontWeight: '700' },
  defaultRadius: 'md',
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MantineProvider theme={theme} defaultColorScheme="dark">
      <App />
    </MantineProvider>
  </StrictMode>,
)
````

### `src/index.css`

````css
* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  font-family: 'Space Grotesk', sans-serif;
  background: #000;
}

section {
  scroll-margin-top: 70px;
}

::selection {
  background: #0af7eb;
  color: #000;
}

/* scrollbar */
::-webkit-scrollbar {
  width: 10px;
}
::-webkit-scrollbar-track {
  background: #000;
}
::-webkit-scrollbar-thumb {
  background: #0a7f79;
  border-radius: 999px;
}
::-webkit-scrollbar-thumb:hover {
  background: #0af7eb;
}

/* grid / circuit background used behind sections */
.grid-bg {
  position: relative;
  background-image:
    linear-gradient(rgba(10, 247, 235, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(10, 247, 235, 0.06) 1px, transparent 1px);
  background-size: 44px 44px;
  background-position: center top;
}

.grid-bg::after {
  content: '';
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse 60% 50% at 50% 0%, transparent 0%, #000 90%);
  pointer-events: none;
}

.mono {
  font-family: 'JetBrains Mono', ui-monospace, monospace;
}

.nav-link {
  position: relative;
  padding-bottom: 4px;
}

.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: 0;
  width: 0;
  height: 1px;
  background: #0af7eb;
  box-shadow: 0 0 8px #0af7eb;
  transition: width 200ms ease;
}

.nav-link:hover::after {
  width: 100%;
}

.nav-link:hover {
  color: #0af7eb !important;
}

.gradient-text {
  background: linear-gradient(90deg, #0af7eb, #6bfff5 45%, #0af7eb);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0 0 40px rgba(10, 247, 235, 0.35);
}

.terminal-cursor {
  display: inline-block;
  width: 0.55ch;
  background: #0af7eb;
  margin-left: 2px;
  animation: blink 1s step-end infinite;
  box-shadow: 0 0 8px #0af7eb;
}

@keyframes blink {
  0%,
  49% {
    opacity: 1;
  }
  50%,
  100% {
    opacity: 0;
  }
}

.glow-ring {
  position: relative;
}

.glow-ring::before {
  content: '';
  position: absolute;
  inset: -10px;
  border-radius: 999px;
  background: conic-gradient(from 0deg, #0af7eb, transparent 30%, transparent 70%, #0af7eb);
  animation: spin 6s linear infinite;
  opacity: 0.6;
  filter: blur(6px);
  z-index: -1;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.hover-card {
  transition:
    transform 220ms ease,
    box-shadow 220ms ease,
    border-color 220ms ease;
}

.hover-card:hover {
  transform: translateY(-6px);
  border-color: rgba(10, 247, 235, 0.5) !important;
  box-shadow:
    0 20px 40px rgba(0, 0, 0, 0.5),
    0 0 24px rgba(10, 247, 235, 0.18);
}

.portfolio-img-wrap {
  overflow: hidden;
  border-radius: var(--mantine-radius-md);
  position: relative;
}

.portfolio-img-wrap img {
  transition: transform 350ms ease, filter 350ms ease;
  display: block;
  width: 100%;
  height: 220px;
  object-fit: cover;
  filter: grayscale(20%) contrast(1.05);
}

.portfolio-img-wrap:hover img {
  transform: scale(1.08);
  filter: grayscale(0%) contrast(1.1);
}

.scanline {
  position: relative;
  overflow: hidden;
}

.scanline::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, #0af7eb, transparent);
  opacity: 0.6;
  animation: scan 5s linear infinite;
  z-index: 1;
}

@keyframes scan {
  0% {
    top: 0%;
  }
  100% {
    top: 100%;
  }
}

/* scroll reveal: uses the individual `translate` property so it composes with hover transforms */
.reveal {
  opacity: 0;
  translate: 0 36px;
  transition:
    opacity 700ms ease var(--d, 0ms),
    translate 700ms cubic-bezier(0.2, 0.7, 0.2, 1) var(--d, 0ms);
}

.reveal-left {
  translate: -48px 0;
}

.reveal-right {
  translate: 48px 0;
}

.reveal.visible {
  opacity: 1;
  translate: 0 0;
}

.hover-card.reveal {
  transition:
    opacity 700ms ease var(--d, 0ms),
    translate 700ms cubic-bezier(0.2, 0.7, 0.2, 1) var(--d, 0ms),
    transform 220ms ease,
    box-shadow 220ms ease,
    border-color 220ms ease;
}

/* profile photo: the offset outline sits behind, and multiply turns the white backdrop into the gradient */
.photo-frame {
  position: relative;
  isolation: isolate;
  width: 100%;
  max-width: 280px;
  margin-bottom: 14px;
}

.photo-frame::before {
  content: '';
  position: absolute;
  inset: 0;
  translate: 14px 14px;
  border: 1px solid rgba(10, 247, 235, 0.6);
  border-radius: 24px;
  z-index: -1;
  transition: translate 250ms ease;
}

.photo-frame:hover::before {
  translate: 8px 8px;
}

.photo-frame img {
  display: block;
  width: 100%;
  height: auto; /* or the img's height attribute stretches it */
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: 24px;
  box-shadow: 0 24px 48px rgba(10, 247, 235, 0.14);
}

.photo-frame::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 24px;
  background: linear-gradient(165deg, #f2fffe 20%, #8cf0e9);
  mix-blend-mode: multiply;
  pointer-events: none;
}

/* fade the hero background in and out so it has no hard top or bottom edge */
#home > canvas {
  mask-image: linear-gradient(transparent, #000 18%, #000 82%, transparent);
}

/* side background: one screen-high canvas that stays in view while the sections scroll past */
.side-bg {
  position: relative;
}

.side-bg-layer {
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  mask-image: linear-gradient(transparent, #000 240px, #000 calc(100% - 240px), transparent);
}

.side-bg-view {
  position: sticky;
  top: 0;
  height: 100vh;
  /* visible at the edges only, clear over the centred content */
  mask-image: linear-gradient(
    90deg,
    #000,
    transparent max(48px, calc(50% - 500px)),
    transparent min(calc(100% - 48px), calc(50% + 500px)),
    #000
  );
}

/* tech stack and project cards are buttons */
.tech-card,
.project-card {
  width: 100%;
  font: inherit;
  cursor: pointer;
}

.project-card {
  text-align: left;
}

.tech-card:focus-visible,
.project-card:focus-visible {
  outline: 2px solid #0af7eb;
  outline-offset: 2px;
}
````
