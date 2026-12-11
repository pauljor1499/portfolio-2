# How Web Development Works: Design

Developer: Paul Jor
Status: Draft.
Related: [requirements.md](requirements.md), [tasks.md](tasks.md), [estimate.md](estimate.md)

## Context

- `src/App.jsx:15` renders one long page. There is no router.
- Navigation is hash anchors from `navLinks` (`src/data/portfolioData.js:214`), rendered by `src/components/Navbar.jsx:12`.
- Content is data-driven (`src/data/`), components are function components using Mantine, icons come from Tabler.
- Reusable pieces: `NeonModal` and `Heading` (`src/components/dialog.jsx`), `SectionTitle`, the `.mono` and `.hover-card` classes.
- Lint is `oxlint` (`.oxlintrc.json`). There are no tests yet.

## Key Design Decisions

- **D1. A separate view at `#how-it-works`, loaded on demand.** A small `useHashView` hook chooses between the portfolio and `React.lazy(SimulatorView)`. Gives the experience its own space, keeps the first page light, and unmounts the home page's animated canvases while the simulator runs. Rejected: a router library (new dependency); one more section on the long page (the request says it should not feel like one). (FR1, FR2, NFR3)
- **D2. Data in `src/data/simulator/`, logic as pure functions in `src/simulator/`.** Logic imports no React, and uses explicit `.js` import paths so Node can test it directly. (NFR4)
- **D3. Selection is a set of slots.** One each for UI framework, backend language, backend framework and database; several for styling, foundations, testing and DevOps. Picking a second item for a single slot replaces the first and says why ("one UI framework per application"). Cross-slot mismatches stay visible with an error. (FR5, FR7)
- **D4. The diagram is plain CSS layout**, a column of layers on narrow screens and a row on wide ones, with a `Connector` element between nodes. No measuring of the DOM. Rejected: a node-graph library (large dependency; free node placement is not asked). (FR4, FR6, NFR1, NFR5)
- **D5. One reducer drives playback.** State `idle`, `running`, `paused`, `done`. A single timeout schedules the next step and is cleared on pause, reset, unmount and when the tab is hidden. The packet is a CSS animation, frozen with `animation-play-state`. (FR13, FR14, NFR3)
- **D6. Eight steps, not seven.** §4 lists seven and §5 adds "Query Result"; it becomes its own step so every arrow of the example appears. Each step is data: where it happens, a plain sentence, an illustrative snippet, with wording per backend and database. (FR11, FR12)
- **D7. Start with the first recipe already selected**, so a non-technical visitor can add a task at once and change things later. (FR18, §10)
- **D8. Game state lives in memory.** Badges and challenge status reset on reload. (FR19, FR20)
- **D9. Tests:** Node's built-in `node --test` for logic (no dependency); `@playwright/test` as a development dependency for the view (OQ2). (NFR5)

## Architecture and data flow

```
 App ── useHashView ──┬── portfolio page (unchanged)
                      └── SimulatorView (lazy chunk)
                            │
      ┌─────────────────────┼──────────────────────────┐
  TechPalette          ArchitectureCanvas          Lifecycle
  GamePanel            Connector, TechNode
      │                     ▲        │
      ▼                     │        ▼
  selection ──► rules.js ──►│     TechDetails (NeonModal)
                            │
  DemoApp ──► engine.js (reducer) ──► active step ──► EventLog
                            ▲
                     PlaybackControls
```

## Components and interfaces

| File | Role |
| --- | --- |
| `src/useHashView.js` | Returns `home` or `simulator`; after returning home, scrolls to the hash target |
| `src/components/simulator/SimulatorView.jsx` | Holds selection, playback and game state; layout; "simulated" notice |
| `.../TechPalette.jsx` | Categories and toggle buttons (`aria-pressed`) |
| `.../ArchitectureCanvas.jsx`, `TechNode.jsx`, `Connector.jsx` | Layers, nodes as buttons, labelled arrows and packet |
| `.../ValidationPanel.jsx` | Errors with fix buttons, then suggestions |
| `.../TechDetails.jsx` | FR3 fields in `NeonModal`; opening it pauses a running simulation |
| `.../DemoApp.jsx`, `PlaybackControls.jsx`, `EventLog.jsx` | Task Manager, controls, `role="log"` list |
| `.../Lifecycle.jsx`, `GamePanel.jsx` | Stage sequence; recipes, challenges, badges, progress |
| `.../simulator.css` | Styles, loaded with the lazy chunk |
| `src/data/simulator/` | `technologies.js`, `rules.js`, `scenario.js`, `recipes.js`, `challenges.js`, `lifecycle.js` |
| `src/simulator/` | `validate.js`, `engine.js`, `game.js` |

Contracts:

```
validate(selection) -> { errors: [{ id, message, fix? }], hints: [{ id, message, fix? }] }
engine(state, action) -> state     actions: submit(title), play, pause, step, reset
buildSteps(selection, title) -> [{ id, at: node | edge, text, snippet }]
progress(history) -> { badges: [id], percent }
```

**Unchanged:** every existing section, `TechDialog`, `ProjectDialog`, the theme. `App.jsx` and `navLinks` gain the new view and link.

## Compatibility rules

| Rule | Kind | Message idea | Fix |
| --- | --- | --- | --- |
| No UI framework and not HTML + JavaScript | Error | Nothing for the user to see or click | Add React |
| No backend language | Error | Nothing to receive requests | Add Python or Node.js |
| FastAPI without Python | Error | FastAPI is a Python framework | Switch to Python |
| Express or NestJS without Node.js | Error | They run on Node.js | Switch to Node.js |
| No database | Error | Tasks would vanish on refresh | Add PostgreSQL |
| GitHub Actions without Git | Error | It runs when Git changes are pushed | Add Git |
| Language with no framework (Python, Node.js) | Hint | A framework saves work | Add FastAPI or Express |
| Java | Hint | No Java framework is in this inventory | None |
| SCSS together with Tailwind CSS | Hint | Two styling approaches; usually pick one | None |
| No Postman, no Playwright, no Docker or no GitHub Actions | Hint | What that gap costs | Add it |

A framework brings HTML, CSS and JavaScript with it, so those are shown as its foundation and need not be picked.

## Data model and migrations

None. All state is in memory in the browser.

## Error handling and edge cases

- Changing the selection during a run resets the run.
- Submitting while a run is active is disabled until it finishes or is reset.
- Task titles are rendered as text by React, trimmed and limited to 60 characters.
- An unknown hash shows the portfolio.
- If the lazy chunk fails to load, the view shows a retry message.

## Security

No server, storage, authentication or personal data. The only input is the task title, which stays in memory and is rendered as text. The one dependency change is a development-only test tool.

## Testing strategy

| Requirement | Test file | Test |
| --- | --- | --- |
| FR1, FR2, AC1 | `e2e/simulator.spec.js` | `opens from the nav and returns to a section` |
| FR3, AC2, NFR4, AC18 | `tests/technologies.test.js` | `every technology is complete and grouped`, `grouping follows the data` |
| FR4 to FR6, AC3 | `e2e/simulator.spec.js` | `selected technologies appear in their layers` |
| FR7, FR8, AC4, AC5 | `tests/validate.test.js`; `e2e/simulator.spec.js` | one test per rule; `blocks run and offers a fix` |
| FR9, AC6 | `e2e/simulator.spec.js` | `opens and closes component details` |
| FR10 to FR12, AC7 | `tests/engine.test.js`; `e2e/simulator.spec.js` | `plays eight steps in order`; `adding a task updates the list and log` |
| FR13, AC8 | `tests/engine.test.js`; `e2e/simulator.spec.js` | `pause, step and reset` |
| FR14, AC9 | `tests/engine.test.js`; `e2e/simulator.spec.js` | `same input gives the same steps`; `makes no requests during a run` |
| FR15, AC10 | `tests/engine.test.js` | `rejects an empty title and stores nothing` |
| FR16, AC11 | `e2e/simulator.spec.js` | `shows the simulated notice` |
| FR17, AC12 | `e2e/simulator.spec.js` | `walks the eight lifecycle stages` |
| FR18 to FR20, AC13, AC14 | `tests/game.test.js`; `e2e/simulator.spec.js` | `recipes, challenges and badges` |
| NFR1, AC16 | `e2e/responsive.spec.js` | `no horizontal scroll at three widths` |
| NFR2, AC15 | `e2e/keyboard.spec.js` | `full flow with the keyboard` |
| NFR3, NFR5, AC17 | `e2e/build.spec.js` | `separate chunk, same dependencies, idle is still` |
| FR21, AC19 (gated) | `e2e/simulator.spec.js` | `dragging selects a technology` |

## Risks and rollout

- R1. **Too much on one screen.** Mitigation: three clear areas (Build, Run, Learn), the log collapsed to the latest entries on phones.
- R2. **Explanations that are wrong or overclaim.** 21 technology write-ups are public claims; the owner reads them before release.
- R3. **Phone layout of the diagram.** Mitigation: vertical column, tested at 360px.
- R4. **Rebuild docs drift.** `docs/ui/` copies source files and is updated in task 9.1.
- Rollout: build on `feat/web-dev-simulator`; merge when the owner approves. Removing the nav link hides the feature.
