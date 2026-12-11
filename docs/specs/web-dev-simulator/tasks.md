# How Web Development Works: Tasks

Developer: Paul Jor
Status: Built on 2026-12-11. Open: 7.1 (gated) and 10.1 (owner walkthrough).
Related: [requirements.md](requirements.md), [design.md](design.md), [estimate.md](estimate.md)

Owners: `[frontend]` source and unit tests, `[qa]` browser tests, `[docs]` documents and checks by the main session. `{review: security}` marks dependency changes; unmarked tasks get the general code review.
Branch: `feat/web-dev-simulator` from `main`.
Verify: `npm run lint`, `npm run build`, `npm test`, `npx playwright test`.

## 0. Pre-flight
- [x] 0.1 [docs] Create the branch and confirm `npm run lint` and `npm run build` pass before changes (§9)

## 1. Data
- [x] 1.1 [frontend] `src/data/simulator/technologies.js`: 21 technologies with every FR3 field, plus `tests/technologies.test.js` and the `"test": "node --test"` script (FR3, NFR4, D2, §2, §3)
- [x] 1.2 [frontend] Lettermark icons for FastAPI and Playwright in `public/img/tech_stacks/` (FR3, OQ3)
- [x] 1.3 [frontend] `src/data/simulator/recipes.js`: three recipes with their origin label (FR18, OQ4)
- [x] 1.4 [frontend] `src/data/simulator/scenario.js`: eight steps and the rejection path, with wording and snippets per backend and database (FR11, FR12, FR15, D6)
- [x] 1.5 [frontend] `src/data/simulator/lifecycle.js` and `challenges.js` (FR17, FR19)

## 2. Logic
- [x] 2.1 [frontend] `src/data/simulator/rules.js` and `src/simulator/validate.js` with `tests/validate.test.js`, one test per rule (FR7, FR8, D3)
- [x] 2.2 [frontend] `src/simulator/engine.js` with `tests/engine.test.js` (FR11, FR13, FR14, FR15, D5)
- [x] 2.3 [frontend] `src/simulator/game.js` with `tests/game.test.js` (FR19, FR20, D8)

## 3. View and builder
- [x] 3.1 [frontend] `src/useHashView.js`, lazy view in `src/App.jsx`, "How It Works" in `navLinks`, load-failure message (FR1, FR2, NFR3, D1)
- [x] 3.2 [frontend] `SimulatorView.jsx` and `simulator.css`: layout, title, "simulated" notice, starting recipe (FR1, FR16, NFR6, D7)
- [x] 3.3 [frontend] `TechPalette.jsx`: grouped toggles with replace notices (FR3, FR5, D3)
- [x] 3.4 [frontend] `ArchitectureCanvas.jsx`, `TechNode.jsx`, `Connector.jsx`: five layers and labelled arrows (FR4, FR6, D4)
- [x] 3.5 [frontend] `ValidationPanel.jsx`: errors, hints and fix buttons (FR7, FR8)
- [x] 3.6 [frontend] `TechDetails.jsx` using `NeonModal` (FR9)

## 4. Simulation
- [x] 4.1 [frontend] `DemoApp.jsx`: task input and list (FR10, FR15)
- [x] 4.2 [frontend] `PlaybackControls.jsx` and the step timer, paused when the tab is hidden (FR13, NFR3, D5)
- [x] 4.3 [frontend] Node highlight and data packet animation per step (FR11, NFR3)
- [x] 4.4 [frontend] `EventLog.jsx` as an announced log (FR12, NFR2)

## 5. Lifecycle and game
- [x] 5.1 [frontend] `Lifecycle.jsx`: eight connected stages with transitions (FR17)
- [x] 5.2 [frontend] `GamePanel.jsx`: recipes and both challenges (FR18, FR19)
- [x] 5.3 [frontend] Badges and progress indicator (FR20)

## 6. Responsive, keyboard and performance
- [x] 6.1 [frontend] Layouts at 360px, 768px and 1280px (NFR1)
- [x] 6.2 [frontend] Keyboard order, focus styles and focus on view change (NFR2)
- [x] 6.3 [frontend] Check chunk split, idle stillness and unchanged `dependencies` (NFR3, NFR5)

## 7. Gated: do not start until OQ1 is answered yes
- [ ] 7.1 [frontend] Drag-and-drop onto layers with native browser events (FR21, §7)

## 8. QA checks
Environment: local `npm run build && npm run preview`; Chromium.
- [x] 8.1 [qa] Add `@playwright/test`, `playwright.config.js` and ignore its output (OQ2, D9) {review: security}
- [x] 8.2 [qa] `e2e/simulator.spec.js`: AC1, AC3 to AC14; `npx playwright test e2e/simulator.spec.js` (FR1 to FR20)
- [x] 8.3 [qa] `e2e/keyboard.spec.js` `full flow with the keyboard`: AC15 (NFR2)
- [x] 8.4 [qa] `e2e/responsive.spec.js` `no horizontal scroll at three widths`: AC16 (NFR1)
- [x] 8.5 [qa] `e2e/build.spec.js` `separate chunk, same dependencies, idle is still`: AC17 (NFR3, NFR5)

## 9. Verification and docs
- [x] 9.1 [docs] Update the rebuild kit in `docs/ui/` for the new files and nav link (FR1, NFR6; rule in `docs/ui/README.md`)
- [x] 9.2 [docs] Run all verify commands and record the results here (§9)

### Results, 2026-12-11

| Command | Result |
| --- | --- |
| `npm run lint` | Passed, no findings |
| `npm run build` | Passed; simulator chunk 56 kB (17 kB gzipped), main chunk 368 kB (365 kB before) |
| `npm test` | 31 of 31 passed |
| `npx playwright test` | 17 of 17 passed, installed Chrome |

`npm audit` reports 3 high findings in `vite` 8.2.0 to 8.2.2, `nanoid` and `source-map-js`. They come with the existing build tool, not with Playwright, and are not changed here.
No separate code or security review agent was run on this change.

## 10. Definition of Done
- [ ] 10.1 [docs] The owner and one non-technical reader walk through the view and can answer the seven points of §10; the owner approves the technology wording (§10, NG2, R2)
