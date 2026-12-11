# How Web Development Works (interactive simulator)

Developer: Paul Jor

## Reading order

1. [web-dev-simulator-how-it-works.html](web-dev-simulator-how-it-works.html): the feature in diagrams.
2. [requirements.md](requirements.md): what it does and why, acceptance criteria, open questions.
3. [design.md](design.md): how it is built, decisions, compatibility rules, tests.
4. [tasks.md](tasks.md): the ordered checklist.
5. [estimate.md](estimate.md): size in days.

## Summary

A separate view on the portfolio where a visitor builds an application from 21 technologies across five layers, is told why a combination does not work, then adds a task to a simulated Task Manager and watches eight steps travel between frontend, backend and database, with a plain-language log and run, pause, step and reset. It adds a clickable development lifecycle and a light game layer (recipes, challenges, badges). Everything runs in the browser with no new runtime dependency; drag-and-drop waits for a decision.

## Estimate

**17.5 days AI-assisted** (about 3.5 weeks at 8 hours a day); 30 days manual (about 6 weeks). Drag-and-drop adds 1 day AI-assisted.

## Status

Approved 2026-12-11. Implemented 2026-12-11 on `feat/web-dev-simulator`. Open: drag-and-drop (task 7.1, gated on OQ1) and the owner walkthrough (task 10.1).
