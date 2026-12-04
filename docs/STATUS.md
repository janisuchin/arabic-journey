# Status — Arabic Journey

Updated 2026-12-03 (errors-only AI sweep: 38 fixes applied, web deployed; before it the Play-prep round). Branch `main`. All work runs on the owner's PC.
Main prompt: `Arabic_Reference/PROMPT_B_Nihongo-based.md`. Live (dictionary build):
https://ar-journey.german-journey.workers.dev · unlocked https://ar-journey-unlocked.german-journey.workers.dev

## Done
- v1.0.0 released (8386d49, tag v1.0.0): 90 days, 13 week tests, 32 scenarios, culture, labs, report, final exam.
- Accuracy rounds 1, 2, 2b, 3, 3F, final round (review closed by owner decision, a5b2666).
- **Round 4** (f91e670, optional, `docs/review/round-4/SUMMARY.md`): 21 reviewers → 6 cross-checkers → 5 planners;
  58 findings, 56 applied (85 ops, verify 75/76, miss format-only), 2 rejected (مُنْطَاد stays; week-12 عَلَى).
  Main fixes: fa- after إِذَا (days 82, 87), jamal root note, house-style endings (inna nouns, kāna/laysa
  predicates, adverbial -an), day 74/39 quiz distractors, فَلُوكَة, tap glosses scoped per card. Engine: lone hamza
  seat = ʾ, ulāʾika, lone ؟/، kept in prose, letter lists comma-joined, bi- hyphens, li-ḥusni not a name.
- **Owner app round** (2026-11-14, after round 4): Arabic cast names (Daniel → Faisal فَيْصَل, Emma → Lubna لُبْنَى,
  ~800 places, same inflection); every example sentence has its own speaker (word cards, word box, grammar, letter
  page); dialogue "Play all" stops on Stop, on leaving the page, and all speech stops on any route change; "Say it
  yourself" steps through the day's words; best Arabic voice chosen automatically (Natural/Online/Google first) +
  voice picker in Settings; word box shows the pause form (ṭālibatān); letter forms say "same sound, only the shape
  changes"; quiz page lets a passed day walk on to Done; gender colours kept for gender only (question/noun/adverb
  colours changed, full legend, flashcards coloured); يَمِين/يَسَار m, مَلَابِس f; Vocabulary = course words by topic.
- **5,000-word dictionary** (cdcfd5f, 2026-11-14, `docs/review/dictionary/SUMMARY.md`): `content/dictionary/words.json`
  (CC BY-SA 4.0), 809 course words + 4,191 MSA words, most frequent first, all vocalised; from Wiktionary/kaikki
  (headword, gender, plural, present, meanings) ranked by OpenSubtitles FrequencyWords. 20 reviewers (1,469 drops,
  3,073 fixes) → 5 cross-checkers on 422 Arabic/pos fixes (18 overruled). Dictionary screen = 5,000 words (search
  Arabic with/without harakat, translit, English; speaker per word; course words open their course card; "Show
  more"); Vocabulary (?view=course) stays by topic. About/Credits/LICENSE-CONTENT updated.
- **Round-4 reviewer notes** (06d10ad, `docs/review/round-4-notes/SUMMARY.md`): 124 notes triaged, ~75 applied
  (story logic: day 1 evening, day 18 Yusuf, days 66/70, Citadel Street, Huda/Maryam/Suad; facts; counted nouns 3–10
  with -in; quiz hints neutral; ~30 glosses), the rest kept with reasons. Engine: bi-/li- hyphen also when glossed by
  meaning and after wa-/fa- (bi-surʿa, wa-bi-kami). Review export reads a line's seg names (Karīm).
- **Small leftovers** (5dd3aa6): gender `mf` (سُوق "masculine or feminine", no gender colour); day 25 seg / day 28
  "I want"; day 84 if-gloss explained (past–past kept, matches week-12 test).
- **Branching role-play** (27cf760, `docs/review/roleplay/SUMMARY.md`): all 32 scenarios, `content/course/
  roleplays.json` (190 nodes, 424 replies), screen section after the dialogue, graph rules in `checkRoleplay`,
  `scripts/check-roleplays.ts`. 4 writer agents + 2 fresh cross-checkers (3 errors, 6 improvements applied).
- Checks: validator 0 errors, 119 unit tests, typecheck/lint/format clean, e2e 30/30 (port 4191). Both editions
  deployed 2026-11-14 and verified live (role-play chunk served).
- 2026-11-14 owner report: the Dictionary page did not scroll. Cause: `Screen scroll={false}` gave its body no
  flex, so the word list grew to full height (14,323 px) and was clipped. Fixed in `src/components/ui.tsx`; e2e test
  proves the list is its own scroll area. Also built tap-a-word → dictionary: word box button "Look it up in the
  dictionary" (`dictionaryLookup` strips wa-/fa-/bi-/li-/ka-/al- to the headword). Unit 120, e2e 32/32.

- **Play-prep round** (2026-12-03, web deploy only, no version/tag/release folder per the owner's 13 Nov decision):
  hosted privacy policy `public/privacy.html` (ships in both web editions, answers at `/privacy`; linked from
  Settings → Privacy and About: web opens its own `/privacy`, native opens `PRIVACY_URL` in `src/base/config.ts`);
  removing a learner now also erases their saved progress (`learnerKey`, store.ts); base slips fixed: About showed
  `VERSION '0.1.0'` (now read from app.json) and "32 of 27 planned scenarios" (now real counts), "Everything reads
  right to left"; voice-picker hint no longer tells phone users to "open the app in Edge"; web wrap fix: a tappable
  word (inline-block button) and its trailing "!"/"؟" stay on one line (`withTrailingPunct`, tap.tsx);
  `serve-dist.mjs` serves `/privacy` like Cloudflare. `store/LISTING.md` refreshed (dictionary, role-plays, voice
  picker, Arabic cast, no "export" claim, privacy URL, combined-app paragraph; counts 14/80/3877/381/528 chars).
  8 new Play screenshots (`npm run store:shots`, self-serving on port 4192, learner "Alex").
  Checks: validator 0 errors, 120 unit tests, typecheck/lint/format clean, e2e 36/36 (port 4191; the dictionary
  footer test was flaky before, 1 in 5 on the old build, now retries while FlatList settles). Commits 76c0514,
  83e87e5. Both editions deployed 2026-12-03 and checked live: 200, `/privacy.html` → 307 `/privacy` with the policy,
  new About/privacy code in the live chunks, the 4 new e2e tests pass against both live sites.
- **Errors-only AI sweep** (2026-12-03, `docs/review/sweep-2026-12-03/README.md`; AI review, not a teacher review;
  web deploy only): 10 reviewers on the whole export + labs; 44 findings (3 high, 15 medium, 26 low) → 38 confirmed
  and applied, 6 dropped as house style (counted nouns after 3–10: owner question below); round 4 had 58. Fixes:
  Numbers lab thousands (أَحَدَ عَشَرَ أَلْفًا, مِئَةُ أَلْف, مِئَة وَخَمْسَة وَعِشْرُون أَلْفًا) and wa-thnān after وَ;
  day 88 alif-space line; scene االْمِفْرَش; Nour's age and lost-phone time consistent; day 30/85 story, day 65/79
  notes; must-show endings (13 + 6 lead places); verb-first glosses (days 46, 61–63, 72, 74) with plain `*`
  defaults for أَكَلَ/زَارَ elsewhere; tap glosses (تَأْخُذُ hand, هِيَ, يَعْمَلُ, عَلَيَّ …). Verify 59/59 on the fresh
  export. Checks: validator 0 errors, 122 unit tests, typecheck/lint/format clean, e2e 36/36 (port 4191).
  Commits fbbc653, de5ba64. Both editions deployed 2026-12-03 and checked live: 200, `/privacy` 200, the new
  numbers code, the lost-phone line and الِاثْنَيْن are in the live common chunk.

## Left
0. Dictionary limits: AI review only; rows were seen by one reviewer (only Arabic-changing fixes cross-checked);
   ranking is approximate (unvocalised subtitles share counts between homographs). Course verbs show their
   present-tense course card. Optional later: a second review pass on meanings.
- Pronunciation: audio is the device voice; AI reviewers cannot hear it. Quality depends on the voice (old desktop
  voices skip harakat, e.g. بُنِيَتْ → "bunī"; Edge Natural / Google voices read them). Pre-generated neural audio
  would need a paid TTS key (owner decision).
1. Content `status` is not `approved` anywhere: the schema needs a named human reviewer. Owner may choose to mark it
   approved under their own name (a deliberate owner call, not done automatically).
2. Role-plays are AI-written and AI-checked (status needs-review), like the rest of the content.
3. **No APK / version release** until all language modules are combined (owner, 2026-11-13). Web deploys only.
4. Optional: a few word photos come from outside the Arab world (room = Japanese hostel, breakfast = German hotel,
   village = Russia, garden = Loire); honest credits, but swapping them for Arab-world photos would fit better.
5. Android voice ranking: Android TTS voice ids (e.g. `ar-xa-x-…-network`) are not ranked as "online" by
   `voiceRank`; check on a phone when the combined app is built.

## Decisions
- Counted nouns after 3–10 (sweep 2026-12-03 owner question), decided 4 Dec 2026: keep as they are. About 120 places
  show -in and about 200 text places (incl. seg copies) do not; both are correct (the pause form is correct, and
  R12-47 requires the ending only after 11–99). No counted-replace pass.
- Cast names are Arabic (owner): Faisal (American student from Chicago, internal speaker key still `daniel`), his
  sister Lubna (key `emma`). Never reintroduce English names in dialogues.
- All speech goes through `tts` (src/services/tts.ts): it applies the chosen voice; stop on route change is global.
- Colours: masculine #1C7ED6 and feminine #C2255C are for gender only (`wordColour` in features/lesson.tsx).
- Review closed by owner decision; record it as "owner decision with AI recommendations", never as a teacher review.
- Never mark content `approved` without a named human reviewer.
- House style: pause form mid-sentence; endings shown on adverbial -an, kāna/laysa predicates, inna/anna nouns
  (names too: سَامِيَ, دَانْيَالَ), counted nouns, taught objects, fixed formulas. Spellings: عَلِيّ, أُرْدُنِّيّ, إِذًا,
  امْتِحَان, فَلُوكَة, no final pause sukūn, Hasan, Nour. لَازِم spoken; يَجِبُ أَنْ written.
- Fixes go only where the app reads them: segs/content (counted text replace), `scoped.json` (one place), or
  `hand.json` (right everywhere; English only). Never `auto.json` (the app never reads it).
- `readings.json` is regenerated by `readings:build` from `translitWord`: a one-word reading fix goes in code
  (`SILENT_LETTER_TRANSLIT`/`FIXED_TRANSLIT` in translit.ts, `CLITIC_FORCE`/`NOT_NAMES` in tap.ts), not the layer.
- A gloss hint that names the form ("form after 'lam'") must not show on unanswered quiz options.
- A review round = findings → cross-check → fix plans → `apply-plans.py` → rebuild → re-export → `verify-plans.py`.
- After content changes: `content:index` → `readings:build` → `glossary:auto` → `check`.
- Many day files are CRLF: edit by counted text replacement, never re-serialise; build `old` strings from raw bytes.
- Bash heredocs break on Arabic: write Python scripts to the scratchpad and run them with `-I -X utf8`.
- e2e on port 4191: `npm run build:web`, copy playwright.config.ts with 4190→4191 and
  `reuseExistingServer: false` (literal replace), run, then delete the copy.
- UI is LTR for English readers; Arabic text always RTL. One session at a time in this repo.
- Privacy page: `public/privacy.html` must match the code (storage keys, Speaking lab recorder, web speech
  recognition, online browser voices, no export). Change it together with any feature that stores or sends data.
- Store screenshots: `npm run build:web` then `npm run store:shots` (port 4192); look at every PNG before committing.

- Role-play: the learner plays the person spoken to (Faisal; Layla in taxi, bakery, directions, clothes-shop, doctor,
  job-interview; Sami in pharmacy-visit). Wrong replies are real words (the error is grammar/use), next: null.
  Draft changes: `npx tsx scripts/check-roleplays.ts <file>`; review fixes via `scripts/audit/apply-roleplay-findings.py`.
- Gender field: m, f or mf (both in use); mf takes no gender colour. Labels from `GENDER_LABEL` (schema.ts).
- Dictionary: rebuild with `scripts/build-dictionary.py` (sources in git-ignored `.cache/dictionary/`, commands in
  its header); review decisions live in `docs/review/dictionary/decisions.json` (merge: `scripts/audit/
  dictionary-decisions.py`). Never hand-edit words.json; course rows always take course values.

## Next step
Arabic Left #2–#4 are done. Next: the next language module / combined app (owner gives a separate prompt).
