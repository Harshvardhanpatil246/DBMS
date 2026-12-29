# DBMS Teaching Rules (read before EVERY lesson)

> Read this file before building or changing any lesson. The topic order is in `01_ROADMAP.md`.

---

## 1. Who the learner is

- 2026 B.Tech CSE graduate, preparing for **fresher Software Engineer interviews and online tests**: TCS (NQT / Digital / Prime), Infosys, Wipro, Accenture, Cognizant (GenC), Capgemini, HCL, IBM, Deloitte, Tech Mahindra.
- Second goal: **government / bank IT exams** (IBPS SO IT Officer, SBI SO, RBI / NABARD IT posts, UGC NET CS) and **GATE CS**: knowledge level.
- Third goal: **real skills** for a junior developer job (write correct SQL, design a small schema, understand indexes and transactions).
- Exams and interviews: about Feb–Apr 2027. Has forgotten most of DBMS: **treat as an absolute beginner.**

---

## 2. The golden rules

1. **Don't assume, don't infer, don't guess.** Only state what a source you opened says, or what you computed and checked. If not sure, say so on the page.
2. **Simple English.** Short sentences, short paragraphs. Explain a term before using it.
3. **Always WHY → WHAT → HOW**, then a real example, then how to say it in an interview.
4. **One topic per lesson. No overload.** Teach what interviews and exams need. Skip history, vendor trivia and rare edge cases (one line at most, labelled 🟢).
5. **Question-first.** Before writing a lesson, collect the questions that are actually asked (interview lists, company pages, past exam papers) and rank them by how often they appear. The lesson must answer the top ones clearly.
6. **Real examples:** college / bank / e-commerce / UPI / food delivery databases. Use the same small sample tables across lessons where possible (see section 6).
7. **Connect to earlier lessons** ("you met primary keys in Lesson N").
8. **Honest tags** (section 3). Never put a company name on a question unless an opened page ties it to that company.

---

## 3. Priority tags

| Tag | Meaning |
|---|---|
| 🔴 **MUST LEARN** (`must`) | Asked very often in interviews / online tests. Learn perfectly. |
| 🟡 **IMPORTANT** (`imp`) | Understand well; common follow-up. |
| 🟢 **AWARENESS** (`aware`) | Know it in 1–2 lines. |
| 🎯 **GATE / Govt** (`gate`) | Mainly for GATE / IBPS SO / RBI / NABARD / UGC NET. Read once. |

Question-bank tags: `verified` (seen on an opened interview list, `src` required) · `pyq` (past exam paper, `src` with exam + year required) · `core` (standard question, no single source) · `mcq` (MCQ practice) · `new` (written for this lesson).

---

## 4. Site and files (repo `Harshvardhanpatil246/DBMS`, GitHub Pages)

```
index.html                    app shell (Tutorials / Exercises / Playground / Reference)
assets/js/stage.js            drawing engine (Stage) + voice (Narrator) + DBMS pronunciations
assets/js/app.js              router, sidebar, lesson player, exercises, search, progress
assets/js/qbank.js            question bank renderer
assets/js/course.js           course outline: modules → lessons ({ n, id, title, priority, ready, q, keys })
assets/css/app.css            styles (dark + light)
lessons/NN-<id>/lesson.js     DBMS.lesson({...})   ← one file per lesson
lessons/NN-<id>/questions.js  DBMS.bank('<id>', {...})
notes/NN_<Title>/lesson.md    generated: node tools/build-notes.mjs <id>
notes/NN_<Title>/practice.md  generated (questions without answers)
tools/test-lesson.mjs         CDP_PORT=<port> node tools/test-lesson.mjs <id> [shotDir]
tools/shot-page.mjs           CDP_PORT=<port> node tools/shot-page.mjs learn/<id>/<step> out.png
tools/build-notes.mjs         node tools/build-notes.mjs <id>|all
```

### 4.1 Lesson format (`lesson.js`)

```js
DBMS.lesson({
  id: 'primary-foreign-keys',            // same id as in course.js
  summary: 'One line: what this lesson teaches.',
  minutes: 10,
  askedAs: [{ q: '"What is a foreign key?"', src: 'GeeksforGeeks DBMS Q12; PrepInsta TCS NQT Q21' }],  // real wordings only
  goals: [{ text: 'What a primary key is', step: 1 }, ...],    // step = 1-based step that covers it
  viewBox: '0 0 800 560',                // optional, this is the default
  build(s) { /* draw every item once; items start hidden */ },
  steps: [
    { short: 'Primary key',               // 1–3 words, shown in the stepper
      kind: 'concept',                    // concept | why | how | example | compare | interview | exam | mistake | drill | recap
      title: 'A primary key names each row',
      body: ['Paragraph one (**bold**, *italic*, `code`).', 'Paragraph two.'],   // 1–3 short paragraphs; the voice reads these
      say: 'optional: a different text for the voice',
      blocks: [ /* optional, see 4.2 */ ],
      run(s, a) { /* show / move items for this step; a = animate (false when replaying earlier steps) */ } },
  ],
});
```

- **6–8 steps per lesson.** Usual order: concept / why → how (1–3 steps) → example → compare (if there is an "X vs Y") → interview (definition + 30-second answer) → exam (GATE/Govt corner, if relevant) → recap.
- **The interview step** must contain a `say` block with the interview definition and a 30-second answer, and the most asked questions as a `qa` block.
- The **recap step** must contain a `checklist` block (3–5 takeaways).
- `run()` must be deterministic: the app rebuilds the picture and replays earlier steps with `a = false`, then animates the current step with `a = true`.
- Bodies are read aloud: write them as spoken sentences, no tables or long code in `body` (put those in blocks).

### 4.2 Step blocks

`callout {tone: insight|tip|warning|interview|exam|mistake|note|real, title?, text}` · `table {head, rows, caption?}` · `code {lang:'sql', lines, caption?}` · `checklist {items}` · `steps {items}` · `compare {left:{title, items}, right:{title, items}}` · `formula {text, note?}` · `number {value, text}` · `say {title?, text}` · `qa {items:[{q, a}]}` · `pre {text}`

### 4.3 Drawing engine (Stage `s`)

Items start hidden; `s.show(id)` / `s.hide(id)` / `s.hl(id, on)`. Coordinates are in the viewBox (default 800 × 560).
- `s.node(id, x, y, icon, label, {w, h, iconSize})` · `s.area(id, x, y, w, h, title, icons)` · `s.bar(id, x, y, w, h, label, color)` · `s.ring(id, x, y, r, label, color)`
- `s.link(id, a, b, {dashed})` (a, b = item ids or [x, y]) · `s.tag(id, x, y, text, cls)` with cls `'' | good | bad | note | plain | title | big | code`
- `s.packet(id, label, color)` + `s.at(id, ref)` + `await s.move(id, [refs...], ms, a)` · `await s.wait(ms, a)` · `s.setText(id, text)`
- **Relations:** `s.grid(id, cx, top, {title, cols, rows, w, rh, key:[col], fk:[col], hide:[row]})`; rows are items `'<id>.<row>'`; `s.cell(id, r, c, text)`; `s.mark(rowOrGridId, 'hl'|'good'|'bad'|'dim'|'new'|null)`; `s.col(id, c, 'hl'|'dim'|null)`.

### 4.4 Question bank (`questions.js`)

```js
DBMS.bank('primary-foreign-keys', { intro: '<p>optional HTML: what was found in the research</p>', sections: [
  { title: 'A. Most asked', note: '…', qs: [
    { type: 'w', tag: 'verified', src: 'GeeksforGeeks DBMS Q12; InterviewBit Q7', step: 2, q: 'What is a foreign key?', a: 'Model answer.' },
    { type: 'mcq', tag: 'pyq', src: 'GATE CSE 2017 Set 1 Q41 (GATE Overflow)', step: 5, q: '…', opts: ['…', '…', '…', '…'], ans: 2, a: 'Why.' },
    { type: 'tf', tag: 'new', step: 3, q: '…', ans: false, a: 'Why.' } ] } ] });
```
- **50–70 questions per lesson** (fewer for small topics), most-asked first. Sections: A most asked (verified) · B concepts · C SQL / scenario · D differences · E PYQs & MCQs (govt + GATE) · F true/false (misconceptions).
- MCQs may have 4 or 5 options (`opts`); IBPS SO papers use 5.
- Every `verified` and `pyq` question has a real `src`. Every numerical answer is checked by a script.
- `step` must point to the step that explains it.

---

## 5. Voice narration

`stage.js` reads each step's body aloud (Indian-English voice when available). New acronyms must be added to `DBMS_SAY` or the acronym list in `stage.js` (for example "BCNF" → "B C N F", "3NF" → "third normal form"). Report new ones; the lead adds them.

---

## 6. Sample tables (reuse across lessons)

Use small, consistent examples: `Student(roll_no, name, dept_id, cgpa)`, `Department(dept_id, dept_name, hod)`, `Course(course_id, title, credits)`, `Enrollment(roll_no, course_id, grade)`, `Employee(emp_id, name, dept, salary, manager_id)`, `Account(acc_no, holder, balance)` for transactions. Indian names, realistic values.

---

## 7. Testing (before handing over)

1. `CDP_PORT=<your own port> node tools/test-lesson.mjs <id> <shotDir>` → auto-play reaches the last step, layout clean at every step, bank checks pass, `ERRORS: none`.
2. Open and look at every step screenshot; fix overlaps or cut-off text.
3. `node tools/build-notes.mjs <id>`.
4. Agents: write only your own `lessons/NN-<id>/` folder (and its generated `notes/NN_…/`). Never edit shared files, never run git. The lead integrates, commits and pushes.
5. Keep the PC clean: test profiles are deleted by the tools; delete your own screenshots when done.
