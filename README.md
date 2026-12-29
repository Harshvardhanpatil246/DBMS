# 🗄️ DBMS Visual Guide

**Database Management Systems from zero, one topic at a time**, with step-by-step animated lessons, Indian-English voice narration, a built-in SQL Playground, and question banks built from real interview lists and past exam papers.

## ▶️ [Open the course](https://harshvardhanpatil246.github.io/DBMS/)

Made for freshers preparing for **service-company interviews and online tests** (TCS, Infosys, Wipro, Accenture, Cognizant, Capgemini, HCL, IBM, Deloitte, Tech Mahindra), with knowledge for **GATE CS** and **bank / government IT exams** (IBPS SO IT Officer, UGC NET, ISRO, NABARD IT).

## What you get

- **📘 Tutorials:** 47 lessons in 12 modules (see the [roadmap](notes/01_ROADMAP.md)). Each lesson is a short animation you step through or play like a video, with the interview answer to say and a recap.
- **🔊 Voice narration:** every step is read aloud (best in Microsoft Edge: Neerja / Prabhat voices).
- **🧩 Exercises:** a question bank per lesson. Questions are tagged honestly: ✅ seen on an opened interview list (with the source), 📜 past exam paper (exam + year), 📚 core, 📝 MCQ, ✨ new practice. Written questions show the model answer only after you try.
- **▶ Playground:** run real SQL in your browser (SQLite via [sql.js](https://github.com/sql-js/sql.js), MIT) on the course's sample college database. Lessons have "Try it" buttons.
- **Progress** is saved in your browser. Search lessons with <kbd>Ctrl</kbd> + <kbd>K</kbd>. Dark and light themes.

## Lessons

The live list with ready / coming-soon status is on the [course home page](https://harshvardhanpatil246.github.io/DBMS/). Text versions of every lesson are in [`notes/`](notes/) (generated from the lesson files).

## How it was researched

Before any lesson was written, the questions that are actually asked were collected and ranked: company interview pages, 20 general interview lists, IBPS SO / ISRO / UGC NET papers, and GATE CS papers 2014–2026. The reports are in [`notes/research/`](notes/research/), and the teaching rules in [`notes/00_RULES.md`](notes/00_RULES.md).

## Repository structure

```
index.html                 the app (Tutorials · Exercises · Playground · Reference)
assets/js/                 stage.js (animation + voice) · app.js · qbank.js · course.js · playground.js · sampledb.js
assets/css/app.css         styles
lessons/NN-<id>/           lesson.js (steps + animation) · questions.js (question bank)
notes/                     rules, roadmap, research, and a Markdown version of every lesson
tools/                     test-lesson.mjs · shot-page.mjs · build-notes.mjs
```

## Credits

- Layout idea (course tree, large animated stage, step card) inspired by the OS Visualized course site; all code, drawings and text here are original.
- [sql.js](https://github.com/sql-js/sql.js) (MIT) runs SQLite in the Playground. The sample database is original data written for this course.
