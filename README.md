# Yam BD — মেটে আলু

Offline bilingual (EN/বাংলা) field guide to yam (*Dioscorea* spp., locally
**mete alu / মেটে আলু**) in Bangladesh: the homestead vine crop the potato
pushed aside, now turning commercial in Jashore.

> ⚠ **Cook yam fully before eating. Never eat an unidentified wild yam** —
> bitter kinds can be toxic. This app is an educational guide, not medical
> or agronomic advice.

**Factory run #741** · Muse Project Factory Ω · 2026-12-25 (12:00 slot, Asia/Dhaka)
**Live site:** https://fahad3235.github.io/yam-bd/

## Why this project

Banglapedia calls yam a homestead plant "not grown commercially", yet
Chaugachha farmers planted 85 hectares in 2021 and a BARI Jashore case study
measured 44.98 t/ha with a benefit–cost ratio of 2.52. BARI holds 60
characterised accessions (yield 0.51–16.45 kg/plant) and released BARI yam-1
and yam-2 that never reached farmers' fields. A bilingual, offline,
source-labelled guide with an honest planner did not exist in the factory
catalogue.

## Features

1. **Guide** — 8 source-labelled facts (identity, homestead history, four BD
   species, BARI's 60 accessions, Apr–May planting, Jashore economics,
   Chaugachha commercial turn, USDA nutrition), each in EN + বাংলা.
2. **Species** — the 4 Bangladesh species (D. alata, D. esculenta,
   D. bulbifera, D. dumetorum) with Main/Food/Wild-caution filters, search,
   and 16 local names (gachh alu, machh alu, pesta alu, chupri alu…).
3. **Planner** — plants + seed (~50 g/plant from the Jashore study) from
   area (decimal/bigha/acre/hectare) and spacing; yield shown as three
   *separately labelled* scenarios (Banglapedia ~8 kg/plant, Chaugachha
   growers 3–10 kg/plant, Jashore 44.98 t/ha — never averaged); harvest
   window from planting date with an in/off-season flag.
4. **Nutrition scaler** — USDA FoodData Central raw values per 100 g
   (118 kcal, 27.9 g carbohydrate, 816 mg potassium, 17.1 mg vitamin C),
   labelled reference-only.
5. **Harvest log** — place/date/kg/use with validation (place required, no
   future dates, kg cap), localStorage persistence, JSON export/import with
   strict validation, typed-DELETE erase.
6. **Quiz** — 8 bilingual questions from the verified facts, instant
   feedback with explanations, best score persisted.
7. EN/বাংলা toggle persisted, Bengali digits, 390 px mobile layout,
   **zero network requests** — fully offline.

## Stack

Vanilla HTML/CSS/JS. No build step, no dependencies, no secrets, text files only.

```
index.html        shell
css/styles.css    styles
js/core.js        data + pure functions (also require()-able by tests)
js/app.js         UI rendering, tabs, localStorage
tests/run-tests.js  node unit tests
tests/smoke.mjs     headless-Chromium smoke tests (CDP, 1280px + 390px)
```

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```bash
git clone https://github.com/fahad3235/yam-bd.git
cd yam-bd
# open index.html directly, or serve it:
python3 -m http.server 8000   # then http://localhost:8000
```

## Environment

None. No API keys, no env vars, no backend.

## Testing

```bash
node tests/run-tests.js   # unit: nutrition, planner, window, log, quiz, digits
node tests/smoke.mjs      # headless Chromium @1280 + @390, 0 network, 0 errors
```

Results: see `TEST_RESULTS.md` (45/45 unit, 44/44 smoke at build time).

## Deployment

Static site — GitHub Pages from `main` root, or any static host. No build step.

## Sources (verified 2026-12-25)

- Banglapedia, "Yam" and "Tuber crops" entries (species list, ~8 kg/plant,
  Apr–May planting, homestead status).
- Islam et al., "Characterization and Maintenance of Yam (Dioscorea spp.)
  Germplasm", Bangladesh J. Agril. Res. 36(4):605–621, 2011 (60 accessions,
  0.51–16.45 kg/plant).
- Hajong & Ghosh, "Preliminary study on yam cultivation at Jashore",
  Int. J. Agril. Res. Innov. Tech. 13(1):72–76, 2023 (44.98 t/ha, 851 kg/ha
  seed, 17,023 plants/ha, BCR 2.52, BARI yam-1/2).
- Amader Shomoy Chaugachha field report, 1 Oct 2021, via Agro News Today
  (85 ha, 3–10 kg/plant, Tk 45–60/kg, local varieties — growers' own figures).
- USDA FoodData Central, yam raw (SR Legacy 170071).

## Limitations

- Yield scenarios come from different places/years and are shown separately;
  your soil, variety and trellis will move the real number.
- Chaugachha price/yield figures are growers' 2021 accounts, not current
  market data — the app shows no live prices.
- Wild yam identification is out of scope; the app never certifies a wild
  yam as safe food.
- Nutrition values are a generic USDA raw reference, not your variety.

## Status

PUBLISHED_AND_VERIFIED (see TEST_RESULTS.md and the factory ledger).
