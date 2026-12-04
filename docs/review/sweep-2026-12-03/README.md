# Errors-only AI sweep, 2026-12-03

**This was an AI review, not a teacher review.** Nothing in it marks content as approved.

## What was done

- **Scope.** The whole course went into a fresh audit export (`scripts/audit/audit-dump.ts`), split into 10 chunks.
  The Numbers lab and Time lab (`src/core/numbers.ts`, `src/core/time.ts`) went in as generated text.
  - C01: days 1–26. C02: days 27–47. C03: days 48–65. C04: days 66–81.
  - C05: days 82–90, weeks and tests, and the first grammar cards.
  - C06: the rest of grammar, letters, pronunciation, labs and the start of vocabulary.
  - C07: vocabulary.
  - C08: the end of vocabulary, placards, culture and scenarios 1.
  - C09–C10: scenarios, role-plays and scenes, plus the hand and mistake glossaries.
- **Reviewers.** 10 independent AI reviewers, one per chunk, worked from `REVIEWER-BRIEF.md`. They reported errors only.
  Their replies are saved word for word in `findings-C01-C05.md` and `findings-C06-C10.md`.
- **Cross-check.** The round lead checked every finding against the source files and the tap chain
  (`src/lang/ar/tap.ts`). The lead also scanned the whole course for the same slip wherever a finding named a pattern.
- **Fix plans.**
  - `plan-S1.json`: content text, applied with `scripts/audit/apply-plans.py`.
  - `plan-S2.json`: scoped and hand glosses.
  - `plan-S3.json`: three code fixes, implemented in `numbers.ts` and `time.ts`, each with a unit test.
- **Rebuild.** `content:index`, then `readings:build`, then `glossary:auto`, then `check`.
- **Verification.** The course was exported again and every check in the plans was confirmed: 59 of 59 found
  (`VERIFY.md`). The before and after exports were diffed tap by tap.

## Counts

| | Findings | High | Medium | Low | Confirmed | Applied | Dropped |
|---|---|---|---|---|---|---|---|
| C01 days 1–26 | 2 | 0 | 1 | 1 | 1 | 1 | 1 |
| C02 days 27–47 | 2 | 0 | 1 | 1 | 1 | 1 | 1 |
| C03 days 48–65 | 3 | 0 | 1 | 2 | 2 | 2 | 1 |
| C04 days 66–81 | 3 | 0 | 0 | 3 | 2 | 2 | 1 |
| C05 days 82–90, weeks, tests, grammar 1 | 8 | 1 | 1 | 6 | 7 | 7 | 1 |
| C06 grammar 2, letters, labs | 4 | 1 | 2 | 1 | 4 | 4 | 0 |
| C07 vocabulary | 8 | 0 | 4 | 4 | 7 | 7 | 1 |
| C08 vocabulary end, placards, culture, scenarios 1 | 2 | 0 | 1 | 1 | 2 | 2 | 0 |
| C09 scenarios, role-plays, scenes | 7 | 1 | 2 | 4 | 7 | 7 | 0 |
| C10 scenarios, role-plays, glossaries | 5 | 0 | 2 | 3 | 5 | 5 | 0 |
| **Total** | **44** | **3** | **15** | **26** | **38** | **38** | **6** |

- **Applied by severity:** 3 high, 15 medium and 20 low. There are no clean chunks.
- **Merged findings.** C07-F6 and C10-F2 asked for the same tap gloss of تَأْخُذُ as C06-F3. One `hand` entry fixes all three.
- **Dropped: 6.** All six are one house-style call, not an error. They are C01-F2, C02-F2, C03-F2, C04-F1, C05-F6 and C07-F8.
  - Each one asks for the -in ending on a noun counted by 3–10 (ثَلَاثَة إِخْوَة → ثَلَاثَةُ إِخْوَةٍ).
  - House style R12-47 makes the ending must-show only after 11–99. It also rules out a course-wide re-vocalisation.
  - Without the ending, the noun is in the pause form, which is correct Arabic. See owner question 1.
- **Comparison.** Round 4 had 58 findings (56 applied). This sweep had 44 findings (38 applied, 6 dropped as house style) plus the lead's extras below.

## Lead extras (found while cross-checking)

- **LEAD-1: five more must-show endings, in six places.** These are the same slip as C05-F5 and C09-F6/F7, found by a scan of
  laysa, kāna and inna:
  - day 84: صَارَ الْهَوَاءُ أَنْظَفَ
  - day 16: لٰكِنَّ الْجَوَّ
  - day 48: لٰكِنَّ الْجِسْمَ
  - day 50: لِأَنَّ الْمَكَانَ
  - scenario and role-play (one place each): تَكُونُ جَاهِزَةً
- **LEAD-2: three more verb-first glosses**, the same slip as C03-F3. Day 57 already used this wording.
  - day 72: ذَهَبَ = "(they) went (verb first: singular)"
  - day 74: ذَهَبَ, with the same gloss
  - day 46: زَارَتْهُ = "(they) visited him (verb first: singular, agrees with Layla)"
- **LEAD-3: two plain defaults restored.** The new verb-first glosses on days 61–63 made "(they) … (verb first)"
  win wherever أَكَلَ and زَارَ are tapped outside a lesson: the vocabulary, the hollow-verbs grammar card, and the
  quiz options on days 37, 42 and 59.
  - Fix: a scoped `*` entry for each word, "(he) ate" and "(he) visited". The lessons that gloss these words in
    their own sentences keep their own sense.
- **Hand-entry spread.** C07-F5 was also applied to the scenario taps of هِيَ that showed only "she":
  directions, lost-luggage and clothes-shop.

## The most important fixes

- **High: thousands in the Numbers lab** (C06-F1, `numbers.ts`).
  - 11,000 to 99,000 now take أَلْفًا: أَحَدَ عَشَرَ أَلْفًا and عِشْرُون أَلْفًا.
  - Round hundreds of thousands: مِئَةُ أَلْف, مِئَتَا أَلْف and ثَلَاثُمِئَةِ أَلْف.
  - 101,000 to 999,000: the thousand word follows the last number word, as in مِئَة وَخَمْسَة وَعِشْرُون أَلْفًا.
  - **Also C06-F2:** after the joining وَ, the kasra on اِثْنَان and اِثْنَا is dropped. مِئَة وَاثْنَان is now read
    *miʾa wa-thnān*, not *wāthnān*.
- **High: day 88** (C05-F1). The line said there is a space in «شِيكَاغُو» after the alif. The en and segs now match.
- **High: restaurant scene** (C09-F1). The misspelling االْمِفْرَش is now الْمِفْرَش.
- **Medium: story facts.**
  - Pharmacy visit: Nour's age now matches the scenario (ثَمَانِي سَنَوَات, three places).
  - Lost phone: the time is now "about half an hour ago" in three places.
  - Day 85: the story now names who brought the third recording.
  - Day 30: the reading now matches its English.
- **Medium: grammar notes.**
  - Day 65 said a second verb follows uḥibbu directly. It now says to put an between them.
  - Day 79 called Form VII "in-" before the root. It now explains this properly.
- **Endings.** The must-show endings after laysa, kāna (and sisters) and inna are now shown in 13 places from the
  findings (days 84–90, the vocabulary, the scenarios and the role-plays), plus the 6 LEAD-1 places.

## Owner judgement calls

1. **Counted nouns after 3–10.** Should they get the -in ending everywhere?
   - The course is mixed today. A rough count finds about 120 places that show it (ثَلَاثَةُ أَشْخَاصٍ) and about
     200 text places that do not (ثَلَاثَة إِخْوَة). The 200 includes seg copies, about half of them in the
     scenarios and role-plays.
   - R12-47 (`round-final/DECISIONS.md`) makes the ending must-show only after 11–99, with no course-wide
     re-vocalisation, so this sweep left them alone.
   - The round-4 notes added -in in the places that were flagged then (days 34–59). That is why the course is
     mixed now.
   - Suggested answer: **"leave as is"**, because the pause form is correct.
   - Alternative: **"one pass"**, a single counted-replace round that adds -in or -a to every counted noun
     after 3–10.
   - **Decided 4 Dec 2026: the owner chose "leave as is".** Nothing changes in the course.
2. Nothing else needs a decision.

## Files

- `README.md`: this file.
- `REVIEWER-BRIEF.md`: the reviewer brief.
- `findings-*.md`: the raw findings, word for word.
- `plan-S1.json` to `plan-S3.json`: the fix plans.
- `APPLIED.md`: the result of `apply-plans.py`.
- `VERIFY.md`: the checks against the fresh export. The plans' checks name no area, so the whole export was searched.
- Engine fixes are covered by `src/core/__tests__/engines-test.ts` and `time-test.ts`.
