# R5 — DBMS course: curriculum order and coverage, practical skills, free resources, sample database

Research date: 2026-12-29. Learner: 2026 B.Tech CSE fresher, starting again as a beginner. Main goal: service-company interviews (TCS, Infosys, Wipro, Accenture, Cognizant, Capgemini, HCL, IBM, Deloitte, Tech Mahindra). Also wanted: skills for a junior developer job. Secondary goals: GATE and bank IT exams.

**How to read this file**
- **Verified**: I opened the page or file myself, and the text quoted or summarised here comes from it.
- **Snippet-only**: the information comes only from a web-search result snippet or summary. I could not open the page (it returned 403 or 404, timed out, or I had no budget left). Treat it as unconfirmed.
- **Opinion**: my judgement. It is always labelled and kept apart from the facts.
- Effort: 34 WebFetch page opens (11 failed with 403, 404 or a timeout). I also made scripted `curl` checks (status code, title and file listing) of about 30 resource URLs, plus 10 web searches.

---

## 1. Curriculum order and coverage

### 1.1 Silberschatz, Korth & Sudarshan, *Database System Concepts*, 7th ed. (Verified)
Source: the book's TOC PDF, https://www.db-book.com/toc-dir/toc.pdf (linked from https://www.db-book.com/). The chapters and sections are listed below in the order the book uses.

- **Ch 1 Introduction**: 1.1 Database-System Applications; 1.2 Purpose of Database Systems; 1.3 View of Data; 1.4 Database Languages; 1.5 Database Design; 1.6 Database Engine; 1.7 Database and Application Architecture; 1.8 Database Users and Administrators; 1.9 History.
- **Part One: Relational Languages**
  - **Ch 2 Introduction to the Relational Model**: Structure of Relational Databases; Database Schema; Keys; Schema Diagrams; Relational Query Languages; The Relational Algebra.
  - **Ch 3 Introduction to SQL**: Overview; SQL Data Definition; Basic Structure of SQL Queries; Additional Basic Operations; Set Operations; Null Values; Aggregate Functions; Nested Subqueries; Modification of the Database.
  - **Ch 4 Intermediate SQL**: Join Expressions; Views; Transactions; Integrity Constraints; SQL Data Types and Schemas; Index Definition in SQL; Authorization.
  - **Ch 5 Advanced SQL**: Accessing SQL from a Programming Language; Functions and Procedures; Triggers; Recursive Queries; Advanced Aggregation Features.
- **Part Two: Database Design**
  - **Ch 6 Database Design Using the E-R Model**: Overview of the Design Process; The E-R Model; Complex Attributes; Mapping Cardinalities; Primary Key; Removing Redundant Attributes; Reducing E-R Diagrams to Relational Schemas; Extended E-R Features; E-R Design Issues; Alternative Notations; Other Aspects.
  - **Ch 7 Relational Database Design**: Features of Good Relational Designs; Decomposition Using Functional Dependencies; Normal Forms; Functional-Dependency Theory; Algorithms for Decomposition; Decomposition Using Multivalued Dependencies; More Normal Forms; Atomic Domains and 1NF; Database-Design Process; Modeling Temporal Data.
- **Part Three: Application Design and Development**
  - **Ch 8 Complex Data Types**: Semi-structured, Object Orientation, Textual, Spatial.
  - **Ch 9 Application Development**: Application Programs and UIs; Web Fundamentals; Servlets; Alternative Server-Side Frameworks; Client-Side Code and Web Services; Application Architectures; Application Performance; Application Security; Encryption.
- **Part Four: Big Data Analytics**
  - **Ch 10 Big Data**: Storage Systems, MapReduce, Algebraic Operations, Streaming, Graph Databases.
  - **Ch 11 Data Analytics**: Data Warehousing, OLAP, Data Mining.
- **Part Five: Storage Management and Indexing**
  - **Ch 12 Physical Storage Systems**: Magnetic Disks, Flash, RAID, Disk-Block Access.
  - **Ch 13 Data Storage Structures**: File Organization; Organization of Records in Files; Data-Dictionary Storage; Database Buffer; Column-Oriented Storage; Main-Memory Databases.
  - **Ch 14 Indexing**: Basic Concepts; Ordered Indices; B+-Tree Index Files; B+-Tree Extensions; Hash Indices; Multiple-Key Access; Creation of Indices; Write-Optimized Index Structures; Bitmap Indices; Spatial/Temporal.
- **Part Six: Query Processing and Optimization**
  - **Ch 15 Query Processing**: Measures of Query Cost, Selection, Sorting, Join Operation, Other Operations, Evaluation of Expressions, In-Memory.
  - **Ch 16 Query Optimization**: Transformation of Relational Expressions; Estimating Statistics; Choice of Evaluation Plans; Materialized Views; Advanced Topics.
- **Part Seven: Transaction Management**
  - **Ch 17 Transactions**: Transaction Concept; Simple Transaction Model; Storage Structure; Atomicity and Durability; Transaction Isolation; Serializability; Isolation and Atomicity; Transaction Isolation Levels; Implementation of Isolation Levels; Transactions as SQL Statements.
  - **Ch 18 Concurrency Control**: Lock-Based Protocols; Deadlock Handling; Multiple Granularity; Insert/Delete/Predicate Reads; Timestamp-Based Protocols; Validation-Based Protocols; Multiversion Schemes; Snapshot Isolation; Weak Levels of Consistency in Practice; Advanced Topics.
  - **Ch 19 Recovery System**: Failure Classification; Storage; Recovery and Atomicity; Recovery Algorithm; Buffer Management; Loss of Non-Volatile Storage; High Availability Using Remote Backup; Early Lock Release; ARIES; Main-Memory Recovery.
- **Part Eight: Parallel and Distributed Databases**
  - **Ch 20 Architectures**: Centralized, Server, Parallel, Distributed, Cloud.
  - **Ch 21 Parallel/Distributed Storage**: Partitioning, Skew, Replication, Parallel Indexing, Distributed File Systems, Key-Value Stores.
  - **Ch 22 Parallel/Distributed Query Processing.**
  - **Ch 23 Parallel/Distributed Transaction Processing**: Commit Protocols, Distributed Concurrency Control, Replication, Weak Consistency, Coordinator Selection, Consensus.
- **Part Nine: Advanced Topics**
  - **Ch 24 Advanced Indexing**: Bloom Filter, LSM Tree, Bitmap, Spatial, Hash.
  - **Ch 25 Advanced Application Development**: Performance Tuning, Benchmarks, Standardization, Directory Systems.
  - **Ch 26 Blockchain Databases.**
- **Appendix A**: Detailed University Schema.
- **Online chapters 27–32**: Formal Relational Query Languages (this is where tuple and domain calculus sit); Advanced Relational Database Design; Object-Based Databases; XML; Information Retrieval; PostgreSQL.

Other things on the same site (Verified):
- **Slides** in PPTX and PDF for chapters 1–31 (chapter 32 is "Not yet"): https://www.db-book.com/slides-dir/index.html
- **Practice-exercise solutions**: https://www.db-book.com/Practice-Exercises/index-solu.html
- **In-browser SQL demo** (sql.js plus the university data): https://www.db-book.com/university-lab-dir/sqljs.html

### 1.2 Elmasri & Navathe, *Fundamentals of Database Systems*, 7th ed. (Verified, publisher page)
Source: https://pearson.com/en-us/subject-catalog/p/fundamentals-of-database-systems/P200000003546/9780133970777
- **Part 1 Introduction to Databases**: Ch 1 Databases and Database Users; Ch 2 Database System Concepts and Architecture.
- **Part 2 Conceptual Data Modeling and Database Design**: Ch 3 Data Modeling Using the ER Model; Ch 4 The Enhanced ER (EER) Model.
- **Part 3 The Relational Data Model and SQL**: Ch 5 The Relational Data Model and Relational Database Constraints; Ch 6 Basic SQL; Ch 7 More SQL: Complex Queries, Triggers, Views, and Schema Modification; Ch 8 Relational Algebra and Relational Calculus; Ch 9 Relational Database Design by ER- and EER-to-Relational Mapping.
- **Part 4 Database Programming Techniques**: Ch 10 Introduction to SQL Programming Techniques; Ch 11 Web Database Programming Using PHP.
- **Part 5 Object, Object-Relational, and XML**: Ch 12, Ch 13.
- **Part 6 Database Design Theory and Normalization**: Ch 14 Basics of Functional Dependencies and Normalization; Ch 15 Relational Database Design Algorithms and Further Dependencies.
- **Part 7 File Structures, Hashing, Indexing, and Physical Database Design**: Ch 16 Disk Storage, Basic File Structures, Hashing, and Modern Storage Architectures; Ch 17 Indexing Structures for Files and Physical Database Design.
- **Part 8 Query Processing and Optimization**: Ch 18, Ch 19.
- **Part 9 Transaction Processing, Concurrency Control, and Recovery**: Ch 20 Introduction to Transaction Processing Concepts and Theory; Ch 21 Concurrency Control Techniques; Ch 22 Database Recovery Techniques.
- **Part 10 Distributed Databases, NoSQL, Cloud, Big Data**: Ch 23 Distributed Database Concepts; Ch 24 NoSQL Databases and Big Data Storage Systems; Ch 25 MapReduce and Hadoop.
- **Part 11 Advanced Models**: Ch 26 Active, Temporal, Spatial, Multimedia, and Deductive Databases; Ch 27 Information Retrieval and Web Search; Ch 28 Data Mining; Ch 29 Data Warehousing and OLAP.
- **Part 12**: Ch 30 Database Security.
- **Appendices**: alternative ER notations, disk parameters, QBE, Hierarchical model, Network model.

**Fact: the two books order topics differently.** Elmasri teaches the ER/EER model before the relational model and SQL. Silberschatz teaches the relational model and SQL first and ER design after them.

### 1.3 NPTEL "Data Base Management System", IIT Kharagpur (course 106105175) (Verified)
Source: https://nptel.ac.in/courses/106105175. Instructors: Prof. Partha Pratim Das and Prof. Samiran Chattopadhyay. The course runs 8 weeks with 40 lectures. Its text is Silberschatz, Korth & Sudarshan, 6th ed.

| Week | Topics |
|---|---|
| W1 | Course Overview; Introduction to DBMS (2 lectures); Introduction to Relational Model (2 lectures) |
| W2 | Introduction to SQL (3 lectures); Intermediate SQL (2 lectures) |
| W3 | Advanced SQL; Formal Relational Query Languages; Entity-Relationship Model (3 lectures) |
| W4 | Relational Database Design (5 lectures) |
| W5 | Application Design and Development (3 lectures); Storage and File Structure (2 lectures) |
| W6 | Indexing and Hashing (5 lectures, the last one being "Index Design") |
| W7 | Transactions: Serializability (2 lectures), Recoverability; Concurrency Control (2 lectures) |
| W8 | Recovery (2 lectures); Query Processing and Optimization (2 lectures); Course Summarization |

The Swayam preview page (https://onlinecourses.nptel.ac.in/noc21_cs58/preview) only showed "Loading...". The archive URL https://archive.nptel.ac.in/noc/courses/noc21/SEM2/noc21-cs58 returned 404.

### 1.4 GATE 2027 CS syllabus, Databases section (Verified, official PDF)
Source: https://gate2027.iitm.ac.in/static/doc/GATE2027_Syllabus/CS_GATE2027_Syllabus.pdf (organising institute: IIT Madras). The section reads in full:
> "Section 9: Databases — ER‐model. Relational model: relational algebra, tuple calculus, SQL. Integrity constraints, normal forms. File organization, indexing (e.g., B and B+ trees). Transactions and concurrency control."

**Fact:** the GATE syllabus does not list query processing or optimization, recovery, NoSQL or distributed databases.

### 1.5 Indian university B.Tech syllabi (AKTU, VTU): official documents not opened
I tried to open these documents:
- AKTU: the swayamprabha.gov.in KCS-501 PDF (404); the AIMT college copy of the AKTU 3rd-year syllabus (404); inspirenignite (404).
- VTU: the moodle.sit.ac.in copy of BCS403 (403); two atme.edu.in copies (404); the student notes on GitHub Pages (404).

All of the following is **Snippet-only**:
- **VTU BCS403 Database Management Systems (2022 scheme)**:
  - Module 1: Introduction to databases, the database approach, data models, schemas and instances.
  - Module 2: Three-schema architecture, data independence, languages and interfaces, ER modelling and ER-to-relational mapping.
  - Module 3: Normalization using functional dependencies.
  - Module 4: Relational algebra, SQL and concurrency (the exact split is not confirmed).
  - Module 5: "Introduction to NOSQL Systems, The CAP Theorem, Document-Based NOSQL Systems and MongoDB, NOSQL Key-Value Stores, Column-Based or Wide Column NOSQL Systems, NOSQL Graph Databases and Neo4j".
  - Textbooks: Elmasri & Navathe 7th ed.; Ramakrishnan & Gehrke 3rd ed.
  - Snippet sources: moodle.sit.ac.in/blog/wp-content/uploads/2024/05/BCS403.pdf and the vtucircle.com BCS403 page.
- **AKTU DBMS (KCS501/BCS501)**:
  - Unit I: Overview; DB system vs file system; concept and architecture; data model, schema and instances; ER diagram notation; mapping constraints; keys (super, candidate, primary); generalization; aggregation; reducing ER diagrams to tables; extended ER model; higher-degree relationships.
  - Unit V: Concurrency Control Techniques, including time-stamping protocols, validation-based protocol, multiple granularity and multi-version.
  - The titles of Units II–IV are not confirmed.
  - One snippet names Majumdar & Bhattacharya (TMH) as the textbook.
  - Snippet sources: scribd.com/document/898119312/dbms, aktupro.vercel.app/subject/database-management-system and AKTU-oriented notes. These are third-party copies.
- **Gap:** I did not open a Mumbai University syllabus.

### 1.6 CMU 15-445/645 Intro to Database Systems ("systems" view)
- The course site https://15445.courses.cs.cmu.edu/fall2025/schedule.html and the fall2024 schedule both timed out (connection ETIMEDOUT) from WebFetch and from curl. **Not verified.**
- **Snippet-only** (from the course FAQ pages):
  - The Fall 2025 lectures are posted on the CMU-DB YouTube channel.
  - The Spring 2026 recordings are for CMU students only. Non-CMU students are told to watch Fall 2025 on YouTube.
- Secondary source (Verified): a student notes repo that follows the Fall 2022 offering, https://github.com/yarkhinephyo/15-445-database-systems-notes. Its topic order is: Relational Algebra; SQL; Database Storage; Storage Models and Compression; Memory Management; Hash Tables; Tree Indexes; Index Concurrency Control; Sorting & Aggregations; Join; Query Execution; Query Optimization; Concurrency Control; Two-phase Locking; Timestamp Control; MVCC; Database Logging; Database Recovery; Distributed Databases; Distributed OLTP; Distributed OLAP; Embedded Database Logic.
- **Opinion:** These topics go beyond a fresher's needs: page and storage layout, compression, buffer-pool management, index concurrency control (latching), implementing join and sort algorithms, query execution models, optimizer internals, ARIES-level logging and recovery, and distributed OLTP/OLAP. Within scope are relational algebra, SQL, the idea of B+ tree and hash indexes, 2PL, MVCC as a concept, and logging and recovery as concepts.

### 1.7 Merged topic list, ordered from basics to advanced

**Source codes used in the "Found in" column (these are facts):**
- SKS: Silberschatz 7e chapter.section
- EN: Elmasri & Navathe 7e chapter
- NP: NPTEL week
- GATE: GATE 2027 syllabus
- CMU: CMU 15-445 notes (secondary)
- VTU*, AKTU*: snippet-only

**Tag codes (Opinion):**
- **CORE**: asked in service-company interviews
- **GATE**: needed mainly for the exam
- **PRAC**: practical developer skill
- **SKIP**: too advanced for this course, or mention in one line only

| # | Topic | Found in (fact) | Tag (opinion) | Reason (opinion) |
|---|---|---|---|---|
| **A. Foundations** | | | | |
| 1 | What a DB/DBMS is; file system vs DBMS; applications | SKS 1.1–1.2; EN 1; NP W1; AKTU* U1; VTU* M1 | CORE | A standard opening question; it gives the motivation for everything after it. |
| 2 | Data abstraction levels, schema vs instance, three-schema architecture, data independence | SKS 1.3; EN 2; VTU* M1–M2; AKTU* U1 | CORE | A classic theory question. |
| 3 | Data models (relational, ER, semi-structured; hierarchical and network only by name) | SKS 1.3; EN 2, App D–E | CORE (brief) | Cover in one paragraph; do not teach the old models in depth. |
| 4 | DB languages: DDL, DML, DCL, TCL | SKS 1.4; EN 2 | CORE | A very common "classify these commands" question. |
| 5 | DBMS architecture (engine parts, 1/2/3-tier), users, DBA | SKS 1.6–1.8; EN 2 | CORE (light) | The 2-tier vs 3-tier question gets asked. |
| **B. Relational model** | | | | |
| 6 | Relation, tuple, attribute, domain, degree, cardinality | SKS 2.1–2.2; EN 5; NP W1 | CORE | Basic vocabulary. |
| 7 | Keys: super, candidate, primary, alternate, foreign, composite | SKS 2.3; EN 5; AKTU* U1 | CORE + GATE | Asked in almost every DBMS interview. |
| 8 | Integrity constraints (domain, entity, referential; NOT NULL, UNIQUE, CHECK, DEFAULT; ON DELETE CASCADE/SET NULL) | SKS 4.4; EN 5; GATE | CORE + PRAC | Needed for both interviews and real schema work. |
| 9 | Relational algebra (σ, π, ∪, −, ×, ρ, joins, division) | SKS 2.6; EN 8; NP W3; GATE; CMU | CORE (basic operators) / GATE (division, long expressions) | Interviews touch it lightly; GATE asks output-of-expression questions. |
| 10 | Tuple (and domain) relational calculus | SKS ch 27 (online); EN 8; GATE ("tuple calculus") | GATE | Rarely asked in service-company interviews. |
| **C. SQL (the main hands-on block)** | | | | |
| 11 | DDL: CREATE/ALTER/DROP/TRUNCATE; data types | SKS 3.2, 4.5 | CORE + PRAC | DELETE vs TRUNCATE vs DROP is a stock question. |
| 12 | SELECT basics: WHERE, ORDER BY, DISTINCT, LIKE, IN, BETWEEN, aliases | SKS 3.3–3.4 | CORE + PRAC | — |
| 13 | NULLs and three-valued logic | SKS 3.6 | CORE + PRAC | A common source of bugs and trick questions. |
| 14 | Aggregates, GROUP BY, HAVING (and WHERE vs HAVING) | SKS 3.7 | CORE + PRAC | A stock question. |
| 15 | Set operations UNION / UNION ALL / INTERSECT / EXCEPT | SKS 3.5 | CORE + PRAC | — |
| 16 | Subqueries: nested, correlated, IN/EXISTS/ANY/ALL, scalar, FROM-clause, WITH (CTE) | SKS 3.8 | CORE + PRAC | Covers "second or Nth highest salary" style questions. |
| 17 | DML: INSERT/UPDATE/DELETE | SKS 3.9 | CORE + PRAC | — |
| 18 | Joins: inner, natural, left/right/full outer, self, cross | SKS 4.1; SQLZoo 6, 7, 9 | CORE + PRAC | Asked in nearly every interview. |
| 19 | Views (and a one-line mention of materialized views) | SKS 4.2, 16.5; EN 7 | CORE + PRAC | — |
| 20 | Transactions in SQL: BEGIN/COMMIT/ROLLBACK/SAVEPOINT | SKS 4.3, 17.10 | CORE + PRAC | — |
| 21 | CREATE INDEX (usage level) | SKS 4.6, 14.7 | CORE + PRAC | Connects to EXPLAIN (section 2). |
| 22 | Authorization: GRANT/REVOKE, roles | SKS 4.7 | CORE (DCL definitions) | — |
| 23 | SQL from code: JDBC/ODBC, prepared statements, SQL injection | SKS 5.1, 9.8; EN 10 | PRAC | Job-relevant, and SQL injection gets asked. |
| 24 | Functions and stored procedures | SKS 5.2; job snippets (section 2) | CORE (what and why) + PRAC (read and write simple ones) | Job postings name it (snippet). |
| 25 | Triggers | SKS 5.3; EN 7; job snippets | CORE + PRAC (awareness) | — |
| 26 | Window functions (ROW_NUMBER, RANK, DENSE_RANK, LAG/LEAD, PARTITION BY) | SKS 5.5; SQLZoo "9- Window function" | PRAC + CORE | Common in SQL rounds and in LeetCode SQL problems (third-party snippets). |
| 27 | Recursive queries; ROLLUP/CUBE/OLAP aggregation | SKS 5.4, 5.5 | SKIP (one example at most) | — |
| **D. Database design** | | | | |
| 28 | ER model: entities, attribute types, relationship sets, degree, cardinality (1:1, 1:N, M:N), participation, weak entities | SKS 6.2–6.5; EN 3; NP W3; GATE; AKTU* U1; VTU* M2 | CORE + GATE | — |
| 29 | Extended ER: specialization, generalization, aggregation | SKS 6.8; EN 4; AKTU* U1 | CORE (definitions) + GATE | — |
| 30 | ER-to-tables mapping (including "minimum number of tables") | SKS 6.7; EN 9 | GATE + CORE | — |
| 31 | Redundancy and anomalies (insert/update/delete) | SKS 7.1; EN 14 | CORE | The "why normalize" question. |
| 32 | Functional dependencies, Armstrong's axioms, attribute closure, finding candidate keys, canonical cover | SKS 7.2–7.4; EN 14–15; NP W4; VTU* M3 | GATE (algorithms) + CORE (FD definition, closure) | — |
| 33 | Normal forms 1NF, 2NF, 3NF, BCNF | SKS 7.3; EN 14; GATE | CORE + GATE | Asked in nearly every interview. |
| 34 | Decomposition: lossless join, dependency preservation | SKS 7.2, 7.5 | GATE (+ CORE definitions) | — |
| 35 | MVD/4NF, JD/5NF | SKS 7.6–7.7; EN 15 | GATE (4NF definition) / SKIP for 5NF depth | — |
| 36 | Denormalization (why and when) | **Not a TOC heading in any source I opened** | CORE (one lesson section) | A common interview follow-up question. This is an unverified judgement, so mark it as opinion in the course. |
| **E. Storage and indexing** | | | | |
| 37 | Disks, RAID, flash | SKS 12; EN 16 | SKIP (one line) | Not in the GATE DB syllabus; RAID belongs more to OS/COA. |
| 38 | File organization (heap, sequential, hashed); records and blocks; blocking factor | SKS 13.2–13.3; EN 16; GATE | GATE | Numerical questions. |
| 39 | Buffer manager, column stores, main-memory DBs | SKS 13.5–13.7; CMU | SKIP (one line: row store vs column store) | — |
| 40 | Index types: primary/clustering/secondary, dense/sparse, multilevel | SKS 14.1–14.2; EN 17; NP W6; GATE | CORE (concept) + GATE (numericals) | Clustered vs non-clustered is a stock interview question. |
| 41 | B-tree and B+ tree: structure, order, insert/delete, height/order numericals | SKS 14.3–14.4; EN 17; NP W6; GATE "(e.g., B and B+ trees)"; CMU | CORE ("why B+ tree") + GATE | Has a strong visual (USFCA). |
| 42 | Hashing / hash indices (static, extendible) | SKS 14.5, 24.5; NP W6; CMU | GATE (light) + CORE (hash vs B+ tree) | — |
| 43 | Bitmap, LSM, Bloom filter, spatial indices | SKS 14.8–14.10, 24 | SKIP | — |
| **F. Query processing** | | | | |
| 44 | Query processing steps; cost; join algorithms (nested-loop, sort-merge, hash) | SKS 15; EN 18; NP W8; CMU | SKIP (concept only) | Not in the GATE syllabus (fact); seldom asked of freshers (opinion). |
| 45 | Query optimization (equivalence rules, cost-based plans) and reading EXPLAIN | SKS 16; EN 19; NP W8 | PRAC (EXPLAIN) / SKIP (theory) | — |
| **G. Transactions, concurrency, recovery** | | | | |
| 46 | Transaction concept, ACID, transaction states | SKS 17.1–17.4; EN 20; NP W7; GATE | CORE + GATE | ACID is one of the most asked topics. |
| 47 | Schedules; conflict and view serializability; precedence graph | SKS 17.5–17.6; EN 20; NP W7 | GATE + CORE (definition) | — |
| 48 | Recoverable, cascadeless and strict schedules | SKS 17.7; NP W7 | GATE | — |
| 49 | Isolation levels and anomalies (dirty read, non-repeatable read, phantom) | SKS 17.8–17.9; PostgreSQL and MySQL docs (section 2) | CORE + PRAC | — |
| 50 | Locking: S/X locks, 2PL (basic, strict, rigorous), lock compatibility | SKS 18.1; EN 21; NP W7; CMU | CORE + GATE | — |
| 51 | Deadlocks in DBs: wait-die, wound-wait, detection | SKS 18.2 | GATE + CORE | — |
| 52 | Timestamp ordering, Thomas write rule | SKS 18.5; AKTU* U5; CMU | GATE | — |
| 53 | Validation-based, multiple granularity, MVCC, snapshot isolation | SKS 18.3, 18.6–18.8; AKTU* U5; CMU | GATE (light) / CORE (MVCC in one line) | — |
| 54 | Recovery: failure types, log-based recovery (deferred/immediate), checkpoints, shadow paging; ARIES | SKS 19; EN 22; NP W8; CMU | GATE (log and checkpoints) / SKIP (ARIES) | Not in the GATE 2027 syllabus text (fact), though other syllabi include it. |
| 55 | Backup and high availability (remote backup, replication) | SKS 19.7, 21.4 | PRAC (awareness) | — |
| **H. Beyond the single relational DB** | | | | |
| 56 | Centralized, client-server, parallel and distributed architectures | SKS 20; EN 23 | CORE (one-liners) | — |
| 57 | Partitioning/sharding, replication, 2PC, CAP | SKS 21–23; EN 23–24; VTU* M5 | CORE (one-liners) / SKIP (consensus) | — |
| 58 | NoSQL types (key-value, document/MongoDB, wide-column, graph/Neo4j); SQL vs NoSQL | SKS 10.2, 10.6; EN 24; VTU* M5 | CORE + PRAC (awareness) | "SQL vs NoSQL" is a common interview question. |
| 59 | Big data, MapReduce | SKS 10; EN 25 | SKIP | — |
| 60 | Data warehousing, OLAP vs OLTP, data mining | SKS 11; EN 28–29 | CORE (OLTP vs OLAP one-liner) / SKIP for the rest | — |
| 61 | Semi-structured data (JSON/XML), object-relational | SKS 8; EN 12–13 | PRAC (JSON-column awareness) / SKIP | — |
| 62 | App development: architectures, ORMs, app security, encryption | SKS 9; EN 10–11 | PRAC | — |
| 63 | Blockchain DBs, IR, spatial and temporal data, benchmarks | SKS 24–26, 31; EN 26–27 | SKIP | — |

**Bank IT exams:** I did not research the IBPS SO IT or other bank syllabi here, so the list carries no tag for them.

---

## 2. Practical skills expected of a junior developer

### 2.1 What entry-level job postings ask for (Snippet-only, from search results; I opened no posting)
Search query: "junior SQL developer job description requirements joins subqueries indexes stored procedures query optimization fresher". Result URLs included https://in.indeed.com/q-sql-developer-fresher-jobs.html, https://in.indeed.com/SQL-Developer-Support-jobs-in-Pune,-Maharashtra, https://www.foundit.in/job/sql-developer-fresher-gravitix-tech-hyderabad-secunderabad-telangana-56163490 and https://careers-page.com/gigafactor-solutions/job/LR3R67X6. What the snippets said:
- A Pune posting expects "queries, joins, functions, triggers, indexes, views, and stored procedures".
- Another posting wants "a solid foundation in T-SQL (queries, joins, stored procedures, indexing, etc.)".
- Another asks for "basic to intermediate SQL (joins, subqueries, aggregates, indexing fundamentals)".
- Fresher roles ask for "basic knowledge of performance tuning and query optimization" and for tuning queries and indexes.
- One "Junior SQL Developer" posting required a minimum of 3 years of SQL and PL/SQL. Job titles are not a reliable guide to the required level.
- roadmap.sh/sql opened, but its topic tree is rendered by JavaScript, so I could not read it. Its GitHub content folder returned 404. **Not verified.**

### 2.2 Facts from the official docs that lessons can cite (Verified)
- **PostgreSQL isolation levels.** Source: https://www.postgresql.org/docs/current/transaction-iso.html. The page title is "PostgreSQL 19 - 13.2. Transaction Isolation".
  - Table 13.1 shows which anomalies can happen at each level:

    | Level | Dirty read | Non-repeatable read | Phantom read | Serialization anomaly |
    |---|---|---|---|---|
    | Read uncommitted | Allowed, but not in PG | Possible | Possible | Possible |
    | Read committed | Not possible | Possible | Possible | Possible |
    | Repeatable read | Not possible | Not possible | Allowed, but not in PG | Possible |
    | Serializable | Not possible | Not possible | Not possible | Not possible |

  - Quote: "Read Committed is the default isolation level in PostgreSQL."
  - Quote: "PostgreSQL's Read Uncommitted mode behaves like Read Committed."
  - The page also gives exact definitions of the four phenomena. Lessons can quote them.
- **MySQL InnoDB isolation levels.** Source: https://dev.mysql.com/doc/refman/8.4/en/innodb-transaction-isolation-levels.html (MySQL 8.4 Reference Manual, 17.7.2.1).
  - InnoDB offers all four SQL:1992 levels.
  - Quote: "The default isolation level for InnoDB is REPEATABLE READ."
  - On REPEATABLE READ: "Consistent reads within the same transaction read the snapshot established by the first read."
  - On READ COMMITTED: "Each consistent read, even within the same transaction, sets and reads its own fresh snapshot."
  - **Fact worth teaching:** PostgreSQL defaults to Read Committed and MySQL/InnoDB defaults to Repeatable Read.
- **EXPLAIN.** Source: https://www.postgresql.org/docs/current/using-explain.html, section 14.1.
  - Quote: "PostgreSQL devises a query plan for each query it receives... You can use the EXPLAIN command to see what query plan the planner creates for any query."
  - On EXPLAIN ANALYZE: "EXPLAIN actually executes the query, and then displays the true row counts and true run time..."
  - The page also warns that because EXPLAIN ANALYZE runs the query, "any side-effects will happen as usual".
- **Not verified with official docs in this research:** ORM documentation, backup tools (pg_dump, mysqldump), MongoDB docs. Another researcher should verify these before any lesson states facts about them.

### 2.3 Practical skill checklist for the course (Opinion, based on 2.1, 2.2 and the textbook TOCs)
1. Write correct SELECT queries with joins (all types), GROUP BY/HAVING, subqueries (including correlated and EXISTS) and CTEs.
2. Use window function basics (ROW_NUMBER, RANK, DENSE_RANK, PARTITION BY) for "top-N per group" and "Nth highest" problems.
3. Design a small schema: ER, then tables, then normalise to 3NF/BCNF, with PK/FK/UNIQUE/CHECK/NOT NULL and ON DELETE behaviour.
4. Write DDL and DML safely: ALTER, TRUNCATE vs DELETE, and transactions with COMMIT/ROLLBACK.
5. Create an index and explain when it helps. Run EXPLAIN and spot a full scan vs an index scan.
6. Explain the isolation levels and anomalies, and name the PostgreSQL and MySQL defaults.
7. Use views. Read and write a simple stored procedure, function and trigger. Know where business logic should live.
8. Use parameterised queries in application code, and know what SQL injection is.
9. Know what an ORM is and what N+1 queries are (verify the facts before teaching).
10. Know that backups and replicas exist (awareness only).
11. NoSQL basics: the four kinds, when to choose each, and CAP in one paragraph.

---

## 3. Free resources (each URL checked on 2026-12-29)

| Resource | URL | Check | What it shows |
|---|---|---|---|
| USFCA B+ Tree visualizer | https://www.cs.usfca.edu/~galles/visualization/BPlusTree.html | HTTP 200; title "B+ Tree Visualization" | Animated B+ tree with Insert, Delete, Find, Print and Clear buttons and a "Max. Degree" selector (control labels read from its JS file). |
| USFCA B-Tree visualizer | https://www.cs.usfca.edu/~galles/visualization/BTree.html | HTTP 200 | Same tool for B-trees. |
| USFCA index page | https://www.cs.usfca.edu/~galles/visualization/Algorithms.html | HTTP 200 | Lists B Trees, B+ Trees, open/closed hash tables and other visualizations. |
| SQLBolt | https://sqlbolt.com/ | HTTP 200 | "Interactive lessons and exercises to help you learn SQL". Lessons 1–18: SELECT, constraints, filtering and sorting, JOINs, OUTER JOINs, NULLs, expressions, aggregates (2 parts), order of execution, INSERT/UPDATE/DELETE, CREATE/ALTER/DROP TABLE. |
| SQLZoo | https://www.sqlzoo.net/wiki/SQL_Tutorial | HTTP 200 | Tutorials: SELECT basics, SELECT from World/Nobel, SELECT within SELECT, SUM and COUNT, JOIN, More JOIN, Using Null, Window function, Self join, quizzes, DDL, transactions. |
| LeetCode "SQL 50" study plan | https://leetcode.com/studyplan/top-sql-50/ | **403 to automated fetches (not verified)** | Snippet-only (third-party repos and blogs): sections Select (5), Basic Joins (9), Basic Aggregate Functions (8), Sorting and Grouping (7), Advanced Select and Joins, Subqueries, Advanced String Functions / Regex / Clause. |
| HackerRank SQL | https://www.hackerrank.com/domains/sql | HTTP 200; title "Solve SQL \| HackerRank" | SQL practice problems (the site's sub-topics were not read). |
| DB Fiddle | https://www.db-fiddle.com/ | HTTP 200; title "DB Fiddle - SQL Database Playground" | "An online SQL database playground for testing, debugging and sharing SQL snippets." The engine list was not read. |
| SQL Fiddle | https://sqlfiddle.com/ | HTTP 200 | Its meta description says it supports "SQL Server, MySQL, MariaDB, PostgreSQL, and SQLite" and has AI features. |
| PostgreSQL tutorial (official) | https://www.postgresql.org/docs/current/tutorial.html | HTTP 200; title "PostgreSQL: Documentation: 19: Part I. Tutorial" | The official beginner tutorial. |
| MySQL tutorial (official) | https://dev.mysql.com/doc/refman/8.4/en/tutorial.html | curl got 403 (bot block); other dev.mysql.com pages opened fine with WebFetch | Status unconfirmed; probably fine in a browser (opinion). |
| db-book.com slides | https://www.db-book.com/slides-dir/index.html | Verified | PPTX and PDF per chapter. Quote: "copyright Silberschatz, Korth, Sudarshan, 2019", "authorized for personal use, and for use in conjunction with a course"; instructors may modify the slides if they acknowledge the source. **We should link to the slides, not copy them** (opinion). |
| db-book in-browser SQL | https://www.db-book.com/university-lab-dir/sqljs.html | HTTP 200 | sql.js demo preloaded with the university schema and sample data. It loads a local `sqljs-libs/sql.js` and shows no version number. |
| CMU Database Group (YouTube) | https://www.youtube.com/@CMUDatabaseGroup | HTTP 200; title "CMU Database Group - YouTube" | The channel itself. Per the course FAQ (snippet-only), the Fall 2025 15-445 lectures are posted here. I did not get the exact playlist URL. |
| CMU 15-445 site | https://15445.courses.cs.cmu.edu/fall2025/schedule.html | **Timed out (not verified)** | — |
| NPTEL DBMS (IIT KGP) | https://nptel.ac.in/courses/106105175 | Verified | 40 free lecture videos (see 1.3). |

### 3.1 sql.js, for an in-browser SQL playground (Verified)
- **What it is:** repo https://github.com/sql-js/sql.js, described as "A javascript library to run SQLite on the web." Site: https://sql.js.org/. Online GUI demo: https://sql.js.org/examples/GUI/.
- **Licence:** MIT. The LICENSE file begins "MIT license … Copyright (c) 2017 sql.js authors". The README says SQLite itself is public domain.
- **Latest version:** 1.17.0, published to npm on 2026-11-19T09:02:15Z (npm registry `dist-tags.latest`). jsDelivr and cdnjs both report 1.17.0 as latest.
- **Verified CDN URLs** (each returned HTTP 200; both CDNs served identical sizes):
  - jsDelivr:
    - `https://cdn.jsdelivr.net/npm/sql.js@1.17.0/dist/sql-wasm.js` (application/javascript, 63,692 bytes)
    - `https://cdn.jsdelivr.net/npm/sql.js@1.17.0/dist/sql-wasm.wasm` (application/wasm, 688,280 bytes)
  - cdnjs:
    - `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.17.0/sql-wasm.js` (63,692 bytes)
    - `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.17.0/sql-wasm.wasm` (688,280 bytes)
  - The jsDelivr `dist/` listing also has `sql-wasm-inline.js` (958.11 KB). The README says this single-file build needs no `.wasm` file and no `locateFile`. It also has `sql-wasm-browser.js`, `worker.sql-wasm.js` and others.
- **Loading pattern from the README:**
  ```js
  const SQL = await initSqlJs({ locateFile: file => `https://sql.js.org/dist/${file}` });
  ```
  For our page we would point `locateFile` at the pinned CDN path instead, `https://cdn.jsdelivr.net/npm/sql.js@1.17.0/dist/${file}` (opinion: pin the exact version).
- **Bundled SQLite version:** not confirmed. The string "3.54.1" appears in the 1.17.0 wasm binary. Confirm with `SELECT sqlite_version();` before stating it anywhere.
- **SQLite facts that limit a SQLite-based playground** (Verified on sqlite.org):
  - RIGHT and FULL OUTER JOIN were added in SQLite 3.39.0 (https://www.sqlite.org/releaselog/3_39_0.html).
  - Window functions were added in 3.25.0 (https://www.sqlite.org/releaselog/3_25_0.html).
  - "Foreign key constraints are disabled by default … must be enabled separately for each database connection" (https://www.sqlite.org/foreignkeys.html). The playground must run `PRAGMA foreign_keys = ON;`.
  - From https://www.sqlite.org/omitted.html:
    - Only RENAME TABLE, ADD COLUMN, RENAME COLUMN and DROP COLUMN forms of ALTER TABLE.
    - No FOR EACH STATEMENT triggers (FOR EACH ROW is supported).
    - Views are read-only.
    - No GRANT/REVOKE.
  - The statement list at https://www.sqlite.org/lang.html has no CREATE PROCEDURE. The word "procedure" does not appear on that page.
  - SQLite uses dynamic typing (https://www.sqlite.org/datatype3.html).
- **Consequence (opinion):** stored procedures, GRANT/REVOKE and multi-session isolation-level demos cannot run in the sql.js playground. Teach those with MySQL/PostgreSQL syntax as read-only code, or link to DB Fiddle.

---

## 4. Sample databases

| Schema | URL | Licence (fact) | Contents (fact) |
|---|---|---|---|
| **University** (Silberschatz) | https://www.db-book.com/university-lab-dir/sample_tables-dir/index.html (files: `DDL.sql`, `DDL+drop.sql`, `smallRelations/smallRelationsInsertFile.sql`, `largeRelations/largeRelationsInsertFile.sql`) | **No licence or terms statement** on the page or in DDL.sql. The slides page carries a copyright notice for slides and figures only. | 11 tables (from DDL.sql): classroom, department, course, instructor, section, teaches, student, takes, advisor, time_slot, prereq. Uses PK/FK with ON DELETE CASCADE/SET NULL and CHECK constraints (budget > 0, salary > 29000, semester in Fall/Winter/Spring/Summer, and others). The small dataset matches Appendix A of the book. |
| **Chinook** | https://github.com/lerocha/chinook-database ; SQLite files at https://github.com/lerocha/chinook-database/releases/download/v1.4.5/Chinook_Sqlite.sql and `.sqlite` (1,067,008 bytes) | LICENSE.md: "Copyright (c) 2008-2024 Luis Rocha", followed by the standard MIT permission text. | Digital media store: artists, albums, tracks, invoices, customers. 11 tables: Album, Artist, Customer, Employee, Genre, Invoice, InvoiceLine, MediaType, Playlist, PlaylistTrack, Track. Scripts for SQL Server, Oracle, MySQL, PostgreSQL, SQLite and DB2. Latest release v1.4.5 (2024-02-12). |
| **Sakila** | https://dev.mysql.com/doc/sakila/en/sakila-license.html | "The contents of the sakila-schema.sql and sakila-data.sql files are licensed under the New BSD license." Other materials, including the documentation, are not openly licensed. | Snippet-only (official history and intro pages): a DVD rental store, designed to show MySQL features such as views, stored procedures and triggers. |
| **Northwind** | https://github.com/microsoft/sql-server-samples/tree/master/samples/databases/northwind-pubs (HTTP 200) | The repo's license.txt says "MIT License." (Microsoft Corporation). | Script contents not read. Probably SQL Server T-SQL (unverified). |

**Which fits a beginner best (Opinion):**
- The **University** schema fits best for teaching. A student understands the domain at once. It is the schema used in Silberschatz and therefore in NPTEL's examples. It is small (11 tables). Its constraints show keys, FKs and CASCADE well. It even has a self-referencing M:N table (`prereq`) for self-join practice.
  - **But no licence is stated.** To keep the public GitHub repo clean, either (a) write our own small college schema with original data, modelled on the same idea (department, student, instructor, course, enrollment/takes, prereq), or (b) link to db-book.com and load its files at runtime instead of copying them. Option (a) is safer.
- **Chinook** is the best clearly licensed (MIT-style) dataset with a ready SQLite file, and it suits join, aggregate and window-function practice later in the course. It has more rows and a less intuitive domain, so use it as a second "practice" database.
- **Sakila** is MySQL-centric: its value lies in views, procedures and triggers, which SQLite cannot run. Northwind's scripts are SQL Server oriented (unverified). Neither is a first choice for a sql.js playground.

---

## 5. What this means for the course

**Facts (from sections 1–4):**
- Both major textbooks and NPTEL follow the same broad sequence: introduction → relational model and SQL / ER design → normalization → storage and indexing → query processing → transactions → concurrency → recovery → advanced/distributed. Elmasri and the VTU syllabus (snippet) put ER before SQL. Silberschatz and NPTEL put SQL first.
- GATE 2027 needs: ER model; relational algebra; tuple calculus; SQL; integrity constraints; normal forms; file organization; indexing (B/B+ trees); transactions and concurrency control. It does not list query optimization, recovery or NoSQL.
- VTU's 2022 scheme (snippet) gives a whole module to NoSQL (CAP, MongoDB, key-value, wide-column, Neo4j).
- Junior job postings (snippets) keep asking for joins, subqueries, aggregates, indexes, views, stored procedures, triggers and basic query tuning.
- sql.js 1.17.0 (MIT) runs SQLite in the browser from verified jsDelivr and cdnjs URLs. SQLite lacks stored procedures and GRANT/REVOKE, and has foreign keys off by default.

**Opinion: suggested module order** (start from basics, end complete, no overload):
1. **Introduction**: DBMS vs file system, abstraction levels and 3-schema architecture, data independence, DDL/DML/DCL/TCL, 2/3-tier.
2. **Relational model**: terms, keys, integrity constraints, and the basic operators of relational algebra.
3. **SQL I**: DDL, SELECT, WHERE, ORDER BY, NULLs, aggregates, GROUP BY/HAVING. Run in the sql.js playground from here on.
4. **SQL II**: joins (all types plus self join), set operations, subqueries (correlated, EXISTS), CTEs, DML.
5. **SQL III**: views, indexes, window functions, transactions in SQL, GRANT/REVOKE. Procedures, functions and triggers shown as MySQL/PostgreSQL code, not run (SQLite limit).
6. **ER modelling**: ER/EER, cardinality and participation, weak entities, ER-to-table mapping.
7. **Normalization**: anomalies, FDs, closure, candidate keys, 1NF–BCNF, lossless join and dependency preservation, 4NF in brief, denormalization.
8. **Storage and indexing**: file organization (GATE level), dense/sparse and clustered/non-clustered indexes, B/B+ trees (USFCA visual), hashing, EXPLAIN.
9. **Transactions**: ACID, states, schedules, conflict/view serializability, recoverable and cascadeless schedules, isolation levels (PostgreSQL and MySQL defaults).
10. **Concurrency control and recovery**: locks, 2PL variants, deadlock handling (wait-die, wound-wait), timestamp and Thomas write rule, MVCC in brief; log-based recovery and checkpoints.
11. **Beyond one database**: relational algebra and tuple calculus for GATE; query processing in one lesson; NoSQL types and SQL vs NoSQL; CAP; sharding and replication; OLTP vs OLAP; ORMs and SQL injection.
12. **Final revision and interview set.**

**Leave out or reduce to one line (Opinion):** RAID and disk details, buffer manager, column-store internals, join-algorithm cost formulas, optimizer internals, ARIES, distributed consensus, MapReduce, blockchain, spatial and temporal data, IR, XML, object databases, recursive queries, ROLLUP/CUBE.

**Open items for other researchers or the coordinator:**
- Confirm the official AKTU, VTU and Mumbai University syllabus PDFs.
- Get the exact CMU Fall 2025 YouTube playlist URL (the CMU site timed out).
- Confirm the LeetCode SQL 50 section list on the live page (it blocks automated fetches).
- Verify ORM and backup facts from official docs.
- Research bank IT exam (IBPS SO IT) DBMS coverage; it is not covered here.
- Confirm the SQLite version inside sql.js 1.17.0 with `SELECT sqlite_version();`.
