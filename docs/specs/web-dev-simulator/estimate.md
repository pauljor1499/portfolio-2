# How Web Development Works: Estimate

Developer: Paul Jor
Status: Draft, 2026-12-11.
Related: [requirements.md](requirements.md), [design.md](design.md), [tasks.md](tasks.md)

**Headline: 17.5 story points (AI-assisted).** Manual reference: 30 days. Both include 15% contingency.

## Unit and assumptions

- 1 story point = 1 working day of 8 hours for one developer, including that item's tests, lint, review fixes and commit.
- One developer using Claude Code. Hours per day: 8 (no other figure is recorded for this repository).
- Open-question defaults as written in requirements.md; out-of-scope items are excluded.
- A judgment from the spec and the code as read on this date, not a measurement.

## Scopes side by side

| Scope | AI-assisted days | Manual days | Weeks, 1 developer (AI / manual) | Weeks, 2 developers (AI / manual) |
| --- | --- | --- | --- | --- |
| Full spec | 17.5 | 30 | about 3.5 / about 6.0 | about 2.0 / about 3.5 |
| Gated (drag-and-drop) | 1 | 1.5 | about 0.2 / about 0.3 | n/a |

Full: AI 15 + 15% = 17.5; manual 26.25 + 15% = 30 (rounded to 0.5).
Gated: AI 0.75 + 15% = 1; manual 1.5 + 15% = 1.5 (rounded to 0.5).
No MVP table: the full total is under 40 days.

## Estimate by task section

| Section | Tasks (manual / AI days) | AI days | Manual days |
| --- | --- | --- | --- |
| 0. Pre-flight | 0.1: 0.25 / 0.25 | 0.25 | 0.25 |
| 1. Data | 1.1: 1.5 / 0.75, 1.2: 0.25 / 0.25, 1.3: 0.25 / 0.25, 1.4: 1 / 0.5, 1.5: 0.5 / 0.25 | 2 | 3.5 |
| 2. Logic | 2.1: 1.5 / 0.75, 2.2: 1.5 / 0.75, 2.3: 0.5 / 0.25 | 1.75 | 3.5 |
| 3. View and builder | 3.1: 0.5 / 0.5, 3.2: 1 / 0.5, 3.3: 1 / 0.5, 3.4: 2 / 1, 3.5: 0.5 / 0.25, 3.6: 0.5 / 0.25 | 3 | 5.5 |
| 4. Simulation | 4.1: 0.5 / 0.25, 4.2: 1 / 0.5, 4.3: 1.5 / 0.75, 4.4: 0.5 / 0.25 | 1.75 | 3.5 |
| 5. Lifecycle and game | 5.1: 1 / 0.5, 5.2: 1 / 0.5, 5.3: 0.5 / 0.25 | 1.25 | 2.5 |
| 6. Responsive, keyboard, performance | 6.1: 1 / 0.75, 6.2: 0.5 / 0.5, 6.3: 0.25 / 0.25 | 1.5 | 1.75 |
| 8. QA checks | 8.1: 0.5 / 0.25, 8.2: 2 / 1, 8.3: 0.5 / 0.25, 8.4: 0.5 / 0.25, 8.5: 0.5 / 0.25 | 2 | 4 |
| 9. Verification and docs | 9.1: 0.5 / 0.25, 9.2: 0.25 / 0.25 | 0.5 | 0.75 |
| 10. Definition of Done | 10.1: 1 / 1 | 1 | 1 |
| **Subtotal** | | **15** | **26.25** |
| Contingency 15% | | 2.25 | 3.94 |
| **Total** | | **17.5** | **30** |

Gated section 7: 7.1: 1.5 / 0.75.

## AI-assisted detail

| Task | Manual days | Factor | AI days |
| --- | --- | --- | --- |
| 0.1 | 0.25 | 0.5 | 0.25 |
| 1.1 | 1.5 | 0.5 | 0.75 |
| 1.2 | 0.25 | 0.5 | 0.25 |
| 1.3 | 0.25 | 0.5 | 0.25 |
| 1.4 | 1 | 0.5 | 0.5 |
| 1.5 | 0.5 | 0.5 | 0.25 |
| 2.1 | 1.5 | 0.5 | 0.75 |
| 2.2 | 1.5 | 0.5 | 0.75 |
| 2.3 | 0.5 | 0.5 | 0.25 |
| 3.1 | 0.5 | 0.6 | 0.5 |
| 3.2 | 1 | 0.5 | 0.5 |
| 3.3 | 1 | 0.5 | 0.5 |
| 3.4 | 2 | 0.5 | 1 |
| 3.5 | 0.5 | 0.5 | 0.25 |
| 3.6 | 0.5 | 0.5 | 0.25 |
| 4.1 | 0.5 | 0.5 | 0.25 |
| 4.2 | 1 | 0.5 | 0.5 |
| 4.3 | 1.5 | 0.5 | 0.75 |
| 4.4 | 0.5 | 0.5 | 0.25 |
| 5.1 | 1 | 0.5 | 0.5 |
| 5.2 | 1 | 0.5 | 0.5 |
| 5.3 | 0.5 | 0.5 | 0.25 |
| 6.1 | 1 | 0.6 | 0.75 |
| 6.2 | 0.5 | 0.6 | 0.5 |
| 6.3 | 0.25 | 0.5 | 0.25 |
| 7.1 | 1.5 | 0.5 | 0.75 |
| 8.1 | 0.5 | 0.5 | 0.25 |
| 8.2 | 2 | 0.5 | 1 |
| 8.3 | 0.5 | 0.5 | 0.25 |
| 8.4 | 0.5 | 0.5 | 0.25 |
| 8.5 | 0.5 | 0.5 | 0.25 |
| 9.1 | 0.5 | 0.5 | 0.25 |
| 9.2 | 0.25 | 0.5 | 0.25 |
| 10.1 | 1 | 1 | 1 |

Factors: 0.5 for new code with tests and documents; 0.6 for changes to existing code and layout fixes; 1.0 for the human walkthrough. Each task is rounded up to 0.25. The factors are assumptions that depend on little rework; re-check them after sections 1 to 3.

**What does not get faster:** reading and approving 21 technology explanations, judging the look and feel on a real phone, the walkthrough with a non-technical reader (10.1), and answers to open questions.

## Reading the numbers

- Largest sections: View and builder, Data, Logic and Simulation.
- Two developers: one takes data and logic (sections 1, 2, 8); the other the view and animation (3 to 6).

## What would change the estimate

| If | Then (manual days before contingency) |
| --- | --- |
| OQ1: drag-and-drop is wanted | +1.5 |
| OQ2: no Playwright dependency; manual checks instead | about -3 |
| Saving progress between visits comes back | about +0.5 |
| A second scenario comes back | about +1.5 |
| Free node placement on the canvas is wanted | about +3 |
| Several rounds of visual redesign | about +2 or more |

## Not counted

Waiting for answers or approval, sourcing official logos, and changes to the existing portfolio unrelated to this feature.
