# R1: DBMS / SQL questions asked by service companies (research notes)

Researched: 2026-12-29. Pages I opened: about 45 (some were blocked or returned 404, as listed in section 4).

**How to read this file**
- Every question below is quoted as the page I opened shows it, with its URL and question number (Q#). I have kept the page's own spelling and typos (e.g. "DMBS").
- **Source type.** All sources are third-party prep sites, mainly PrepInsta (prepinsta.com), GeeksforGeeks (geeksforgeeks.org) and PlacementPreparation (placementpreparation.io). Most PrepInsta question lists say they are "submitted by candidates" or "most asked". They are not official company material.
- **"Snippet only"** means I saw the item in a search-result summary but never opened the page, or I opened the page and the item was not on it. These items are **not verified**.
- **Dates.** PrepInsta page titles and on-page dates often disagree (for example a title says "2023" but the page is dated 2022). I record both where they differ.
- **Reading method.** I read pages through a fetch tool that summarises the text. Each request asked for an exact quote of every DBMS/SQL item, but a missed item cannot be fully ruled out.

---

## 1. Per company

### 1.1 TCS (NQT / Ninja / Digital / Prime)

**Online test (NQT) pattern**
- PrepInsta, "TCS NQT Interview Questions and Answers", https://prepinsta.com/tcs-nqt/placement-papers/interview-questions/ (FAQ 3):
  - "Part A: Foundation Section (75 minutes)": "Verbal Ability, Reasoning Ability, and Numerical Ability".
  - "Part B: Advanced Section (115 minutes)": "Advanced Quantitative Ability, Reasoning, and Advanced Coding".
  - Total: "190 minutes".
  - **No DBMS/SQL section is listed.**
- GfG, "TCS Interview Experience | TCS NQT 2025" (updated 2 Jan 2025), https://www.geeksforgeeks.org/interview-experiences/tcs-interview-experience-tcs-nqt-2025/:
  - Round 1 Foundation: Verbal, Numerical, Logical.
  - Round 2 Advanced: Advanced Aptitude & Reasoning, plus Advanced Coding with 2 questions.
  - **No DBMS/SQL MCQs are mentioned.**
- GfG, "TCS Digital Interview Experience (Off-Campus)" (updated 5 Apr 2025), https://www.geeksforgeeks.org/tcs-digital-interview-experience-off-campus-2/: CodeVita rounds and the TCS-Tag test were coding only. **No DBMS MCQs.**

**Technical interview questions (all from the technical round, or from the combined TR/MR round where the page says so)**

| Page | Q# | Exact question |
|---|---|---|
| PrepInsta "TCS Technical Interview Questions and Answers 2024" (30 Mar 2024), https://prepinsta.com/tcs/interview-questions/technical-interview-questions/ ("submitted by candidates who were recently hired by TCS"; no round or role named) | Q13 | "List different advantages of DBMS." |
| same | Q19 | "Define the data abstraction. Mention the different levels of data abstraction." |
| PrepInsta "TCS NQT Interview Questions and Answers", https://prepinsta.com/tcs-nqt/placement-papers/interview-questions/ (round: "Technical/Managerial Round (MR Round)") | Q5 | "Explain normalization in databases." |
| same | Q6 | "What are ACID properties in DBMS?" |
| same | Q18 and Q19 | "What is the concept of normalization in databases." (listed twice) |
| same | Q21 | "What is a foreign key in SQL?" |
| same | Q23 | "What is the difference between DELETE and TRUNCATE in SQL?" |
| same | Q27 | "How do you retrieve the second highest salary from a table in SQL?" |
| PrepInsta "TCS Digital Interview Questions and Answers 2026", https://prepinsta.com/tcs-digital/interview-questions/ ("Most Asked Topics in TCS Digital Interview" includes "DBMS") | Q21 | "Write queries to declare the primary key and foreign key for the same table." |
| same | Q22 | "Difference between Having and Where Clause." |
| same | Q23 | "Explain the difference between Drop, Truncate and Delete." |
| same | Q40 | "What are transactions in databases?" |
| PrepInsta "TCS Prime Interview Questions with answers 2024", https://prepinsta.com/tcs-prime/interview-questions/ (heading "Technical Round") | Q2 | "What is Database schema and its type ?" |
| same | Q7 | "Explain about Character Manipulation functions in SQL ?" |
| same | Q16 | "What are the two integrity rules in a DBMS?" |
| same | Q21 | "What are ACID properties in DBMS ?" |
| GfG TCS Digital Off-Campus (updated 5 Apr 2025), URL above | Technical Round, item 10 | "SQL joins" |

**Topic statement**
- The TCS NQT PrepInsta page, under "Important Topics for the TCS NQT Technical Interview 2026", item 4, says: "Expect questions about SQL queries, normalization, transactions, and database design basics."

**Interview experiences without specific questions**
- GfG "TCS Interview Experience | Digital Role" (updated 18 Dec 2024), https://www.geeksforgeeks.org/interview-experiences/tcs-interview-experience-digital-role/. In the Technical Round: "I was also asked a series of DBMS-related questions, testing my understanding of database concepts". No questions are listed.
- GfG TCS NQT 2025 (URL above). The candidate prepared "DBMS, OS, OOP, DSA", but the technical round "primarily focused on ML and a single coding problem". **DBMS was not asked.**

**Snippet only (not verified)**
- The search summary for GfG TCS Digital pages mentioned these questions:
  - "a random join query, a SQL query for the second-highest salary, how to remove redundancy in DBMS, types of normal forms, how to optimise SQL queries"
  - "finding the highest employee salary from the employee table and performing INNER, RIGHT OUTER, and LEFT OUTER joins"
  - "what a relational DBMS is and how it differs from non-relational", plus normalization
  - TCS Ignite: SQL vs NoSQL, triggers, joins, 1NF, ACID
- When I opened the off-campus page, it showed only "SQL joins", so the rest of that summary did not match.
- Glassdoor and Naukri snippets: "Write a random Join query and explain"; "What is the difference between INNER JOIN and LEFT JOIN?"; "What do you mean by SQL Correlated Subqueries?"; "How to handle null values?"; writing queries "for creating tables".

### 1.2 Infosys

**Online test**
- PrepInsta "Infosys Interview Questions and Answers for Freshers" (dated 28 Jan 2026), https://prepinsta.com/infosys-interview/, table "Latest Infosys Syllabus 2026":
  - Sections: Reasoning Ability, Technical Ability, Verbal, Pseudo Code, Puzzle Solving, English Grammar, English Writing.
  - 60 questions, 120 minutes.
  - **The page does not say whether DBMS/SQL is included.**
- Snippet only: the PrepInsta InfyTQ pages (not opened) say the InfyTQ certification round had "about 10 DBMS MCQs".

**Technical interview questions**

| Page | Q# | Exact question |
|---|---|---|
| PrepInsta "(Updated) Infosys Technical Interview Questions Freshers 2023" (27 Jan 2023), https://prepinsta.com/infosys-interview/technical/ | Q16 | "Define a DSN(Data Source Name)." |
| same | Q22 | "What is Normalization in DBMS?" |
| same | Q25 | "How Clustered index is different from Non- Clustered index?" |
| PrepInsta https://prepinsta.com/infosys-interview/ (section "Technical Questions for CS Candidates") | Q1 | "What are DDL and DML commands in SQL?" |
| same | Q8 | "What is a View?" |
| same | Q9 | "What is the difference between a char and a varchar?" |
| same (section "Technical Questions for Non-CS/IT candidates") | Q1 | "What is RDBMS?" |
| same | Q7 | "What are the various types of DMBS?" |

**Snippet only (not verified)**
- Search summaries of Naukri, Glassdoor and Unstop pages mentioned:
  - "Explain normalization in DBMS and its different normal forms"
  - "Two SQL queries using GROUP BY"
  - "Sql was mainly focused on joins"
  - an intern asked about primary and foreign keys and deadlocks
- The Naukri Code360 page returned 403.

### 1.3 Wipro (NTH / Elite / Turbo)

**Online test**
- PrepInsta "Wipro Placement Papers 2025", https://prepinsta.com/wipro/:
  - Aptitude (48 minutes): Quant 16 questions, Logical 14, Verbal 22.
  - Coding: 2 questions, 60 minutes.
  - Written Communication: 1 essay, 20 minutes.
  - Total: 128 minutes, non-adaptive.
  - **No DBMS/SQL section or topic.**
- PrepInsta "Most Asked Wipro Technical Interview Questions (2022)" says the process is an online assessment ("aptitude and coding tests") followed by an interview ("technical and HR").

**Technical interview questions**

| Page | Q# | Exact question |
|---|---|---|
| PrepInsta "Most Asked Wipro Technical Interview Questions (2022)" (27 Oct 2022), https://prepinsta.com/wipro/technical-interview-questions/ | Q2 | "What is the difference between primary key constraint and unique key constraint?" |
| same | Q13 | "How to remove duplicate rows in SQL?" |
| same | Q14 | "What is stored procedure? What are its advantages?" |
| PrepInsta "Wipro NTH Technical Interview Questions and Answers 2023" (dated 27 Oct 2022), https://prepinsta.com/wipro-nlth/placement-papers/interview-questions/technical/ | Q12 | "What are DDL, and DML commands?" |
| same | Q13 | "What is normalization?" |
| same | Q19 | "Explain the difference between primary key and foreign key." |
| same | Q20 | "Are you familiar with DBMS? If yes, what is it?" |
| PrepInsta "Wipro Interview Experience 2025" (17 Feb 2025), https://prepinsta.com/interview-preparation/wipro-interview-experience/ | Experience 1, Round 2 (Technical Interview) | "Write a query to find the maximum salary from EMPLOYEE table." |
| same | Experience 2, HR round | "ER diagram of my project" |

### 1.4 Accenture (ASE / Advanced ASE)

**Online test (Technical Assessment)**
- PrepInsta "Accenture Technical Assessment Questions 2026" (25 Feb 2026), https://prepinsta.com/accenture/technical-assessment/. Total time: "45 mins".
  - "Common Application and MS Office": 12 questions. Topics include "Microsoft Access" (a database application).
  - "Pseudo Code": 22 questions. Topics: "OOPS, Data Structure, **DBMS**, Input/Output, Storage Classes". No per-topic count is given.
  - "Network Security and Cloud": 11 questions.
  - **SQL is not listed in any section.**
- Snippet only (Accenture previous-papers page, not opened):
  - "newer hiring process ... includes coding tasks in Python, Java, SQL, and JavaScript"
  - the pseudo-code section has DBMS at "2–3 questions"

**Technical interview questions**

| Page | Q# | Exact question |
|---|---|---|
| PrepInsta "Accenture Technical Interview Questions 2025" (dated 6 Aug 2024), https://prepinsta.com/accenture/technical-interview/ (no round or role named) | Q1 | "Is SQL-based programming possible?" |
| same | Q2 | "What is the difference between a Primary Key and Unique Key in SQL?" |
| same | Q11 | "What are the different types of Keys in Database Management Systems?" |
| same | Q17 | "What is normalization? What are its types?" |
| same | Q21 | "Define the following terms: DBMS, query, SQL?" |

### 1.5 Cognizant (GenC / GenC Next / GenC Pro)

**Online test: this is the clearest case of SQL appearing in an online test**
- PrepInsta "Cognizant GenC Recruitment Process 2025" (21 Nov 2025), https://prepinsta.com/cognizant/recruitment-process/:
  - Round 3 "Technical Assessment", 120 minutes: "Coding" (2 questions), **"SQL" (2 questions)**, "Web Scenario" (1 task), "Cloud MCQs" (10 questions).
  - Summary line: "Coding + SQL + Cloud MCQs + Web Scenario".
  - Round 4 is a "Technical + HR Interview".
  - **No SQL difficulty level is given.**
- PrepInsta "Cognizant GenC Pro Technical Questions 2025" (14 Apr 2025), https://prepinsta.com/cognizant-genc-elevate/technical-questions/:
  - Heading "Database / SQL:" lists "Basic Query language : Simple to medium", "Data Querying", "Fetch", "Simple join etc."
  - The technical section is 24 questions, 120 minutes, "Medium". There is no SQL-specific count.
- PrepInsta "Cognizant GenC Interview Experience 2025" (21 Nov 2025), https://prepinsta.com/interview-preparation/cognizant-genc-interview-experience/: Experiences 2 and 3 list "SQL Queries" under "Round 3: Cognizant GenC Technical Assessment".

**Technical interview questions**

| Page | Q# | Exact question |
|---|---|---|
| PrepInsta "Most Asked Cognizant GenC Technical Interview Questions" (28 Jul 2025), https://prepinsta.com/cognizant/genc-technical-interview-questions/ | Q12 | "What is the difference between DDL and DML commands in DBMS?" |
| same | Q15 | "What is indexing?" |
| same | Q16 | "What are the types of joins?" |
| PrepInsta GenC Interview Experience 2025 (URL above) | Experience 4, Round 3 (Interview) | "What are the advantages of DBMS?" |
| same | same | "When does a checkpoint occur in DBMS?" |

**Snippet only (not verified)**
- From a PrepInsta Cognizant page (not opened): generalization vs specialization in DBMS, "index hunting", "fill factor in SQL and its default value".

### 1.6 Capgemini (Exceller / Analyst)

**Online test**
- PrepInsta "(Updated) Capgemini Exceller Syllabus 2026" (25 Feb 2026), https://prepinsta.com/capgemini-syllabus/:
  - Round 1: "Technical MCQs + Pseudocode" 40 questions in 40–50 minutes; English 30 questions; Game-based 4 games; Behavioral.
  - Round 2: Coding, 2 questions in 45 minutes.
  - The Technical Test topic list includes **"SQL / DBMS"**, with no count.
  - The same page lists "DBMS" as the fourth commonly asked technical-interview topic.
- PrepInsta "Capgemini Exceller Technical Test Questions for 2026" (25 Feb 2026), https://prepinsta.com/capgemini/capgemini-pseudo-code-round-mcq/:
  - 40 questions, 40 minutes, non-adaptive, no negative marking.
  - Topics: C I/O, C++/OOPS, DSA; "Computer Networks"; "Operating System"; **"SQL / DBMS"**.
  - The topic-wise counts list C, C++, OOPs, Data Structure, Pseudo Code, Networking and Cloud only. **No DBMS count is given.**

**Technical interview questions**

| Page | Q# | Exact question |
|---|---|---|
| PrepInsta "Capgemini Technical Interview Questions for Freshers" (25 Feb 2026), https://prepinsta.com/capgemini/interview-question-and-answers/technical/ ("Technical Interview is one of the most important stages of the Capgemini Exceller recruitment process") | Q6 | "What is normalization in a database?" |
| same | Q10 | "What is a constraint?" |
| same | Q14 | "What are the different levels of abstraction in the DBMS?" |
| same | Q17 | "What is the ACID property in a database?" |
| same | Q18 | "What is a unique key?" |
| same | Q20 (ADO.NET, borderline) | "What is the difference between Dataset.clone() and Dataset.copy()?" |
| same (section "SQL & DBMS Concepts", not a numbered question) | topic | "Simple query writing" |
| PrepInsta "Capgemini Exceller Technical Interview Questions 2025" (25 Feb 2026), https://prepinsta.com/capgemini/exceller-technical-interview-questions/ | (no Q# given) | "What does SQL stand for? Give some advantages of Query." |

**Snippet only (not verified)**
- A PrepInsta Exceller summary listed joins, GROUP BY/HAVING, aggregate functions, keys, simple query writing, normalization basics, window functions, correlated subqueries and second-highest salary.
- The pages I opened did not show this full list.

### 1.7 HCLTech

**Online test**
- PrepInsta "HCL Computer Programming Questions 2025" (3 Feb 2025), https://prepinsta.com/hcl-computer-programming-questions-technical-sections/:
  - "HCL Placement Paper Computer Programming/ IT Fundamentals Section consists of 30 questions to be solved 30 mins". Adaptive, no negative marking.
  - **DBMS: "1-3" questions, "Medium".**
  - Other topics: Computer Basics 0-2, Data Structures 0-2, OOPS 1-3, Code I/O 1-3 (the table says 1-2), Networking 1-3, OS 1-3.
- PrepInsta "Database Management Systems Questions asked in HCL" (24 Jun 2019, old), https://prepinsta.com/database-management-systems-questions-asked-hcl/. These are MCQ-style practice items in written-test format. Exact stems:
  1. "create table apartment(ownerID varchar (5), ownername varchar(25), floor numeric(4,0), primary key (ownerID));" (which statement describes the result)
  2. "Choose the correct command to delete an attribute A from a relation R."
  3. "The ______ clause is used to list the attributes desired in the result of a query."
  4. "The attributes of a relationship are called as ______ attributes."
  5. "What are composite attributes?"
  6. "Let E be an entity set in a relationship set R. If only some entities in E participate in relationships in R, Then the participation of E in R is ______."
  7. "Which of the following is a good database management practice?"
  8. "We say that a decomposition having the property F'+ = F+ is a ______ decomposition."
  9. "If a system has entered and undesirable state due to which it is unable to continue with normal execution, it is called as ______."
  10. "Which of the following is included in the operational mechanism of the index locking protocol?"

**Technical interview questions**

| Page | Q# | Exact question |
|---|---|---|
| PrepInsta "HCL Technical Interview Questions and Answers 2023" (18 Aug 2023), https://prepinsta.com/interview-preparation/company-wise-interview-questions/hcl-technical-interview-questions/ (no round named) | Q4 | "What is a foreign key?" |
| same | Q13 | "What is the order of B+ tree?" |
| same | Q16 | "What are BLOCK statements in SQL?" |
| same | Q20 | "Name some aggregate functions." |

**Snippet only:** "What are triggers?" (PrepInsta HCL interview page, not opened).

### 1.8 IBM (Associate System Engineer)

**Online test**
- GfG "IBM Interview Experience for Associate Systems Engineer (On-Campus) 2023" (17 Oct 2023), https://www.geeksforgeeks.org/ibm-interview-experience-for-associate-systems-engineer-on-campus-2023-2/:
  - Round 1: Coding, 1 question in 45 minutes.
  - Round 2: English MCQs.
  - **No DBMS MCQs.**
- PrepInsta IBM technical page test table: "Coding Test | 1 Code and 5 MCQ". The MCQ topics are not stated.

**Interview questions**

| Page | Q# / round | Exact question |
|---|---|---|
| GfG IBM ASE 2023 (URL above) | Round 4 (Interview) | "Which database you have used in college for DBMS. (I said MySQL)" |
| same | same | "what important operations have you done in MySQL" |
| same | same | "write queries to Insert and Update" |
| same | same (project discussion) | "what are the tables used, the model and structure, important functions etc." |
| PrepInsta "IBM Technical Interview Questions and Answers 2023" (dated 28 Oct 2022), https://prepinsta.com/ibm/technical-interview-questions/ | Q6 | "State an advantage of stored procedures." |
| same | Q8 | "What is OODBMS?" |
| PrepInsta "IBM Interview Questions for Freshers 2025" (17 Feb 2026), https://prepinsta.com/interview-preparation/company-wise-interview-questions/ibm/ (heading "IBM Technical Interview Questions and Answers") | Q4 | "What do you mean by CLAUSE in SQL?" |

**Snippet only (Glassdoor reviews; the page I opened returned 403)**
- "What is SQL. How you join two different tables. Primary and foreign key etc."
- "primary key, candidate key"
- "DML, DCL, DDL, DQL, Join, Normal Forms."
- "Diff bet functions and procedure in sql."
- write a query "to delete all duplicate data in a table"
- "what is diff between sql and dbms"
- "diff b/w MS Access/Mysql/Oracle"
- A PrepInsta search summary also mentioned 3NF, joins in DBMS and "database partitioning".

### 1.9 Deloitte (NLA)

**Online test: the two sources disagree**
- PlacementPreparation, "Deloitte Latest Syllabus & Test Pattern 2026 (Updated)" (no date), https://www.placementpreparation.io/deloitte/syllabus-and-test-pattern/:
  - Language Skills 13, General Aptitude 22, **Technical Skills (MCQ) 30**, Coding 2. Total 67 questions, 90 minutes.
  - The Computer Fundamentals syllabus includes **"DBMS"**. The FAQ says "Computer Fundamentals (C, C++, DBMS, OS, Networking)".
  - No DBMS count is given.
- PrepInsta "Deloitte NLA Technical Skills Questions and Answers" (8 Jan 2025), https://prepinsta.com/?p=1606459:
  - 30 questions. Topics, each "0 – 6": Testing, Computer science, Networking, Cyber Security, Cloud computing.
  - **DBMS is not named, and the page has no DBMS questions.**
- Snippet only (Unstop, GUVI and TalentBattle, not opened):
  - "Technical MCQs: cover DBMS and SQL, OOP, operating systems, computer networks, data structures and basic cloud concepts"
  - "DBMS: Normalization, SQL queries, ACID properties."
  - interview topic "Database Management Systems (DBMS) (SQL Queries, Normalization)".

**Technical interview questions:** none found on a page I opened (see section 4).

### 1.10 Tech Mahindra

**Online test**
- PrepInsta "Tech Mahindra Computer Science" (5 Feb 2025), https://prepinsta.com/tech-mahindra-placement-papers/computer-science/:
  - 12 questions, 15 minutes, moderate, negative marking.
  - Topics: JavaScript & CSS, Email Protocol, GIT, **DBMS (0-1 question, High difficulty, High importance)**, **SQL (0-1 question, High, High)**.
  - Sample Q9: "What is the name for a relation's rows?" (options: Tuple, Degree, Entity, None)
  - Sample Q10: "What SQL term should I choose to retrieve the unique values?" (options: DISTINCTIVE, UNIQUE, DISTINCT, DIFFERENT)

**Technical interview questions**

| Page | Q# | Exact question |
|---|---|---|
| PrepInsta "Tech Mahindra Technical Interview Questions 2025" (6 Feb 2025), https://prepinsta.com/tech-mahindra-placement-papers/interview-questions/technical/ ("asked recently in the Tech Mahindra Technical Interview 2025") | Q1 | "What do you mean by normalization?" |
| same | Q3 | "What do you mean by 3NF in DBMS?" |
| same | Q16 | "What is a checkpoint in DBMS?" |

**Snippet only:** "the difference between views and constraints in SQL" (Tech Mahindra interview experience, not opened).

---

## 2. Rankings (verified pages only; snippet-only items are not counted)

### 2.1 Topics ranked by number of companies whose opened pages ask them

Interview questions and online-test MCQ items are both counted. Topic lists in test syllabi are counted separately in 2.3.

| Rank | Topic | Companies | Where (Q refs) |
|---|---|---|---|
| 1 | **Normalization / normal forms (incl. 3NF, decomposition)** | **7**: TCS, Infosys, Wipro, Accenture, Capgemini, Tech Mahindra, HCL (MCQ) | TCS NQT Q5, Q18, Q19; Infosys Q22; Wipro NTH Q13; Accenture Q17; Capgemini Q6; TechM Q1, Q3; HCL MCQ 8 (dependency-preserving) |
| 2 | **Keys and constraints (primary, foreign, unique, types of keys, integrity rules, constraint)** | **5**: TCS, Wipro, Accenture, Capgemini, HCL (interview Q4 + MCQ 1) | TCS NQT Q21, Digital Q21, Prime Q16; Wipro Q2, NTH Q19; Accenture Q2, Q11; Capgemini Q10, Q18; HCL Q4 |
| 2 | **Writing SQL queries (hands-on)** | **5**: TCS, Wipro, IBM, Cognizant (online test), Capgemini (topic only) | TCS NQT Q27, Digital Q21; Wipro Q13, Exp 1; IBM GfG Round 4; Cognizant GenC Technical Assessment "SQL" 2 Qs; Capgemini "Simple query writing" (see section 3) |
| 2 | **DBMS basics (what is DBMS / RDBMS / types / advantages / define DBMS, query, SQL)** | **5**: TCS, Infosys, Wipro, Accenture, Cognizant | TCS Q13; Infosys non-CS Q1, Q7; Wipro NTH Q20; Accenture Q1, Q21; Cognizant Exp 4 |
| 5 | **SQL command types: DDL / DML (and DELETE vs TRUNCATE vs DROP)** | **4**: Infosys, Wipro, Cognizant, TCS (5 if HCL MCQ 2, "delete an attribute" via ALTER, is counted) | Infosys Q1; Wipro NTH Q12; Cognizant Q12; TCS NQT Q23, Digital Q23 |
| 6 | **Indexing (index, clustered vs non-clustered, B+ tree, index locking)** | **3**: Infosys, Cognizant, HCL | Infosys Q25; Cognizant Q15; HCL Q13, MCQ 10 |
| 6 | **Recovery: checkpoint / failure types** | **3**: Cognizant, Tech Mahindra, HCL (MCQ 9) | Cognizant Exp 4; TechM Q16; HCL MCQ 9 |
| 6 | **Clauses / GROUP BY-HAVING / aggregates** | **3**: TCS, HCL, IBM | TCS Digital Q22 (HAVING vs WHERE); HCL Q20 (aggregate functions), MCQ 3 (SELECT clause); IBM Q4 (CLAUSE in SQL) |
| 9 | **Transactions / ACID** | **2**: TCS (3 pages), Capgemini | TCS NQT Q6, Digital Q40, Prime Q21; Capgemini Q17 |
| 9 | **Joins (types of joins / SQL joins)** | **2**: TCS, Cognizant (plus "Simple join" in the Cognizant GenC Pro test topics) | TCS GfG item 10; Cognizant Q16 |
| 9 | **Data abstraction levels / schema** | **2**: TCS, Capgemini | TCS Q19, Prime Q2; Capgemini Q14 |
| 9 | **ER model (attributes, participation, ER diagram)** | **2**: HCL, Wipro | HCL MCQs 4, 5, 6; Wipro HR round "ER diagram of my project" |
| 9 | **Stored procedures** | **2**: Wipro, IBM | Wipro Q14; IBM Q6 |
| 9 | **Project database explanation (tables, model, structure)** | **2**: IBM, Wipro | IBM GfG Round 4; Wipro Exp 2 (ER diagram of project) |
| 15 | Relational model terms (tuple), DISTINCT | 1: Tech Mahindra | TechM test MCQs Q9, Q10 |
| 15 | Views | 1: Infosys | Infosys Q8 |
| 15 | Data types (char vs varchar) | 1: Infosys | Infosys Q9 |
| 15 | SQL functions (character manipulation) | 1: TCS | TCS Prime Q7 |
| 15 | One-off and odd items | 1 each | DSN (Infosys Q16), OODBMS (IBM Q8), "BLOCK statements in SQL" (HCL Q16), Dataset.clone/copy (Capgemini Q20) |

### 2.2 Most repeated questions

These are the same question, in different wordings, seen on opened pages.

1. **"What is normalization?"**: 8 listings on 6 pages from 6 companies.
   - TCS NQT Q5, Q18, Q19; Infosys Q22; Wipro NTH Q13; Accenture Q17 ("...What are its types?"); Capgemini Q6; Tech Mahindra Q1.
   - Also "What do you mean by 3NF in DBMS?" (TechM Q3).
2. **Primary key vs unique key / unique key**: Wipro Q2, Accenture Q2, Capgemini Q18 (3 companies).
3. **Foreign key / primary vs foreign key**: TCS NQT Q21, HCL Q4, Wipro NTH Q19, TCS Digital Q21 (query) (3 companies).
4. **DDL vs DML**: Infosys Q1, Wipro NTH Q12, Cognizant Q12 (3 companies).
5. **ACID properties**: TCS NQT Q6, TCS Prime Q21, Capgemini Q17 (2 companies, 3 pages).
6. **What is DBMS / advantages of DBMS**: TCS Q13, Cognizant Exp 4, Wipro NTH Q20, Accenture Q21 (4 companies).
7. **DELETE vs TRUNCATE (vs DROP)**: TCS NQT Q23, TCS Digital Q23 (1 company, 2 pages).
8. **Levels of (data) abstraction**: TCS Q19, Capgemini Q14 (2 companies).
9. **Checkpoint in DBMS**: Cognizant Exp 4, Tech Mahindra Q16 (2 companies).
10. **Stored procedure (advantages)**: Wipro Q14, IBM Q6 (2 companies).
11. **Types of keys**: Accenture Q11. **Types of joins**: Cognizant Q16 (one each, but core).

### 2.3 Where DBMS/SQL appears in the ONLINE TEST, by company

| Company | DBMS/SQL in online test? | Evidence |
|---|---|---|
| Cognizant GenC | **Yes: 2 hands-on SQL questions** in the Technical Assessment | PrepInsta recruitment process page; interview experience page ("SQL Queries"); GenC Pro topics "Basic Query language: Simple to medium, Data Querying, Fetch, Simple join" |
| HCLTech | **Yes: DBMS 1–3 of 30** in the IT Fundamentals section | PrepInsta HCL Computer Programming page |
| Tech Mahindra | **Yes: DBMS 0–1, SQL 0–1 of 12** in the Computer Science section | PrepInsta TechM Computer Science page |
| Capgemini | **Listed as a topic ("SQL / DBMS")** in the Technical MCQs (40 questions); no count | Two PrepInsta Capgemini pages |
| Accenture | **DBMS listed** among the Pseudo Code (22 questions) topics; MS Access in MS Office (12 questions); SQL not listed | PrepInsta Accenture Technical Assessment page |
| Deloitte NLA | **Conflicting**: PlacementPreparation lists DBMS in Computer Fundamentals (30 MCQs); PrepInsta's topic list has no DBMS | Two pages (section 1.9) |
| Infosys | **Not stated** (a "Technical Ability" section exists but its contents are not given) | PrepInsta Infosys page |
| TCS NQT | **No** DBMS section in the pages I opened | PrepInsta NQT FAQ; GfG NQT 2025 |
| Wipro | **No** DBMS section | PrepInsta Wipro 2025 pattern |
| IBM | **Not found** (coding plus English; "5 MCQ" topics not stated) | GfG IBM 2023; PrepInsta IBM |

---

## 3. SQL query tasks asked (verified pages)

| Task | Company | Where |
|---|---|---|
| Retrieve the **second highest salary** | TCS | PrepInsta TCS NQT Q27 |
| Find the **maximum salary** from EMPLOYEE | Wipro | PrepInsta Wipro Interview Experience 2025, Exp 1, Round 2 (Technical) |
| **Remove duplicate rows** | Wipro | PrepInsta Wipro Q13. The page's answer groups by name, age and gender with HAVING count > 1. |
| **Declare primary key and foreign key for the same table** (self-referencing FK) | TCS Digital | PrepInsta TCS Digital Q21 |
| Write **INSERT and UPDATE** queries | IBM | GfG IBM ASE 2023, Round 4 |
| **SQL joins** (no detail) | TCS Digital | GfG TCS Digital Off-Campus, Technical Round item 10 |
| **2 SQL query questions** in the online Technical Assessment | Cognizant GenC | PrepInsta Cognizant recruitment process; GenC interview experience (Exp 2, Exp 3) |
| Basic query (simple to medium), data querying, fetch, simple join | Cognizant GenC Pro | PrepInsta GenC Pro technical page |
| "Simple query writing" (topic) | Capgemini | PrepInsta Capgemini technical interview page |
| CREATE TABLE with a primary key (read the DDL, MCQ); ALTER to drop an attribute (MCQ) | HCL | PrepInsta HCL DBMS MCQs 1, 2 (2019) |

**Snippet only (not verified)**
- Highest salary plus INNER/RIGHT OUTER/LEFT OUTER joins (TCS Digital, GfG)
- Random join query (TCS, Naukri Code360)
- Creating tables (TCS, Glassdoor)
- Two GROUP BY queries (Infosys)
- Delete all duplicate data (IBM, Glassdoor)
- Second-highest salary (TCS Digital, GfG; also Capgemini, PrepInsta)

---

## 4. Companies or pages where no DBMS question was found, and pages that failed

**Companies with no DBMS interview question found on any opened page**
- **Deloitte.** I opened only test-pattern pages: placementpreparation.io syllabus, and PrepInsta NLA Technical Skills (which had no DBMS questions). I did not open a Deloitte interview-questions page. Deloitte DBMS interview topics exist only as snippets (section 1.9).

**Pages opened that had no DBMS/SQL question**
- GfG TCS NQT 2025: DBMS was prepared but not asked.
- PrepInsta Deloitte NLA Technical Skills.
- PrepInsta Wipro Placement Papers (test pattern only).

**Blocked or not found (not read)**
- InterviewBit TCS interview questions: 403.
- Naukri Code360 Infosys experience (Dec 2025): 403.
- AmbitionBox TCS: 403.
- Glassdoor IBM review: 403.
- placementpreparation.io TCS: 404 on both URLs I tried (`/interview-questions/tcs/` and `/tcs/interview-questions/`).
- PrepInsta `/infosys/interview-questions/technical-interview-questions/`: 404.
- PrepInsta `/hcl/interview-questions/technical-interview-questions/`: 404.

**Thin evidence**
- For IBM, Tech Mahindra and HCL I found only 1–2 interview pages each, mostly old PrepInsta lists from 2022–2023.

---

## 5. What this means for the course

### 5.1 Facts (from the pages above)
- Normalization is the single most repeated topic. Every company except Cognizant, IBM and Deloitte has it on an opened page.
- Keys and constraints, DBMS basics, and DDL/DML (with DELETE/TRUNCATE/DROP) come next.
- SQL query writing is asked in interviews at TCS, Wipro and IBM. It is **tested hands-on in the Cognizant GenC online test (2 SQL questions)**.
- DBMS/SQL appear as small MCQ counts in the online tests of HCL (1–3 of 30), Tech Mahindra (0–1 DBMS + 0–1 SQL), Capgemini (listed, no count) and Accenture (DBMS inside pseudo-code topics).
- TCS NQT and Wipro online tests, as described on the pages opened, have no DBMS section. For those companies DBMS matters in the interview only.
- The questions on these pages are mostly definition-level ("What is X", "difference between X and Y"). The deepest items seen:
  - B+ tree order (HCL)
  - dependency-preserving decomposition (HCL MCQ)
  - index locking protocol (HCL MCQ)
  - 3NF (TechM)
  - clustered vs non-clustered index (Infosys)
- Interviewers at IBM and Wipro asked about the candidate's **own project database** (tables, model, ER diagram).

### 5.2 My opinion: suggested must-know set for these companies

This is my reading of the facts above, not something the sources say.

1. **Must-know (asked at 3 or more companies, or tested online):**
   - Normalization: 1NF, 2NF, 3NF, BCNF, with functional dependencies at a basic level.
   - Keys and constraints: primary, foreign, unique, candidate, super; NOT NULL / CHECK / DEFAULT; integrity rules.
   - DBMS vs file system, RDBMS, advantages.
   - DDL/DML/DCL/TCL, and DELETE vs TRUNCATE vs DROP.
   - Core SQL writing: SELECT/WHERE, ORDER BY, GROUP BY/HAVING, aggregates, DISTINCT, joins (inner/left/right/full/self), subqueries. Classic tasks: max salary, second/Nth highest salary, remove duplicates, CREATE TABLE with PK/FK including a self-referencing FK, INSERT/UPDATE.
2. **Should-know (2–3 companies):**
   - ACID and transactions.
   - Indexing: what an index is, clustered vs non-clustered, B+ tree basics.
   - Checkpoint and recovery basics.
   - Three levels of abstraction and schema.
   - ER model: attributes, participation, cardinality, drawing an ER diagram for a project.
   - Stored procedures; views; char vs varchar.
3. **Low priority (1 company, or odd):** OODBMS, DSN, "BLOCK statements", ADO.NET Dataset, index locking protocol. Mention briefly or skip.
4. **Practice format:** because Cognizant's online test is hands-on SQL, the course should include runnable query practice, not just MCQs. It should also include a "explain your project's database" exercise (IBM, Wipro).

**Caveat:** the evidence comes almost entirely from PrepInsta plus a few GfG experiences. Company-specific counts are small (1–3 pages per company), so the ranking shows a direction, not exact frequencies.
