# EEEN20020 Lock-In — Electrical & Electronic Circuits

Exam-cram site for EEEN20020 (UCD). Open `index.html` in a browser, or host the repo root as a static site (no build step).

**Exam path** is built for pattern recognition: six topics (big banners in the contents), each split into **question types**, most common first. Topics run in study order, biggest marks first (DC and phasors go first because everything else is built on them).

One page per question type:
- **Spot it**: how to recognise the type on the paper. **The pattern**: the steps that never change (closed until opened).
- The **first question is worked** step by step. The **next two are done alone** on the same page, then ticked.
- **Order on every page:** real questions first (past papers, then this year's homework), then the fold **More of this type** (extra past-paper questions and last year's homework: extra practice, not counted on the page), then a line **Written for this site** with the new questions and homework twins under it.
- **Notes from zero** (closed): a tap-and-watch demo for the topic, a "Start here" card, then the basics with check questions.
- Tags: ★★★ = in 5 or more of the 10 past papers, ★★ = 3 or 4, ★ = 2, **NEW 2025** = first seen on the latest paper (AUT25), **RARE** = one old paper (left out of the plan).
- Every type shows a study budget in minutes. The **Plan** page lays the types out day by day up to the exam.

Where a type has fewer than three past-paper questions, **new exam-style questions** fill it (`data/t7_new.js`): either the same circuit asking for something else (what every resit does) or a changed circuit that needs the same method.

**Scrambled** (last page of every topic): every exam question in that topic, in a random order, shown exactly as printed on the paper (the cropped image; new questions are set in the paper's own layout). No type names. Read it cold, say the method, then press **Which method?** to check, or open the full solution. ✓ / ✗ are kept apart from the rest of the site (`eeen.scr` in the browser), and **Shuffle again** gives a new order. Keys: T method, A solution, G got it, M missed it, J / K next / previous question.

**Other modes**
- **Find it** (the exam skill: read a question, know which part of the notes to open): a random real question (past papers, this year's and last year's homework, 110 in all), shown exactly as printed. Type the notes section that has its recipe (e.g. `3.3`, the same numbers as the exam path and the printed notes booklet) and press Enter. Wrong answers say what that section is; Show me gives it with its spot-it line. Score, streak and a list of your mix-ups are kept (`eeen.find`). Missed and unseen questions come up more often; a topic filter narrows it to one block. **Attempt it on the site ↗** opens that question on its type page in a new tab.
- **Past papers**: each past paper in order, one question per page, fully worked.
- **Homework**: every question from this year's homework sheets (HW 0 to HW 4), in order and fully worked, plus the basics drills. Each homework question also sits on its question-type page in the exam path. Types that were on the homework carry a green **HW** badge in the sidebar, and four types that only the homework has (superposition, the VCVS amplifier, the op-amp current source, equivalent capacitance) were added to the path.
- **Past homework (2025/26):** last year's sheets, HW 0 to HW 3 (20 questions, `data/t9c_phw.js`). Extra practice only: each one sits in the **More of this type** fold of its question type, and the Homework tab lists the four sheets after this year's. They do not change any star rating, HW badge, time budget or the plan. Solutions are short. Values are the sheet's base numbers (every Greek letter = 0), so each answer matches the official solutions.
- Two fresh **mock exams** sit at the end of the exam path, each on one page.

Every past-paper question has a **See it on the exam paper** button: it opens the question exactly as printed, side by side with the worked version (bottom half on a phone). Images are in `papers/q/`, rebuilt with `python3 tests/paper_crops.py`.

Every homework question (this year's and last year's) has the same thing: **See it on the homework sheet** opens the question exactly as the sheet printed it, answer boxes empty, LTspice boxes cut off. Images are in `homework/q/`, pages in `data/hwpages.js`, rebuilt with `python3 tests/hw_crops.py <folder with the official with-solutions PDFs>`. The sheets were Word files, so their true layout only survives in the lecturer's with-solutions PDFs: the pictures are cut from those and the red answers are wiped (the script checks that no red is left). Those PDFs are not kept in the repo.

Every question has an **answer box** laid out like the one printed on the paper: type the number (prefixes work: `2.5m`, `2.5 mA`, `0.0025`), press Check. Right answers tick themselves; near misses say what kind of slip it is (wrong sign, wrong prefix, rounding). The step-by-step solution is still under every question.

Every question has: ✓ Got it, ↺ Redo later, ✗ Not studied, ☆ bookmark, a **Similar question** button (same method, new numbers) and a note box. Progress is saved in the browser. The ✎ Notes button (bottom right) opens **Notes as we go** (`data/mynotes.js`). **Andy** sits under the contents: XP for every tick, a sprint timer, and a box to park stray thoughts.

Keyboard (acts on the question with the coloured bar): `Space` next step, `A` full solution, `H` hide, `G` got it, `X` not studied, `B` bookmark, `S` similar question, `O` back to original, `P` exam paper, `N` notes as we go, `←`/`→` previous / next page.

**Colour-coded solutions:** where a solution reads an equation straight off the circuit (KCL at a node, a divider, Ohm's law on one part), it redraws the circuit with each branch in its own colour and writes that one equation with each term in its branch's colour. Always orange, teal, purple in equation order, never more than three. Everything else in the solution stays black. The tools are `cfig`, `ca`, `cb`, `cc` in `data/base.js` (see the `two` factory in `data/t1_dc.js` for the pattern). `python3 tests/shot.py <id> ...` saves a picture of any question with its solution open, as the site draws it, and flags broken maths or equations too wide for the page.

**Checking the maths:** `node tests/verify.mjs` runs every worked answer (past-paper and new) against an independent circuit simulation (DC and phasor nodal analysis, time stepping for transients and diodes), on the paper values plus random sets.

**Files**
- `data/types.js`: the exam path (topics in study order, question types, spot-it lines, patterns, the day plan)
- `data/t1…t6_*.js`: past-paper questions and solutions per topic; `data/t7_new.js`: the new exam-style questions; `data/t8_hw.js`, `data/t8b_hw.js`: this year's homework (sheet values + student-number digits, LTspice parts left out)
- `data/t9c_phw.js`: last year's homework (2025/26), extra practice; `data/hwpages.js`: page of each homework question in its sheet
- `data/exams.js`: Learn-it cards, sample exams, mocks, data version; `data/mynotes.js`: Notes as we go
- `js/app.js` the site, `js/demos.js` the try-it demos, `js/buddy.js` Andy, `js/extras.js` the notes pop-up
- `homework/`, `papers/`: source PDFs (`homework/YYYY_AUT_HWn.pdf` are the question sheets; most were Word files, converted to PDF)
- `vendor/katex/`: maths rendering (KaTeX, MIT licence)

When data changes, bump `LK.version` in `data/exams.js` and the `?v=` strings in `index.html`.

**Printable notes** (`notes/`): open-book exam notes, one section per topic (still on the site's old numbering: section 1 = DC circuits, section 2 = transients). Each section has the method, a formula sheet, and the core questions taken straight from the exam paper with full solutions and my own notes. `notes/index.html` shows every section; `notes/sectionN.html` shows one. Content lives in `notes/notes.js`. `SN=<student number> python3 notes/build.py index EEEN_Notes.html` (with the repo served on port 8765) builds one self-contained file to print to PDF. Keep that file off GitHub: it holds values worked out from your student number.
