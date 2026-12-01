# Release 1.0.9 (versionCode 10): answers typed in Latin letters

Branch `feat/server-ai-exercises`. **Not built yet.** Builds and Play Console steps wait for the owner,
after 1.0.8 (9) has passed internal testing. Build and upload steps are the same as in `RELEASE-1.0.8.md`
(only the version differs).

## What changed

- AI Exercises: answers may be typed in Latin letters, in any common way (2018 `sálem`, 2021 `sälem`,
  apostrophes `sa'lem`, plain `salem`, `rakhmet`, `zh`/`j`, `sh`…). Before checking, a sheet shows
  **"Did you mean:"** with the sentence in the official 2018 Latin and in Cyrillic, and two buttons:
  **Yes, check it** / **Edit**. Only after "Yes" is the Cyrillic graded.
- Reading the Latin never corrects the learner (a wrong ending stays wrong) and is **not** one of the 5 daily
  checks. Most answers are read for free on the server; rare ambiguous words use a tiny model call
  (~$0.0001) inside the shared daily budget.
- Grading: Latin spelling variants are never mistakes (Rahmet / Rakhmet / Raxmet). Corrections of an answer
  typed in Latin show both Latin and Cyrillic.
- Settings → **Kazakh letters**: "I type in: Auto / Cyrillic / Latin" and "Show answers in: Cyrillic /
  Latin / Both" (saved on the phone; Latin is the 2018 alphabet).
- Server side (already live, website repo commit `50c0378`): `POST /api/latin/normalize`, the shared letter
  table, `typed` on `/api/exercises/check`, corrections with `saidLatin` / `correctedLatin`.
- `app.json`: 1.0.8 → **1.0.9**, versionCode 9 → **10**.

## Test on the phone (after the build)

- [ ] Type `Salemetsiz be` → sheet shows `Sálemetsiz be` / `Сәлеметсіз бе` → Yes → checked; counter −1.
- [ ] Type `Men barady` for "I am going to the shop" → sheet keeps `Мен барады` (not fixed) → Yes → "Almost",
      correction shown in Cyrillic AND Latin.
- [ ] Edit closes the sheet and keeps the text; opening the sheet does not use a check.
- [ ] Type `Rahmet` where the answer is «Рақмет» → no spelling correction.
- [ ] Settings → I type in: Cyrillic → Latin text is sent as it is (no sheet). Show answers in: Latin / Both.
- [ ] Typing in Cyrillic works exactly as in 1.0.8 (no sheet).
