# Lesson 1: Data, Database and DBMS  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/what-is-a-dbms/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/what-is-a-dbms) · Module: Foundations · ~12 min

**In one line:** What data, a database and a DBMS are, why we stopped keeping data in plain files, and how to answer "What is DBMS?" in an interview.

**📌 Asked in interviews as:**
- "Are you familiar with DBMS? If yes, what is it?" _(Wipro NTH technical interview questions, Q20 (PrepInsta))_
- "List different advantages of DBMS." _(TCS technical interview questions, Q13 (PrepInsta))_
- "What are the advantages of DBMS?" _(Cognizant GenC interview experience 2025, round 3 (PrepInsta))_
- "What is RDBMS?" _(Infosys interview questions, non-CS section, Q1 (PrepInsta))_
- "Define the following terms: DBMS, query, SQL?" _(Accenture technical interview questions, Q21 (PrepInsta))_

**You'll learn:**
- The difference between data, information and a database
- The problems of keeping data in plain files
- What a DBMS does, and how an app talks to it
- DBMS vs file system, and what an RDBMS is
- The interview answer for "What is DBMS?"

---

## 1. From raw data to a database  _(Concept)_

**Data** is raw facts: 101, Aarav, Pune, 8.7. On their own they mean very little.

Put them in order and they become **information**: student 101, Aarav, lives in Pune, CGPA 8.7. A **database** is an organised collection of related data, so that we can store it once and ask questions about it.

> **🌍 Real world:** Your college keeps students, courses and fees in a database. A bank keeps accounts and transactions. UPI apps, food delivery and train booking all sit on databases.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/what-is-a-dbms/1)

## 2. Life before a DBMS: data in plain files  _(Why it matters)_

Before database systems, each office kept its own files. The fees office, the library and the hostel each stored their own copy of every student.

That causes real problems: the same data is stored many times, the copies start to disagree, every new question needs a new program, two people editing together lose changes, and anyone who opens a file can read all of it.

| Problem | Meaning |
|---|---|
| Redundancy | The same data stored in many places |
| Inconsistency | Copies of the same data do not match |
| Hard access | Every new question needs a new program |
| Concurrency | Two users editing at once overwrite each other |
| Integrity and security | Rules (CGPA ≤ 10) and access control are hard to enforce |

_These are the classic reasons for database systems (Silberschatz, Korth & Sudarshan, ch. 1)._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/what-is-a-dbms/2)

## 3. A DBMS sits between the apps and the data  _(Concept)_

A **Database Management System (DBMS)** is software that stores the database and controls every access to it. MySQL, PostgreSQL and Oracle are examples.

All the apps share **one copy** of the data through the DBMS. The DBMS stores it, finds it quickly, checks permissions, keeps it correct, lets many users work at the same time, and takes backups.

> **💡 Key idea:** The classic textbook (Silberschatz, Korth and Sudarshan) defines a DBMS as a collection of interrelated data plus a set of programs to access that data.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/what-is-a-dbms/3)

## 4. How an app gets data from a DBMS  _(How it works)_

The app never opens the data files. It sends a request, usually written in **SQL**, the standard language for relational databases.

The DBMS checks that the user is allowed, finds the right row using its indexes, reads it from disk and sends back only the answer. A request like this is called a **query**.

```sql
SELECT name, cgpa
FROM Student
WHERE roll_no = 101;   -- returns: Aarav Sharma, 8.7
```
_Press "Try it" to run this on the sample database._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/what-is-a-dbms/4)

## 5. DBMS vs file system  _(Differences)_

This is one of the most asked comparisons. A file system just stores files. A DBMS manages the data inside them.

With a DBMS you keep one shared copy, rules keep the data correct, you can ask any question in SQL, transactions stop edits from clashing, and you get permissions, backup and recovery.

|  | File system | DBMS |
|---|---|---|
| Redundancy | High: copies in many files | Controlled: one shared copy |
| Consistency | Copies can disagree | Constraints keep data correct |
| Access | Write a program for each question | Ask in SQL (a query language) |
| Many users at once | Edits can overwrite each other | Transactions and locking |
| Security | Whole file or nothing | Per-user permissions |
| Backup and recovery | Manual | Built in |

> **Disadvantages of a DBMS (often asked as a follow-up):** Cost of software and hardware, more complexity, the need for trained staff, and some extra overhead, which is not worth it for a tiny one-person file.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/what-is-a-dbms/5)

## 6. RDBMS: a DBMS that stores data in tables  _(Concept)_

A **Relational DBMS (RDBMS)** stores data in **tables**, also called relations. Tables are linked to each other through common columns, like `dept_id` here.

MySQL, PostgreSQL, Oracle Database, Microsoft SQL Server and SQLite are all RDBMS products, and you use SQL with all of them. Databases that do not use tables, like MongoDB, are called NoSQL; they come in Lesson 44.

**DBMS (general)**
- Any software that manages a database
- Data can be files, documents, trees…
- Example: a document store

**RDBMS**
- Data in tables (rows and columns)
- Tables linked by keys
- SQL; examples: MySQL, PostgreSQL, Oracle

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/what-is-a-dbms/6)

## 7. How to answer "What is DBMS?"  _(Interview)_

Keep it to about thirty seconds: define it, say why we need it, give one example, then stop and let the interviewer ask the next question.

> 🗣️ **Definition:** A DBMS is software that stores, organises and manages a database, and lets users and programs create, read, update and delete data safely, usually through SQL.

> 🗣️ **30-second answer:** A database is an organised collection of related data, and a DBMS is the software that manages it, like MySQL or Oracle. Earlier, data was kept in separate files, which caused duplicate and inconsistent data and made every new question need a new program. A DBMS keeps one shared copy, enforces rules, answers queries in SQL, handles many users at once with transactions, and controls access with backup and recovery. For example, a college keeps students, courses and fees in one database.

- **What are the advantages of DBMS?** Less redundancy, consistent data, easy access through SQL, safe concurrent use (transactions), integrity rules, security (permissions), and backup and recovery.
- **What is RDBMS?** A DBMS that stores data in tables (relations) linked by keys, and is used with SQL. Examples: MySQL, PostgreSQL, Oracle, SQL Server.
- **Define DBMS, query and SQL.** DBMS: software that manages a database. Query: a request to read or change data. SQL: Structured Query Language, the standard language for writing queries on relational databases.
- **Disadvantages of DBMS?** Cost, complexity, need for trained people, and overhead that is not worth it for very small or simple data.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/what-is-a-dbms/7)

## 8. Recap  _(Recap)_

Data is raw facts. A database is organised, related data. A DBMS is the software that manages it, and an RDBMS keeps the data in linked tables. Next, we look inside a DBMS: its three levels.

- ✅ **Database** = organised collection of related data
- ✅ **DBMS** = software that stores, retrieves and protects it (MySQL, Oracle)
- ✅ File system problems: redundancy, inconsistency, hard access, clashing edits, weak security
- ✅ DBMS gives: one copy, constraints, SQL queries, transactions, permissions, backup
- ✅ **RDBMS** = data in tables linked by keys, queried with SQL

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/what-is-a-dbms/8)

