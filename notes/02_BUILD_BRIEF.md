# Build brief for a DBMS lesson agent (used to build every lesson; read with notes/00_RULES.md)

You are building ONE lesson of the **DBMS Visual Guide**, a free course site for one learner: a 2026 B.Tech CSE fresher preparing for service-company interviews (TCS, Infosys, Wipro, Accenture, Cognizant, Capgemini, HCL, IBM, Deloitte, Tech Mahindra), and secondarily for GATE CS and bank/government IT exams (IBPS SO IT Officer, UGC NET, ISRO). Treat them as a beginner. Today is 2026-12-29.

Repo: https://github.com/Harshvardhanpatil246/DBMS (work in a local clone) — live site https://harshvardhanpatil246.github.io/DBMS/

## Read first (in this order)
1. `notes/00_RULES.md` — the rules, the lesson file format, blocks, drawing engine API, question-bank format. **Follow it exactly.**
2. `lessons/01-what-is-a-dbms/lesson.js` and `questions.js` — the reference lesson. Match its quality, tone, length and structure (8 steps, spoken sentences, one picture per step, interview step with `say` + `qa` blocks, recap with `checklist`).
3. `notes/research/R1-companies.md`, `R2-general-lists.md`, `R3-govt-exams.md`, `R4-gate.md`, `R5-curriculum-skills.md` — what is actually asked, with sources. Search them for your topic first.
4. `assets/js/sampledb.js` — the course's sample tables (Department, Student, Instructor, Course, Enrollment, Employee, Account). Use these names and values in examples where they fit, so lessons stay consistent and "Try it" code runs in the Playground.
5. `assets/js/stage.js` (the Stage class and `grid` helper) if you need details of the drawing API.

## Your job
1. **Research the questions first** (question-first rule). Start from the research files; then open more pages yourself (interview lists, company pages, GATE Overflow, IBPS/ISRO memory papers, Testbook) to find the questions on YOUR topic. Rank them by how many pages ask them. Record exact wording + URL + question number. Never invent a source; mark search-snippet-only items as such; tie a question to a company only if the page does.
2. **Size limits (no overload, the user's standing rule):** each step's spoken `body` ≤ about 110 words, and ≤ 4 blocks per step (the interview step may have say + say + qa + one callout). Put extra examples in the question bank, not in the lesson. Material that belongs to another lesson gets one line pointing there, not a block.
3. **Write `lessons/NN-<id>/lesson.js`** (6–8 steps, see rules). Teach WHY → WHAT → HOW → example → difference (if any) → interview answer → exam corner (if your topic is in GATE/IBPS) → recap. The lesson must answer the top-ranked questions clearly. No overload: skip rare details or give them one line. Every fact must come from a source you opened or from the textbooks/docs cited in the research files; put the source in a comment at the top of lesson.js. If sources disagree, say so on the page.
   - Pictures: one clear picture per step, built in `build(s)`, shown/hidden in `run(s, a)`. Hide the previous step's items when the picture changes. Use `s.grid` for tables. Keep text inside the 800 × 560 viewBox and away from other items.
   - Bodies are read aloud: short spoken sentences; no tables or long code in `body` (use blocks). Use `code` blocks with `try: true` for SQL that runs on the sample database (SQLite in the Playground; check it runs — see Testing).
   - The interview step needs: `say` (definition) + `say` (30-second answer) + `qa` (the 4–6 most asked questions with short answers).
4. **Write `lessons/NN-<id>/questions.js`**: 50–70 questions (fewer only for a small topic), most-asked first. Sections as in the rules (A most asked `verified` · B concepts · C SQL/scenarios · D differences · E PYQs (`pyq`, exam + year + source) and MCQs · F true/false). Every `verified`/`pyq` has a real `src`. MCQs may have 4 or 5 options (IBPS SO uses 5: keep all 5 for IBPS PYQs). Every numerical/MCQ answer must be checked (write a tiny Node script or run the SQL). `step` points to the step that explains it. Put a short honest research summary in `intro` (what was found, how many pages, which companies, and what was NOT found).
5. **Test** (use ONLY your own port): `CDP_PORT=<your port> node tools/test-lesson.mjs <id> <shotDir>` where shotDir is a temporary folder of your own (delete it when done). It must say: auto-play reached the last step, `layout: clean at every step`, bank checks true, `ERRORS: none`. Then **open and look at every step PNG** and fix anything that overlaps, is cut off or hard to read. For "Try it" SQL, check it runs: you can test SQL quickly with `CDP_PORT=<port> node tools/shot-page.mjs "playground/<url-encoded SQL>" out.png` and look at the image, or reason carefully against sampledb.js.
6. **Notes:** `node tools/build-notes.mjs <id>` (writes `notes/NN_<Title>/`).
7. Delete your screenshot folder when you are done (keep the PC clean).

## Strict limits
- Write ONLY `lessons/NN-<id>/` and the `notes/NN_<Title>/` folder generated for your lesson. Do NOT edit any shared file (assets/, index.html, course.js, tools/, notes/00_RULES.md, other lessons). Do NOT run git. If you need an engine feature or a pronunciation fix, put it in your report instead.
- Use only your own CDP port. Do not kill browser processes other than ones your own test started (the tools clean up after themselves).
- About 30–40 page opens for research is enough. Quality over quantity.

## Final report (your last message, max ~450 words)
1. Files written. 2. Question count by tag. 3. The most-asked ranking for your topic (with counts and main sources). 4. Pronunciations needed (term → wanted spoken form), e.g. acronyms the voice would read wrongly. 5. Test results (paste the summary lines). Also give the final question count so the lead can set `q:` in course.js. 6. Anything stated from your own knowledge or only from snippets, sources that disagree, and anything the lead must check.
