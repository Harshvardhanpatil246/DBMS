# R4: What GATE CS tests in Databases (syllabus, weight, PYQs)

Researched 2026-12-29 for the DBMS course. The learner is a 2026 B.Tech CSE fresher; GATE CS is the secondary goal.

**Sources and method**

1. **Official syllabus:** the GATE 2027 CS syllabus PDF from IIT Madras, the organising institute.
2. **GATE Overflow (GO) website:** tag, category and "previous GATE questions" pages, plus selected question pages.
3. **GO's own PYQ book**, "GATE Overflow for GATE CSE 2027", Volume 3, released on GitHub on 2026-05-24: https://github.com/GATEOverflow/GO-PDFs/releases/download/gatecse-2027/filter1_volume3.pdf
   - Chapter "3 Databases (302)" holds every Databases PYQ GO has: GATE CSE 1987–2026, GATE IT 2004–2008, GATE DA 2024–2026 and a few others.
   - Each question carries GO's tags (for example `one-mark`, `two-marks`, `numerical-answers`, `multiple-selects`), an embedded link to its GO page, and GO's answer key.
   - All the counts below that say "GO book" were computed by me from this PDF.
4. **One third-party weightage page** (GO Classes), used only as a cross-check.

About 12 page or file opens and about 17 web searches were used. Text from the PDF loses math symbols, so I read every numerical and symbol-heavy question in Section 3 from rendered page images of the GO book. Paraphrases are mine. I copied numbers and table data from those images.

---

## 1. Official syllabus (quoted word for word)

**Source:** GATE 2027, IIT Madras (header: "GATE 2027 IIT Madras | Organizing Institute"; paper: "CS Computer Science and Information Technology"). PDF metadata gives a creation date of 2026-07-06.
URL: https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf

> **Section 9: Databases**
> ER-model. Relational model: relational algebra, tuple calculus, SQL. Integrity constraints, normal forms. File organization, indexing (e.g., B and B+ trees). Transactions and concurrency control.

The other sections of the same paper, for context:

| Section | Subject |
|---|---|
| 1 | Engineering Mathematics |
| 2 | Digital Logic |
| 3 | Computer Organization and Architecture |
| 4 | Programming and Data Structures |
| 5 | Algorithms |
| 6 | Theory of Computation |
| 7 | Compiler Design |
| 8 | Operating System |
| 9 | Databases |
| 10 | Computer Networks |

**Is it unchanged?**

- GO's book was published in May 2026, before the 2027 syllabus came out. Its Databases chapter opens with the same text (capitals differ): "ER-model. Relational model:Relational algebra, Tuple calculus, SQL. Integrity constraints, Normal forms. File organization, Indexing (e.g., B and B+ trees). Transactions and concurrency control."
- So the Databases content is the same as in the syllabus GO used before.
- **Older wording (not verified, third-party):** a Scribd compilation quotes an older GATE syllabus as: "Databases: ER-model, Relational model (relational algebra, tuple calculus), Database design (integrity constraints, normal forms), Query languages (SQL), File structures (sequential files, indexing, B and B+ trees), Transactions and concurrency control." It has the same scope in different wording. I did not find the official older PDF.

**What the current text names, and what it does not name.** The second list is fact: those words are not in the syllabus text.

- **Named:**
  - ER model
  - Relational algebra
  - Tuple relational calculus
  - SQL
  - Integrity constraints
  - Normal forms
  - File organization
  - Indexing (B and B+ trees)
  - Transactions
  - Concurrency control
- **Not named:**
  - Domain relational calculus
  - Functional dependencies, keys and Armstrong's axioms (asked a lot all the same, under "normal forms")
  - Multivalued dependencies / 4NF
  - Recovery: logs, checkpoints, undo and redo
  - Query processing and optimisation (join algorithms, cost)
  - Hashing as a file organization (only "indexing (e.g., B and B+ trees)" is given)
  - Views, triggers, stored procedures
  - NoSQL

---

## 2. How often each subtopic is asked, and how many marks

### 2a. GO book counts (PYQs only), per section

GO files each question under exactly one section. All sections add up to 302:

| Paper | Questions |
|---|---|
| GATE CSE | 245 |
| GATE IT 2004–2008 | 35 |
| GATE DA 2025–2026 | 15 |
| Other (DS&AI 2024, a sample paper, etc.) | 7 |

Book URL: https://github.com/GATEOverflow/GO-PDFs/releases/download/gatecse-2027/filter1_volume3.pdf (table of contents and chapter 3).

| GO section | All 302 | GATE CSE, all years | GATE CSE 2014–2026 |
|---|---:|---:|---:|
| SQL | 58 | 48 | 18 |
| Database Normalization | 56 | 47 | 18 |
| Relational Algebra | 33 | 28 | 10 |
| B Tree (B/B+ trees) | 32 | 26 | 8 |
| Transaction and Concurrency | 27 | 20 | 13 |
| Indexing | 15 | 14 | 6 |
| Relational Calculus | 13 | 10 | 0 |
| Conflict Serializable | 12 | 12 | 10 |
| ER Diagram | 12 | 10 | 6 |
| Candidate Key | 7 | 6 | 3 |
| Joins | 7 | 3 | 1 |
| Referential Integrity | 6 | 5 | 2 |
| Functional Dependency | 3 | 2 | 2 |
| Natural Join | 3 | 3 | 1 |
| Query | 3 | 1 | 0 |
| Tuple Relational Calculus | 3 | 2 | 2 |
| Relational Model | 2 | 1 | 1 |
| Armstrong Axioms, Database Design, Database Schema, Decomposition, Multivalued Dependency 4NF, Normal Forms, Safe Query, Super Key, Timestamp Ordering, Two Phase Locking Protocol | 1 each | 0–1 each | Armstrong 1, Schema 1, Safe Query 1, Super Key 1, Timestamp 1, 2PL 1 |

**Grouped into course-sized clusters.** I made the grouping. The counts and marks come from GO data.

How marks were worked out:
- 2018–2026: from GO's `one-mark` / `two-marks` tags.
- 2014–2017: these questions have no mark tags. I used the question number instead: Q1–25 = 1 mark, Q26 and above = 2 marks. All 2018–2026 tagged questions follow this rule (0 mismatches), but for 2014–2017 it is an inference.

| Cluster (GO sections included) | GATE CSE Qs, all years | Qs 2014–26 | Marks 2014–26 | Qs 2021–26 | Marks 2021–26 |
|---|---:|---:|---:|---:|---:|
| Transactions and concurrency (Transaction and Concurrency, Conflict Serializable, Timestamp, 2PL) | 34 | 25 | 40 | 11 | 16 |
| FDs, keys, normal forms (Normalization, Candidate/Super Key, FD, Armstrong, MVD, Decomposition, Normal Forms, DB Design) | 58 | 25 | 37 | 13 | 21 |
| SQL (SQL, Query) | 49 | 18 | 30 | 6 | 11 |
| Relational algebra, calculus and joins (RA, RC, TRC, Safe Query, Natural Join, Joins) | 47 | 15 | 26 | 6 | 10 |
| File organization, indexing, B/B+ trees (B Tree, Indexing) | 40 | 14 | 20 | 7 | 10 |
| ER model | 10 | 6 | 7 | 2 | 2 |
| Relational model, integrity, schema | 7 | 4 | 4 | 3 | 3 |
| **Total** | **245** | **107** | **164** | **48** | **73** |

**Question formats, GATE CSE 2014–2026 (107 questions):**

- MCQ: 64
- NAT (numerical answer): 27
- MSQ (multiple select): 16

The first MSQ is in 2021. In 2021–2026 (48 questions) the split is MCQ 21, MSQ 16, NAT 11.

### 2b. GO website tag counts

These count **all** questions on the site, including test series, practice and doubts, and other exams. They are not PYQ-only.

URL: https://gateoverflow.in/tag/databases (the "Child tags" box)

| Child tag of `databases` | Count shown |
|---|---:|
| sql | 634 |
| database-normalization | 600 |
| transaction-and-concurrency | 515 |
| relational-algebra | 422 |
| er-diagram | 359 |
| b-tree | 288 |
| indexing | 234 |
| relational-model | 211 |
| conflict-serializable | 145 |
| relational-calculus | 81 |
| er-to-relational | 65 |

- **`databases` tag:** the listing runs to page 144 (last link `start=4290`, 30 per page). That is about 4,290–4,320 questions of every kind.
- **Category "Databases (6.2k)":** shown in the sidebar of https://gateoverflow.in/questions/databases
- **"Previous GATE Questions in Databases":** https://gateoverflow.in/questions/databases?sort=gate has 11 pages of 20 (last `start=200`), so about 201–220 entries. No exact total is shown. This list also has "Memory Based" entries for GATE 2026, so it is not a clean count. Use the GO book counts in 2a for PYQ-only numbers.

### 2c. Marks per paper, GATE CSE 2010–2026

Computed from GO book data as described in 2a.

| Paper | DB Qs | DB marks | Topics (GO section, 1m/2m, format) |
|---|---:|---:|---|
| 2010 | 5 | 7 | B tree, SQL, Txn (1m each); Txn, Natural join (2m) |
| 2011 | 4 | 7 | Candidate key (1m); SQL, Indexing, SQL (2m) |
| 2012 | 7 | 11 | Normalization, ER, SQL (1m); Txn, Ref. integrity, Joins, SQL (2m) |
| 2013 | 4 | 7 | Indexing (1m); Rel. calculus, Normalization ×2 (2m, same data for both) |
| 2014 S1 | 5 | 8 | Normalization, SQL (1m); Conflict-ser., Normalization, SQL (2m) |
| 2014 S2 | 5 | 8 | Candidate key ×2 NAT (1m); Conflict-ser., Joins, SQL (2m) |
| 2014 S3 | 5 | 8 | RA, Candidate key (1m); Conflict-ser., RA, SQL (2m) |
| 2015 S1 | 4 | 6 | RA, Indexing (1m); SQL NAT, ER NAT (2m) |
| 2015 S2 | 4 | 6 | Txn, B+ tree NAT (1m); Natural join, Txn/recovery (2m) |
| 2015 S3 | 4 | 6 | SQL, Normalization (1m); Txn, B+ tree NAT (2m) |
| 2016 S1 | 4 | 5 | Normalization ×2, Txn (1m); Txn (2m) |
| 2016 S2 | 4 | 6 | B+ tree, Txn (1m); Txn, SQL NAT (2m) |
| 2017 S1 | 5 | 8 | Normalization, SQL NAT (1m); Safe query, Timestamp, RA NAT (2m) |
| 2017 S2 | 5 | 8 | ER, Ref. integrity NAT (1m); Conflict-ser. NAT, SQL NAT, B+ tree NAT (2m) |
| 2018 | 4 | 6 | ER, SQL (1m); RA, Normalization (2m) |
| 2019 | 5 | 8 | Txn, B+ tree (1m); Normalization, SQL NAT, RA NAT (2m) |
| 2020 | 5 | 8 | SQL, ER (1m); Normalization, Conflict-ser., Indexing NAT (2m) |
| 2021 S1 | 5 | 8 | Txn/recovery MSQ, SQL NAT (1m); RA, Conflict-ser., Normalization (2m) |
| 2021 S2 | 5 | 8 | Ref. integrity, Indexing NAT (1m); SQL, Conflict-ser., Normalization MSQ (2m) |
| 2022 | 5 | 7 | Normalization, RA MSQ, Normalization NAT (1m); Conflict-ser., SQL NAT (2m) |
| 2023 | 3 | 5 | Relational model (1m); SQL NAT, Indexing NAT (2m) |
| 2024 S1 | 6 | 8 | ER, B+ tree, Normalization MSQ, RA NAT (1m); Normalization MSQ, Conflict-ser. MSQ (2m) |
| 2024 S2 | 6 | 8 | Txn, ER, Indexing MSQ, 2PL MSQ (1m); RA, Normalization NAT (2m) |
| 2025 S1 | 5 | 8 | Txn, B+ tree MSQ (1m); TRC, FD MSQ, SQL NAT (2m) |
| 2025 S2 | 5 | 9 | Txn MSQ (1m); Normalization MSQ, Conflict-ser. MSQ, SQL MSQ, B+ tree NAT (2m) |
| 2026 S1 | 4 | 6 | FD MSQ, Normalization MSQ (1m); TRC, Super key NAT (2m) |
| 2026 S2 | 4 | 6 | Schema match, Txn (1m); Armstrong axioms, Indexing (2m) |

**Summary for 2014–2026 (23 papers):**

- 107 questions and 164 marks: on average **4.7 questions and 7.1 marks per paper**.
- Range: 3–6 questions and **5–9 marks**.

**Cross-checks** (third-party; both agree with the numbers above):

- GO Classes, "A Strategic Analysis of Subject-wise Weightage Trends in GATE CSE (2023-2025)", https://www.goclasses.in/blog/a-strategic-analysis-of-subject-wise-weightage-trends-in-gate-cse-2023-2025
  - Gives DBMS = 5 (2023), 8 (2024), 8 (2025, labelled "Avg."), with a 3-year average of 7.0.
  - Says it is "based on the official papers"; sets are not split.
- The GO book's own chapter introduction says Databases "typically carries a significant weightage, ranging from 6 to 10 marks". This is GO's statement, not an official one.

**Things to keep in mind:**

- A GATE 2026 Set 2 listing on GO also has "Memory Based" DBMS entries (Q39, Q40). The GO book has 4 official 2026-S2 DB questions (Q5, Q10, Q32, Q36). I did not check whether the memory-based ones are copies of these.
- GO's chapter assignment decides these counts. I searched the GO book's Volumes 2 and 3 for the `databases` tag outside the DB chapter and found only one stray (a Young-tableau array question, 2015-S2 Q31, that GO has wrongly tagged `databases`). I left it out. I did not download Volume 1.

---

## 3. Representative PYQs (60), by subtopic

**How to read the tables:**

- **"P"** means I paraphrased the question; all 60 are paraphrased.
- **Answer** is GO's answer key from the GO book. For NAT questions GO gives a range such as `26:26`.
- **Dispute notes:**
  - **"checked (page)":** I opened the GO page.
  - **"checked (search summary)":** I saw the GO page's content only through a search tool's summary, so treat it as weaker evidence.
  - **"not checked":** I did not look for comments.
- **URL:** GO's link for each question, taken from the GO book's embedded hyperlinks. All 302 links matched their year and question number.

### 3.1 ER model (5)

| # | Exam | Marks/type | Question (P) | GO answer | Disputes | URL |
|---|---|---|---|---|---|---|
| 1 | CSE 2024 S1 Q10 | 1, MCQ | Spec: "Instructors teach courses. Students register for courses. Courses are allocated classrooms. Instructors guide students." Pick the ER diagram (4 drawn options) that models it correctly. | D | not checked | https://gateoverflow.in/422832/gate-cse-2024-set-1-question-10 |
| 2 | CSE 2024 S2 Q10 | 1, MCQ | Owner and weak entity sets: which is TRUE? (A: the weak entity set MUST have total participation in the identifying relationship; others are variants about the owner and partial participation.) | A | not checked | https://gateoverflow.in/422887/gate-cse-2024-set-2-question-10 |
| 3 | CSE 2018 Q11 | 1, MCQ | R is many-to-one from E1 to E2, both participate totally, and \|E1\| > \|E2\|. Which is true? Options: each E1 entity has exactly one E2 partner; some E1 has more than one; each E2 has exactly one E1; each E2 has at most one E1. | A (each E1 entity is associated with exactly one E2 entity) | not checked | https://gateoverflow.in/204085/gate-cse-2018-question-11 |
| 4 | CSE 2017 S2 Q17 | 1, MCQ | Entities A and B are linked by relationship R, which has no attributes. When can R's table be merged with A's table? | C (R many-to-one, A's participation total) | not checked | https://gateoverflow.in/118157/gate-cse-2017-set-2-question-17 |
| 5 | CSE 2015 S1 Q41 | 2, NAT | E1–E2 is m:n (R12); E1–E3 is 1:n (1 on E1's side). Each entity has 2 single-valued attributes, one of them the key; the relationships have no attributes. What is the minimum number of 3NF relations? | 4 | not checked | https://gateoverflow.in/8309/gate-cse-2015-set-1-question-41 |

### 3.2 Relational model and integrity constraints (3)

| # | Exam | Marks/type | Question (P) | GO answer | Disputes | URL |
|---|---|---|---|---|---|---|
| 6 | CSE 2023 Q6 | 1, MCQ | What is the "degree (arity)" of a relation? | A (number of attributes of its schema) | not checked | https://gateoverflow.in/399306/gate-cse-2023-question-6 |
| 7 | CSE 2021 S2 Q6 | 1, MCQ | S1: a relation scheme can have at most one foreign key. S2: a foreign key in R cannot refer to tuples of R itself. Which are true? | D (both false) | not checked | https://gateoverflow.in/357534/gate-cse-2021-set-2-question-6 |
| 8 | CSE 2017 S2 Q19 | 1, NAT | T1(P,Q): P is the PK; Q is an FK to T2.R with ON DELETE CASCADE and ON UPDATE CASCADE. T2(R,S): R is the PK; S is an FK to T1.P with ON DELETE SET NULL. Tables are given (T1 has 7 rows, T2 has 6). Delete ⟨3,8⟩ from T1. How many *additional* T1 rows get deleted? | 0 | not checked | https://gateoverflow.in/118236/gate-cse-2017-set-2-question-19 |

### 3.3 Keys, functional dependencies, closure (6)

| # | Exam | Marks/type | Question (P) | GO answer | Disputes | URL |
|---|---|---|---|---|---|---|
| 9 | CSE 2026 S1 Q55 | 2, NAT | R(A,B,C,D); the only candidate keys are {A,B} and {A,C}. How many superkeys? | 6 | not checked | https://gateoverflow.in/523025/gate-cse-2026-set-1-question-55 |
| 10 | CSE 2022 Q21 | 1, NAT | R(A,B,C,D,E) with AB→C, BC→D, C→E. How many superkeys? | 8 | not checked | https://gateoverflow.in/371915/gate-cse-2022-question-21 |
| 11 | CSE 2014 S2 Q22 | 1, NAT | STUDENTS instance (5 rows; one StudentAge is X). For (StudentName, StudentAge) to be a key *for this instance*, X must NOT equal what? | 19 | not checked | https://gateoverflow.in/1980/gate-cse-2014-set-2-question-22 |
| 12 | CSE 2013 Q54 | 2, MCQ | R(ABCDEFGH), F = {CH→G, A→BC, B→CFH, E→A, F→EG}. How many candidate keys? (3/4/5/6) | B (4) | not checked | https://gateoverflow.in/1558/gate-cse-2013-question-54 |
| 13 | CSE 2026 S2 Q32 | 2, MCQ | Armstrong's axioms (reflexivity, augmentation, transitivity). Which combination is both necessary and sufficient to prove the Union rule? | D (augmentation and transitivity) | not checked | https://gateoverflow.in/523114/gate-cse-2026-set-2-question-32 |
| 14 | CSE 2024 S2 Q46 | 2, NAT | A "useful" FD X→Y needs X and Y non-empty and disjoint. How many useful FDs are possible on a relation with 4 attributes? | 50 | not checked | https://gateoverflow.in/422851/gate-cse-2024-set-2-question-46 |

### 3.4 Normal forms and decomposition (7)

| # | Exam | Marks/type | Question (P) | GO answer | Disputes | URL |
|---|---|---|---|---|---|---|
| 15 | CSE 2013 Q55 | 2, MCQ | Same R and F as #12. Which normal form is R in? | A (1NF but not 2NF) | not checked | https://gateoverflow.in/43290/gate-cse-2013-question-55 |
| 16 | CSE 2026 S1 Q21 | 1, MSQ | Which are true? (A) a dependency-preserving 3NF decomposition is always possible; (B) the same for 1NF; (C) a dependency-preserving BCNF decomposition is not always possible; (D) a dependency-preserving 2NF decomposition is not always possible. | A;B;C | not checked | https://gateoverflow.in/523059/gate-cse-2026-set-1-question-21 |
| 17 | CSE 2025 S2 Q36 | 2, MSQ | R1(A,B,C,D,E): {D→E, EA→B, EB→C}. R2(A,B,C,D): {A→D, A→B, C→A}. Options say whether each is or is not in 3NF. | C;D (R1 NOT in 3NF; R2 NOT in 3NF) | not checked | https://gateoverflow.in/460799/gate-cse-2025-set-2-question-36 |
| 18 | CSE 2025 S1 Q37 | 2, MSQ | team(name, city, owner) with name→city and name→owner is split into t1(name, city) and t2(name, owner). Which are true? (team not BCNF / t1, t2 in BCNF / lossless join / team not 3NF) | B;C | not checked | https://gateoverflow.in/460043/gate-cse-2025-set-1-question-37 |
| 19 | CSE 2024 S1 Q12 | 1, MSQ | A relation in 1NF: (A) can have a multi-attribute key; (B) cannot have a foreign key; (C) cannot have a composite attribute; (D) cannot have more than one candidate key. | A;C | checked (search summary): thread agrees on A;C; a comment notes a multi-attribute key is not a multivalued attribute | https://gateoverflow.in/422830/gate-cse-2024-set-1-question-12 |
| 20 | CSE 2022 Q4 | 1, MCQ | Which is TRUE? (A) a relation with only two attributes is always in BCNF; (B) if all attributes are prime, the relation is in BCNF; (C) every relation has at least one non-prime attribute; (D) BCNF decompositions preserve FDs. | A | not checked | https://gateoverflow.in/371932/gate-cse-2022-question-4 |
| 21 | CSE 2020 Q36 | 2, MCQ | R is in 3NF but not BCNF. Which must hold? | A (a nontrivial X→A where X is not a superkey and A is prime) | not checked | https://gateoverflow.in/333195/gate-cse-2020-question-36 |

### 3.5 Relational algebra and tuple calculus (5)

| # | Exam | Marks/type | Question (P) | GO answer | Disputes | URL |
|---|---|---|---|---|---|---|
| 22 | CSE 2024 S1 Q25 | 1, NAT | R(A,B) = {(10,20),(20,30),(30,40),(30,50),(50,95)}; S(A,C) = {(10,90),(30,45),(40,80)}. Count tuples in σ_{B<C}(R ⋈_{R.A=S.A} S). | 2 | not checked | https://gateoverflow.in/422817/gate-cse-2024-set-1-question-25 |
| 23 | CSE 2019 Q55 | 2, NAT | P(X,Y,Z), Q(X,Y,T), R(Y,V) are given (4 rows each). Count the tuples of Π_X(σ_{P.Y=R.Y ∧ R.V=V2}(P×R)) − Π_X(σ_{Q.Y=R.Y ∧ Q.T>2}(Q×R)). | 1 | not checked | https://gateoverflow.in/302793/gate-cse-2019-question-55 |
| 24 | CSE 2017 S1 Q46 | 2, NAT | CR(StudentName, CourseName) has 18 rows. T1 ← π_CourseName(σ_StudentName='SA'(CR)); T2 ← CR ÷ T1. How many rows are in T2? | 4 | not checked | https://gateoverflow.in/118329/gate-cse-2017-set-1-question-46 |
| 25 | CSE 2022 Q15 | 1, MSQ | Employee(eId, Name), Brand(bId, bName), Own(eId, bId). Which RA expressions return the eIds that own **all** brands? (The options are division forms and the expansion using ×.) | A;B | not checked | https://gateoverflow.in/371921/gate-cse-2022-question-15 |
| 26 | CSE 2026 S1 Q33 | 2, MCQ | R(P,Q), S(X,Y); TRC: E = {⟨u⟩ \| ∃v∃w(⟨u,v⟩∈R ∧ ⟨v,w⟩∈S)}. Which RA expression is equivalent? | B: Π_P(S ⋈_{S.X=R.Q} R) | not checked | https://gateoverflow.in/523047/gate-cse-2026-set-1-question-33 |

### 3.6 SQL (10)

| # | Exam | Marks/type | Question (P) | GO answer | Disputes | URL |
|---|---|---|---|---|---|---|
| 27 | CSE 2025 S1 Q45 | 2, NAT | Tables player, team, coach, members are given. `SELECT MIN(P.age) FROM player P WHERE P.pid IN (SELECT M.pid FROM team T, coach C, members M WHERE C.cname='Mark' AND T.cid=C.cid AND M.tid=T.tid)` | 26 | not checked | https://gateoverflow.in/460035/gate-cse-2025-set-1-question-45 |
| 28 | CSE 2023 Q51 | 2, NAT | Student(rollNum, name, gender, marks) has 5 rows. `SELECT * FROM Student WHERE gender='F' AND marks > 65;` How many rows? | 2 | not checked | https://gateoverflow.in/399260/gate-cse-2023-question-51 |
| 29 | CSE 2022 Q46 | 2, NAT | Student, Dept, Course, Register instances. `SELECT * FROM Student S WHERE NOT EXISTS (SELECT cNo FROM Course WHERE dNo='D01' EXCEPT SELECT cNo FROM Register WHERE sNo=S.sNo)` gives students who took all D01 courses. How many rows? | 2 | not checked | https://gateoverflow.in/371890/gate-cse-2022-question-46 |
| 30 | CSE 2021 S1 Q23 | 1, NAT | r(A,B) has 1200 tuples; A takes integers 6–20, B takes 1–20, independently distributed. Estimate the size of σ_{(A>10) ∨ (B=18)}(r). | "819:820 ; 205:205" | **checked (page): the best answer says "Official Answer: 205 OR 820"; a comment says marks were awarded for both.** 820 reads the result as a bag; 205 counts distinct (A,B) pairs out of 300. | https://gateoverflow.in/357428/gate-cse-2021-set-1-question-23 |
| 31 | CSE 2019 Q51 | 2, NAT | Student (5 rows), Performance (6 rows). `SELECT S.Student_name, sum(P.Marks) FROM Student S, Performance P WHERE P.Marks > 84 GROUP BY S.Student_name;` The query has **no join condition**. How many rows? | 5 | not checked | https://gateoverflow.in/302797/gate-cse-2019-question-51 |
| 32 | CSE 2017 S2 Q46 | 2, NAT | top_scorer(player, country, goals), 13 rows, no Spain rows. `WHERE goals > ALL (Spain's goals) AND goals > ANY (Germany's goals)` How many tuples? | 7 | not checked | https://gateoverflow.in/118391/gate-cse-2017-set-2-question-46 |
| 33 | CSE 2017 S1 Q23 | 1, NAT | EMP(EmpId, EmpName, DeptName) has 13 rows. `SELECT AVG(EC.Num) FROM EC WHERE (DeptName, Num) IN (SELECT DeptName, COUNT(EmpId) AS EC(DeptName, Num) FROM EMP GROUP BY DeptName)` | 2.6 | **checked (page): several answers and comments say the query is syntactically invalid (EC is not defined in the outer FROM); the 2.6 answer assumes the intended meaning.** | https://gateoverflow.in/118303/gate-cse-2017-set-1-question-23 |
| 34 | CSE 2016 S2 Q52 | 2, NAT | water_schemes has 7 rows. A query with two CTEs: `WITH total` (sum of capacity per district) and `total_avg` (average of those sums); return districts whose total ≥ the average. How many tuples? | 2 | not checked | https://gateoverflow.in/39604/gate-cse-2016-set-2-question-52 |
| 35 | CSE 2015 S1 Q27 | 2, NAT | Student(Roll_No, Student_Name) has two students both named "Raj"; Performance has 6 rows. `SELECT S.Student_Name, SUM(P.Marks) ... WHERE S.Roll_No=P.Roll_No GROUP BY S.Student_Name` How many rows? | 2 | not checked | https://gateoverflow.in/8225/gate-cse-2015-set-1-question-27 |
| 36 | CSE 2012 Q15 | 1, MCQ | Statements about HAVING and GROUP BY: HAVING with or without GROUP BY, and whether every GROUP BY attribute must appear in SELECT. | C (Q and R true: HAVING only with GROUP BY; GROUP BY attributes must appear in SELECT) | **GO tags it `ambiguous`. Checked (search summary): top commenters argue B, because vendors allow HAVING without GROUP BY.** | https://gateoverflow.in/47/gate-cse-2012-question-15 |

### 3.7 File organization, indexing, B/B+ trees (11)

| # | Exam | Marks/type | Question (P) | GO answer | Disputes | URL |
|---|---|---|---|---|---|---|
| 37 | CSE 2026 S2 Q36 | 2, MCQ | Dense means an index entry for every search-key value. S1: a hash index must be dense. S2: a B+ tree index can be sparse. | A (both true) | checked (search summary): community answers agree; S2 relies on the clustered or sorted-file case | https://gateoverflow.in/523110/gate-cse-2026-set-2-question-36 |
| 38 | CSE 2025 S2 Q47 | 2, NAT | B+ tree with at most 4 keys per node. Root-to-leaf path: A=(49,77,83,–), B=(7,19,33,44), leaf C=(20*,22*,25*,26*). When a leaf is created, its smallest key is copied up. Insert 23. What is the smallest key in the parent of the leaf holding 25*? | 33 | not checked | https://gateoverflow.in/460846/gate-cse-2025-set-2-question-47 |
| 39 | CSE 2025 S1 Q11 | 1, MSQ | A 5-node B+ tree (at most 3 keys per node) is given as a figure. Insert 23. Options: no split / at least one split / node count unchanged / height increases. | B;D | checked (search summary): the worked answer assumes a right-biased split; a commenter calls the figure unusual (root keys missing from the leaves) | https://gateoverflow.in/460069/gate-cse-2025-set-1-question-11 |
| 40 | CSE 2024 S1 Q11 | 1, MCQ | In a B+ tree, for which nodes is the "at least half full" rule relaxed? | A (only the root) | not checked | https://gateoverflow.in/422831/gate-cse-2024-set-1-question-11 |
| 41 | CSE 2023 Q52 | 2, NAT | Ordered file of 25,000 records × 100 B (PK 15 B), block 1024 B, block pointer 5 B, block-aligned. The primary index is also an ordered file; the figure shows one entry (block-anchor key, block pointer) per data block. Binary search on b index blocks costs ⌈log₂ b⌉. Worst-case block accesses to find the data block for a key? | 6 | not checked | https://gateoverflow.in/399259/gate-cse-2023-question-52 |
| 42 | CSE 2021 S2 Q21 | 1, NAT | 1,50,000 records, block 4096 B, record pointer 7 B, index on ANum (12 B). Index entries are (ANum, record pointer) and are not split across blocks. How many index blocks? | 698 | not checked | https://gateoverflow.in/357519/gate-cse-2021-set-2-question-21 |
| 43 | CSE 2020 Q54 | 2, NAT | B+ tree index, block 4 KB, key 12 B, pointer 8 B, 1 million records (one per block), nothing cached. Minimum disk accesses to fetch any record? | 4 | not checked | https://gateoverflow.in/333177/gate-cse-2020-question-54 |
| 44 | CSE 2017 S2 Q49 | 2, NAT | B+ tree: key 8 B, block 512 B, pointer 2 B. Maximum order? | 52 | not checked | https://gateoverflow.in/118561/gate-cse-2017-set-2-question-49 |
| 45 | CSE 2015 S3 Q46 | 2, NAT | B+ tree: key 12 B, block 1024 B, record pointer 10 B, block pointer 8 B. Maximum keys in a non-leaf node? | 50 | not checked | https://gateoverflow.in/8555/gate-cse-2015-set-3-question-46 |
| 46 | CSE 2015 S2 Q6 | 1, NAT | B+ tree of order 1 (figure). Minimum nodes fetched, root included, for keys ≥ 7 and < 15? | 5 | not checked | https://gateoverflow.in/8052/gate-cse-2015-set-2-question-6 |
| 47 | CSE 2015 S1 Q24 | 1, MCQ | What is an index called whose entry order matches, or is close to, the order of the data records? | C (clustered) | not checked | https://gateoverflow.in/8222/gate-cse-2015-set-1-question-24 |

### 3.8 Transactions, serializability, recovery, concurrency control (12)

| # | Exam | Marks/type | Question (P) | GO answer | Disputes | URL |
|---|---|---|---|---|---|---|
| 48 | CSE 2025 S1 Q5 | 1, MCQ | R1(X) W1(Y) R2(X) R2(Y) R3(Y) ABORT(T1). Which other transactions must roll back? | C (both T2 and T3: cascading rollback) | not checked | https://gateoverflow.in/460075/gate-cse-2025-set-1-question-5 |
| 49 | CSE 2025 S2 Q17 | 1, MSQ | Two simultaneous Rs.10000 transfers from A (balance 11000) both read 11000. B is credited twice; A ends at 1000. Which ACID properties are certainly violated? | B;C (Consistency, Isolation) | **checked (search summary): disputed; some argue only Isolation (C), since textbooks define Consistency differently.** | https://gateoverflow.in/460818/gate-cse-2025-set-2-question-17 |
| 50 | CSE 2024 S1 Q36 | 2, MSQ | S: r1(z); w1(z); r2(x); r3(y); w3(y); r2(y); w2(x); w2(y). Which serial orders are conflict-equivalent to S? (T1T2T3, T1T3T2, T3T2T1, T3T1T2) | B;C;D | not checked | https://gateoverflow.in/422806/gate-cse-2024-set-1-question-36 |
| 51 | CSE 2024 S2 Q17 | 1, MSQ | Which are true about 2PL? (A) it allows only serializable schedules; (B) it locks just before each operation and unlocks just after; (C) after any unlock, no new locks; (D) deadlock is possible. | A;C;D | not checked | https://gateoverflow.in/422880/gate-cse-2024-set-2-question-17 |
| 52 | CSE 2022 Q29 | 2, MCQ | S: R4(x) R2(x) R3(x) R1(y) W1(y) W2(x) W3(y) R4(y). Which serial schedule is conflict-equivalent? | A (T1→T3→T4→T2) | not checked | https://gateoverflow.in/371907/gate-cse-2022-question-29 |
| 53 | CSE 2021 S2 Q32 | 2, MCQ | S: R2(Y), R1(X), R3(Z), R1(Y), W1(X), R2(Z), W2(Y), R3(X), W3(Z). P: S is conflict-serializable. Q: if T3 commits before T1 finishes, S is recoverable. | B (P true, Q false) | not checked | https://gateoverflow.in/357508/gate-cse-2021-set-2-question-32 |
| 54 | CSE 2021 S1 Q13 | 1, MSQ | The DB crashes again during recovery; there is no checkpointing. Which are correct? (the same undo and redo lists are reused / cannot recover / already-handled transactions are skipped / DB becomes inconsistent) | A | not checked | https://gateoverflow.in/357439/gate-cse-2021-set-1-question-13 |
| 55 | CSE 2019 Q11 | 1, MCQ | I: strict 2PL gives schedules that are conflict-serializable and recoverable. II: timestamp ordering with Thomas' write rule can produce view-serializable schedules that are not conflict-serializable. | C (both) | not checked | https://gateoverflow.in/302837/gate-cse-2019-question-11 |
| 56 | CSE 2017 S2 Q44 | 2, NAT | T1: r1(X) w1(X) r1(Y) w1(Y); T2: r2(Y) w2(Y) r2(Z) w2(Z). How many conflict-serializable schedules can be formed? | 54 | not checked | https://gateoverflow.in/118640/gate-cse-2017-set-2-question-44 |
| 57 | CSE 2017 S1 Q42 | 2, MCQ | Lamport-clock timestamps. T1 holds a lock and T2 requests it: if TS(T2) < TS(T1), T1 is killed; otherwise T2 waits. A killed transaction restarts with the **same** timestamp. Is the system deadlock-free and starvation-free? | A (both) | not checked | https://gateoverflow.in/118325/gate-cse-2017-set-1-question-42 |
| 58 | CSE 2015 S2 Q46 | 2, MCQ | Log: (start T4)(write T4…)(start T1)(commit T4)(write T1…)(checkpoint)(start T2)(write T2…)(commit T2)(start T3)(write T3…). Crash. Give the undo and redo lists. | A (Undo: T3, T1; Redo: T2) | not checked | https://gateoverflow.in/8246/gate-cse-2015-set-2-question-46 |
| 59 | CSE 2010 Q20 | 1, MCQ | Which ensure both conflict serializability and freedom from deadlock: (I) 2PL, (II) timestamp ordering? | B (II only) | not checked | https://gateoverflow.in/2196/gate-cse-2010-question-20 |

### 3.9 Query processing (outside the named syllabus) (1)

| # | Exam | Marks/type | Question (P) | GO answer | Disputes | URL |
|---|---|---|---|---|---|---|
| 60 | CSE 2014 S2 Q30 | 2, MCQ | Nested-loop join of r(R) and s(S) with 3 buffers, one kept for output, and size(r) < size(s). When are there fewer block accesses? | A (r in the outer loop) | checked (search summary): community agrees on A; some note that row count and block count can point different ways | https://gateoverflow.in/1989/gate-cse-2014-set-2-question-30 |

**Other well-known numerical PYQs**, not in the table, with their GO book IDs. The full list of all 302 questions, with answers and URLs, is in the GO book.

- Superkeys of R(E,F,G,H) with E as key: 2014-S2 Q21 = 8
- B+ tree minimum keys in a non-root node when the maximum is 5: 2010 Q18 = B (2)
- Index block computations: GATE DA 2026 Q22 = 195; 2008 Q70
- ER minimum tables: 2008 Q82
- B-tree order and leaf-order sums: 2002 Q2.23, 2004 Q52, 2007 Q63, IT 2006 Q61

---

## 4. Subtopics that are rare, or no longer asked

**Facts from the GO book counts:**

| Subtopic | Count in GATE CSE 2014–2026 (107 Qs) | Notes |
|---|---|---|
| ER model | 6 | Includes 2 in 2024 (S1 Q10, S2 Q10) |
| Integrity / relational model | 4 | — |
| Tuple relational calculus | 3 | 2017-S1 Q41 safe query; 2025-S1 Q29; 2026-S1 Q33. The "Relational Calculus" section (older questions on calculus queries, safety and expressive power) has 0 since 2014. The only PYQ in the GO book whose text names domain relational calculus is GATE IT 2006 Q15. CSE 2002 Q1.20 asks about "safe relational calculus" in general. |
| File organization as such (heap / sorted / scan) | 1 | 2024-S2 Q16 |
| Hash index | 1 | Only inside a statement: 2026-S2 Q36 |
| Recovery (logs, checkpoints, undo/redo) | 2 | 2015-S2 Q46, 2021-S1 Q13. Recovery is **not named** in the syllabus but is still asked, under "transactions". |
| Timestamp protocols | 2 | 2017-S1 Q42; Thomas' write rule in 2019 Q11 |
| Query processing / join cost | 1 | 2014-S2 Q30 (nested-loop join). Earlier: GATE IT 2005 Q82a/b, 2004 Q14. 2021-S1 Q23 is a selectivity estimate filed under SQL. Not named in the syllabus. |
| Multivalued dependency / 4NF | 0 in GATE CSE at any year | 1 question in all (GATE IT 2007 Q67). Not named in the syllabus. |
| Descriptive (written-answer) questions | 0 | Present only in old papers, the last in 2002. The current format is MCQ, MSQ and NAT. |

**Other facts:**

- The GO book holds GATE IT papers only for 2004–2008.
- GATE DA (Data Science and AI) also tests DBMS: 15 DA questions plus 4 DS&AI 2024 questions are in the book. This matters only if the learner ever looks at the DA paper.
- **Out-of-syllabus marking:** GO's tag `out-of-syllabus-now` redirects to `out-of-gatecse-syllabus`, about 8 pages. Its first page had **no** Databases questions. A GO search for "databases out-of-gatecse-syllabus" returned no question carrying both tags. I did not page through the whole tag, so I can't rule out a DB question on a later page.

---

## 5. What this means for the course

### Facts (from the data above)

1. **Weight:** Databases gives 5–9 marks per GATE CSE paper (2014–2026, average 7.1), from 3–6 questions. That is about 7% of the 100-mark paper.
2. **Biggest clusters by marks, 2014–2026:**
   - Transactions and concurrency: 40
   - FDs, keys and normal forms: 37
   - SQL: 30
   - Relational algebra and calculus: 26
   - Indexing and B+ trees: 20
   - ER: 7
   - Integrity: 4

   In 2021–2026 the FD/NF cluster leads with 21 marks, then transactions with 16.
3. **Numbers matter:** 27 of 107 questions since 2014 are NAT, and 16 of 48 since 2021 are MSQ. In an MSQ every option has to be judged on its own.
4. **Numerical question types that keep coming back:**

| Question type | Papers |
|---|---|
| Count superkeys or candidate keys | 2013, 2014, 2022, 2026 |
| Count FDs by a rule | 2024 |
| Find the normal form of R or Rᵢ, and check lossless / dependency-preserving | nearly every paper |
| Precedence graph: conflict-equivalent serial orders | 2014 ×3, 2020, 2021 ×2, 2022, 2024, 2025 |
| Count conflict-serializable schedules | 2017 |
| Recoverable / cascading rollback | 2014-S2 Q29, 2016-S2 Q51, 2021-S2 Q32, 2025-S1 Q5 |
| SQL output-row count on small tables | 2015, 2016, 2017 ×2, 2019, 2022, 2023, 2025 |
| RA tuple count, including division | 2017, 2019, 2024 |
| B+ tree order / fan-out from block, key and pointer sizes | 2015, 2017, DA 2026 |
| Disk accesses / index blocks | 2020, 2021, 2023 |
| B+ tree insertion tracing | 2025 ×2 |
| ER → minimum number of tables | 2015 |
| ON DELETE CASCADE / SET NULL chains | 2017 |
| Selectivity estimate | 2021 |

5. **SQL traps that GATE has tested:**
   - `> ALL` over an empty subquery is true (2017-S2 Q46).
   - GROUP BY on a non-unique column merges different people (2015-S1 Q27).
   - A missing join condition gives a cross product (2019 Q51).
   - NOT EXISTS … EXCEPT is used for "all" queries, i.e. division (2022 Q46).
   - CTEs with WITH (2016-S2 Q52).
   - Bag vs set semantics (2021-S1 Q23, 2014-S2 Q54).
6. **Disputed or ambiguous PYQs exist:** 2012 Q15, 2017-S1 Q23, 2021-S1 Q23 (two answers officially accepted) and 2025-S2 Q17. A lesson that uses them should show GO's answer and say that it is disputed.

### Opinion (my suggestions for the lessons; not data)

- **Lessons that need a drill step with worked numbers**, not just concepts:
  1. Attribute closure → candidate keys → superkey-counting formula.
  2. Finding the normal form (1NF/2NF/3NF/BCNF), plus the lossless-join test (the common attribute is a key of one side) and the dependency-preservation test.
  3. Precedence graph → conflict-serializable? → list or count the equivalent serial orders; then recoverable / cascadeless / strict.
  4. SQL output tracing on 5–15-row tables, covering NULLs, ALL/ANY with empty sets, GROUP BY/HAVING, outer joins, NOT EXISTS for division, and CTEs.
  5. RA tuple counting, including division and joins with conditions.
  6. B+ tree order formulas (leaf vs internal), the ceil/floor rules, index-block and disk-access counts, and insertion with splits.
  7. ER → tables (minimum number), including weak entities and the 1:N merge rule.
- **Keep, but at lower depth:**
  - ER notation (weak entities, participation)
  - Integrity constraints and cascade rules
  - TRC-to-RA translation
  - Timestamp ordering, Thomas' write rule and wait-die-type questions
  - Recovery with checkpoints (asked despite not being named)
- **Mention only briefly, marked "not in the GATE syllabus text":** domain relational calculus, MVD/4NF and join-cost formulas. They are rare or absent since 2014 but appear in older PYQs and in some govt-exam and interview material.
- **Overlap with service-company interviews:** SQL output tracing, normal forms, keys, ACID, isolation anomalies and B+ tree basics serve both goals. GATE adds the counting and calculation questions (superkeys, schedules, B+ tree order, index blocks), and these are the parts that need the extra drill step.

### Limits of this research

- **Dispute checks:** only 8 of the 60 PYQs were checked: 2 by opening the GO page, 6 through search-tool summaries of the GO page. Everything marked "not checked" means comments were not read.
- **Marks per paper** come from GO's tags (2018–2026) and from the question-number rule (2014–2017). They count only questions GO filed in its Databases chapter.
- **Official answer keys** (IIT PDFs) were not opened. Answers are GO's as printed in its May 2026 book. GO's live pages may have changed since.
