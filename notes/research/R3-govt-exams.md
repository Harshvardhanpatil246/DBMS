# R3: DBMS in government and bank IT exams, with previous-year questions (PYQs)

Researched 2026-12-29. About 40 page opens plus web searches.

**Labels used in this file**
- **OFFICIAL**: I read the text on the exam body's own site (ibps.in, ugcnetonline.in / NTA, isro.gov.in).
- **SNIPPET**: I saw the text only in a search-result summary and did not open the page. Treat it as unverified.
- **MEMORY-BASED**: a coaching site rebuilt the paper from what candidates remembered. It is not an official paper, and its answers are the coaching site's own.
- **GO**: GATE Overflow (gateoverflow.in), a community site. Its "Answer: X" label is set by the site or the community. None of the pages I opened named an official key.
- **Own working (unverified)**: my own answer, given only where the source shows no answer and the question is plain. It is not from any key.

---

## 1. Exam by exam: is DBMS tested?

### 1.1 IBPS SO: I.T. Officer (Scale I)

**Does it test DBMS? Yes.** This rests on the questions in memory-based papers (section 3). The official notification gives no topic list.

- **Source (OFFICIAL):** IBPS CRP SPL-XV detailed notification, dated 15.7.25: https://www.ibps.in/wp-content/uploads/Detailed-Notification-CRP-SPL-XV_15.7.25.pdf (I extracted the text from the PDF).
- **Prelims for IT Officer (OFFICIAL):** English Language (50 Q, 25 marks), Reasoning (50 Q, 50 marks) and Quantitative Aptitude (50 Q, 50 marks). Total 150 Q, 125 marks, 2 hours, 40 minutes per test. The text says: "Candidates have to qualify in each of the three tests by securing minimum cut-off marks to be decided by IBPS." The prelims have **no IT content**.
- **Mains (OFFICIAL):** "Professional Knowledge", 60 questions, 60 marks, English & Hindi, 45 minutes. One table covers Law, IT, AFO, HR and Marketing officers.
- **Negative marking (OFFICIAL):** "For each question for which a wrong answer has been given by the candidate one fourth or 0.25 of the marks assigned to that question will be deducted as penalty."
- **Syllabus wording (OFFICIAL):** none. A search of the notification text for "syllabus" finds nothing. No Professional Knowledge topic list is published there.
- **Question format seen in the memory-based papers:** single-answer MCQs with **5 options (a) to (e)**.
- **Pattern change (SNIPPET, unverified):** coaching sites (oliveboard.in "major changes in ibps so 2026 notification", among others) say that CRP SPL-XVI (the 2026 cycle) changed the structure. One claim is that Professional Knowledge moved into the prelims. I did not open the CRP SPL-XVI notification. Check it before relying on the 60 Q / 45 min mains pattern above.
- **Third-party topic lists (SNIPPET):** Adda247, Byju's and Practicemock list DBMS as a core PK subject. One gives "relational database concepts, SQL and PL/SQL, database normalization, and NoSQL databases".

### 1.2 SBI SO: Assistant Manager (System) and Deputy Manager (Systems)

**Does it test DBMS? Probably yes for Assistant Manager (System), but I could not read the official text.** Deputy Manager (Systems) had no written test in the 2024 cycle.

- **Official PDFs could not be opened.** Old sbi.co.in document links now redirect (301) to an error page on sbi.bank.in. I tried "Acquaint Yourself Booklet English SCO-29.pdf" and "1490183184927_Asst_Manager_Systems.pdf".
- **2024 cycle (SNIPPET):** the SBI careers page and Scroll give the advertisement as "CRPD/SCO/2024-25/15", Deputy Manager (Systems) & Assistant Manager (System), applications 14 Sep to 4 Oct 2024, 1,497 posts (784 of them Assistant Manager (System)). News sites (careers360, kalingatv and others) say:
  - Assistant Manager (System): "online written test and interaction". The written test is 60 questions, 100 marks, 75 minutes.
  - Deputy Manager (Systems): "Shortlisting – cum – tiered/layered Interaction", with no written test mentioned.
- **Older pattern (SNIPPET, SBI booklets for other cycles):** the 2019 booklet split PK into General IT Knowledge (25 Q, 50 marks) and Role-based Knowledge (50 Q, 100 marks). The SCO 2020-21 booklet (SCO-29) shows "Professional Knowledge (PK) General IT Knowledge 75 150 70 Min".
- **DBMS topic wording (third-party):**
  - piyushwairale.com blog, which it calls the "official SBI SO IT Officer indicative syllabus": heading "Databases (DBMS)", sub-line "RDBMS, ER Diagram, ACID, Normalization, Joins, DDL/DML/TCL, SQL Functions, Views, Triggers". The same page says "No negative marking" for the 60 Q / 100 mark / 75 minute PK paper. Not verified. https://www.piyushwairale.com/blog/sbi-so-it-officer-2026-complete-guide-syllabus-exam-pattern-eligibility
  - A search summary (SNIPPET; I could not identify the page) quoted a "tentative syllabus": "Relational DBMS, ER Diagram, Transactions (ACID Properties), Keys (Primary, Foreign, Candidate, Alternate etc.), Indexes, Normalization and Joins".
- **PYQs:** I found no memory-based SBI SO Systems paper with DBMS questions from 2023 to 2025. I am **not** including any SBI PYQs. AffairsCloud's "DBMS Questions – Set N" pages say they suit "IBPS SO IT officer and SBI Assistant Manager(System)", but they are practice sets, not PYQs.

### 1.3 RBI

**Grade B (DR): No.** **RBI Assistant: computer awareness only.** No DBMS was seen in the one recent question list I checked.

- **Grade B (DR) PY2025 (SNIPPET):** three streams, General (83), DEPR (17) and DSIM (20), 120 posts in all, notified September 2025.
  - General Phase II: Economic and Social Issues, English (Writing Skills), Finance and Management.
  - DSIM is a statistics stream ("collecting, compiling, analysing and interpreting banking data").
  - **No IT stream.** I could not open the DSIM appendix (appen09092025_ap3) or the PY2025 detailed advertisement: website.rbi.org.in redirected (301) to the home page. So "no DBMS in DSIM" is not verified from the text itself.
- **RBI Assistant (SNIPPET of an official RBI PDF, 2017 notification RA03012017_E1.pdf):** the Main exam includes "Test of Computer Knowledge", 40 questions, 40 marks. Coaching sites differ on the time (20 or 30 minutes).
- **RBI Assistant Mains 2022 computer questions (Bankersadda, opened):** the topic list of 37 items from the 8 May 2022 exam has **no database question**. It covers shortcuts, MS Office, hardware, the internet, malware and similar. https://bankersadda.com/computer-knowledge-questions-asked-in-rbi-assistant-mains-2022
- **RBI lateral or contract IT specialist hiring:** my search found nothing. Not verified.

### 1.4 NABARD Grade A (Assistant Manager, RDBS): Computer / Information Technology discipline

**Does it test DBMS? Yes in cycles that have an IT discipline (2024 did). The 2025 cycle appears to have no IT discipline (unverified).**

- **Official syllabus PDF:** https://nabard.org/auth/writereaddata/CareerNotices/0908241332computer-information-technology.pdf. The file name suggests 9 Aug 2024. nabard.org returned **HTTP 503** on three tries, so I only have SNIPPET text. That text lists "Database Management Systems including RDBMS" with "Computer Architecture and Network Architecture, Object Oriented Systems, … Software Engineering, Operating Systems, and Management Information Systems". It also says "THE SYLLABUS IS ILLUSTRATIVE AND NOT EXHAUSTIVE". The 2022 version (2207224632computer-information-technology.pdf) also exists. Not opened (503).
- **2024 vacancies (SNIPPET, third-party):** "Computer/ Information Technology 16" out of 102 posts. Phase II was held 20 Oct 2024.
- **2025 cycle (SNIPPET):** advertisement 05/Grade A/2025-26, 91 posts (RDBS 85, Legal 2, P&SS 4). Adda247's discipline table shows General, CA, CS and Finance, with no IT row. One news site says "IT" is included. Not verified (the official PDF returned 503).
- **Phase II paper format for IT (SNIPPET, third-party):** stream Paper II of 30 objective questions, 50 marks, 30 minutes, plus a descriptive part. Not verified for IT. The official handout I saw cited was for Rajbhasha.
- **Prelims:** third-party guides list "DBMS" inside the general Computer Knowledge section (SNIPPET).
- **PYQs:** none collected.

### 1.5 UGC NET: Computer Science and Applications (code 87)

**Does it test DBMS? Yes.** Unit 4 of the official syllabus is "Database Management Systems".

- **Source (OFFICIAL):** NTA syllabus PDF, linked from https://www.ugcnetonline.in/syllabus-new.php. It is served from `NTA_All_R_Syllabus/87/Computer Science and Applications_English Only.pdf`. The PDF metadata gives a creation date of 25 Jul 2018. Text extracted with pdftotext.
- **Units:** 1 Discrete Structures and Optimization; 2 Computer System Architecture; 3 Programming Languages and Computer Graphics; **4 Database Management Systems**; 5 System Software and Operating System; 6 Software Engineering; 7 Data Structures and Algorithms; 8 Theory of Computation and Compilers; 9 Data Communication and Computer Networks; 10 (the AI unit, title not extracted).
- **Unit 4 wording (OFFICIAL, verbatim):**
  > Database System Concepts and Architecture: Data Models, Schemas, and Instances; Three-Schema Architecture and Data Independence; Database Languages and Interfaces; Centralized and Client/Server Architectures for DBMS.
  >
  > Data Modeling: Entity-Relationship Diagram, Relational Model - Constraints, Languages, Design, and Programming, Relational Database Schemas, Update Operations and Dealing with Constraint Violations; Relational Algebra and Relational Calculus; Codd Rules.
  >
  > SQL: Data Definition and Data Types; Constraints, Queries, Insert, Delete, and Update Statements; Views, Stored Procedures and Functions; Database Triggers, SQL Injection.
  >
  > Normalization for Relational Databases: Functional Dependencies and Normalization; Algorithms for Query Processing and Optimization; Transaction Processing, Concurrency Control Techniques, Database Recovery Techniques, Object and Object-Relational Databases; Database Security and Authorization.
  >
  > Enhanced Data Models: Temporal Database Concepts, Multimedia Databases, Deductive Databases, XML and Internet Databases; Mobile Databases, Geographic Information Systems, Genome Data Management, Distributed Databases and Client-Server Architectures.
  >
  > Data Warehousing and Data Mining: Data Modeling for Data Warehouses, Concept Hierarchy, OLAP and OLTP; Association Rules, Classification, Clustering, Regression, Support Vector Machine, K-Nearest Neighbour, Hidden Markov Model, Summarization, Dependency Modeling, Link Analysis, Sequencing Analysis, Social Network Analysis.
  >
  > Big Data Systems: Big Data Characteristics, Types of Big Data, Big Data Architecture, Introduction to Map-Reduce and Hadoop; Distributed File System, HDFS.
  > NOSQL: NOSQL and Query Optimization; Different NOSQL Products, Querying and Managing NOSQL; Indexing and Ordering Data Sets; NOSQL in Cloud.
- **Format (SNIPPET, coaching sites; I did not read the NTA bulletin):** Paper 2 has 100 MCQs × 2 marks = 200 marks. Paper 1 has 50 MCQs, 100 marks. The 3 hours are shared by both papers. No negative marking. The questions I saw use 4 options, often "statement I/II" or "match List-I with List-II" types.
- **Caution:** pw.live's page "ugc-net-computer-science-unit-8-pyqs" says Unit 8 is DBMS, but every question on it is about compilers. The official syllabus has DBMS as Unit 4. Do not use that page.

### 1.6 ISRO Scientist/Engineer 'SC' (Computer Science)

**Does it test DBMS? Yes.** The official 2025 question paper has about 12 database or data questions out of 80.

- **Source (OFFICIAL):** the question paper "WRITTEN TEST FOR RECRUITMENT TO THE POST OF SCIENTIST/ENGINEER 'SC' (COMPUTER SCIENCE) 2025", Test Booklet Set A, October 26, 2025, 1000 to 1200 hrs: https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2026/August/COMPUTER_SCIENCE_2025_27082026.pdf. The advertisement is ICRB:02(EMC):2025, dated 27 May 2025 (SNIPPET).
- **Format (OFFICIAL, from the booklet instructions):** Part A "Area/Discipline Specific" has 80 questions. Part B "Aptitude/Ability Test" has 15 questions. Verbatim: "All objective type questions in Part 'A' carry equal marks of ONE for a correct answer, ZERO for no answer and - 0.33 (negative marking) for a wrong answer. Part 'B' contains 15 objective type questions with each question carrying different marks, totaling to 20 marks. There is no negative marking for Part 'B'." Questions have 4 options.
- **Syllabus:** I found no official topic list. Third-party sites say it "closely mirrors the standard undergraduate Computer Science curriculum" or is GATE-like (SNIPPET).
- **Answer key:** not in the PDF. I did not look for a separate ISRO key.
- **Note:** the 2025 paper has a Big Data / NoSQL block (Q23 to Q27) as well as classic DBMS (Q42 to Q48).

### 1.7 NIELIT Scientist B / Scientific Assistant (STA)

**Does it test DBMS? Yes** (2017 papers, through GATE Overflow). The current syllabus is not verified.

- **Format (SNIPPET):** a written test of 120 questions, 120 marks, 3 hours, with "negative marking of 0.25 mark for each wrong answer" (from an official-style PDF, per the search summary), then an interview. There are Technical and Generic sections. I did not open the stream syllabus.
- **PYQs:** three from the 2017 papers (section 3).

### 1.8 LIC AAO (IT specialist)

**Does it test DBMS? Unclear.** I found no official IT topic list.

- **SNIPPET:** LIC's notification dated 16.08.2025 covers AAO (Generalist/Specialist). Third-party sites say Professional Knowledge "will be different for candidates applying for IT, Chartered Accountant, Actuarial, Legal and Rajbhasha posts". They disagree on its format: 30 Q / 90 marks / 40 min in one source, 50 Q / 100 marks in another. A DBMS section is not confirmed.

### 1.9 State PSC IT posts

Not researched (out of page budget). Search results did show official state question papers for IT-type posts that could be mined later: Kerala PSC "Asst Manager" final key, Goa PSC "Assistant Programmer" papers, and Punjab SSSB "Assistant Manager IT" exam plan. None were opened.

---

## 2. Topic frequency across the PYQs collected

**Read this table with care.** The sample is uneven:
- I extracted **every** database item from four whole papers: IBPS SO IT Mains for the 2023, 2024 and 2025 cycles (memory-based) and ISRO 2025 (official).
- The UGC NET, ISRO (other years) and NIELIT items are single questions picked through search, so they are not representative.
- Each question is counted once, under its main topic.

| Topic | IBPS SO (37) | UGC NET (6) | ISRO (21) | NIELIT (3) | **Total (67)** |
|---|---|---|---|---|---|
| SQL: commands, clauses, operators, functions, joins, views, triggers, DDL/DML/TCL | 11 | 2 | 4 | 0 | **17** |
| Normalization and functional dependencies (NFs, BCNF, minimal cover, decomposition) | 3 | 1 | 5 | 3 | **12** |
| Keys, integrity constraints, NULL, referential actions | 6 | 0 | 0 | 0 | **6** |
| Relational algebra and tuple relational calculus | 4 | 1 | 1 | 0 | **6** |
| NoSQL and Big Data (HDFS, V's, MongoDB replication) | 1 | 0 | 5 | 0 | **6** |
| Transactions and ACID (including SAVEPOINT) | 5 | 0 | 0 | 0 | **5** |
| Data warehousing, OLAP, ETL (star/constellation schema, slice, cuboid) | 5 | 0 | 0 | 0 | **5** |
| Concurrency control and schedules (2PL, timestamp, conflict equivalence, locking/isolation) | 1 | 2 | 1 | 0 | **4** |
| ER model to tables, relationship design | 0 | 0 | 2 | 0 | **2** |
| Database security (SQL injection, GRANT/REVOKE) | 1 | 0 | 1 | 0 | **2** |
| Indexing (composite index) | 0 | 0 | 1 | 0 | **1** |
| Architecture and schemas (subschema) | 0 | 0 | 1 | 0 | **1** |

Transactions, ACID and concurrency together make **9**.

**DBMS share in whole papers (my count of the extracted text):**

| Paper | DBMS items | Out of |
|---|---|---|
| IBPS SO IT Mains, 2023 cycle (held 28 Jan 2024) | 10 | 60 |
| IBPS SO IT Mains, 2024 cycle (held 14 Dec 2024) | 17 | 60 |
| IBPS SO IT Mains, 2025 cycle (held 9 Nov 2025) | 10 | 60 |
| ISRO SC (CS) 2025, Part A | 12 | 80 |

These counts include data warehousing, SQL injection and Big Data items. The ISRO count includes Q27, which is not in the PYQ list because its text was incomplete.

---

## 3. The PYQs

Format: **ID. Exam / year / Q no.** Topic. Question. Options. **Answer** (where it came from). URL.

Text-extraction problems are flagged with ⚠. Symbols such as →, ∃ and subscripts were sometimes lost when the PDF text was extracted.

### 3A. IBPS SO IT Officer Mains, 2023 cycle (held 28 January 2024). MEMORY-BASED (Adda247)
URL for all of 3A: https://www.adda247.com/jobs/wp-content/uploads/2026/06/23153538/IBPS-SO-IT-Officer-Mains-Memory-Based-2023-Held-on-28-January-2024.pdf

1. **Q15, Keys.** "Which of the following statements is true regarding a Foreign Key in a relational database?" (a) A foreign key uniquely identifies every record in a table. (b) A foreign key is primarily used to sort records in ascending order. (c) A foreign key establishes a relationship between two tables using referenced values. (d) A foreign key must always contain only unique values. (e) A foreign key cannot contain duplicate or NULL values. **Ans (c)** (Adda247).
2. **Q21, FDs.** "If two attributes, P and Q, satisfy the functional dependencies P → Q and Q → P, then they exhibit:" (a) Partial Dependency (b) Full Functional Dependency (c) Transitive Dependency (d) Multivalued Dependency (e) Mutual Functional Dependency. **Ans (e)** (Adda247). ⚠ The arrows were lost in extraction and restored here.
3. **Q24, SQL.** "Which SQL operator is used to filter rows by checking whether a value matches any value in a specified list?" (a) BETWEEN (b) IN (c) LIKE (d) EXISTS (e) DISTINCT. **Ans (b)** (Adda247).
4. **Q29, SQL aggregates.** "Which of the following is an aggregate function in SQL?" (a) CONCAT() (b) AVG() (c) SUBSTRING() (d) LENGTH() (e) NOW(). **Ans (b)** (Adda247).
5. **Q30, Keys.** "Which of the following statements regarding Super Key and Primary Key is incorrect?" (a) Every primary key is a super key. (b) A super key may contain additional attributes not required for unique identification. (c) A table can have multiple super keys. (d) Every super key is selected as the primary key of a table. (e) A primary key uniquely identifies each record in a table. **Ans (d)** (Adda247).
6. **Q36, NoSQL.** "In MongoDB, which feature is particularly useful for ensuring data availability and reliability in case of hardware failure or network issues?" (a) Sharding (b) Indexing (c) Replication (d) Aggregation (e) Caching. **Ans (c)** (Adda247).
7. **Q45, SQL / TCL.** "Under standard DBMS transaction theory used in basic SQL classification, which of the following commands is generally rollback-able before COMMIT?" (a) SELECT (b) COMMIT (c) DELETE (d) CREATE (e) ALTER. **Ans (c)** (Adda247).
8. **Q47, Relational basics.** "In a relational database, which term represents a missing, unknown, or unavailable attribute value?" (a) Empty table (b) Derived value (c) Null value (d) Default value (e) Zero value. **Ans (c)** (Adda247).
9. **Q58, ACID.** "Which ACID property ensures that a transaction brings the database from one valid state to another, maintaining all predefined rules?" (a) Atomicity (b) Consistency (c) Isolation (d) Durability (e) None of the above. **Ans (b)** (Adda247).
10. **Q59, Data warehousing.** "Which schema model is widely used in traditional data warehouse design for organizing fact tables and dimension tables?" (a) Star schema (b) Mesh schema (c) Hierarchical schema (d) Graph schema (e) None of the above. **Ans (a)** (Adda247).

### 3B. IBPS SO IT Officer Mains, 2024 cycle (held 14 December 2024). MEMORY-BASED (Adda247)
URL for all of 3B: https://www.adda247.com/jobs/wp-content/uploads/2026/06/23153527/IBPS-SO-IT-Officer-Mains-Memory-Based-2024-Held-on-14-December-2024-1.pdf

11. **Q8, OLAP.** "Which OLAP operation is used to extract a smaller subset of data from a multidimensional data cube by selecting specific dimension values?" (a) Drill-up (b) Roll-up (c) Slice (d) Pivot (e) Drill-through. **Ans (c)** (Adda247).
12. **Q10, DW schema.** "Which data warehouse schema is designed such that multiple fact tables share common dimension tables?" (a) Star Schema (b) Snowflake Schema (c) Hierarchical Schema (d) Fact Constellation Schema (e) Relational Schema. **Ans (d)** (Adda247).
13. **Q25, SQL LIKE.** "Which of the following SQL queries correctly selects records where the First_Name contains a specific pattern, the Last_Name also matches a pattern using LIKE, and the City does not match a given pattern using NOT LIKE?"
    - (a) `SELECT * FROM Employee WHERE First_Name LIKE '%A%' AND Last_Name LIKE '%K%' AND City NOT LIKE '%Delhi%';`
    - (b) the same with `=` and `!=`
    - (c) the same with `IN` and `NOT IN`
    - (d) the same as (a) but with `OR`
    - (e) `First_Name NOT LIKE '%A%' AND Last_Name LIKE '%K%' AND City LIKE '%Delhi%'`

    **Ans (a)** (Adda247).
14. **Q34, Triggers (MySQL).** "In MySQL, which of the following statements correctly creates a trigger that executes automatically before inserting a row into the Employee table?"
    - (a) `CREATE TRIGGER trg_before_insert BEFORE INSERT ON Employee FOR EACH ROW SET @x = 1;`
    - (b) `CREATE TABLE trg_before_insert BEFORE INSERT ON Employee;`
    - (c) `TRIGGER trg_before_insert ON Employee BEFORE INSERT;`
    - (d) `CREATE VIEW trg_before_insert BEFORE INSERT ON Employee;`
    - (e) `CREATE INDEX trg_before_insert ON Employee(Before_Insert);`

    **Ans (a)** (Adda247).
15. **Q36, Foreign key.** "When a foreign key constraint is enforced in a relational database, which condition must normally be satisfied while inserting a non-NULL value into the foreign key column?" (a) The value can be inserted without checking the referenced table. (b) The value must match an existing value in the referenced primary key or unique key column. (c) A new primary key value is automatically generated in the parent table. (d) The foreign key checks only uniqueness of the inserted value. (e) The foreign key column must always contain NULL values. **Ans (b)** (Adda247).
16. **Q38, TRC.** "In TRC, which of the following expressions correctly retrieves all tuples from the Employee relation where the attribute salary is strictly greater than 50,000?" ⚠ The options are TRC formulas and their symbols were lost (for example "(a) {tEmployee(t)t.salary>50000}"). **Ans (e)** (Adda247).
17. **Q39, GROUP BY.** "What is the primary purpose of the GROUP BY clause in SQL?" (a) To sort rows in ascending or descending order (b) To group rows with identical values in specified columns for aggregate processing (c) To permanently remove duplicate rows from a table (d) To filter rows before retrieval (e) To combine records from multiple tables. **Ans (b)** (Adda247).
18. **Q44, Joins.** "Which type of SQL JOIN automatically matches rows from two tables using columns that have the same name in both tables?" (a) Inner Join (b) Cross Join (c) Self Join (d) Natural Join (e) Left Join. **Ans (d)** (Adda247).
19. **Q46, Window functions.** "Which SQL feature allows calculations to be performed across a group of related rows while still returning each individual row separately, typically using the PARTITION BY clause?" (a) Nested Query (b) Window Function (c) Trigger Function (d) Scalar Function (e) Aggregate Constraint. **Ans (b)** (Adda247).
20. **Q51, Nth highest salary.** "In MySQL, which query correctly returns the salary appearing in the nth row after sorting all salaries in descending order from the Employees table?"
    - (a) `ORDER BY SALARY DESC LIMIT n, 1;`
    - (b) `ORDER BY SALARY ASC LIMIT n-1, 1;`
    - (c) `ORDER BY SALARY DESC LIMIT 1, n-1;`
    - (d) `ORDER BY SALARY DESC LIMIT n-1, 1;`
    - (e) `SELECT MAX(SALARY) FROM Employees WHERE SALARY < n;`

    Options (a) to (d) are each `SELECT SALARY FROM Employees …`. **Ans (d)** (Adda247).
21. **Q53, String functions.** "In SQL implementations that support the INSTR() function, what is the default starting index for the first character, and what value is returned if the specified substring is not found in the target string?" (a) Starts from 1; returns NULL if not found (b) Starts from 0; returns -1 if not found (c) Starts from 1; returns -1 if not found (d) Starts from 0; returns 0 if not found (e) Starts from 1; returns 0 if not found. **Ans (e)** (Adda247).
22. **Q54, Transactions.** "Consider the following transactions operating on database items X and Y with initial values: X=200, Y=100. Transaction T1: Read X; X := X - 10; Write X. Transaction T2: Read Y; Y := Y + 20; Write Y. Both transactions execute completely and exactly once in any serial order without rollback or failure. What will be the final values of X and Y?" (a) X = 190, Y = 120 (b) X = 210, Y = 120 (c) X = 190, Y = 100 (d) X = 200, Y = 100 (e) X = 210, Y = 80. **Ans (a)** (Adda247). ⚠ The subscripts T1 and T2 were lost in extraction.
23. **Q55, ACID.** "Which ACID property ensures that a transaction is executed entirely or not executed at all, so that partial updates are not permanently applied if a failure occurs during execution?" (a) Consistency (b) Isolation (c) Recoverability (d) Atomicity (e) Durability. **Ans (d)** (Adda247).
24. **Q56, Normal forms.** "Consider the relation: R(Roll_No, Student_ID, Course_ID) with the following functional dependencies: {Roll_No, Course_ID} → {Student_ID}; {Student_ID, Course_ID} → {Roll_No}; Student_ID → Roll_No. The above dependencies completely describe all functional dependencies of the relation. Identify the highest normal form satisfied by the relation." (a) First Normal Form (b) Second Normal Form (c) Third Normal Form (d) Boyce-Codd Normal Form (e) Fourth Normal Form. **Ans (c)** (Adda247). ⚠ The arrows were restored.
25. **Q57, TRC.** "In TRC, which of the following mathematical notations is used as a quantifier to express that at least one tuple in the relation satisfies a specific condition?" ⚠ All five options were symbols and were lost in extraction. **Ans (b)** (Adda247).
26. **Q58, DROP vs TRUNCATE.** "In most standard SQL implementations, which of the following statements regarding DROP and TRUNCATE commands is incorrect?" (a) DROP removes both the table structure and table data. (b) TRUNCATE removes all rows while preserving the table structure. (c) TRUNCATE is generally faster than DELETE for removing all rows from a table. (d) TRUNCATE can always be reversed using ROLLBACK regardless of the DBMS implementation. (e) DROP removes associated indexes and constraints along with the table. **Ans (d)** (Adda247).
27. **Q59, Referential actions.** "In DBMS, which referential integrity action of a foreign key constraint automatically deletes related child records when the corresponding parent record is deleted?" (a) Restrict (b) Commit (c) Rollback (d) Cascade (e) Savepoint. **Ans (d)** (Adda247).

### 3C. IBPS SO IT Officer Mains, 2025 cycle (held 9 November 2025). MEMORY-BASED (Adda247)
URL for all of 3C: https://www.adda247.com/jobs/wp-content/uploads/2026/06/23154409/IBPS-SO-IT-Officer-Mains-Memory-Based-2025-Held-on-09-November-2025-1.pdf

28. **Q17, SQL injection.** "Which of the following techniques helps prevent SQL Injection attacks?" (a) Running SQL queries in a loop (b) Giving admin rights to all users (c) Validating and sanitizing user inputs (d) Using simple and open SQL queries (e) Disabling the login screen. **Ans (c)** (Adda247).
29. **Q32, ETL.** "In an ETL process, which phase is primarily responsible for refining, converting, or preparing data for further processing or analysis?" (a) Extract (b) Load (c) Collect (d) Transform (e) Analyze. **Ans (d)** (Adda247).
30. **Q43, BCNF.** "In BCNF, what should be true about the determinant in every functional dependency?" (a) Determinant can be any attribute (b) Determinant must be a primary key (c) Determinant must be a candidate key (d) Determinant must be a foreign key (e) Determinant can be a composite key or atomic key. **Ans (c)** (Adda247). Note: textbooks usually say "superkey"; "candidate key" is the coaching site's keyed answer.
31. **Q44, SAVEPOINT / TCL.** "A bank account starts with a balance of 1500. A transaction begins, a SAVEPOINT is set, 100 is added to the account, then a ROLLBACK TO SAVEPOINT is performed, and finally a COMMIT is issued. What is the final account balance?" (a) Account increases (b) Account decreases (c) Account remains same (d) Account becomes 0 (e) None of the above. **Ans (c)** (Adda247).
32. **Q45, Data cube.** "In data warehousing, a cuboid is used to represent:" (a) Summarized data from the data cube (b) Raw transactional data without aggregation (c) A single dimension table (d) Temporary staging data (e) None of the above. **Ans (a)** (Adda247).
33. **Q46, TRC.** "Which of the following operations cannot be directly performed using Tuple Relational Calculus, compared to operations on relational tables?" (a) Projection (b) Selection (c) Join (d) Aggregation (e) Cartesian Product. **Ans (d)** (Adda247).
34. **Q47, Domain constraints.** "What is the primary purpose of domain constraints in a relational database?" (a) It assigns rules about which values are allowed to be entered in a column. (b) It makes sure that no NULL values are allowed in any row. (c) It ensures that every row has a unique primary key. (d) It links two tables using common columns. (e) It automatically fills a default value when none is provided. **Ans (a)** (Adda247).
35. **Q50, Concurrency.** "Which concurrency control protocol prevents deadlock and ensures serializability?" (a) 2PL (b) Optimistic locking protocol (c) Timestamp ordering protocol (d) Strict 2PL (e) Shared locking protocol. **Ans (c)** (Adda247).
36. **Q51, Atomicity.** "A user transfers money from their bank account to a friend. The amount is debited from their account, but due to a system failure, the money is not credited to the friend's account. Which database property is violated in this situation?" (a) Consistency (b) Atomicity (c) Isolation (d) Durability (e) Integrity. **Ans (b)** (Adda247).
37. **Q52, Set difference.** "Which of the following set operations represents: 'All rows that are in R but not in R'?" ⚠ Subscripts and operator symbols were lost. The extracted options read "(a) R R (b) R R (c) R - R (d) R - R (e) None of the above". **Ans (d)** (Adda247).

### 3D. UGC NET Computer Science (Paper 2). Questions as posted on GATE Overflow

38. **December 2023, Part 2, Q13, SQL DDL/DML.** "'CREATE TABLE T' in SQL is an example of:" Options: Normalization, DML, DDL, Primary key. **Answer: not shown** (seen only on the GO tag listing page). Own working (unverified): DDL. https://gateoverflow.in/485272/ugc-net-cse-december-2023-part-2-question-13
39. **December 2023, Part 2, Q49, Schedules.** "Which one of the following statements are CORRECT?"
    - (I) Granularity is the size of data item in a database.
    - (II) Two operations in a schedule are said to be conflict if they belong to same transaction.
    - (III) Two schedulers are said to be conflict equivalent if the order of any two conflicting operations is the same in both schedules.
    - (IV) Write operations which are performed without performing the write operation are known as Blind Writes.

    Options: 1. (I) and (II) only; 2. (I), (II) and (III) only; 3. (I), (II) and (IV) only; 4. (II) and (III) only. **GO label: "Answer: B"** (option 2). The key's source is not stated, and a commenter disputes it ("Correct answer is: I and III"). https://gateoverflow.in/485235/ugc-net-cse-december-2023-part-2-question-49
40. **December 2023, Part 2, Q97, Relational algebra (outer join).** "Consider the following relations X(S, Si, C) and Y(S, P, D)."
    - X rows: (J,1,M), (B,2,N), (R,3,H), (T,4,G).
    - Y rows: (J,S₁,CA), (B,P₁,AB), (R,D₁,DC), (A,H₁,MD).
    - The question asks for the result of a join of X and Y on X.S = Y.S. ⚠ The join symbol is garbled on the page.

    Options: 1. J,1,M,S₁,CA; B,2,N,P₁,AB; R,3,H,D₁,DC; T,4,G,Null,Null. 2. the same first three rows plus A,NULL,NULL,H₁,MD. 3. the first three rows plus T,4,G,Null,MD and A,Null,Null,H₁,Null. 4. None of these. **GO label: "Answer: B"**. The key's source is not stated; a commenter says option B needs a right outer join. https://gateoverflow.in/485187/ugc-net-cse-december-2023-part-2-question-97
41. **October 2022, Part 1 (paper 2 subject part), Q10, Concurrency.** "Statement I: Conservative 2 PL is a deadlock-free protocol. Statement II: Thomas's write rule enforces conflict serializability. Statement III: Timestamp ordering protocol ensures serializability based on the order of transaction timestamps. Which of the following is correct?" 1. I, II true and III false. 2. I, III true and II false. 3. I, II false and III true. 4. I, II and III true. **No answer label on GO.** Two community answers pick 4; a commenter argues II is false, which would make the answer 2. https://gateoverflow.in/386147/ugc-net-cse-october-2022-part-1-question-10
42. **October 2022, Part 1, Q91, Minimal cover.** "Let R(ABCDEFGH) be a relation schema and F be the set of dependencies F = {A → B, ABCD → E, EF → G, EF → H and ACDF → EG}. The minimal cover of a set of functional dependencies is" 1. A→B, ACD→E, EF→G, and EF→H. 2. A→B, ACD→E, EF→G, EF→H and ACDF→G. 3. A→B, ACD→E, EF→G, EF→H and ACDF→E. 4. A→B, ABCD→E, EF→H and EF→G. **No answer label on GO.** The community answer is option 1. https://gateoverflow.in/386066/ugc-net-cse-october-2022-part-1-question-91
43. **October 2020, Part 2, Q97, SQL join and aggregates (SNIPPET only).** EMPLOYEE / DEPARTMENT / PROJECT WORK schema. Two SQL statements compute SUM, MAX, MIN and AVG salary for the 'ENGLISH' department. Statement I joins EMPLOYEE and DEPARTMENT on the department key; Statement II leaves out the join condition. The exact options were not captured. **Accepted answer on GO (per the search summary): option C, "Statement I is correct but Statement II is false."** https://gateoverflow.in/349576/ugc-net-cse-october-2020-part-2-question-97

### 3E. ISRO Scientist/Engineer SC (CS) 2025, held 26 October 2025. OFFICIAL question paper (isro.gov.in), no key in the PDF
URL for all of 3E: https://www.isro.gov.in/media_isro/pdf/recruitmentNotice/2026/August/COMPUTER_SCIENCE_2025_27082026.pdf

44. **Q23, Big Data.** "Which of the following is not a characteristic of Big Data?" (a) Velocity (b) Visualisation (c) Volume (d) Variety. **Answer: not in source.** No own working, because "V" lists vary between sources.
45. **Q24, HDFS.** ⚠ The question number was lost in extraction; this item sits between Q23 and Q25. "What is the primary purpose of Hadoop Distributed File System (HDFS) in Big Data storage?" (a) To compress files (b) To store in-memory data (c) To store relational data (d) To store large files across multiple machines. **Answer: not in source.** Own working (unverified): (d).
46. **Q25, Big Data tools.** "Which of the following is a Big Data tool employed for real-time stream processing?" (a) Hadoop (b) Apache Flink (c) Splunk (d) ERDPlus. **Answer: not in source.** Own working (unverified): (b).
47. **Q26, NoSQL.** "Which of the following is used for storing unstructured data in Big Data environment?" (a) In-memory database (b) Relational database (c) NOSQL database (d) SQL database. **Answer: not in source.** Own working (unverified): (c).
48. **Q42, NoSQL.** "Which of the following is a characteristic of NoSQL databases?" (a) They enforce a strict schema (b) They support only relational data model (c) They are queried using SQL (d) They support flexible schema. **Answer: not in source.** Own working (unverified): (d).
49. **Q43, Views.** "Which of the following statement is true about database views?" (a) Views always store a duplicate copy of the data (b) Views can be used to restrict access to sensitive columns (c) Views cannot be queried like normal database tables (d) Views cannot be updated under any condition. **Answer: not in source.** Own working (unverified): (b).
50. **Q44, ER and foreign key placement.** "Assume a one-to-many relationship from table named 'authors' to the table named 'books'. Where should the foreign key reside in an optimal design for this relationship?" (a) In the 'books' table (b) In the 'authors' table (c) In both the tables (d) In a separate linking table. **Answer: not in source.** Own working (unverified): (a).
51. **Q45, Composite index.** "Consider a table users(userid, country, city, street) with 50 million users. DBA creates the following index for the table: CREATE INDEX myindex ON users(country, city, street). For which of the following queries will this index be least useful?" (a) `…WHERE country='IN'` (b) `…WHERE street='MG Road'` (c) `…WHERE country='IN' AND city='Pune' AND street='MG Road'` (d) `…WHERE country='IN' AND city='Pune'`. Every option is a `SELECT userid FROM users …` query. **Answer: not in source.** Own working (unverified): (b), since the leading column is not used.
52. **Q46, ER to tables.** "Let A and B be two entities in an E-R diagram with simple single value attributes. R1 and R2 are two relationships between M and N. R1 is one-to-many from A to B. R2 is many-to-many from A to B. What is the minimum number of tables required to represent A, B, R1 and R2 in the relational mode?" (a) 4 (b) 2 (c) 6 (d) 3. The text is verbatim; "between M and N" appears to be a typo in the paper. **Answer: not in source.** Own working (unverified): (d) 3.
53. **Q47, Isolation levels and locking.** "Consider table bank_accounts = (account_id, balance). Assume two accounts with account_id as A and B. Also assume that initially both accounts have a balance Rs. 5,000 each. Two transactions T1 and T2 are executed concurrently, both under REPEATABLE READ isolation level. Database uses standard locking mechanism. T1: transfers Rs.1,000 from A to B. DB operation sequence is as follows: BEGIN; READ(A); READ(B); WRITE(A); WRITE(B); END. T2: transfers Rs.1,000 from B to A. DB operation sequence is as follows: BEGIN; READ(B); READ(A); WRITE(B); WRITE(A); END. … Assuming that all interleaving of execution of T1 and T2 are possible and that there are no extraneous factors, which of the following will never occur?" (a) A's account balance shows Rs. 5,000 and B's account balance shows Rs. 5,000 (b) Deadlock is detected and T1 will be rolled back to recover (c) Deadlock is detected and T2 will be rolled back to recover (d) A's account balance shows Rs. 4,000 and that of B will have Rs. 6,000. **Answer: not in source.** No own working: the intended reading is unclear.
54. **Q48, Normal forms.** "Consider R = (A, B, C, D, E, P, G) and the following Functional Dependencies in R: ⚠ [extracted as 'ABCD, DEP, CE, PC, BG'; the arrows were lost, so the left/right split is not certain]. Which one of the following is true?" (a) R is in BCNF (b) R is in 3NF, but not in BCNF (c) R is in 2NF, but not in 3NF (d) R is not in 2NF. **Answer: not in source.** Check the original PDF before using this item.

### 3F. ISRO, other years

55. **ISRO 2023, Q50, 5NF.** "Fifth Normal form is concerned with" (a) Join dependency (b) Domain-key (c) Multivalued dependency (d) Functional dependency. **GO label: "Answer: A"** (no official key named). https://gateoverflow.in/435346/isro-cse-2023-question-50
56. **ISRO 2020, Q48, DELETE vs TRUNCATE.** "Properties of 'DELETE' and 'TRUNCATE' commands indicate that" (a) After the execution of 'TRUNCATE' operation, COMMIT, and ROLLBACK statements cannot be performed to retrieve the lost data, while 'DELETE' allow it (b) After the execution of 'DELETE' and 'TRUNCATE' operation retrieval is easily possible for the lost data (c) After the execution of 'DELETE' operation, COMMIT and ROLLBACK statements can be performed to retrieve the lost data, while TRUNCATE do not allow it (d) After the execution of 'DELETE' and 'TRUNCATE' operation no retrieval is possible for the lost data. **GO label: "Answer: A;C"** (community; no official key named). https://gateoverflow.in/331428/isro-cse-2020-question-48
57. **ISRO 2020, Q50, Normal forms (SNIPPET only).** It asks which normal form applies "when every non-key attribute is functionally dependent on the primary key". The options were not captured. Answers are split on GO: most say 3NF, and one commenter says it is ambiguous between 1NF and 2NF. https://gateoverflow.in/331394/isro-cse-2020-question-50
58. **ISRO 2018, Q42, SQL (multi-table join).** "Consider the set of relations given below and the SQL query that follows: Students: (Roll_number, Name, Date_of_birth); Courses: (Course_number, Course_name, Instructor); Grades: (Roll_number, Course_number, Grade). SELECT DISTINCT Name FROM Students, Courses, Grades WHERE Students.Roll_number = Grades.Roll_number AND Courses.Instructor = Sriram AND Courses.Course_number = Grades.Course_number AND Grades.Grade = A. Which of the following sets is computed by the above query?" (a) Names of Students who have got an A grade in all courses taught by Sriram (b) Names of Students who have got an A grade in all courses (c) Names of Students who have got an A grade in at least one of the courses taught by Sriram (d) None of the above. **GO label: "Answer: C"** (community answer; no official key named). The page has the typos "Coursed" and "Intructor". https://gateoverflow.in/213546/isro-cse-2018-question-42
59. **ISRO 2014, Q63, Normal forms (SNIPPET only).** A table with AB → CDE and C → B. The accepted answer on GO is "3NF but not BCNF". The exact stem and options were not captured. https://gateoverflow.in/55019/isro-cse-2014-question-63
60. **ISRO 2007, DCL.** "Which commands are used to control access over objects in relational database?" (a) CASCADE & MVD (b) GRANT & REVOKE (c) QUE & QUIST (d) None of these. **Ans (b)** (blog; not stated to be the official key). https://btechcsonline.blogspot.com/2018/04/isro-questions-database-management.html
61. **ISRO 2007, SQL aggregates.** "Which of the following is aggregate function in SQL?" (a) Avg (b) Select (c) Ordered by (d) distinct. **Ans (a)** (same blog).
62. **ISRO 2007, Architecture / subschema.** "A view of database that appears to an application program is known as" (a) Schema (b) Subschema (c) Virtual table (d) None of these. **Ans (b)** (same blog).
63. **ISRO 2007, Relational algebra.** "Which operation is used to extract specified columns from a table?" (a) Project (b) Join (c) Extract (d) Substitute. **Ans (a)** (same blog).
64. **ISRO 2007, BCNF.** "BCNF is not used for cases where a relation has" (a) Two (or more) candidate keys (b) Two candidate keys and composite (c) The candidate key overlap (d) Two mutually exclusive foreign keys. **Ans (d)** (same blog, no explanation given). Note: the usual textbook point is that BCNF and 3NF differ when there are overlapping composite candidate keys. Treat this blog answer with caution.

### 3G. NIELIT

65. **NIELIT Scientist B, December 2017, Section B, Q25, Normal forms.** "Consider the relational schema R(A B C D) with following FD set F={A → CE, B → D, AE → D}. Identify the highest normal form satisfied by the relation R." (a) 2NF (b) BCNF (c) 3NF (d) 1NF. **GO label: "Answer: D"** (community; no official key named). Note: E appears in the FDs but not in the schema, as printed. https://gateoverflow.in/336288/nielit-2017-dec-scientist-b-section-b-25
66. **NIELIT Scientist B, December 2017, Section B, Q1, Decomposition.** "Which one of the following statements are not correct? S1: 3NF decomposition is always lossless join and dependency preserving. S2: 3NF decomposition is always lossless join but may or may not be dependency preserving. S3: BCNF decomposition is always lossless join and dependency preserving. S4: BCNF decomposition is always lossless join but may or may not be dependency preserving." (a) Only S1 (b) Only S4 (c) Both S1 and S4 (d) Both S2 and S3. **GO label: "Answer: D"** (no official key named). https://gateoverflow.in/336312/nielit-2017-dec-scientist-b-section-b-1
67. **NIELIT Scientific Assistant A (IT), October 2017, Section B (SNIPPET only).** Partial dependency in R(a, b, c, d) with a → c and b → d. The thread concludes "in 1NF but not 2NF". The exact options were not captured. https://gateoverflow.in/336969/nielit-2017-oct-scientific-assistant-a-it-section-b-16

**Not included:**
- ISRO 2025 Q27, a "Match the following in the context of Big Data" item on structured, semi-structured and unstructured data. The extracted text was incomplete.
- RBI Assistant 2022: no DBMS items exist in the list I checked.
- SBI SO and NABARD: no PYQs were found.

---

## 4. What this means for the course

### Facts (from the sources above)

- **IBPS SO IT Officer** is the bank exam with the most DBMS.
  - The mains is one Professional Knowledge paper: 60 Q, 60 marks, 45 min, with a 0.25 penalty for a wrong answer (OFFICIAL, CRP SPL-XV). The prelims have no IT content.
  - In the three Adda247 memory-based mains papers, database-type items were 10, 17 and 10 out of 60.
  - Those items are 5-option MCQs. They cover SQL syntax and behaviour (LIKE, IN, GROUP BY, natural join, window functions, LIMIT offset for the nth salary, INSTR, MySQL trigger syntax, DROP vs TRUNCATE vs DELETE and rollback), keys and foreign-key behaviour (CASCADE), ACID, SAVEPOINT, normal forms and BCNF, TRC, data warehousing (star and fact-constellation schemas, slice, cuboid, ETL), MongoDB replication and SQL injection.
- **ISRO 2025 (official paper):** about 12 of 80 Part A questions are on databases or data. That includes 5 or 6 on Big Data and NoSQL (V's, HDFS, Flink, unstructured data). The rest are views, foreign-key placement, composite-index use, ER-to-table count, isolation and locking deadlocks, and normal forms. Marking is -0.33 per wrong answer in Part A.
- **UGC NET** has the broadest official DBMS syllabus (Unit 4). It goes past core DBMS into enhanced data models, data mining algorithms (SVM, KNN, HMM, clustering), Big Data and NoSQL. Its questions are often statement-combination or match-the-list types.
- **NABARD** has DBMS ("Database Management Systems including RDBMS") only in cycles with a Computer/IT discipline. 2024 had one with 16 posts; for 2025 it appears absent (unverified).
- **RBI:** Grade B has no IT stream. The RBI Assistant computer section is basic computer awareness, and the 2022 list had no DBMS item.
- **SBI SO Assistant Manager (System):** the 2024 cycle had a written PK test (60 Q / 100 marks / 75 min per news sources). The DBMS topic list comes only from third parties: RDBMS, ER, ACID, keys, indexes, normalization, joins, DDL/DML/TCL, views, triggers.
- **Collected PYQs by topic:** SQL is the largest group (17 of 67), then normalization and FDs (12). Keys/constraints, RA/TRC and NoSQL/Big Data come next with 6 each, then transactions/ACID and DW/OLAP with 5 each.

### Opinion (my suggestions; not facts)

- **Core modules serve both goals:** SQL (with MySQL-specific details such as LIMIT offset, INSTR and trigger syntax), keys and constraints, normalization (candidate keys, 2NF/3NF/BCNF tests, minimal cover, lossless and dependency-preserving decomposition), transactions/ACID/TCL, and concurrency basics (2PL variants, timestamp ordering, conflict serializability). The same topics matter in service-company interviews.
- **Exam-driven additions that a pure interview course might skip:**
  1. Relational algebra **and** tuple relational calculus, including notation (∃, ∀, set difference) and what TRC cannot do (aggregation). IBPS asked TRC in two consecutive cycles.
  2. A short **data warehousing / OLAP / ETL** lesson: star, snowflake and constellation schemas, fact vs dimension, slice/dice/roll-up/drill-down/pivot, cuboid. IBPS asked 5 such questions across 3 papers.
  3. A short **NoSQL and Big Data basics** lesson: CAP-free basics, replication vs sharding, flexible schema, HDFS, the V's, and stream tools by name. ISRO 2025 had a whole block on this.
  4. **Indexing intuition**, including the composite-index leftmost prefix (ISRO 2025).
  5. **ER-to-table mapping counts** (ISRO 2025).
- **Keep out, or put in an optional appendix:** the advanced UGC NET material (data-mining algorithms, temporal, multimedia and genome databases). It does not serve the learner's primary goal.
- **Question-bank format:** tag every item with exam, year and source label (official, memory-based or community). Write IBPS-style items with 5 options, and have some practice blocks with negative marking (-0.25 for IBPS, -0.33 for ISRO).
- **Verify before teaching:** where a coaching or community key is debatable, check against a textbook. Examples are IBPS 2025 Q43 ("candidate key" vs superkey), UGC NET December 2023 Q49 and ISRO 2007 BCNF. Do not present these keys as authoritative.

### Open gaps (could not verify in budget)

- The official SBI SO Systems advertisement and syllabus (the PDFs now 404 after the sbi.bank.in move).
- The NABARD IT syllabus and 2025 advertisement (nabard.org gave HTTP 503).
- The RBI DSIM appendix (redirected).
- The IBPS CRP SPL-XVI (2026) pattern change.
- The NTA bulletin text on the Paper 2 format.
- The LIC AAO IT syllabus and NIELIT's current syllabus.
- State PSC IT posts.
- Official ISRO and UGC NET answer keys.
