# How Web Development Works: Requirements

Developer: Paul Jor
Status: Draft.
Related: [design.md](design.md), [tasks.md](tasks.md), [estimate.md](estimate.md), [how it works](web-dev-simulator-how-it-works.html), [README.md](README.md)
Source: the owner's request "Build an Interactive Web Development Simulator for My Portfolio" (sections 1 to 10, cited below as §1 to §10).

## Purpose

Add an interactive experience where a visitor builds a small application from the owner's technologies, runs it, and watches data move between the layers. The point is to show that the owner understands how the pieces fit together.

**What exists** (`src/`):

- A single-page portfolio, React 19 and Mantine 9, with no router and no test runner (`package.json`).
- A tech stack grid whose dialog explains how each tool was used (`src/components/About.jsx`, `TechDialog.jsx`). It does not show how tools connect.
- A dark neon theme (`src/main.jsx`, `src/index.css`) and a shared dialog (`src/components/dialog.jsx:4`).
- Logos in `public/img/tech_stacks/` for all listed technologies except FastAPI and Playwright.

**What is missing:** the builder, the compatibility rules, the simulation, the lifecycle view and the game layer.

## Non-Goals

- NG1. No real backend, network calls or code execution (§4, §9).
- NG2. No automated proof that a non-technical visitor "understands" (§10). It cannot be tested by code; it is checked by a walkthrough (task 10.1).

## User Stories

- US1. As a visitor, I pick technologies and see them arranged as an application, so I learn what each part is for.
- US2. As a visitor, I add a task in a demo app and watch each step behind the scenes, so I understand how data moves.
- US3. As a visitor, I click any part to learn what it does and what breaks without it.
- US4. As a visitor, I am told why a combination does not work and how to fix it.
- US5. As a recruiter or client, I see the combinations the owner has really used and how testing and deployment fit in.

## Functional Requirements

### View and navigation
- FR1. WHEN a visitor chooses "How It Works" in the navigation, THE SYSTEM SHALL show a view titled "How Web Development Works". (§intro, §8)
- FR2. WHEN a visitor chooses any portfolio navigation link from that view, THE SYSTEM SHALL return to the portfolio at that section. (§8)

### Technology inventory
- FR3. THE SYSTEM SHALL offer these 21 technologies grouped by category, each with name, logo, category, simple explanation, responsibility, why it is needed, what happens without it, what it integrates with and its alternatives in this list. (§2, §3, §5)
  - Frontend: HTML, CSS, SCSS, JavaScript, React, Angular, Vue.js, Tailwind CSS
  - Backend: Python, FastAPI, Node.js, Express.js, NestJS, Java
  - Database: PostgreSQL, MongoDB
  - DevOps and testing: Docker, Git, GitHub Actions, Postman, Playwright

### Architecture builder
- FR4. THE SYSTEM SHALL show a canvas with five layers: Client / Frontend, API / Backend, Database, Testing, Deployment / Infrastructure. (§3)
- FR5. WHEN a visitor selects or removes a technology by click, touch or keyboard, THE SYSTEM SHALL update its layer on the canvas. (§1, §3, §9)
- FR6. THE SYSTEM SHALL draw labelled, directed connections between the selected components. (§1, §3, §5)
- FR7. IF a selection cannot work (for example FastAPI with Node.js, or no database), THEN THE SYSTEM SHALL say why, say what is missing, offer a one-click fix where one exists, and keep the simulation from running. (§3)
- FR8. WHEN a selection works but could be better (for example no tests), THE SYSTEM SHALL show a suggestion that does not block. (§3, §7)
- FR9. WHEN a visitor activates a component on the canvas, THE SYSTEM SHALL show its details from FR3. (§4, §5)

### Simulation
- FR10. THE SYSTEM SHALL provide a demo Task Manager with a task input and a task list. (§4)
- FR11. WHEN a visitor adds a task, THE SYSTEM SHALL play these steps in order, highlighting the active component or moving a data packet along the active connection: enter task, HTTP POST, validate, database query, store, query result, JSON response, interface update. (§4, §5)
- FR12. WHEN a step plays, THE SYSTEM SHALL add a plain-language entry to a live event log, naming the selected technologies and showing a short illustrative request or query. (§4, §5)
- FR13. THE SYSTEM SHALL let a visitor run, pause, resume, step forward one operation and reset. (§4)
- FR14. THE SYSTEM SHALL produce the same steps and log for the same selection and input, with no network requests. (§4)
- FR15. IF the task title is empty, THEN THE SYSTEM SHALL show the backend rejecting the request, return an error to the interface and store nothing. (§4, "the backend validates the request")
- FR16. THE SYSTEM SHALL state visibly that the application is simulated and that nothing is sent or stored. (§9)

### Development lifecycle
- FR17. THE SYSTEM SHALL present the eight stages (Frontend Development, Backend Development, Database Design, API Integration, Testing and Quality Assurance, Containerization, CI/CD, Deployment) as a connected, clickable sequence, each explaining what it adds to a working application, with a visual transition between stages. (§6)

### Game layer
- FR18. WHEN a visitor chooses a suggested recipe, THE SYSTEM SHALL select its technologies and say whether the owner has used that combination. (§7, §10)
- FR19. THE SYSTEM SHALL offer a "Build a Full-Stack Application" challenge and a random architecture challenge, and report when the selection meets it. (§7)
- FR20. THE SYSTEM SHALL award badges for milestones and show a progress indicator. (§7)

### Gated (see OQ1)
- FR21. WHEN a visitor drags a technology onto its layer, THE SYSTEM SHALL select it, with click and keyboard still working. (§7)

## Non-Functional Requirements

- NFR1. The view is usable from 360px wide to desktop without page-level horizontal scrolling. (§8, §9)
- NFR2. Every action works with the keyboard, with visible focus, and new log entries are announced to screen readers. (§9)
- NFR3. The simulator loads only when opened; animations use transform and opacity; no animation runs while the simulation is idle or the tab is hidden. (§9)
- NFR4. Technologies, rules, scenario steps, recipes, challenges and lifecycle stages are defined as data. (§9)
- NFR5. No new runtime dependencies. (§9)
- NFR6. The view follows the existing dark theme, fonts and components. (§8, §9)

## Acceptance Criteria

- AC1. Given the portfolio, when I choose "How It Works", then the titled view appears; when I then choose "Projects", I am back at that section. (FR1, FR2, NFR6)
- AC2. Given the inventory, then all 21 technologies appear under their category and each has every field of FR3 filled. (FR3)
- AC3. Given an empty canvas, when I select React, Python, FastAPI and PostgreSQL, then each appears in its layer with labelled connections. (FR4, FR5, FR6)
- AC4. Given Node.js selected, when I add FastAPI, then I see why they do not work together, a fix, and Run is unavailable until fixed. (FR7)
- AC5. Given a working selection without testing tools, then a suggestion appears and Run stays available; given no database, then Run is unavailable and the message says so. (FR7, FR8)
- AC6. Given a component on the canvas, when I activate it, then its details appear and Escape closes them. (FR9)
- AC7. Given a working selection, when I add "Buy milk", then the eight steps play in order, each is highlighted and logged, and "Buy milk" appears in the list at the end. (FR10, FR11, FR12)
- AC8. Given a running simulation, when I pause, no step advances; resume continues; step advances exactly one; reset clears the list and log. (FR13)
- AC9. Given the same selection and input, two runs give identical logs and no network request is made. (FR14)
- AC10. Given an empty title, when I add it, then the log shows the rejection and the list is unchanged. (FR15)
- AC11. Given the view, then the "simulated" notice is visible. (FR16)
- AC12. Given the lifecycle, when I move through it, then all eight stages show their explanation in order. (FR17)
- AC13. Given a recipe, when I choose it, then its technologies are selected and its origin is stated; given a challenge, when my selection meets it, then it is marked complete. (FR18, FR19)
- AC14. Given a first successful run, then a badge is awarded and progress increases. (FR20)
- AC15. Using only the keyboard, I can select a recipe, add a task, pause, step and open details. (NFR2)
- AC16. At 360px, 768px and 1280px, the view has no page-level horizontal scroll. (NFR1)
- AC17. A production build puts the simulator in its own chunk, `package.json` `dependencies` are unchanged, and no animation is running while idle. (NFR3, NFR5)
- AC18. Given a technology added only to the data file, then it appears in the inventory under its category. (NFR4)
- AC19 (gated). Given a technology card, when I drag it onto its layer, it is selected. (FR21)

## Source trace

| Source | Delivered by | Tasks |
| --- | --- | --- |
| §1 Main experience | FR1, FR5, FR6, FR11, FR9 | 3, 4 |
| §2 Technology inventory | FR3 | 1.1, 1.2, 3.3 |
| §3 Architecture builder and validation | FR3 to FR8 | 2.1, 3.3 to 3.5 |
| §4 Interactive simulation | FR9 to FR15 | 1.4, 2.2, 4 |
| §5 Architecture visualization | FR6, FR9, FR11 | 3.4, 3.6, 4.3 |
| §6 Development lifecycle | FR17 | 1.5, 5.1 |
| §7 Game mechanics ("consider") | FR18 to FR20; drag-and-drop FR21 gated | 2.3, 5.2, 5.3, 7.1 |
| §8 Design direction | FR1, FR2, NFR1, NFR6 | 3.1, 3.2, 6.1 |
| §9 Technical requirements | FR14, FR16, NFR1 to NFR5 | 1, 2, 3.1, 6 |
| §10 Definition of done | FR3, FR11, FR12, FR17, FR18 | 10.1 |

## Open Questions

| # | Question | Default taken | Blocks |
| --- | --- | --- | --- |
| OQ1 | Is drag-and-drop wanted? §7 says "consider", and it adds touch and keyboard work. | Not in the first build; click, touch and keyboard selection only. | Task 7.1 |
| OQ2 | May Playwright be added as a **development** dependency to test the view? | Yes. It does not ship to visitors. | Section 8 |
| OQ3 | FastAPI and Playwright have no logo file. | Simple lettermark icons; swap in official logos when supplied. | Nothing |
| OQ4 | Are these recipe labels true? React + FastAPI + PostgreSQL + Docker + Git + GitHub Actions + Postman + Playwright: "used at work". Angular + NestJS + Node.js: "used at work", with PostgreSQL chosen for the demo. Vue.js + Express + MongoDB: "example stack". | As written, from `src/data/portfolioData.js` and the resume. | Task 1.3 wording |
| OQ5 | Should the animation stop for visitors who ask for reduced motion? The site animates regardless today, and the owner's Windows has animations off. | Animate, like the rest of the site. Highlights and the log carry the same information without motion. | Nothing |

## Out of scope (not planned)

- Editing, completing or deleting tasks: the request's scenario is adding one.
- Further scenarios (login, search): one is asked for.
- Saving progress or badges between visits: not asked.
- Sharing an architecture by link: not asked.
- Technologies outside the §2 list (MySQL, Django, Flutter and others).
- A reduced-motion toggle: see OQ5.
- Analytics on how visitors use the simulator: not asked.
