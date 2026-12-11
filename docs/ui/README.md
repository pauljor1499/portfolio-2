# Rebuild kit: portfolio UI

These documents describe every part of the page and include the source for it. Give an AI coding tool **all of them**, plus a copy of the `public/` folder.

| Order | Document | Covers |
| --- | --- | --- |
| 1 | [01-setup-and-design-system.md](01-setup-and-design-system.md) | Project files, theme, exact colors and sizes, global CSS |
| 2 | [02-layout-and-navigation.md](02-layout-and-navigation.md) | Page order, navbar, mobile drawer, progress bar, footer, scroll reveal |
| 3 | [03-hero-and-backgrounds.md](03-hero-and-backgrounds.md) | Hero, typing effect, animated network, side background |
| 4 | [04-about.md](04-about.md) | Section titles, photo, info cards, summary, tech stack grid, services |
| 5 | [05-experience.md](05-experience.md) | Education, certificates and work timelines |
| 6 | [06-projects.md](06-projects.md) | Filters and project cards |
| 7 | [07-contact-and-resume.md](07-contact-and-resume.md) | Contact cards and resume download |
| 8 | [08-content-and-assets.md](08-content-and-assets.md) | All text, links, images and the logo |
| 9 | [09-simulator.md](09-simulator.md) | The "How It Works" simulator view |

[../ui-design-prompt.md](../ui-design-prompt.md) is the short version: use it for a similar look, and this kit for the same page.

## Prompt to paste

> Rebuild the portfolio described in the attached documents so that it matches exactly. Create every file shown under "Source" with the same path and contents. Do not redesign, rename, add or remove anything. I will supply the `public/` folder. When done, run `npm install`, `npm run build` and `npm run dev`, then check the page against each document's checklist and report any difference.

## What the documents cannot carry

Images and the resume PDF are binary files. Copy `public/` from this project; without it the page has the right layout but no pictures or download.

## Keeping them current

The source blocks are copies. After changing the UI, update the matching document.
