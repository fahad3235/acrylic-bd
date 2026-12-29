# Test results — acrylic-bd (run #783, 2026-12-29)

- `node tests/run-tests.js` — **40/40 passed** (data integrity bilingual/
  sourced, planner incl. blend + validation rejects, Nm/Ne/tex/denier
  conversions + roundtrip, log validation, strict import).
- `node tests/smoke.mjs` — **30/30 passed** headless Chromium @1280 and
  @390: title, 6 tabs, Bangla visible, 8 fact cards, import stat, no
  overflow, 11 forms, 3 NOT-acrylic, planner output (368 kg), converter
  (Nm 28 → 35.71 tex), log add, Bangla toggle, quiz options, 0 page
  errors, 0 network requests.

Both suites green on first run; no repair cycles needed.
