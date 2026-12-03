# Raw reviewer replies C01–C05 (saved verbatim from the agents' hand-backs)

## C01
CHUNK C01
COVERAGE: Read INDEX.txt and parts 1–12 completely and in order. These cover day01 to day26: every sentence, mistake pair, dialogue line, culture note, reading, intro, objective, quiz and option. About 1,100 Arabic lines with their ⟶ readings and about 7,000 seg and tap glosses were checked. Counted nouns were cross-checked against content/days/*.json, and the يَعْمَلُ tap was traced to content/glossary/auto.json. Story threads (Yusuf, Lubna's parcel, the floor count, the fares, the pharmacy) were checked across the days and are consistent.
FINDINGS: 2
F1 | medium | gloss | content/days/day13.json | quiz[2].ar |
   CURRENT: يَعْمَلُ=it works (m)
   FIX: يَعْمَلُ=he works
   WHY: The prompt is "Make it negative: 'He works.'", but the tap says "it works (m)", which is the wrong person for this line. The gloss comes from content/glossary/auto.json ("يَعْمَلُ": "it works (m)"); a global value such as "he works; it works (m)" would also keep the day-25 lift sense.
   ALSO: -
F2 | low | arabic | content/days/day07.json | sentences[3].ar |
   CURRENT: عِنْدِي ثَلَاثَة إِخْوَة
   FIX: عِنْدِي ثَلَاثَةُ إِخْوَةٍ
   WHY: House style shows the ending on a noun counted by 3–10 (-in, or -a for a diptote), as day59 ثَلَاثَةُ أَشْخَاصٍ and day85 ثَلَاثَةِ تَسْجِيلَاتٍ already do. In days 1–26 it is missing every time, even where the number itself carries its case (عَشَرَةِ أَيَّام, سِتِّ سَاعَات).
   ALSO:
   - day07 dialogue.lines[7].ar: ثَلَاثَة طُلَّاب → ثَلَاثَةُ طُلَّابٍ; عَشَرَة أَسْئِلَة → عَشَرَةُ أَسْئِلَةٍ
   - day09 reading.ar: سَبْعَة أَيَّام → سَبْعَةُ أَيَّامٍ
   - day13 dialogue.lines[14].ar: عَشْر كَلِمَات → عَشْرُ كَلِمَاتٍ
   - day17 dialogue.lines[0].ar: لِأَرْبَعَة أَشْخَاص → لِأَرْبَعَةِ أَشْخَاصٍ
   - day19 sentences[2].ar, sentences[2].mistakes[0].right, dialogue.lines[9].ar, reading.ar: عَشَرَة أَرْغِفَة → عَشَرَةُ أَرْغِفَةٍ
   - day19 dialogue.lines[3].ar: سَبْعَة أَشْخَاص → سَبْعَةُ أَشْخَاصٍ; سَبْعَةَ صُحُون → سَبْعَةَ صُحُونٍ
   - day19 dialogue.lines[4].ar and reading.ar: سَبْعَة صُحُون → سَبْعَةُ صُحُونٍ; سَبْعَة أَكْوَاب → سَبْعَةُ أَكْوَابٍ
   - day19 dialogue.lines[7].ar: سَبْعَ مَلَاعِق وَسَبْعَ شُوَك → سَبْعَ مَلَاعِقَ وَسَبْعَ شُوَكٍ (مَلَاعِق is a diptote)
   - day20 dialogue.lines[9].ar: وَثَلَاثَة أَكْوَاب عَصِير → وَثَلَاثَةُ أَكْوَابِ عَصِير (construct, so no tanwīn)
   - day23 dialogue.lines[9].ar: خَمْسُ دَقَائِق → خَمْسُ دَقَائِقَ (diptote)
   - day24 dialogue.lines[5].ar: بِثَمَانِيَة جُنَيْهَات → بِثَمَانِيَةِ جُنَيْهَاتٍ
   - day25 dialogue.lines[13].ar: عَشَرَةِ أَيَّام → عَشَرَةِ أَيَّامٍ
   - day26 dialogue.lines[9].ar and dialogue.lines[10].ar: سِتِّ سَاعَات → سِتِّ سَاعَاتٍ

## C02
CHUNK C02
COVERAGE: read all 11 parts in order (part01 to part11), covering day27 to day47 (21 day sections: sentences, mistakes, dialogues, culture notes, readings, quizzes). Checked about 1,600 Arabic lines with their ⟶ readings, segs and taps. Confirmed findings read-only against content/days/day29, 30, 35, 36, 38, 41, 43, 44, 45, 47.json.
FINDINGS: 2
F1 | medium | story | content/days/day30.json | reading.ar |
   CURRENT: غُرْفَةُ فَيْصَل صَغِيرَة، لٰكِنَّهَا نَظِيفَة
   FIX: غُرْفَةُ فَيْصَل كَبِيرَة وَنَظِيفَة
   WHY: Day 29 (d29s4, d29l11 "غُرْفَةُ النَّوْم كَبِيرَة") says Faisal's new bedroom is big. Day 30's reading describes the same new bedroom (realLife: "his new bedroom") as small.
   ALSO: day30.json reading.en: "Faisal's room is small, but it is clean." → "Faisal's room is big and clean."; day30.json reading.segs: [صَغِيرَة = small (f)] [لٰكِنَّهَا = but it (f)] [نَظِيفَة = clean (f)] → [كَبِيرَة = big (f)] [وَنَظِيفَة = and clean (f)]
F2 | low | arabic | content/days/day35.json | sentences[4].ar |
   CURRENT: وَثَلَاثَة أَخْوَال
   FIX: وَثَلَاثَةُ أَخْوَالٍ
   WHY: House style shows the -in ending on counted nouns 3–10 (as the chunk does elsewhere: أَرْبَعُ كَلِمَاتٍ, عَشْرُ سَنَوَاتٍ, d45s3 ثَلَاثَ مَرَّاتٍ). Here it is missing.
   ALSO: day36.json dialogue.lines[13].ar "خَمْس جُمَل" → "خَمْسَ جُمَلٍ" (object of اُكْتُبُوا); day38.json dialogue.lines[11].ar "ثَلَاثَة أَيَّام" → "ثَلَاثَةَ أَيَّامٍ" (time adverbial); day43.json dialogue.lines[4].ar "ثَلَاثَ سَاعَات" → "ثَلَاثَ سَاعَاتٍ"; day45.json intro, objectives[3], dialogue.culture, dialogue.lines[4].ar, reading.ar "ثَلَاثَ مَرَّات" → "ثَلَاثَ مَرَّاتٍ"; day47.json dialogue.lines[2].ar and reading.ar "ثَلَاثَ مَرَّات" → "ثَلَاثَ مَرَّاتٍ"; day47.json reading.ar "ثَلَاثِ حَبَّات" → "ثَلَاثِ حَبَّاتٍ". Fix these by path, not with a global replace: day45 sentences[2] and its mistakes[0].right already read "ثَلَاثَ مَرَّاتٍ", and a global replace would add a second tanwīn there.

## C03
CHUNK C03
COVERAGE: parts 1–13 read completely, in order: day48 to day65 (days-41-50: day48–day50; days-51-60: day51–day60; days-61-70: day61–day65). Checked titles, intros, sentences, mistakes, dialogues, culture notes, readings, quizzes and completion lines. That is about 1,500 Arabic lines and seg/tap glosses. To confirm findings I opened content/days/*.json read-only and docs/review/round-4-notes/SUMMARY.md, where the counted-noun -in rule is recorded.
FINDINGS: 3
F1 | medium | grammar-fact | content/days/day65.json | sentences[5].mistakes[0].why |
   CURRENT: Two verbs cannot stand side by side: put an between them
   FIX: A second verb cannot follow uḥibbu directly: put an between them
   WHY: As a general rule this is false. Arabic puts two verbs side by side all the time (كَانَ يَكْتُبُ, بَدَأَ يَقْرَأُ), and the course itself has كُنْتُ أَعْرِفُ on day 90. The rule only holds for verbs like أُحِبُّ.
   ALSO: -
F2 | low | arabic | content/days/day49.json | dialogue.lines[5].ar |
   CURRENT: ثَلَاثَ مَرَّات فِي
   FIX: ثَلَاثَ مَرَّاتٍ فِي
   WHY: House style (applied in round 4) shows -in on a counted noun after 3–10. Here, and in the places under ALSO, the ending is missing, including at sentence end (compare day34 سَنَوَاتٍ.).
   ALSO: day49 dialogue.lines[12].ar `خَمْسَ دَقَائِق فَقَطْ` → `خَمْسَ دَقَائِقَ فَقَطْ` (diptote) | day53 sentences[3].mistakes[0].right `الْحَرَارَة خَمْسَ دَرَجَات` → `الْحَرَارَة خَمْسَ دَرَجَاتٍ` | day53 dialogue.lines[7].ar `خَمْسُ دَرَجَات؟` → `خَمْسُ دَرَجَاتٍ؟` | day54 reading.ar `أَرْبَعَةُ فُصُول.` → `أَرْبَعَةُ فُصُولٍ.` | day61 dialogue.lines[4].ar `أَرْبَعَةِ مَلَايِين.` → `أَرْبَعَةِ مَلَايِينَ.` (diptote) | day61 dialogue.lines[6].ar `بِعَشَرَةِ جُنَيْهَات فَقَطْ` → `بِعَشَرَةِ جُنَيْهَاتٍ فَقَطْ` | day62 dialogue.lines[7].ar `سِتَّةُ آلَاف!` → `سِتَّةُ آلَافٍ!` | day64 dialogue.lines[2].ar `ثَلَاثَةُ أَيَّام فِي` → `ثَلَاثَةُ أَيَّامٍ فِي` | day64 dialogue.lines[5].ar `خَمْسِ سَنَوَات.` → `خَمْسِ سَنَوَاتٍ.` | day65 dialogue.lines[0].ar `عَشْرِ دَقَائِق.` → `عَشْرِ دَقَائِقَ.` (diptote)
F3 | low | gloss | content/days/day62.json | reading.segs |
   CURRENT: [زَارَ = (he) visited]
   FIX: [زَارَ = (they) visited (verb first: singular)]
   WHY: The subject is "Faisal and Layla", so "(he)" gives the wrong person. Days 51, 53 and 55–58 use the house gloss "(they) … (verb first: singular)" for a verb before a compound subject.
   ALSO: day61 reading.segs `[أَكَلَ = (he) ate]` → `[أَكَلَ = (they) ate (verb first: singular)]` | day63 reading.segs `[زَارَ = (he) visited]` (subject: Faisal, Layla and Yusuf) → `[زَارَ = (they) visited (verb first: singular)]`

## C04
CHUNK C04
COVERAGE: Read all 14 parts in full and in order, day66 (On the phone) through day81 (It was built…). That covers 16 days: titles, intros, objectives, sentences with their mistakes, dialogues with cultural notes, readings, quizzes and role-plays. About 1,600 Arabic lines and about 4,500 seg and tap glosses checked. Findings were confirmed read-only in content/days/*.json and in content/course/grammar.json (topic verb-forms).
FINDINGS: 3
F1 | low | arabic | content/days/day68.json | dialogue.lines[14].ar |
   CURRENT: عَشَرَةَ أَفْعَال جَدِيدَة
   FIX: عَشَرَةَ أَفْعَالٍ جَدِيدَة
   WHY: A counted noun after 3–10 must show the genitive -in under house style, and here it is missing mid-sentence.
   ALSO: day70 dialogue.lines[7].ar `خَمْسَةَ أَيَّام فِي` → `خَمْسَةَ أَيَّامٍ فِي`; day71 dialogue.lines[14].ar `عَشْرِ قِطَع لَا` → `عَشْرِ قِطَعٍ لَا`; day73 reading.ar `ثَلَاثَةَ أَخْبَار فِي` → `ثَلَاثَةَ أَخْبَارٍ فِي`; day73 dialogue.lines[0].ar `ثَلَاثَ جَرَائِد مِنَ` → `ثَلَاثَ جَرَائِدَ مِنَ` (diptote, so genitive -a); day75 dialogue.lines[10].ar `خَمْسَ جُمَل عَنْ` → `خَمْسَ جُمَلٍ عَنْ`; day77 dialogue.lines[13].ar `ثَلَاثَةَ أَمْثَال،` → `ثَلَاثَةَ أَمْثَالٍ،`; day79 dialogue.lines[6].ar `خَمْسَ سَاعَات أَمَامَ` → `خَمْسَ سَاعَاتٍ أَمَامَ`; day79 reading.ar `خَمْسَ سَاعَات كُلَّ` → `خَمْسَ سَاعَاتٍ كُلَّ`; day80 dialogue.lines[13].ar `عَشْرِ سَنَوَات سَيَكُونُ` → `عَشْرِ سَنَوَاتٍ سَيَكُونُ`; day80 dialogue.lines[14].ar `ثَلَاثَ جُمَل مَعَ` → `ثَلَاثَ جُمَلٍ مَعَ`
F2 | low | translation | content/days/day70.json | reading.en |
   CURRENT: After a month of training
   FIX: After weeks of training
   WHY: The Arabic بَعْدَ أَسَابِيع مِنَ التَّدْرِيب means "after weeks of training", not "a month".
   ALSO: -
F3 | low | grammar-fact | content/days/day79.json | intro |
   CURRENT: Two patterns you know from Week 10 help a lot today. Form VII, اِنْكَسَرَ, means
   FIX: Two patterns help a lot today. Form VII (new: in- before the root), اِنْكَسَرَ, means
   WHY: Week 10 (day 68 and the verb-forms grammar topic) teaches Forms I–V, VIII and X only. Form VII is never taught, so learners do not "know" it from Week 10.
   ALSO: -

## C05
CHUNK C05
COVERAGE: All 12 parts read in full and in order: content/days/day82.json to day90.json (parts 1–9), content/course/course.json weeks 1–13 with their week tests and levels (parts 10–11), and content/course/grammar.json [0] greetings to [22] dual (parts 11–12). About 1,400 Arabic lines with their ⟶ readings and about 5,000 seg/tap glosses checked, plus every answer key, mistakes[] pair, table, formula and explanation.
FINDINGS: 8
F1 | high | script-sound | content/days/day88.json | dialogue.lines[9].ar |
   CURRENT: فِي اسْمِكَ «فَيْصَل» مَسَافَات صَغِيرَة بَيْنَ الْحُرُوف
   FIX: فِي كَلِمَةِ «شِيكَاغُو» مَسَافَة صَغِيرَة بَعْدَ الْأَلِف
   WHY: Every letter in فيصل (ف ي ص ل) joins, so the name has no gaps; the line looks left over from دانيال. شيكاغو (from Faisal's own first paragraph) does have a gap after the alif.
   ALSO: same line, the en and the segs. dialogue.lines[9].en "That's why there are small gaps between the letters in your name, 'Faisal'." → "That's why there is a small gap after the alif in the word 'Chicago'."; segs [اسْمِكَ = your name (to a man)] → [كَلِمَةِ = word (of) ('the word')], [فَيْصَل = Faisal (first name) · name] → [شِيكَاغُو = Chicago (city) · name], [مَسَافَات = gaps, spaces] → [مَسَافَة = a gap, space], [بَيْنَ = between] → [بَعْدَ = after], [الْحُرُوف = the letters] → [الْأَلِف = the alif]
F2 | medium | story | content/days/day85.json | realLife.story |
   CURRENT: Over the weekend he recorded three pieces of real Arabic in Cairo: the weather bulletin on the radio, an announcement at Ramses Station and a voicemail that Sami's brother Omar left this morning.
   FIX: Over the weekend he recorded two pieces of real Arabic in Cairo, the weather bulletin on the radio and an announcement at Ramses Station, and Sami has brought the third: a voicemail that his brother Omar left him this morning.
   WHY: Karim cannot have recorded over the weekend a message that was left this morning. In dialogue.lines[12] Sami says "Omar left me this voicemail this morning".
   ALSO: -
F3 | low | story | content/days/day88.json | dialogue.lines[5].ar |
   CURRENT: فِي كَلِمَةِ «مَدْرَسَة»
   FIX: فِي كَلِمَةِ «اللُّغَة»
   WHY: The paragraph Faisal read out (dialogue.lines[3]) has no مدرسة. Its second sentence has اللُّغَةُ (and صَعْبَةً, نَاحِيَةٍ).
   ALSO: dialogue.lines[5].en "in the word 'school'" → "in the word 'language'"; seg [مَدْرَسَة = school] → [اللُّغَة = the language]
F4 | low | story | content/days/day89.json | reading.ar |
   CURRENT: كَانَ فَيْصَل مُتَوَتِّرًا قَلِيلًا
   FIX: كَانَ فَيْصَل مُتَوَتِّرًا جِدًّا
   WHY: The same day's dialogue.lines[1] (أَنَا مُتَوَتِّر جِدًّا) and realLife.story ("is very nervous") say he is very nervous, not a little.
   ALSO: reading.en "Faisal was a little nervous." → "Faisal was very nervous."
F5 | low | arabic | content/days/day87.json | dialogue.lines[13].ar |
   CURRENT: لَيْسَتْ مُشْكِلَة إِذَا
   FIX: لَيْسَتْ مُشْكِلَةً إِذَا
   WHY: The predicate of laysa/kāna must show its accusative ending (house list). This is the same slip in every line below.
   ALSO: content/days/day90.json reading.ar "لَيْسَتْ نِهَايَة،" → "لَيْسَتْ نِهَايَةً،"; content/days/day84.json dialogue.lines[11].ar "لَيْسَتِ الْحَلّ." → "لَيْسَتِ الْحَلَّ."; content/days/day84.json reading.ar "لَيْسَتِ الْحَلّ. وَقَالَ" → "لَيْسَتِ الْحَلَّ. وَقَالَ"; content/days/day89.json dialogue.lines[8].ar "كَانَتْ سَهْلَة،" → "كَانَتْ سَهْلَةً،" (the same sentence already shows كَانَ أَصْعَبَ)
F6 | low | arabic | content/days/day87.json | dialogue.lines[1].ar |
   CURRENT: خَمْسَةُ أَجْزَاء:
   FIX: خَمْسَةُ أَجْزَاءٍ:
   WHY: A noun counted by 3–10 must show genitive -in (house list). Day 89 already writes عَشْرُ دَقَائِقَ (sentences[]).
   ALSO: content/days/day89.json dialogue.lines[3].ar "أَرْبَعَةُ أَجْزَاء:" → "أَرْبَعَةُ أَجْزَاءٍ:"; content/days/day89.json reading.ar "أَرْبَعَةُ أَجْزَاء،" → "أَرْبَعَةُ أَجْزَاءٍ،"; content/days/day89.json dialogue.lines[10].ar "عَشْرَ دَقَائِق!" → "عَشْرَ دَقَائِقَ!"; content/days/day90.json dialogue.lines[3].ar "ثَلَاثَةَ أَشْهُر." → "ثَلَاثَةَ أَشْهُرٍ."; content/course/grammar.json [9] numbers-1-10 examples[1].ar "ثَلَاثَة إِخْوَة." → "ثَلَاثَةُ إِخْوَةٍ."; content/course/grammar.json [21] broken-plurals explanation "عَشَرَة أَرْغِفَة" → "عَشَرَةُ أَرْغِفَةٍ"
F7 | low | gloss | content/course/course.json | weeks[4].test[5] tap |
   CURRENT: طَوِيلَةً=long (f)
   FIX: طَوِيلَةً=tall, long (f)
   WHY: The prompt is 'She is not tall'. For a person طويلة means tall, and "long" is the wrong sense here.
   ALSO: -
F8 | low | gloss | content/course/grammar.json | [15] negation-la explanation tap |
   CURRENT: يَعْمَلُ=it works (m)
   FIX: يَعْمَلُ=he works; it works (m)
   WHY: The explanation and its table use يَعْمَلُ as "he works / he doesn't work", but the tap shows only the machine sense "it works". The gloss comes from content/glossary/auto.json "يَعْمَلُ"; widening it there also keeps the air-conditioner role-plays right.
   ALSO: -
