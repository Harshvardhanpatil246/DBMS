# DBMS Roadmap: research summary + progress tracker

> Built from five research reports (December 2026), kept in [`notes/research/`](research/): company pages (R1), 20 general interview lists from 12 publishers (R2), government / bank exams (R3), GATE CS papers 2014–2026 (R4), and textbooks / syllabi / practical skills (R5).

## Part A. Where DBMS shows up (facts from the research)

**Service-company interviews and tests (R1, R2)**
- **Normalization** is the most repeated topic: on 7 of 10 company pages (TCS, Infosys, Wipro, Accenture, Capgemini, Tech Mahindra, HCL) and on 19 of 20 general lists.
- Next: **keys and constraints** (primary vs unique, foreign key), **DBMS / RDBMS basics and advantages**, **DDL vs DML** and **DELETE vs TRUNCATE vs DROP** (18 of 20 lists), **stored procedures** (18), **joins**, **indexing** (clustered vs non-clustered), **triggers** (17 each), **ACID** (16), **subqueries** (16), **views** (14).
- Most asked SQL task: **second / Nth highest salary** (7 lists; TCS NQT interview), then duplicates, distinct records, even/odd rows, common records of two tables.
- Online tests: **Cognizant GenC** has 2 hands-on SQL questions; HCL (1–3 DBMS MCQs of 30), Tech Mahindra (0–1 DBMS + 0–1 SQL of 12), Capgemini ("SQL / DBMS" listed), Accenture (DBMS inside pseudo-code). TCS NQT and Wipro tests have no DBMS section: DBMS matters in their interviews.
- IBM and Wipro interviewers asked candidates to **explain their own project's database** (tables, ER diagram).

**Government / bank exams (R3)**
- **IBPS SO IT Officer** mains (Professional Knowledge, 60 Q, −0.25): 10, 17 and 10 database questions in the 2023, 2024 and 2025 memory-based papers: SQL behaviour, keys, ACID, normal forms, tuple relational calculus, **data warehousing (star schema, ETL, OLAP)**, MongoDB, SQL injection.
- **ISRO 2025** (official paper): ~12 of 80, including a block on **Big Data / NoSQL**, composite indexes, ER-to-table counts.
- **UGC NET CS** Unit 4 is DBMS (plus data mining, Big Data, NoSQL). **NABARD**: only in cycles with an IT stream. **SBI SO Systems**: written PK test (topic list only from third parties). **RBI**: no DBMS section (Grade B has no IT stream).

**GATE CS (R4)** — official syllabus: *"ER‐model. Relational model: relational algebra, tuple calculus, SQL. Integrity constraints, normal forms. File organization, indexing (e.g., B and B+ trees). Transactions and concurrency control."*
- 5–9 marks per paper (2014–2026 average 7.1). Marks by area: transactions and concurrency 40, FDs/keys/normal forms 37, SQL 30, relational algebra/calculus 26, indexing/B+ trees 20, ER 7, integrity 4.
- 27 of 107 questions are numerical: count candidate keys, normal form tests, precedence graphs, recoverability, SQL output-row counts, B+ tree order, disk accesses, ER minimum tables.

**Teaching order (R5)**: textbooks (Silberschatz 7e, Elmasri & Navathe 7e), NPTEL and university syllabi all go: introduction → relational model and SQL / ER design → normalization → storage and indexing → transactions → concurrency → recovery → beyond (NoSQL, distributed).

## Part B. Modules, lessons and progress

Priority: 🔴 must · 🟡 important · 🟢 awareness · 🎯 GATE / Govt

| # | Lesson | Priority | Status |
|---|---|---|---|
| | **Module 1: Foundations** | | |
| 01 | Data, Database and DBMS | 🔴 | ✅ Ready |
| 02 | Three-Schema Architecture and Data Independence | 🔴 | ✅ Ready |
| 03 | Database Languages: DDL, DML, DCL, TCL | 🔴 | ✅ Ready |
| 04 | Data Models, Types of DBMS and 1/2/3-Tier Architecture | 🟡 | ✅ Ready |
| | **Module 2: Relational Model** | | |
| 05 | Relational Model: Tables, Tuples, Attributes, Domains | 🔴 | ✅ Ready |
| 06 | Keys: Super, Candidate, Primary, Alternate, Composite | 🔴 | ✅ Ready |
| 07 | Foreign Keys and Integrity Constraints | 🔴 | 🚧 Draft (not yet tested) |
| | **Module 3: SQL Essentials** | | |
| 08 | SQL DDL: CREATE, ALTER, DROP, TRUNCATE | 🔴 | 🚧 Draft (not yet tested) |
| 09 | SELECT, WHERE, ORDER BY, DISTINCT, LIKE, IN, BETWEEN | 🔴 | ✅ Ready |
| 10 | NULL Values and Three-Valued Logic | 🟡 | 🚧 Draft (not yet tested) |
| 11 | Aggregates, GROUP BY and HAVING | 🔴 | 🚧 Draft (not yet tested) |
| 12 | INSERT, UPDATE, DELETE | 🔴 | ⬜ |
| | **Module 4: Joins and Subqueries** | | |
| 13 | Joins: INNER, LEFT, RIGHT, FULL OUTER | 🔴 | ⬜ |
| 14 | Self, Cross and Natural Joins, and Set Operations | 🟡 | ⬜ |
| 15 | Subqueries: Nested, Correlated, EXISTS, ANY, ALL | 🔴 | ⬜ |
| 16 | Classic SQL Interview Queries | 🔴 | ⬜ |
| | **Module 5: Advanced SQL** | | |
| 17 | Views and Materialized Views | 🟡 | ⬜ |
| 18 | Window Functions: ROW_NUMBER, RANK, DENSE_RANK | 🟡 | ⬜ |
| 19 | Stored Procedures, Functions and Triggers | 🔴 | ⬜ |
| 20 | SQL in Applications: GRANT, Prepared Statements, SQL Injection | 🟡 | ⬜ |
| | **Module 6: ER Modelling** | | |
| 21 | ER Model: Entities, Attributes, Relationships | 🔴 | ⬜ |
| 22 | Cardinality, Participation and Weak Entities | 🔴 | ⬜ |
| 23 | Extended ER: Generalization, Specialization, Aggregation | 🟡 | ⬜ |
| 24 | ER Diagram to Tables | 🎯 | ⬜ |
| | **Module 7: Normalization** | | |
| 25 | Redundancy and Anomalies: Why Normalize? | 🔴 | ⬜ |
| 26 | Functional Dependencies, Closure and Finding Keys | 🔴 | ⬜ |
| 27 | 1NF and 2NF | 🔴 | ⬜ |
| 28 | 3NF and BCNF | 🔴 | ⬜ |
| 29 | Lossless Join, Dependency Preservation, Minimal Cover | 🎯 | ⬜ |
| 30 | 4NF, 5NF (in brief) and Denormalization | 🟢 | ⬜ |
| | **Module 8: Relational Algebra and Calculus** | | |
| 31 | Relational Algebra | 🎯 | ⬜ |
| 32 | Tuple and Domain Relational Calculus | 🎯 | ⬜ |
| | **Module 9: Storage and Indexing** | | |
| 33 | How Data Is Stored: Blocks, Records, File Organization | 🎯 | ⬜ |
| 34 | Indexing: Clustered vs Non-Clustered, Dense vs Sparse | 🔴 | ⬜ |
| 35 | B-Trees and B+ Trees | 🔴 | ⬜ |
| 36 | Hashing, Composite Indexes and EXPLAIN | 🟡 | ⬜ |
| | **Module 10: Transactions** | | |
| 37 | Transactions and ACID Properties | 🔴 | ⬜ |
| 38 | Schedules and Serializability | 🎯 | ⬜ |
| 39 | Recoverable, Cascadeless and Strict Schedules | 🎯 | ⬜ |
| 40 | Isolation Levels and Read Anomalies | 🟡 | ⬜ |
| | **Module 11: Concurrency Control and Recovery** | | |
| 41 | Locks, Two-Phase Locking and Deadlocks | 🔴 | ⬜ |
| 42 | Timestamp Ordering, Thomas Write Rule and MVCC | 🎯 | ⬜ |
| 43 | Recovery: Logs, Checkpoints, Shadow Paging | 🟡 | ⬜ |
| | **Module 12: Beyond One Database** | | |
| 44 | NoSQL Databases and SQL vs NoSQL | 🟡 | ⬜ |
| 45 | Replication, Sharding and the CAP Theorem | 🟡 | ⬜ |
| 46 | Data Warehousing, OLAP vs OLTP and Big Data | 🎯 | ⬜ |
| 47 | Final Revision: Top DBMS Interview Q&A | 🔴 | ⬜ |

**Left out on purpose (one line at most):** disk/RAID internals, buffer manager, column-store internals, join-algorithm cost formulas, optimizer internals, ARIES, distributed consensus, MapReduce details, blockchain/spatial/temporal databases, recursive queries, ROLLUP/CUBE, data-mining algorithms.
