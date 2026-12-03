# Raw reviewer replies C06–C10 (saved verbatim from the agents' hand-backs)

## C06
CHUNK C06
COVERAGE: I read parts 1–10 in full and in order. That covers 55 grammar cards (numbers-11-100 to connectors-w12), 31 letter pages (alif to alif-maqsura), 30 pronunciation pages (vowels to case-endings), and the whole labs section: numbers 0–999,999, ordinals, clockTime, ASK_TIME, sayTime every 5 minutes for 0:00–23:55, parts of day, weekdays, three month sets, day ordinals 1–31 and sayDate samples. It also covers vocabulary from marhaban to yakhruju (98 entries). For the long, repetitive Time lab (part08 from line 61 and part09) I read every line with the segs column cut off, and checked the segs separately as a list of every distinct gloss. Roughly 1,800 Arabic lines and 2,000+ taps/segs checked. I opened src/core/numbers.ts, translit.ts, time.ts, the tests and content/glossary/auto.json read-only to confirm the findings.
FINDINGS: 4
F1 | high | arabic | labs (src/core/numbers.ts numberToArabic, line 92) | num 11000 |
   CURRENT: أَحَدَ عَشَرَ أَلْف
   FIX: أَحَدَ عَشَرَ أَلْفًا
   WHY: After 11–99 the counted noun must be accusative singular with -an, and its alif is written even in pause. The course's own cards teach this (عِشْرُونَ جُنَيْهًا, عِشْرُونَ سَنَةً, and the house rule "11–99 with -an"), so the lab teaches a wrong written form (reading "ʿishrūn alf"). Code line 92 is `${below1000(th)} أَلْف`.
   ALSO: num 12345 (اِثْنَا عَشَرَ أَلْف → اِثْنَا عَشَرَ أَلْفًا); num 20000 (عِشْرُون أَلْف → عِشْرُونَ أَلْفًا); num 99999 (تِسْعَة وَتِسْعُون أَلْف → …وَتِسْعُونَ أَلْفًا); num 250000 (مِئَتَان وَخَمْسُون أَلْف → …وَخَمْسُونَ أَلْفًا); num 999999 (…وَتِسْعُون أَلْف → …وَتِسْعُونَ أَلْفًا). The same code line also gives مِئَتَان أَلْف for 200,000 (not in the export). The correct form is مِئَتَا أَلْف: a dual drops its nūn before the next noun.
F2 | medium | arabic | labs (src/core/numbers.ts below1000/below100, the `وَ${…}` join) | num 102 |
   CURRENT: مِئَة وَاِثْنَان
   FIX: مِئَة وَاثْنَان
   WHY: This is a hamzat al-waṣl alif after the prefix wa-, so it takes no vowel mark. The kasra on it makes the engine read "miʾa wāthnān" (long ā). The right reading is "miʾa wa-thnān", and translit.ts already produces that when the alif is unmarked (line 242).
   ALSO: num 112 (مِئَة وَاِثْنَا عَشَرَ ⟶ miʾa wāthnā ʿashara → مِئَة وَاثْنَا عَشَرَ). Any other generated number that puts وَ before اِثْنَان / اِثْنَا is affected too (1002, 2012, …).
F3 | medium | gloss | content/course/grammar.json [44] (imperative); gloss from content/glossary/auto.json | table.rows[3][0] |
   CURRENT: تَأْخُذُ=(she/it) takes
   FIX: تَأْخُذُ=you take (to a man); she takes
   WHY: The word stands in the "You (present)" column (taʾkhudhu → khudh), so the tap gloss gives the wrong person. The other rows say "you sit (to a man); she sits" and "you (present)".
   ALSO: -
F4 | low | arabic | labs (src/core/time.ts line 184, WEEKDAYS) | weekday 1 |
   CURRENT: الاِثْنَيْن
   FIX: الِاثْنَيْن
   WHY: The helping kasra belongs on the lām of the article, and the waṣl alif stays unmarked. Everywhere else the course writes الِاثْنَيْن (vocabulary, days 9 and 38, placards); time.ts is the only place that writes it differently, and sayDate will output it for every Monday.
   ALSO: -

## C07
CHUNK C07
COVERAGE: parts 1–10 read in full and in order: content/course/vocabulary.json [98] word sabah to [759] word biwuduh (662 cards). On every card I checked the headword, gender, plural, verb forms and form labels, example and English, and notes, plus every ⟶ line and tap gloss: about 2,700 Arabic lines and 8,000+ tap glosses. Glosses were checked against content/glossary/auto.json and scoped.json (read-only).
FINDINGS: 8
F1 | medium | gloss | content/course/vocabulary.json | [599] yaruddu example.ar |
   CURRENT: عَلَيَّ=on me: my cost
   FIX: عَلَيَّ=to me
   WHY: In أَرْجُو أَنْ تَرُدَّ عَلَيَّ (reply to me), رَدَّ عَلَى means "reply to". "On me: my cost" is the sense in الْحِسَاب عَلَيَّ. Scope the fix to vocab:yaruddu, because the auto gloss is right in the [158] hisab note.
   ALSO: -
F2 | medium | gloss | content/course/vocabulary.json | [103] yamalu ar |
   CURRENT: يَعْمَلُ=it works (m)
   FIX: يَعْمَلُ=(he/it) works
   WHY: The card is "to work" and the example is يُوسُف يَعْمَلُ فِي شَرِكَة (Yusuf works). "It works" means "it functions". auto.json already has "(he/it) works" for the pause spelling يَعْمَل.
   ALSO: vocabulary.json [103] example.ar (same tap gloss, compacted)
F3 | medium | gloss | content/course/vocabulary.json | [251] yalbasu forms[0].ar |
   CURRENT: لَبِسَ=(they) wore, put on (verb first: singular)
   FIX: لَبِسَ=(he) wore, put on
   WHY: This is the bare past form-table entry (3rd m. singular). The gloss is a "they" gloss taken from a verb-first sentence elsewhere, so it gives the wrong person here.
   ALSO: -
F4 | medium | gloss | content/course/vocabulary.json | [638] ughniya example.ar |
   CURRENT: أَنَّهَا=that it (f)
   FIX: أَنَّهَا=that she; that it (f)
   WHY: أَعْرِفُ أَنَّهَا تُحِبُّ أَغَانِيَ أُمِّ كُلْثُوم = "I know that she loves…". The pronoun is a woman, not "it".
   ALSO: -
F5 | low | gloss | content/course/vocabulary.json | [656] allati example.ar |
   CURRENT: هِيَ=she
   FIX: هِيَ=it (f); she
   WHY: In هٰذِهِ هِيَ الرِّوَايَةُ الَّتِي قَرَأْتُهَا, هِيَ refers to the novel. scoped.json already uses "it (f); she" in similar contexts (vocab:binaya etc.).
   ALSO: vocabulary.json [661] riwaya example.ar (same sentence, same gloss)
F6 | low | gloss | content/course/vocabulary.json | [405] yakhudhu forms[3].ar |
   CURRENT: تَأْخُذُ=(she/it) takes
   FIX: تَأْخُذُ=you take (to a man); she takes
   WHY: The form row is labelled "you (present)", but the tap gives only the she/it reading.
   ALSO: -
F7 | low | arabic | content/course/vocabulary.json | [751] hall example.ar |
   CURRENT: لَيْسَتِ الْحَلّ.
   FIX: لَيْسَتِ الْحَلَّ.
   WHY: الْحَلّ is the predicate of لَيْسَ, which the house style says must show its ending (-a). The ⟶ line then becomes laysati l-ḥalla.
   ALSO: - (outside this chunk, the same sentence appears in content/days/day84.json lines 1227 and 1570)
F8 | low | arabic | content/course/vocabulary.json | [171] kub example.ar |
   CURRENT: سَبْعَة أَكْوَاب.
   FIX: سَبْعَة أَكْوَابٍ.
   WHY: The house style says nouns counted after 3–10 must show genitive -in. Here and in the places listed in ALSO the ending is missing.
   ALSO: [175] raghif example.ar عَشَرَة أَرْغِفَة → عَشَرَة أَرْغِفَةٍ; [189] junayh note ثَلَاثَة جُنَيْهَات → ثَلَاثَة جُنَيْهَاتٍ; [394] marra example.ar and note ثَلَاثَ مَرَّات → ثَلَاثَ مَرَّاتٍ; [466] daraja example.ar خَمْسَ دَرَجَات → خَمْسَ دَرَجَاتٍ, and note خَمْسُ دَرَجَات → خَمْسُ دَرَجَاتٍ; [522] shakhs example.ar ثَلَاثَةُ أَشْخَاص → ثَلَاثَةُ أَشْخَاصٍ; [569] tadrib example.ar ثَلَاثَةُ أَيَّام → ثَلَاثَةُ أَيَّامٍ

## C08
CHUNK C08
COVERAGE: Read all 13 parts in order, including the second halves of part01 and part12. This runs from vocabulary (word tafsil to word yastamirru), through the 20 placards (pc.alphabet to pc.cafe) and the 9 culture chapters (calligraphy, coffee, desert, family, food, places, ramadan, science, souq), to the first scenarios with their scenes and role-plays (cafe, taxi, morning-routine, appointment-time, restaurant). That is about 1,100 Arabic lines with their ⟶ readings, segs, mistakes and quiz keys, and about 2,500 taps.

Dated facts checked and correct: UNESCO listings (Historic Cairo and Memphis 1979, Fez 1981, Petra 1985, Wadi Rum, Al-Ahsa 2018, Arabic coffee 2015 with its four nominating states), al-Maʾmūn 813–833, Ibn Sīnā 980–1037, Ibn al-Haytham c. 965–1040, Qarawiyyin 859 and its library reopening in 2016, Burj Khalifa 2010 and 828 m, Turkish script reform 1928, Hijra 622, the 354-day lunar year, Eid al-Adha about 70 days after Eid al-Fitr.

Checked and not reported: دَنَانِير after 3–10 has no ending, but the course writes it that way everywhere and it is a diptote, so it cannot take -in.

FINDINGS: 2
F1 | medium | gloss | content/course/roleplays.json | role-play for morning-routine nodes[5].choices[0].feedback (tap) |
   CURRENT: تَخْرُجُ=she goes out, she leaves
   FIX: تَخْرُجُ=you go out, you leave (to a man); she goes out, she leaves
   WHY: The feedback quotes Huda's question to Faisal, وَمَتَى تَخْرُجُ (when do you leave?), so the word is 'you (m) leave'. The tap gives only 'she', the wrong person. The source is the glossary entry in content/glossary/auto.json.
   ALSO: -
F2 | low | gloss | content/course/roleplays.json | role-play for cafe nodes[3].choices[2].feedback (tap) |
   CURRENT: كَعْك=kaʿk (sweet Eid biscuits)
   FIX: كَعْك=kaʿk (cake, sweet pastry)
   WHY: In the café the waiter offers كَعْك طَازَج ('fresh cake'), and the segs say 'cake'. The tap gloss gives the Eid-biscuit sense from the Ramadan chapter, which is wrong here. The source is the glossary entry in content/glossary/auto.json.
   ALSO: -

## C09
CHUNK C09
COVERAGE: I read all 11 parts completely and in order, from "scene photo spots for restaurant" to "scene photo spots for eid-visit". That covers the scenarios, photo scenes and role-plays for restaurant, bakery, directions, clothes-shop, renting-flat, family-visit, lost-luggage, holiday-story, doctor, pharmacy-visit, birthday-invitation, weather-plans, airport-checkin, hotel-reception, job-interview, office-phone and eid-visit. I checked about 1,300 Arabic lines with their ⟶ readings and about 3,000 seg and tap glosses, plus the quiz keys, mistakes pairs and role-play feedback. I opened repo files read-only to confirm some findings (day34.json for Nour's age, auto.json for the tap glosses).
FINDINGS: 7
F1 | high | arabic | content/course/scenes.json (scene for restaurant) | spots[8].ar |
   CURRENT: االْمِفْرَش
   FIX: الْمِفْرَش
   WHY: The word starts with a doubled alif, so it is misspelt and its reading comes out wrong as "Iālmifrash".
   ALSO: The tap key on the same spot has the same slip: االْمِفْرَش=the tablecloth
F2 | medium | story | content/course/scenarios.json (scenario pharmacy-visit) | dialogue.lines[3].ar |
   CURRENT: عُمْرُهَا سِتّ سَنَوَات
   FIX: عُمْرُهَا ثَمَانِي سَنَوَات
   WHY: Nour is eight in the course (day34.json d34l10 "وَأَنَا عُمْرِي ثَمَانِي سَنَوَاتٍ" and the day 34 reading), but here she is six.
   ALSO: scenarios.json pharmacy-visit dialogue.lines[3].en "six" -> "eight" and its seg [سِتّ = six] -> [ثَمَانِي = eight]; quiz[1].answer 2 -> 1 (options four | eight | six | ten); roleplays.json pharmacy-visit nodes[1].choices[0].ar/.en/.segs; nodes[1].choices[1].ar "عُمْرُهُ سِتّ سَنَوَات"/.en/.segs; nodes[1].choices[0].feedback "سِتّ has no ة" -> "ثَمَانِي has no ة" (⟶ "sitt" -> "thamānī", tap سِتّ=six -> ثَمَانِي=eight)
F3 | medium | gloss | content/course/roleplays.json (role-play for holiday-story; the gloss itself is in content/glossary/auto.json) | nodes[2].choices[1].feedback tap |
   CURRENT: حَارًّا=spicy (after laysa)
   FIX: حَارًّا=hot, spicy (-an form)
   WHY: Here it is the weather (كَانَ الْجَوّ حَارًّا, "it was hot") after kāna, with no laysa, so "spicy (after laysa)" is wrong.
   ALSO: -
F4 | low | gloss | content/course/roleplays.json (role-play for restaurant; the gloss itself is in content/glossary/auto.json) | nodes[2].choices[0].feedback tap |
   CURRENT: سَلَطَةً=a salad (after laysa)
   FIX: سَلَطَةً=a salad (-an form)
   WHY: The feedback calls it the object of نُرِيدُ, and there is no laysa in this line.
   ALSO: -
F5 | low | script-sound | content/course/roleplays.json (role-play for pharmacy-visit) | nodes[2].choices[0].feedback |
   CURRENT: تُحِبُّ (ta-) for Nour
   FIX: تُحِبُّ (tu-) for Nour
   WHY: This is a form IV verb, so the prefix is tu- (tuḥibbu, as the ⟶ line itself shows). "(ta-)" teaches the wrong vowel.
   ALSO: The ⟶ line of the same feedback: "tuḥibbu (ta-) for Nour" -> "tuḥibbu (tu-) for Nour"
F6 | low | arabic | content/course/scenarios.json (scenario weather-plans) | dialogue.lines[10].ar |
   CURRENT: لِأَنَّ الشَّمْس قَوِيَّة
   FIX: لِأَنَّ الشَّمْسَ قَوِيَّة
   WHY: House style shows the -a ending on a noun after anna (لِأَنَّ), and here it is missing.
   ALSO: roleplays.json weather-plans nodes[5].npc.ar (same sentence)
F7 | low | arabic | content/course/scenarios.json (scenario job-interview) | dialogue.lines[8].ar |
   CURRENT: إِذَا كُنْتِ مُسْتَعِدَّة
   FIX: إِذَا كُنْتِ مُسْتَعِدَّةً
   WHY: House style shows the -an ending on a kāna predicate, and here it is missing.
   ALSO: roleplays.json job-interview nodes[4].npc.ar (same sentence)

## C10
CHUNK C10
COVERAGE: parts 1–12 read completely, in order: scenarios-2 from "scenario eid-visit role-play" to "scenario school role-play" (every scenario dialogue, scene, culture note, quiz and role-play node, with their segs, taps and feedback); the hand glossary (content/glossary/hand.json, 476 entries, each checked against every sense it must cover, with tap contexts in other chunks sampled for the riskier forms); the mistake notes (content/glossary/mistakes.json, 43 entries). That is about 2,400 Arabic lines plus their segs and taps. I re-checked all arithmetic, number agreement, diptotes, ok/false keys, Levant and Hijri month names, and the currency and culture facts. Nothing in the hand glossary or the mistake notes is wrong.
FINDINGS: 5
F1 | medium | story | content/course/scenarios.json | scenario lost-phone-help dialogue.lines[7].ar |
   CURRENT: قَبْلَ سَاعَة تَقْرِيبًا
   FIX: قَبْلَ نِصْفِ سَاعَة تَقْرِيبًا
   WHY: Minutes earlier, in dialogue.lines[2] (and role-play nodes[1].choices[0]), he says the phone was in his pocket قَبْلَ نِصْفِ سَاعَة ("half an hour ago"). So he cannot have lost it "about an hour ago".
   ALSO: content/course/roleplays.json role-play for lost-phone-help nodes[3].choices[0].ar; nodes[3].choices[2].ar (the ok:false line, same time phrase). The English must change too: "about an hour ago" → "about half an hour ago" in scenarios.json lost-phone-help dialogue.lines[7].en and roleplays.json lost-phone-help nodes[3].choices[0].en and nodes[3].choices[2].en.
F2 | medium | gloss | content/course/roleplays.json | role-play for supermarket nodes[2].choices[1].feedback (tap) |
   CURRENT: تَأْخُذُ=(she/it) takes
   FIX: تَأْخُذُ=you take (to a man); she, it (f) takes
   WHY: The feedback says "أَنْتَ تَأْخُذُ is for a man", but tapping تَأْخُذُ gives only "(she/it) takes", which is the wrong person here. The gloss comes from content/glossary/auto.json. Hand entries like تَأْتِي and تَكْتُبُ list both persons.
   ALSO: role-play for machines nodes[0].choices[0].feedback (same tap; the new gloss is still right there for آلَة).
F3 | low | gloss | content/course/roleplays.json | role-play for cinema nodes[4].choices[0].feedback (tap) |
   CURRENT: لٰكِنَّهُ=but it (m)
   FIX: لٰكِنَّهُ=but he, but it (m)
   WHY: The feedback itself says لٰكِنَّهُ ('but he') for your friend, and the seg says "but he". The tap (from content/glossary/auto.json "لٰكِنَّهُ": "but it (m)") shows "but it (m)" for a person.
   ALSO: -
F4 | low | gloss | content/course/roleplays.json | role-play for lost-phone-help nodes[3].choices[0].feedback (tap) |
   CURRENT: أَنَّهُ=that he
   FIX: أَنَّهُ=that he, that it (m)
   WHY: أَنَّهُ refers to the phone. The feedback says ('I think that it') and the seg says "that it (m)", but the tap (from content/glossary/auto.json "أَنَّهُ": "that he") says "that he".
   ALSO: -
F5 | low | arabic | content/course/scenarios.json | scenario museum-info dialogue.lines[3].ar |
   CURRENT: مَا زَالَتْ ضَعِيفَة.
   FIX: مَا زَالَتْ ضَعِيفَةً.
   WHY: The predicate of مَا زَالَ (a sister of kāna) is accusative. House style shows kāna-type predicate endings even at sentence end: day46 مَا زِلْتُ مُتْعَبًا., and كَانَتْ رَائِعَةً. elsewhere.
   ALSO: content/course/roleplays.json role-play for museum-info nodes[1].choices[0].ar; nodes[1].choices[1].feedback (the corrected form عَرَبِيَّتِي مَا زَالَتْ ضَعِيفَة.)
