# Test results — yam-bd (factory run #741, 2026-12-25 12:00 slot)

Run locally in the build directory before publishing. Real output, not invented.

## Unit — `node tests/run-tests.js`

**45/45 passed**, exit 0. Covers: data integrity (8 bilingual sourced facts,
4 species, 16 local names, 8 quiz), nutrition hand-verified (150 g → 177 kcal,
1,224 mg potassium, 25.7 mg vitamin C, 41.8 g carb, 1 cup; invalid grams
rejected), planner hand-verified (1 bigha @2.5×2 ft → 0.1335 ha, 2,874 plants,
143.7 kg seed, Banglapedia 22,992 kg, growers 8,622–28,740 kg, Jashore
6,007 kg; 1 ha Jashore 44,980 kg), harvest window (2026-04-15 → 2026-11-11
to 2027-03-16, six-month mark 2026-10-12, season flag), log validation
(place/future/kg) + summary, quiz scoring, Bengali digits/formatting.

## Smoke — `node tests/smoke.mjs`

**44/44 passed** (22 checks × 1280 px + 390 px, headless Chromium via CDP,
file://), exit 0: title, 5 tabs, মেটে আলু visible, wild-yam warning, 8 fact
cards, no horizontal overflow, nutrition 177/1,224 + invalid rejected,
species list + wild filter, planner 2,874 plants + separated sources +
window date, log empty state → add persisted → invalid rejected, quiz
24 options → scored, বাংলা toggle, **0 network requests, 0 page errors**.

Both suites green on first full run after one data-shape fix during build
(species name/description key collision caught by a node check before tests).
