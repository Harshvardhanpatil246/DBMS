# R2: General DBMS and SQL interview question lists for freshers, ranked

Researched 2026-12-29. Scope: popular general question lists, not company-specific pages (see R1 for those).

---

## 0. Method and limits (read first)

- Each list was opened with WebFetch. The fetch tool hands the page to a small model, and I asked it to give every question heading word for word, with the page's own number. I did not read every answer. The count is by **heading text only**.
- A **topic** counts for a page if at least one heading on that page names it. A **question** counts for a page if a heading asks that question (wording varies; one sample wording is quoted).
- **Page codes** are used in every table (see section 1). "Q14" = the question number the page shows.
  - Edureka DBMS restarts its numbering in each section: `ED 14` = generic DBMS section, `ED-SQL 4` = its SQL section, `ED-QRY 3` = its query section.
  - Indeed database page: numbered headings in three groups (`IDB Design n`, `IDB SQL n`, `IDB Trans n`), plus two plain bullet lists (`IDB bullet-Basic`, `IDB bullet-Adv`).
  - DataCamp DBMS (`DCD`), PrepInsta (`PI`) and the Indeed bullet lists have **no numbers on the page**. Their numbers here are counts made in page order, marked "(seq)".
- 20 pages from 12 publishers could be read. Counts are given **per page (of 20)** and **per publisher (of 12)**, because one publisher with two pages would otherwise count twice.
- **Copying between lists is common (this is a fact, see 6.1).** So a high count shows how widespread a question is on the web. It is not independent proof of how often interviewers ask it.
- Page opens: 41 in total (20 readable lists, 10 failed or blocked, 11 to check answers or official documents). Web searches: 6.

---

## 1. Pages opened

### 1.1 Readable lists (20 pages, 12 publishers)

| Code | Publisher | Title (as shown) | URL | Questions | Date shown |
|---|---|---|---|---|---|
| GD | GeeksforGeeks | DBMS Interview Questions with Answers | https://www.geeksforgeeks.org/dbms/commonly-asked-dbms-interview-questions/ | 58 | Last updated 17 Aug 2026 |
| GS | GeeksforGeeks | SQL Interview Questions | https://www.geeksforgeeks.org/sql/sql-interview-questions/ | 88 | Last updated 30 Jun 2026 |
| GQ | GeeksforGeeks | SQL Query Interview Questions | https://www.geeksforgeeks.org/sql/sql-query-interview-questions/ | 45 (all query tasks, Student table) | Last updated 26 Jun 2026 |
| TD | Tpoint Tech (javatpoint) | Top 60+ DBMS Interview Questions and Answers (2026) | https://tpointtech.com/dbms-interview-questions | 81 | 27 Oct 2026 |
| TS | Tpoint Tech | Top 60+ SQL Interview Questions and Answers (2026) | https://www.tpointtech.com/sql-interview-questions | 70 | 14 Sept 2026 |
| ED | Edureka | Top 50 DBMS Interview Questions in 2025 | https://www.edureka.co/blog/interview-questions/dbms-interview-questions/ | 50 (35 generic + 10 SQL + 5 query) | Last updated Feb 10, 2025 |
| ES | Edureka | Top 117 SQL Interview Questions and Answers for 2025 | https://www.edureka.co/blog/interview-questions/sql-interview-questions | 115 headings (Q11 and Q56 missing; several repeat, e.g. Q5 = Q23) | Last updated Feb 10, 2025 |
| G9D | Guru99 | 60+ DBMS Interview Questions and Answers | https://www.guru99.com/dbms-interview-questions.html | 65 (Q22 and Q56 are the same question) | dateModified 2026-10-07 |
| G9S | Guru99 | 50 SQL Interview Questions and Answers for 2026 | https://www.guru99.com/sql-interview-questions-answers.html | 50 (+ about 40 MCQs, not counted) | dateModified 2026-12-17 |
| GV | GUVI | Important Database Management Interview Questions and Answers | https://www.guvi.in/blog/database-management-interview-questions/ | 38 | Last Updated Oct 01, 2026 |
| UN | Unstop | 45+ Frequently Asked DBMS Interview Questions With Answers | https://unstop.com/blog/dbms-interview-questions | 47 headings (Q17 and Q18 used twice, no Q40) | none |
| ST | SoftwareTestingHelp | Top 30 DBMS Interview Questions and Answers | https://www.softwaretestinghelp.com/top-dbms-interview-questions/ | 31 | Updated August 23, 2025 |
| HK | Hackr.io | Top DBMS Interview Questions and Answers for 2026 | https://hackr.io/blog/dbms-interview-questions | 54 numbered + 1 unnumbered (no 16; two 35s) | 30 Jan 2025 |
| IDB | Indeed India | Top 15 Database Interview Questions And Answers | https://in.indeed.com/career-advice/interviewing/database-interview-questions | 15 numbered + 41 bullet questions | "over 1 year old" |
| IS | Indeed India | 11 Common SQL Interview Questions And Answers | https://in.indeed.com/career-advice/interviewing/sql-interview-questions | 11 | "over 1 year old" |
| IQ | Indeed India | Top SQL Query Interview Questions (With Sample Answers) | https://in.indeed.com/career-advice/interviewing/sql-query-interview-questions | 51 (23 Basic + 21 Adv + 7 Common) | "over 1 year old" |
| DCD | DataCamp | Top 40 DBMS Interview Questions in 2027 | https://www.datacamp.com/blog/dbms-interview-questions | 40 (seq) | published 2025-07-08 |
| DCS | DataCamp | Top 99 SQL Interview Questions and Answers (Beginner to Advanced) for 2027 | https://www.datacamp.com/blog/top-sql-interview-questions-and-answers-for-beginners-and-intermediate-practitioners | 99 | updated 2026-11-02 |
| PI | PrepInsta | DBMS Interview Questions and Answers 2023 (Top 50) / on-page: "DBMS Interview Questions: The Complete 2025 Study Guide" | https://prepinsta.com/interview-preparation/technical-interview-questions/dbms/ | 70 (seq) | June 19, 2025 |
| FR | Final Round AI | 90+ Most Common SQL Interview Questions You Need to Know | https://www.finalroundai.com/blog/sql-query-interview-questions | 91 | none |

Pages focused on DBMS (11): GD, TD, ED, G9D, GV, UN, ST, HK, IDB, DCD, PI.
Pages focused on SQL (9): GS, GQ, TS, ES, G9S, IS, IQ, DCS, FR.

### 1.2 Pages that failed or were not used (none of these are counted)

| List | URL | What happened |
|---|---|---|
| InterviewBit DBMS | https://www.interviewbit.com/dbms-interview-questions/ (and `?amp=1`) | HTTP 403 to WebFetch. One curl with a browser user agent returned a 404 page titled "InterviewBit" (deleted). A second curl was blocked by permissions and I did not try further. **From a search snippet only:** the page has basic, intermediate and advanced levels; the intermediate part opens with normalization and denormalization; last updated Feb 04, 2026. |
| InterviewBit SQL | https://www.interviewbit.com/sql-interview-questions/ | HTTP 403. |
| Simplilearn DBMS | https://www.simplilearn.com/dbms-interview-questions-and-answers-article | Only the title came back ("DBMS Interview Questions and Answers: Complete Guide"), no body. **From a search snippet only:** its sections include basic questions and "Transactions and Concurrency Control Questions". The older URL `/top-dbms-interview-questions-and-answers-article` gave 404. |
| Simplilearn SQL | https://www.simplilearn.com/top-sql-interview-questions-and-answers-article | Only the title came back ("85+ SQL Interview Questions and Answers (Cheat Sheet)"). |
| Hackr.io SQL | https://hackr.io/blog/sql-interview-questions | HTTP 404. |
| Naukri Campus SQL for freshers | https://www.naukri.com/campus/career-guidance/sql-interview-questions-for-freshers | HTTP 403. |
| underratedcoder | (none) | A web search for "underratedcoder DBMS interview questions" found no underratedcoder page. Nothing was opened. |
| CodeSignal | (none) | Not opened. No fresher SQL list from CodeSignal came up in search, and the budget was used on the lists above. |

### 1.3 Pages opened to check answers and official documents

- Answers checked word for word on GD, TD, G9S, GV and ES (used in section 5).
- PostgreSQL 19 docs, TRUNCATE: https://www.postgresql.org/docs/current/sql-truncate.html
- PostgreSQL 19 docs, Joined Tables (7.2.1.1): https://www.postgresql.org/docs/current/queries-table-expressions.html
- MySQL 8.4 docs, TRUNCATE TABLE: https://dev.mysql.com/doc/refman/8.4/en/truncate-table.html
- MySQL 8.4 docs, START TRANSACTION / COMMIT / ROLLBACK: https://dev.mysql.com/doc/refman/8.4/en/commit.html
- MySQL 8.4 docs, Keywords and Reserved Words: https://dev.mysql.com/doc/refman/8.4/en/keywords.html
- MySQL 8.4 docs, Restrictions on Subqueries: https://dev.mysql.com/doc/refman/8.4/en/subquery-restrictions.html

---

## 2. Topics ranked by how many lists ask them

"Pages" = of 20 readable pages. "Publ." = of 12 publishers. A topic is counted once per page however many questions the page has on it.

| Rank | Topic | Pages | Publ. | Pages that ask it |
|---|---|---|---|---|
| 1 | Normalization / normal forms (1NF, 2NF, 3NF, BCNF) | 19 | 12 | all except GQ |
| 1 | Keys (primary, foreign, unique, candidate, composite, types of keys) | 19 | 12 | all except GQ |
| 3 | DELETE vs TRUNCATE (often vs DROP) | 18 | 12 | all except G9D, GQ |
| 3 | Constraints / integrity rules / referential integrity | 18 | 11 | all except HK, GQ |
| 3 | Stored procedures | 18 | 12 | all except GQ, IS |
| 6 | Joins (what a join is, types) | 17 | 11 (12 counting HK 24 on join algorithms) | all except HK, GQ, IS |
| 6 | Indexing (what an index is, types, clustered vs non-clustered, when to use) | 17 | 11 (not STH) | all except ST, GQ, IS |
| 6 | Triggers | 17 | 12 | all except TD, GQ, IS |
| 6 | ACID properties | 16 as a question, 17 as a topic (UN asks only about atomicity, UN 20, and durability, UN 43) | 11 as a question, 12 as a topic | all except G9S, GQ, IS (and UN as a full question) |
| 10 | Subqueries / correlated subqueries | 16 | 11 (not GUVI) | all except GV, DCD, TS, IS |
| 11 | RDBMS / DBMS vs RDBMS | 14 | 11 (not FR) | GD, TD, ED, G9D, GV, UN, ST, HK, IDB, PI, G9S, DCS, TS, ES |
| 11 | Views (including materialized views) | 14 | 9 | GD, TD, ED, GV, IDB, DCD, PI, GS, G9S, DCS, TS, ES, IQ, FR |
| 11 | What is a DBMS / a database | 14 | 9 | TD, ED, G9D, GV, ST, HK, IDB, DCD, PI, G9S, DCS, TS, ES, IS |
| 14 | Database languages / SQL command types (DDL, DML, DCL, TCL) | 13 | 10 | TD, ED, G9D, UN, ST, HK, IDB, PI, GS, DCS, TS, ES, IQ |
| 15 | What is SQL | 12 | 10 | UN, GV, ST, HK, IDB, PI, G9S, DCS, TS, IS, IQ, FR |
| 15 | Denormalization | 12 | 9 | GD, TD, UN, HK, IDB, DCD, PI, GS, G9S, DCS, TS, FR |
| 17 | Deadlock (also livelock, starvation) | 11 | 9 | GD, TD, ED, G9D, GV, UN, HK, IDB, DCD, GS, DCS |
| 17 | UNION / UNION ALL / set operators | 11 | 7 | GD, ED, G9D, ST, DCD, GS, G9S, DCS, TS, ES, FR |
| 17 | Types of relationships (1:1, 1:N, M:N) | 11 | 9 | GD, TD, ED, G9D, ST, HK, IDB, PI, G9S, DCS, ES |
| 17 | Data warehousing / OLTP vs OLAP | 11 | 9 | TD, G9D, UN, HK, IDB, PI, G9S, ES, GS, IQ, FR |
| 21 | Concurrency control / locks / MVCC | 10 | 9 | GD, TD, ED, G9D, HK, IDB, DCD, PI, GS, FR |
| 21 | ER model / ER diagram | 10 | 9 | GD, TD, ED, G9D, UN, ST, HK, IDB, PI, ES (ES 57 "Entities and Relationships") |
| 21 | Query optimization / slow queries | 10 | 8 | TD, ED, G9D, HK, ES, GV, DCD, GS, DCS, FR |
| 21 | Partitioning / sharding | 10 | 9 | GD, ED, G9D, HK, IDB, DCD, PI, GS, FR, GV (sharding) |
| 21 | WHERE vs HAVING / GROUP BY | 10 | 8 | GD, GS, IDB, PI, FR, ED, GV, DCS, TS, ES |
| 26 | Data abstraction levels / three-schema architecture / data independence | 9 | 9 | GD, TD, ED, G9D, UN, ST, HK, IDB, PI |
| 26 | Transactions beyond ACID (what a transaction is, schedule, serializability, isolation levels, COMMIT and ROLLBACK, savepoints) | 9 | 7 | GD, G9D, GV, UN, IDB, DCD, GS, IQ, FR |
| 26 | Aggregate / scalar functions | 9 | 6 | GD, GS, G9S, DCS, TS, ES, IS, IQ, IDB |
| 26 | Tables, fields, records, rows, relation | 9 | 6 | GD, TD, G9S, DCS, TS, ES, IS, IQ, IDB |
| 26 | Advantages of a DBMS / drawbacks of the file system | 9 | 9 | GD, TD, ED, G9D, UN, ST, HK, IDB, PI |
| 31 | Functional dependency | 8 (of 11 DBMS pages) | 8 | TD, ED, G9D, UN, ST, HK, IDB, PI |
| 31 | NULL values (vs zero or blank, handling) | 8 | 6 | ED, TD, GS, DCS, TS, ES, PI, FR |
| 31 | Pattern matching (LIKE) | 8 | 7 | GS, ED, ST, G9S, DCS, ES, IQ, TS |
| 31 | "What is a clause" / common clauses | 8 | 6 | ED, ST, HK, G9S, DCS, ES, IS, IQ |
| 35 | Checkpoint | 7 | 7 | TD, ED, G9D, UN, HK, IDB, PI |
| 35 | Data models (hierarchical, network, object-oriented) | 7 | 7 | TD, ED, G9D, UN, HK, IDB, PI |
| 35 | User-defined functions | 7 | 7 | GD, G9S, DCS, TS, ES, IQ, FR |
| 35 | Types of DBMS | 7 | 6 | GD, ED, GV, PI, DCS, TS, ES |
| 39 | Window functions / RANK vs DENSE_RANK vs ROW_NUMBER | 6 | 6 | PI, GS, DCS, TS, ES, FR |
| 39 | SQL injection | 6 | 6 | GV, GS, DCS, TS, ES, IQ |
| 39 | Cursor | 6 | 4 | GD, ED, GS, G9S, ES, IQ |
| 39 | Self join | 6 | 6 | GS, G9S, DCS, TS, ES, IQ |
| 39 | CHAR vs VARCHAR / VARCHAR2 | 6 | 6 | GS, DCS, ES, IQ, PI, FR |
| 39 | Atomicity and aggregation; generalization and specialization | 6 | 6 | TD, ED, UN, HK, IDB, PI |
| 39 | SQL vs NoSQL / MongoDB | 6 | 6 | GS, DCS, ES, UN, HK, GV |
| 46 | Two-tier vs three-tier architecture | 5 | 5 | TD, ED, UN, HK, PI |
| 46 | Intension vs extension | 5 | 5 | TD, ED, UN, HK, PI |
| 46 | Data dictionary / catalog | 5 | 5 | TD, G9D, UN, HK, IDB |
| 46 | Temporary tables | 5 | 5 | TD, G9D, UN, GS, ES |
| 46 | Schema | 5 | 5 | GD, TD, PI, DCS, ES |
| 46 | Materialized views | 5 | 4 | GD, GV, DCD, GS, FR |
| 52 | Recovery / transaction log / backup | 4 | 4 | GD, TD, DCD, FR |
| 52 | Index hunting / fill factor | 4 | 4 | ED, G9D, HK, IDB |
| 52 | Static vs dynamic SQL | 4 | 4 | G9D, HK, GS, ES |
| 52 | Isolation levels | 4 | 4 | GV, DCD, GS, FR |
| 56 | Relational algebra / relational calculus | 3 | 3 | TD, G9D, PI |
| 56 | B-tree / B+ tree | 3 | 2 | GD, IDB, GS |
| 56 | Hashing | 3 | 3 | GD, G9D, HK |
| 56 | System R | 3 | 3 | TD, UN, HK |
| 56 | Transparent DBMS | 3 | 3 | TD, G9D, IDB |
| 56 | Weak entity set | 3 | 3 | TD, IDB, PI |
| 56 | CTE (common table expression) | 3 | 3 | GS, DCS, FR |
| 63 | Asked on 2 pages or fewer | 1–2 | — | Serializability (UN 18), schedule (G9D 20), timestamp protocols (G9D 48), hash/merge/nested-loop join (ED 23, HK 24), proactive/retroactive/simultaneous update (ED 24, HK 25), QBE (G9D 53, UN 41), ODBC (UN 46), RAID (PI 70), CAP theorem (DCD 22), MVCC (DCD 24), replication (DCD 19, FR 72), MERGE (GS 64, ES 88), EXISTS vs IN (GS 17, DCS 66), order of SELECT clause execution (DCS 60/61), data redundancy (GD 35, IDB bullet-Basic) |

Facts worth noting from this table:
- **Candidate key** and **super key** appear as their own headings on only **one** page (GD 12, GD 41). Five pages ask "types of keys" instead (TD 51, ED 15, UN 6, HK 15, DCD 4).
- **Serializability** appears on one page (UN 18) and **isolation levels** on four.
- **Query tasks** (writing SQL) sit almost entirely on the SQL pages. Of the 11 DBMS pages, only ED (query section), GV (Q10, Q20), PI (Q25, Q40), ST (Q24) and IDB (SQL 3) have any.

---

## 3. Top questions, ranked by how many pages ask them

The wording varies. Each row gives one sample wording, quoted word for word from the first page named, then every page and question number that asks it.

| # | Question (sample wording, verbatim) | Pages | Sources (page, Q#) |
|---|---|---|---|
| 1 | "What is normalization?" (TD 25) / why normalize | 19 | GD 33, TD 25, ED 14, G9D 23, GV 7, UN 10, ST 4, HK 17, IDB Design 3, DCD 5(seq), PI 6 + 16, GS 11, G9S 11, DCS 67, TS 18 + 19, ES 60, IS 10, IQ Adv 1, FR 6 |
| 2 | "What is the difference between DELETE and TRUNCATE in SQL?" (GD 19), often with DROP | 18 | GD 19, TD 46, ED-SQL 1, GV 16, UN 3, ST 10, HK 13, IDB bullet-Adv, DCD 6(seq), PI 21 + 38 + 57, GS 35, G9S 24 (+ 43 TRUNCATE vs DROP), DCS 73 + 74, TS 48, ES 49 + 61, IS 3, IQ Adv 7, FR 31. With DROP: ED-SQL 1, GV 16, UN 3, ST 10, IDB, DCD 6, PI 21, G9S 43, DCS 74, ES 61, FR 31 (11 pages) |
| 3 | "What is a join in SQL? Name and explain different types of joins." (GD 23) | 17 | GD 23 (+ 34 inner vs outer), TD 39, ED-SQL 9, G9D 29–31, GV 9, UN 7, ST 26 + 27, IDB bullet-Adv, DCD 7(seq), PI 26, GS 8, G9S 9 + 10, DCS 7 + 18, TS 35–40, ES 45, IQ Adv 6, FR 2 |
| 4 | "What is the ACID property in DBMS?" (GD 27) | 16 | GD 27, TD 44, ED 13, G9D 19, GV 14, ST 12, HK 12, IDB bullet-Adv, DCD 3(seq), PI 30 + 53, GS 66, DCS 95, TS 49, ES 73, IQ Basic 13, FR 14 |
| 5 | "What is an index in DBMS and how is it used?" (GD 20) / when indexes help | 16 | GD 20 + 32, TD 55, ED 25, G9D 38, GV 11, UN 39, HK 52, IDB SQL 4, DCD 8(seq), PI 28, GS 34 + 56, G9S 15, DCS 22 + 53, TS 25, ES 58, FR 12 |
| 6 | "Explain the concept of a stored procedure in DBMS." (GD 28) | 16 | GD 28, TD 45, G9D 47, GV 21, UN 44 (+ 24), ST 29, IDB bullet-Adv, DCD 10(seq), PI 29, GS 44, G9S 22 (+ 37, 40), DCS 54, TS 68, ES 106 (+ 107), IQ Basic 7, FR 18 |
| 7 | "Explain Normalization in DBMS ... explain the different normal forms (1NF, 2NF, 3NF, and BCNF) with examples." (GD 33) | 15 | GD 33, TD 40–43, ED 14, G9D 32–34, GV 8, UN 1, ST 19–22, HK 11, IDB bullet-Basic, PI 59 + 66–69, GS 11, G9S 13, ES 62, IQ Adv 1, FR 6. BCNF named in the heading: GD 33, TD 43, G9D 34, ST 22, HK 11, PI 69 |
| 8 | "What are triggers in DBMS? Provide an example." (GD 29) | 15 | GD 29, G9D 55, GV 15, UN 23, ST 28, IDB bullet-Adv, DCD 20(seq), PI 33, GS 39, G9S 23, DCS 50, TS 41 + 69 + 70, ES 74, IQ Basic 14, FR 24 |
| 9 | "What is a view in DBMS? How does it differ from a table?" (GD 14) | 14 | GD 14, TD 67, ED-SQL 10, GV 17, IDB Design 5, DCD 9(seq), PI 36, GS 2, G9S 14, DCS 62–64, TS 24, ES 104 + 105, IQ Adv 2, FR 16 |
| 10 | "What is a foreign key? Explain with an example." (GD 10) | 13 | GD 10 (+ 45), G9D 16, GV 6, ST 7, PI 35, GS 22, G9S 8, DCS 21, TS 11, ES 51, IS 6, IQ Basic 2, FR 4 |
| 11 | "What is the difference between a clustered and non-clustered index?" (GD 39) | 13 | GD 39, ED 25, G9D 57 + 58, GV 22, HK 26, IDB bullet-Adv, DCD 12(seq), GS 13, G9S 29, DCS 71, TS 28 + 29 + 33, ES 53, FR 22 |
| 12 | "What is DBMS?" (TD 1) | 13 | TD 1, ED 2, G9D 1, GV 1, ST 1, HK 1, DCD 1(seq), PI 1, G9S 1, DCS 12, TS 15, ES 3, IS 8 |
| 13 | DDL / DML / DCL: "How many types of database languages are?" (TD 10) / "What are the main types of SQL commands?" (GS 27) | 13 | TD 10 + 18–20, ED 4, G9D 11, UN 17 (DML), ST 5, HK 4 + 33, IDB SQL 2, PI 46, GS 27 + 45, DCS 10, TS 5–8, ES 2, IQ Common 2 |
| 14 | "What is SQL?" (TS 1) | 12 | UN 25, GV 4, ST 6, HK 32, IDB SQL 1, PI 43, G9S 3, DCS 1, TS 1, IS 1, IQ Common 1, FR 1 |
| 15 | "What is a subquery in SQL? Provide an example." (GD 24) | 12 | GD 24, TD 59, ED-SQL 3, ST 9, IDB SQL 5, PI 39, GS 5, G9S 20 (+ 21 types), DCS 6 (+ 15 types), ES 78 (+ 79 types), IQ Basic 5, FR 8 |
| 16 | "What is denormalization? How does it differ from normalization?" (GD 11) | 12 | GD 11, TD 26, UN 12, HK 8, IDB Design 3, DCD 28(seq), PI 22 + 58, GS 29, G9S 12, DCS 68, TS 22, FR 44 |
| 17 | "What is a primary key? Explain with an example." (GD 9) | 11 | GD 9, G9D 15, GV 5, ST 7, IDB bullet-Basic, G9S 6, DCS 19, TS 10, ES 47, IQ Basic 1, FR 4 |
| 18 | "What is RDBMS?" (TD 9) | 11 | TD 9, G9D 2, UN 2, ST 30, HK 30, IDB bullet-Basic, PI 14, G9S 2, DCS 13, TS 17, ES 4 |
| 19 | "What is Correlated Subquery in DBMS?" (G9D 22) | 11 | ED 16, G9D 22 (repeated as 56), UN 8 (+ 21), ST 13, HK 22, IDB bullet-Basic, PI 24, GS 16, DCS 70, IQ Basic 5, FR 41 |
| 20 | "What is a deadlock in DBMS? How can it be prevented?" (GD 36) | 11 | GD 36, TD 70, ED 34, G9D 7, GV 25 (+ 34), UN 11, HK 29, IDB Trans 3, DCD 17(seq), GS 69 (+ 85), DCS 96 |
| 21 | "What are the different types of relationships in DBMS?" (GD 15) | 11 | GD 15, TD 14 (+ 78 degree), ED 11, G9D 17, ST 31, HK 21 + 48, IDB bullet-Basic, PI 13, G9S 18, DCS 37 + 65, ES 10 + 84 |
| 22 | "What are the different types of constraints in DBMS? Give examples." (GD 18) | 11 | GD 17 + 18, GV 18, DCD 18(seq), GS 37 (+ 3, 28, 62), G9S 26, DCS 16 + 17, TS 45, ES 48 + 93, IS 4, IQ Basic 8 + Common 5, FR 34 + 76 |
| 23 | "Explain the difference between a primary key and a unique key." (GD 42) | 10 | GD 42, TD 66, ED 20, ST 8, IDB bullet-Basic, GS 9, DCS 58, TS 13, IQ Common 3, FR 45 |
| 24 | "What are the advantages of using a DBMS over File System?" (GD 2) / drawbacks of file processing | 9 | GD 2 + 58, TD 4 + 15, ED 3, G9D 4, UN 5, ST 3, HK 5, IDB Design 2, PI 3 + 49 |
| 25 | "What is an entity-relationship diagram (ERD)?" (GD 22) / ER model | 9 | GD 22 (+ 48), TD 28, ED 9, G9D 13 + 40, UN 30 + 45, ST 17, HK 43 (+ 44), IDB bullet-Adv, PI 17 + 20 |
| 26 | "Explain database partitioning." (GS 25) | 9 | GD 56, ED 17, G9D 6, HK 35 (second 35), IDB bullet-Adv, DCD 15(seq), PI 5, GS 25 (+ 74, 76), FR 57 |
| 27 | "What is a database?" (TD 2) | 8 | TD 2, ST 2, HK 2, IDB Design 1, G9S 4, TS 14, IS 8, DCD 2(seq) (database vs DBMS) |
| 28 | "What is the difference between UNION and UNION ALL in SQL?" (GD 31) | 8 | GD 31, ED-SQL 4, G9D 21, ST 11, DCD 16(seq), GS 12, DCS 34, FR 10 |
| 29 | "What is functional Dependency?" (TD 27) | 8 | TD 27, ED 18 (with transitive dependency), G9D 12, UN 17 (+ 26), ST 18, HK 7, IDB bullet-Adv, PI 8 |
| 30 | "What are aggregate functions in SQL? Name a few examples." (GD 25) | 8 | GD 25, GS 33, G9S 44, DCS 46, TS 61, ES 69, IS 11, IQ Common 6 |
| 31 | "What is a CLAUSE in terms of SQL?" (ST 23) | 8 | ED-SQL 5, ST 23, HK 19, G9S 39, DCS 27 (+ 28), ES 90 (+ 7), IS 7, IQ Basic 12 + Common 4 |
| 32 | "Tell me about Data Warehousing." (TD 58) | 8 | TD 58, G9D 26, UN 32, HK 38, IDB bullet-Basic, PI 55, G9S 30, ES 113 |
| 33 | "How do you perform pattern matching in SQL ?" (GS 14) | 7 | GS 14, ED-SQL 7, ST 25, G9S 50, DCS 57, ES 100, IQ Adv 19 |
| 34 | "Explain the difference between the WHERE and HAVING clauses" (GS 7) | 7 (8 with PI 27) | ED-SQL 6, GV 12, GS 7, DCS 75, TS 60, ES 91, FR 28; PI 27 asks "Explain the use of GROUP BY and HAVING clauses." |
| 35 | "What is a checkpoint in DBMS?" (TD 5) | 7 | TD 5 + 6, ED 21, G9D 36, UN 13, HK 3, IDB bullet-Basic, PI 12 |
| 36 | "What are the differences between OLTP and OLAP systems?" (GS 71) | 7 | TD 52, UN 29 (OLAP), GS 71 (+ 81), G9S 38 (OLTP), ES 13 (+ 12), IQ Adv 17, FR 61 |
| 37 | "What is a transaction in DBMS?" (GD 26) | 7 | GD 26, GV 13, UN 19, IDB Trans 1, DCD 14(seq), IQ Common 7, FR 35 |
| 38 | "What are the different types of DBMS?" (GD 4) | 7 | GD 4, ED 2, GV 2, PI 2, DCS 12, TS 16, ES 3 |
| 39 | "What are the integrity rules in DBMS?" (TD 35) | 6 | TD 35, ED 30, G9D 37, UN 9 (+ 18 entity integrity, 31 domain constraints), ST 16, PI 18 |
| 40 | "What is the difference between DBMS and RDBMS?" (GD 3) | 6 | GD 3, ED 1, G9D 3, GV 3, UN 2, ES 4 |
| 41 | "What are the three levels of data abstraction?" (TD 17) / three-schema architecture | 6 | GD 1, TD 16 + 17, ED 8, ST 15, HK 6, PI 11 + 50 |
| 42 | "How does DBMS handle concurrency control?" (GD 44) | 6 | GD 44, ED 12, G9D 10, HK 54, IDB Trans 2, PI 42 |
| 43 | "What is a database cursor? How is it used?" (GD 37) | 6 | GD 37, ED 27, GS 38, G9S 17, ES 9 (repeated as 27), IQ Basic 22 |
| 44 | "What is a SELF JOIN and when is it used?" (GS 31) | 6 | GS 31, G9S 31, DCS 69, TS 42, ES 5 (repeated as 23), IQ Adv 14 |
| 45 | "What strategies can protect a web application from SQL injection?" (GS 26) | 6 | GV 19 (+ 33), GS 26, DCS 40, TS 62, ES 68, IQ Basic 16 |
| 46 | "What is the difference between CHAR and VARCHAR2?" (GS 1) | 6 | GS 1, DCS 48, ES 46, IQ Basic 21, PI 34, FR 55 |
| 47 | "What do you understand by aggregation and atomicity?" (ED 7) | 6 | ED 7, UN 20, HK 20, IDB bullet-Adv, PI 19, TD 64 (aggregation only) |
| 48 | "Describe the types of keys?" (TD 51) | 5 | TD 51, ED 15, UN 6, HK 15, DCD 4(seq) |
| 49 | "What do you understand by the terms Entity, Entity Type, and Entity Set in DBMS?" (ED 10) | 5 | TD 29–31, ED 10, UN 4, ST 14, HK 18 |
| 50 | "What is Data Independence?" (TD 38) | 5 | TD 38, ED 29, G9D 39, UN 14, IDB Design 4 |
| 51 | "What is the difference between two and three-tier architectures?" (ED 19) | 5 | TD 47 + 48, ED 19, UN 35 + 36, HK 14 + 23, PI 60 + 61 |
| 52 | "What do you understand by intension and extension?" (ED 26) | 5 | TD 36 + 60, ED 26, UN 34, HK 9, PI 56 |
| 53 | "What is a composite primary key?" (GS 6) | 5 | GS 6, PI 31, DCS 59, IQ Adv 21, IDB bullet-Basic |
| 54 | "What is a materialized view in DBMS?" (GD 47) | 5 | GD 47, GV 23, DCD 25(seq), GS 59, FR 52 |
| 55 | "Do we consider NULL values the same as that of blank space or zero?" (ED 6) | 5 | ED 6, TD 76, DCS 38, TS 50, ES 76 (handling NULLs also: GS 43 + 53, PI 32, DCS 98, FR 32, ES 85) |
| 56 | Set operators: "What are UNION, MINUS and INTERSECT commands?" (ES 8) | 5 | GS 23 (+ 61), G9S 41, DCS 56, TS 43, ES 8 (repeated as 26) + 96 |
| 57 | "What is the purpose of the GROUP BY clause in SQL?" (GD 49) | 5 | GD 49, GS 32, IDB bullet-Basic, PI 27, FR 20 |
| 58 | "What do you understand by query optimization?" (TD 23) | 5 | TD 23, ED 5, G9D 46, HK 46, ES 55 |
| 59 | "How would you optimize a slow query?" (GS 24) | 5 | GV 29, DCD 13(seq), GS 24, DCS 97, FR 38 |
| 60 | "Explain the difference between RANK(), DENSE_RANK() and ROW_NUMBER()" (GS 19) | 5 | GS 19, DCS 43, TS 63, ES 20 (repeated as 67), FR 37 |
| 61 | "When are temporary tables useful, and what are they?" (TD 57) | 5 | TD 57, G9D 65, UN 42, GS 58 (+ 63), ES 32 |
| 62 | "What do you mean by data dictionary?" (TD 62) / catalog | 5 | TD 62, G9D 50, UN 38, HK 47, IDB bullet-Basic |
| 63 | "What is the difference between a shared lock and exclusive lock?" (TD 50) | 4 | TD 50, ED 35, IDB bullet-Adv, PI 62 (lock types: GD 38, FR 58) |
| 64 | "What are the differences between isolation levels in SQL?" (GS 67) | 4 | GV 26, DCD 14(seq), GS 67, FR 35 |
| 65 | "What is Index Hunting?" (G9D 24) | 4 | ED 32, G9D 24, HK 34, IDB bullet-Adv |

Three more appear on three pages each: livelock (TD 61, G9D 5, GS 72), relational algebra (TD 8 + 21, G9D 8 + 9, PI 45 + 51), weak entity set (TD 33, IDB bullet-Adv, PI 64), trigger vs stored procedure (GD 30, ED 22, HK unnumbered).

---

## 4. SQL query tasks ranked (writing SQL, not definitions)

| # | Task (sample wording, verbatim) | Pages | Publ. | Sources (page, Q#) |
|---|---|---|---|---|
| 1 | **Second / Nth highest salary (or value)**: "Write a SQL query to find the second highest salary from a table named Employees." (FR 3) | 7 | 7 | GQ 22 (nth GPA) + 23 (5th, no LIMIT) + 25 (2nd, subquery) + 36 (2nd max), DCS 84, TS 47 (3rd max), ES 19 (3rd) + 43 (nth) + 82 (3rd), GV 20, PI 25, FR 3 + 27 (nth, window function) |
| 2 | **Select distinct / unique records**: "How to select unique records from a table?" (G9S 48) | 6 | 6 | G9S 48, ES 101, IQ Adv 13, GQ 2 + 5, DCS 36, FR 25 |
| 3 | **Alternate / even / odd rows**: "How to fetch alternate records from a table?" (G9S 47) | 6 | 5 | ED-QRY 2, G9S 47, ST 24, DCS 81, ES 99, GQ 18 + 19 |
| 4 | **Find or delete duplicate rows**: "Write a query to remove duplicate rows from a table?" (ED-QRY 3) | 5 | 4 | ED-QRY 3, ES 38, GS 86 ("Delete duplicate data from table only first data remains constant.") + 65 (duplicates without DISTINCT), DCS 82 + 88, FR 30 (find only) |
| 5 | **Basic DDL/DML statements** (create table, add/rename/drop column, insert, update, delete rows) | 5 | 5 | DCS 29–31 + 76–80 + 83, FR 11 + 13, GQ 41, IQ Basic 19, ES 85 |
| 6 | **Select all rows / given columns**: "Write a query to fetch all customers from a table named customers." (GV 10) | 5 | 3 | GV 10, IS 2, IQ Basic 18, IDB SQL 3, FR 5 |
| 7 | **Copy a table's structure (empty) or structure + data**: "Write a query to create a duplicate table with and without data present?" (ED-QRY 1) | 4 | 3 | ED-QRY 1, G9S 45, ES 14 (repeated as 64), GQ 40 |
| 8 | **Common records of two tables** (INTERSECT / join): "How to fetch common records from two tables?" (G9S 46) | 4 | 4 | G9S 46, DCS 35, ES 94, IQ Adv 12 |
| 9 | **Names starting / ending with a letter** (LIKE): "How to write an SQL query to find students' names starting with 'A'?" (TS 46) | 4 | 4 | TS 46, ES 81, DCS 85, GQ 11 + 12 |
| 10 | **Current date / time**: "What is the SQL query to display the current date?" (TS 34) | 4 | 4 | TS 34, ES 54, IQ Adv 5, GQ 39 |
| 11 | **First / last record, last N records**: "Write a query to get the last record from a table." (ES 117) | 4 | 4 | ES 117, GQ 31 + 32 + 33, DCS 86 (last id), FR 49 (first and last per group) |
| 12 | **Running total**: "How would you calculate the running total of sales for each product?" (GS 15) | 4 | 4 | GS 15, PI 40, DCS 89, FR 33 |
| 13 | **Top N rows overall**: "Write a SQL query to retrieve the top 3 highest-paid employees..." (FR 15) | 2 | 2 | GQ 21 + 34 + 43, FR 15 |
| 14 | **Highest / top N per group**: "Write an SQL query to fetch MAJOR subjects along with the max GPA in each of these MAJOR subjects." (GQ 37) | 3 | 3 | GQ 37, DCS 94 (top 3 per category), FR 62 (top N per region) |
| 15 | **First N characters of a string**: "What is the command used to fetch first 5 characters of the string?" (G9S 49) | 3 | 3 | G9S 49, ES 102, GQ 3 |
| 16 | **Pivot rows to columns** | 3 | 3 | DCS 93, FR 36 + 59, GS 83 (PIVOT operator) |
| 17 | **Rows in one table but not in another** (anti-join): "Write an SQL query to list STUDENT_ID who does not get Scholarship." (GQ 27) | 2 (+ GS 18 as a concept) | 2 | GQ 27, FR 19 + 43 + 68; GS 18 "Explain anti-joins." |
| 18 | **Count per group / groups with HAVING**: "Write a SQL query to count the number of employees in each department..." (FR 7) | 2 | 2 | GQ 14 + 16 + 29 + 30 + 42 + 44, FR 7 + 9 + 17 + 23 |
| 19 | **Count rows in a table**: "How to get the count of records in a table?" (DCS 32) | 2 | 2 | DCS 32, ES 80 |
| 20 | **Rows with the same value as another row** | 2 | 2 | GQ 24 + 45, FR 21 |
| 21 | **Date-range filter** (hired in last n months, older than 1 year, no orders in 6 months) | 2 | 2 | GS 88, FR 13 + 68 |
| 22 | **Gaps in a sequence** | 2 | 2 | DCS 91, FR 56 |
| 23 | **Consecutive streaks** | 2 | 2 | DCS 92 + 99, FR 80 |
| 24 | **Email validation in one query** | 2 | 1 | ED-QRY 4, ES 116 |
| 25 | **Join first/last name into one column / COALESCE over NULL parts** | 2 | 1 | GQ 7, GS 87 |
| 26 | Asked on one page each | 1 | 1 | Salary above the department average (DCS 90), last day of next month in Oracle (ED-QRY 5), random rows (DCS 87), median (FR 46), percentage of total (FR 40), year-over-year growth (FR 53), moving average (FR 65), first 50% of rows (GQ 28), show one row twice (GQ 26) |

The "second highest salary" answers given on the pages (quoted from the pages):
- GV 20 and FR 3: `SELECT MAX(salary) FROM employees WHERE salary < (SELECT MAX(salary) FROM employees);`
- GQ 25: `SELECT MAX(GPA) FROM Student WHERE GPA NOT IN(SELECT MAX(GPA) FROM Student);`
- GQ 36: `SELECT DISTINCT GPA FROM Student S1 WHERE 2 = (SELECT COUNT(DISTINCT GPA) FROM Student S2 WHERE S1.GPA <= S2.GPA) ORDER BY S1.GPA DESC;`
- ES 19 and 43: `SELECT * FROM( SELECT employee_name, salary, DENSE_RANK() OVER(ORDER BY salary DESC)r FROM Employee) WHERE r=&n;` (`&n` is a substitution variable)
- FR 27: `SELECT * FROM (SELECT *, DENSE_RANK() OVER (ORDER BY salary DESC) as rank FROM Employees) ranked WHERE rank = n;` (see 5.6)
- TS 47 and GQ 22: LIMIT/OFFSET without DISTINCT (see 5.7)

---

## 5. Wrong answers and misconceptions found on these sites

### 5.A Checked against an official document I opened

**5.1 "TRUNCATE cannot be rolled back" stated as true for every DBMS**
- What the sites say (quoted):
  - GD 19: "It cannot be rolled back and is faster than DELETE."
  - TD 46: "The TRUNCATE command cannot be rolled back."
  - G9S 24: "Truncate operation cannot be rolled back." G9S 43: "TRUNCATE removes all the rows from the table, and it cannot be rolled back."
  - ES 49: "You cannot rollback data."
  - GV 16 (table): "TRUNCATE | Remove all rows quickly | No (mostly) | No"
- What is correct: **it depends on the DBMS.**
  - MySQL 8.4 (truncate-table.html): "Truncate operations cause an implicit commit, and so cannot be rolled back."
  - PostgreSQL 19 (sql-truncate.html): "TRUNCATE is transaction-safe with respect to the data in the tables: the truncation will be safely rolled back if the surrounding transaction does not commit."
- Other facts from the same two pages that are worth teaching:
  - MySQL: "it is classified as a DDL statement rather than a DML statement".
  - MySQL: "does not invoke ON DELETE triggers". PostgreSQL: "will not fire any ON DELETE triggers ... But it will fire ON TRUNCATE triggers."
  - MySQL: "Any AUTO_INCREMENT value is reset to its start value."
  - MySQL: it "fails for an InnoDB table ... if there are any FOREIGN KEY constraints from other tables that reference the table."
  - PostgreSQL: "it reclaims disk space immediately, rather than requiring a subsequent VACUUM operation", and "TRUNCATE is not MVCC-safe."

**5.2 "DELETE in MySQL generally cannot be rolled back" (GD 19)**
- What the site says: "In databases like SQL Server and PostgreSQL, it can be rolled back inside a transaction" ... "and in MySQL it generally cannot."
- What is correct, from MySQL 8.4 (commit.html):
  - "With START TRANSACTION, autocommit remains disabled until you end the transaction with COMMIT or ROLLBACK."
  - "changes to transaction-safe tables (such as those for InnoDB or NDB) are not made permanent immediately. You must use COMMIT to store your changes to disk or ROLLBACK to ignore the changes."
  - A DELETE cannot be undone in MySQL only in two cases. Under the default autocommit: "By default, MySQL runs with autocommit mode enabled ... You cannot use ROLLBACK to undo the effect". And on tables that are not transaction-safe: "Modifications to nontransactional tables cannot be rolled back."

**5.3 FULL JOIN described as "rows when there is a match in one of the tables" (GV 9)**
- What the site says: "FULL JOIN: Returns rows when there is a match in one of the tables."
- What is correct, from PostgreSQL 19 (queries-table-expressions.html, 7.2.1.1): "First, an inner join is performed. Then, for each row in T1 that does not satisfy the join condition with any row in T2, a joined row is added with null values in columns of T2. Also, for each row of T2 that does not satisfy the join condition with any row in T1, a joined row with null values in the columns of T1 is added."
- So a FULL JOIN returns every matched row plus every unmatched row from **both** sides, with NULLs filled in. The GUVI wording reads as if only matched rows come back.
- The same page defines LEFT OUTER JOIN this way: "the joined table always has at least one row for each row in T1."

**5.4 Duplicate-deletion query that cannot work (ES 38)**
- What the site says:
  ```
  DELETE FROM table WHERE ID IN ( SELECT ID, COUNT(ID) FROM table GROUP BY ID HAVING COUNT (ID) > 1);
  ```
- Fact from MySQL 8.4 (subquery-restrictions.html): "In general, you cannot modify a table and select from the same table in a subquery." The page lists `DELETE FROM t WHERE ... (SELECT ... FROM t ...);` as an example. The exception is a derived table that is materialized.
- My own reading of the SQL (not from a document):
  - (a) The subquery returns two columns (`ID, COUNT(ID)`), but `ID IN (...)` needs one, so the statement is malformed.
  - (b) Even with one column, it would delete **every** copy, including the one row that should stay.
  - (c) It groups by `ID`. If `ID` is the primary key, it never repeats, so no duplicates are found.
- What to teach instead: find the duplicates with `GROUP BY cols HAVING COUNT(*) > 1` (this is FR 30's query). Then delete while keeping one row per group, for example with `ROW_NUMBER() OVER (PARTITION BY cols ORDER BY id)` and deleting rows where the number is above 1. In MySQL, wrap the subquery in a derived table.

**5.5 Copy-paste error: GUVI's "Quick Answer" box is about operating systems**
- Checked in two separate fetches of https://www.guvi.in/blog/database-management-interview-questions/
- The box says: "Operating System interviews test how well you understand core OS concepts and apply them to real system-level problems.", followed by bullets on "Processes & Threads", "Memory Management", "CPU Scheduling", and so on.
- It sits on the database-management page. The learner should ignore that summary box.

**5.6 Window-function alias `rank` breaks in MySQL (FR 27)**
- What the site says: `SELECT * FROM (SELECT *, DENSE_RANK() OVER (ORDER BY salary DESC) as rank FROM Employees) ranked WHERE rank = n;`
- Fact from MySQL 8.4 (keywords.html): the list shows "`RANK` (R)", "`DENSE_RANK` (R)" and "`ROW_NUMBER` (R)", and "Reserved keywords are marked with (R)." Also: "Reserved words are permitted as identifiers if you quote them".
- So an unquoted alias `rank` is a reserved word in MySQL 8.4. Teach a plain alias such as `rnk`.

### 5.B My own analysis (correct to the best of my knowledge, but no document opened in this session)

**5.7 Nth highest with LIMIT/OFFSET but no DISTINCT (TS 47, GQ 22)**
- What the sites say: TS 47 gives "SELECT * FROM `employees` ORDER BY `salary` DESC LIMIT 1 OFFSET 2" and "SELECT salary FROM employees ORDER BY salary DESC LIMIT 2, 1;". GQ 22 gives "SELECT * FROM Student ORDER BY GPA DESC LIMIT 4, 1;".
- These return the 3rd (or 5th) **row**, not the 3rd (or 5th) **distinct value**. With ties they give a different answer. Example: salaries 100, 100, 90 with `LIMIT 1 OFFSET 1` returns 100, but the second-highest salary is 90.
- Correct forms: `SELECT DISTINCT salary ... ORDER BY salary DESC LIMIT 1 OFFSET n-1`, or `DENSE_RANK()`.
- TS 47's own `TOP` version does use `SELECT DISTINCT TOP 3`, and ES 19/43 use DENSE_RANK, so the pages disagree with each other.

**5.8 TRUNCATE "doesn't maintain a log" (TD 46)**
- What the site says: "The TRUNCATE command doesn't maintain a log. That's why it is fast." The same answer also says "TRUNCATE use table log while performing the TRUNCATE function", which contradicts it (possibly a typo for "table lock").
- PostgreSQL says TRUNCATE is rolled back safely inside a transaction (5.1), which does not fit "no log". I did not open a document about how TRUNCATE is logged, so this is not verified. Before teaching, phrase it as "logs far less than DELETE, which logs each row".

**5.9 2NF and 3NF wording (G9S 13)**
- What the site says. 2NF: "Placing the subsets of data in separate tables and Creation of relationships between the tables using primary keys." 3NF: "Removing the columns which are not dependent on primary key constraints." BCNF is not covered.
- This describes what you **do** to reach the form, not the condition that defines it.
- Compare the other pages:
  - TD 41: "Every non-prime attribute is fully functionally dependent on the primary key"
  - GD 33: "all non-key attributes are fully dependent on the primary key"
  - TD 43 (BCNF): "For every functional dependency X->Y, X should be the super key of the table."
- The usual textbook statement says "every candidate key", not only "the primary key". I did not open a textbook page in this session, so check against Silberschatz or Navathe before the lesson.

**5.10 Deadlock conditions named in a non-standard way (TD 70)**
- What the site says: "Circular Waiting", "Partial Allocation", "Non Preemptive Scheduling", "Mutual Exclusion".
- The usual (Coffman) names are mutual exclusion, hold and wait, no preemption, and circular wait. "Non Preemptive **Scheduling**" mixes up resource preemption with CPU scheduling. Not checked against a source opened in this session.

**5.11 Smaller points (not checked)**
- GV 22: the comment "-- Clustered Index (by default on PRIMARY KEY)". This depends on the storage engine and is not universal.
- GV 3: the table row "Relationships | No support" for DBMS. Hierarchical and network DBMSs do model relationships. The first GUVI fetch reported that GV 2 itself says Network DBMS "allows multiple relationships"; I did not recheck that quote word for word.
- ES 76: "NULL values represent a value that is unavailable, unknown, assigned or not applicable". "assigned" is probably a typo for "unassigned".
- GD 34: "INNER JOIN: Generally faster as it deals with fewer rows." This is a generalization, not a rule.
- G9S 47: alternate rows are fetched with Oracle `ROWNUM`. The page itself mentions `ROW_NUMBER() OVER (ORDER BY studentId)` for other engines.

---

## 6. What this means for the course

### 6.1 Facts (from the counts and quotes above)

1. **Eleven topics are covered by at least 11 of the 12 publishers.** Normalization (12), keys (12), DELETE/TRUNCATE (12), stored procedures (12), triggers (12), ACID (12 as a topic, 11 as a question), joins (11, or 12 counting HK's join-algorithm question), indexing (11), constraints/integrity (11), subqueries (11) and RDBMS (11).
2. **The most repeated query task is second/Nth highest salary** (7 pages, 7 publishers). Next come distinct records (6), alternate/even/odd rows (6), duplicates (5 pages, 4 publishers), copying a table's structure (4) and common records of two tables (4).
3. **Lists copy each other.** Some identical headings:
   - Tpoint Tech DBMS and PrepInsta: "What are the unary operations in Relational Algebra?" (TD 8 = PI 45), "How many types of database languages are?" (TD 10 = PI 46), "What is a degree of Relation?" (TD 13 = PI 48), "What are the disadvantages of file processing systems?" (TD 15 = PI 49), "What is data abstraction in DBMS?" (TD 16 = PI 50), "What is Weak Entity set?" (TD 33 = PI 64).
   - Tpoint Tech SQL and Edureka SQL: "Write the SQL query to get the third maximum salary of an employee from a table named employees." (TS 47 = ES 19), "What is the usage of the NVL() function?" (TS 54 = ES 17), "What is the default ordering of data using the ORDER BY clause? How could it be changed?" (TS 58 = ES 70), "How many Aggregate functions are available in SQL?" (TS 61 = ES 69).
   - Edureka DBMS and Hackr.io: both ask about proactive/retroactive/simultaneous update (ED 24, HK 25), hash/merge/nested-loop joins (ED 23, HK 24), and the network vs hierarchical model (ED 33, HK 28).
4. **Some topics live only in copied lists:** System R (3 pages), proactive/retroactive update (2), index hunting (4), QBE (2), ODBC (1), RAID (1), transparent DBMS (3).
5. **Rules that depend on the DBMS are stated as universal**, most clearly TRUNCATE and rollback (5 pages say it can never be rolled back; PostgreSQL docs contradict this, MySQL docs agree).
6. **Candidate key and super key** appear as their own headings on only one page (GD). **Serializability** on one page (UN). **Isolation levels** on four.
7. **Window functions, CTEs, pivots, gaps and streaks** appear mainly on DataCamp, Final Round AI and GeeksforGeeks SQL. Window functions are on 6 pages.
8. The theory answers most often get wrong: TRUNCATE rollback, the FULL JOIN definition, the duplicate-deletion SQL, Nth highest when there are ties, and the 2NF wording.

### 6.2 Opinion (recommendations, not facts)

- **Tier 1 (teach in depth, with a ready "interview answer" box):** questions 1–23 in section 3 (normalization and normal forms, DELETE/TRUNCATE/DROP, joins, ACID, indexes and clustered vs non-clustered, stored procedures, triggers, views, keys, PK vs UK, DDL/DML/DCL, subqueries and correlated subqueries, denormalization, RDBMS, deadlock, relationship types, constraints).
- **Tier 2 (teach, shorter):** questions 24–62 (ER model, partitioning, UNION, FD, aggregates, WHERE vs HAVING, checkpoint, OLTP/OLAP, transactions, abstraction levels and data independence, concurrency and locks, cursor, self join, SQL injection, CHAR vs VARCHAR, 2/3-tier, intension/extension, materialized views, window functions).
- **Tier 3 (glossary, one line each):** System R, QBE, ODBC, RAID, transparent DBMS, index hunting, fill factor, proactive/retroactive update. They are on the lists, but only through copied text.
- **Teach the normal forms with candidate keys and prime attributes**, even though few lists name candidate keys. The common answers ("fully dependent on the primary key") skip them, and the correct statements of 2NF and BCNF need them. Check the definitions against a textbook before writing the lesson (see 5.9).
- **Every place where engines differ needs a "MySQL vs PostgreSQL" row**: TRUNCATE rollback, triggers, AUTO_INCREMENT reset, DDL vs DML classification, autocommit, reserved words. The course should name one main engine. R1 may have evidence on which engine the companies' tests use; this report does not.
- **Use one Employee/Department sample schema for the query tasks** so the top 12 in section 4 can be practised in one place. For Nth highest, teach three methods (MAX below MAX, DISTINCT with LIMIT/OFFSET, DENSE_RANK) and show the tie case where plain LIMIT/OFFSET is wrong.
- **Add a "spot the wrong answer" box** to the lessons on DELETE/TRUNCATE, joins, duplicates and normal forms, using the quotes in section 5.
- **These rankings are web frequency, inflated by copying.** Weigh them with R1 (company-specific) and R3 (government exams) before fixing the final lesson order.
