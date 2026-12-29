# Acrylic BD — অ্যাক্রিলিক

Offline bilingual (EN/বাংলা) guide to acrylic fibre and sweater yarn in
Bangladesh. Run #783 of the Muse Project Factory (2026-12-29, 14:00 slot).

**Live:** https://fahad3235.github.io/acrylic-bd/
**Repo:** https://github.com/fahad3235/acrylic-bd

## Problem

Bangladeshi sweater factories knit mostly imported acrylic yarn, yet the
basics — the 85% acrylonitrile rule, Nm counts, high-bulk vs anti-pill,
care limits, and how much yarn an order really needs — are scattered across
supplier sheets. Acrylic BD puts source-labelled facts and two calculators
in one offline page, in English and Bangla.

## Features

- **Guide** — 8 source-labelled facts (85% rule, density 1.16–1.18 g/cm³,
  moisture regain 1.5–2%, no true melting point, flammability/care,
  Bangladesh yarn imports, flat-knit sweater use, dye/sun fastness).
- **Forms** — 11 cards (staple, tow, high-bulk, anti-pill, dyed, Nm yarn,
  wool/cotton blends, plus modacrylic/wool/polyester labelled NOT acrylic)
  with EN/বাংলা search, kind filter and favourites.
- **Yarn planner** — pieces × grams/garment × acrylic % + loss → kg to buy
  and whole cones to order (validated).
- **Count converter** — Nm ↔ Ne ↔ tex ↔ denier.
- **Intake log** — localStorage log with JSON export, strict import and
  erase; future dates rejected.
- **Quiz** — 8 bilingual questions with persisted best score.
- EN/বাংলা toggle persisted, Bengali digits in Bangla mode, zero network
  requests, responsive down to 390px.

## Stack

Vanilla HTML/CSS/JS. No build step, no dependencies, no secrets.
`js/core.js` holds data + pure logic (browser + Node), `js/app.js` the UI.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/acrylic-bd.git
cd acrylic-bd
# open index.html, or serve it:
python3 -m http.server 8000
```

## Environment

No environment variables. All state is in `localStorage`
(`acrylic-bd-lang`, `acrylic-bd-favs`, `acrylic-bd-log`,
`acrylic-bd-quiz-best`).

## Testing

```bash
node tests/run-tests.js   # 40 unit tests
node tests/smoke.mjs      # 30 headless-Chromium smoke checks @1280+@390
```

Smoke tests need a Playwright-cached Chromium headless shell under
`~/.cache/ms-playwright`. See `TEST_RESULTS.md` for the recorded run.

## Deployment

GitHub Pages from `main` root. Any static host works; it is plain files.

## Limitations

- Trade figures (HS 55096900/55093200) are commercial-data summaries
  (ExportGenius), labelled as estimates — not official statistics.
- Planner output is an estimate: confirm grams/garment, loss and cone
  weight with your own knitting programme and yarn supplier.
- Property ranges vary by producer/grade; the guide shows published ranges
  with sources, not a single supplier's spec.

## Status

PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md). Facts web-verified
2026-12-29: Textile School acrylic fibre reference (EU 1007/2011,
16 CFR 303.7, CAMEO, Vardhman, GINETEX), ExportGenius HS 55096900 summary,
SDF Clothing acrylic manufacturer page.
