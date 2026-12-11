# UI design prompt: developer portfolio

Copy everything below the line into an AI coding tool to rebuild this page's look and behaviour. Replace the `{placeholders}` with real content (this site keeps it in `src/data/portfolioData.js`). For an exact copy of this page, use the [rebuild kit](ui/README.md) instead.

---

Build a single-page developer portfolio for {name}. Use React, Vite, Mantine (core and hooks) and Tabler icons. The style is a dark "terminal / network" theme: pure black, neon cyan accents, soft glows and an animated network of dots. It should feel modern and technical while text stays easy to read.

## Design tokens

**Colors**
- Page and section background: `#000000`
- Accent: `#0af7eb` (primary), with the lighter `#2afaef` for cyan text and icons. Cyan scale, light to dark: `#e3fffd #b0fffa #7dfff6 #4afdf3 #2afaef #0af7eb #00d9ce #00b0a6 #00877f #005e58`
- Card background `#0d0d0f`, card border and dividers `#3f3f46`
- Text: near-white for headings, light gray for body, mid gray for secondary lines, cyan for links, dates and tags
- Secondary glow, used only in the animated background: `rgb(0, 140, 255)`

**Type**
- Body and headings: Space Grotesk, headings bold (700)
- "Code" accents (nav, eyebrows, dates, tags, filters, footer): JetBrains Mono

**Shape and layout**
- Default radius 8px. Buttons and filter chips use a smaller radius
- Content is centred, max width 1140px
- Sections have 100px top and bottom padding, with no borders between them
- Dark color scheme only

**Global details**
- Smooth scrolling
- Text selection: cyan background, black text
- Thin 10px scrollbar: black track, dark teal rounded thumb that turns cyan on hover
- A 3px reading-progress bar fixed at the very top, gradient `#00b0a6` to `#0af7eb`, with a cyan glow

## Logo

A square SVG mark used as the favicon and in the navbar: black rounded square (radius about 22%) with a cyan border, holding the initials in thick rounded strokes. The first letter is white, the second cyan.

## Page structure, in order

### 1. Navbar (sticky)
- Left: 32px logo and the name in bold mono. Links to the top
- Right: Home, About, Experience, Projects, Contact in small mono. On hover the text turns cyan and a glowing underline grows from the left
- Transparent at the top. After 12px of scroll: 85% black, 10px blur, thin cyan bottom border, faint glow
- Below 768px: a cyan burger opens a black drawer from the right with the links stacked

### 2. Hero (at least 92% of screen height, everything centred)
- Headline "Hi, I'm {name}" (50px desktop, 34px mobile) typed letter by letter, erased, and repeated: 90ms per typed letter, 45ms per erased letter, 2s pause when full
- The name has a cyan gradient and glow. A blinking cyan block cursor follows the text
- One line of introduction in light gray
- Tech line in small cyan mono, starting with `$`: `$ {tech} {tech} {tech}`
- Two buttons: **Download Resume** (solid cyan, black bold text, glow, download icon) and **Learn More** (cyan outline, down arrow, scrolls to About)
- Background: two faint static cyan radial glows near the top corners, plus the animated network below

### Animated network (a canvas behind the hero)
- Cyan dots, 1 to 2.4px, about one per 14,000px² with a maximum of 110, drifting and bouncing off the edges
- Dots closer than 140px are joined by thin lines that fade with distance
- Lines also reach from nearby dots to the mouse pointer
- Up to 14 bright pulses with a cyan glow travel along the lines
- Three large, soft glows (cyan, blue, cyan) wander slowly behind the dots
- The canvas fades out over its top and bottom 18% so it has no hard edge
- It never blocks clicks

### 3. Side background (About through Resume file)
- Reuse the same canvas, one screen high, pinned in view while these sections scroll past
- Show it **only at the left and right edges**: mask it so it fades to nothing before the central 1000px (at least 48px visible on each side)
- Fade it in and out over 240px at the start and end of the group

### Section title (used by every section)
Centred: a small uppercase, widely spaced cyan mono eyebrow like `// ABOUT`, then the title (32px desktop, 26px mobile), then a short 60 × 3px glowing cyan bar.

### 4. About: "Get to know me"
- Three columns on desktop (photo takes one, details take two), one column below 992px
- **Photo:** square, max 280px, 24px corners. A white-to-cyan gradient multiplied over it tints the white backdrop. A thin cyan outline sits offset 14px down and right, moving to 8px on hover. Soft cyan shadow underneath
- Under the photo: role as a heading and the tech tagline in italic cyan mono
- **Details:** a two-column grid of six small cards (Phone, City, Open for, Degree, Email, GitHub), each with a cyan icon, an uppercase gray label and the value. GitHub is a link that opens in a new tab
- A divider, then a justified summary paragraph
- **Tech Stacks** sub-section: its own section title (eyebrow `Skills`), then a grid of small cards with a 32px logo and name. Columns: 2, 3, 4, then 6 as the screen widens
- Each tech card is clickable and opens a dialog titled "How I used {tech}", listing the matching job bullets and projects

### 5. Experience: "My Journey"
- Two columns from 1200px, one below
- Left: **Education** and **Certificates** timelines. Right: **Professional Experience** timeline
- Cyan 2px timeline line with 28px icon bullets (school, certificate, briefcase)
- Each entry: title, period in cyan mono, place in italic gray, then a description or bullet list

### 6. Projects: "My Projects"
- Centred filter chips: All, Web Dev, UI/UX, Mobile Dev, Wordpress, DevOps, QA Automation. The selected chip is solid cyan
- Card grid: 1, 2, then 3 columns
- Each card: 220px cover image across the top, project title, tech tag in cyan mono
- Clicking a card opens a dialog explaining in plain language what the project is, how it was built and which tools were used
- Images are slightly desaturated; on hover they zoom to 108% and regain full color

### 7. Contact: "Reach me at"
- Two-column grid (one on mobile) of four centred cards: Address, Email, Phone, GitHub
- Each: a round 48px glowing cyan icon, title, value. GitHub is a link that opens in a new tab

### 8. Resume file: "My Resume"
One centred **Download Resume** button, styled like the hero's solid button.

### Back-to-top button
A round solid cyan button in the bottom-right corner that slides in after 400px of scroll and scrolls smoothly to the top.

### 9. Footer
Black with a thin faint cyan top line. Centred small gray mono: `© {current year} {name}`.

## Motion

- **Scroll reveal:** titles, cards and timeline entries fade in while rising 36px (700ms). The photo column slides in from the left and the details from the right. Cards in a grid are staggered by 60 to 90ms. The effect replays each time an item re-enters the screen
- **Card hover:** lift 6px, cyan border, deep shadow with a faint cyan glow (220ms)

## Quality bar

- Fully responsive from phones to wide desktop
- Animated layers stay behind or beside the content and never reduce readability or block interaction
- Decorative canvases are hidden from screen readers; images have alt text
- The current site animates even when the visitor asks for reduced motion. In a new build, prefer a still version for those visitors unless told otherwise
