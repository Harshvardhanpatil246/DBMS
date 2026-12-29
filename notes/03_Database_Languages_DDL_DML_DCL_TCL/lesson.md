# Lesson 3: Database Languages: DDL, DML, DCL, TCL  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/database-languages/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/database-languages) · Module: Foundations · ~14 min

**In one line:** The four groups of SQL commands (DDL, DML, DCL, TCL), the commands in each, DDL vs DML, and which commands can still be undone with ROLLBACK in MySQL and PostgreSQL.

**📌 Asked in interviews as:**
- "What are DDL and DML commands in SQL?" _(Infosys interview questions, CS section, Q1 (PrepInsta))_
- "What are DDL, and DML commands?" _(Wipro NTH technical interview questions, Q12 (PrepInsta))_
- "What is the difference between DDL and DML commands in DBMS?" _(Cognizant GenC technical interview questions, Q12 (PrepInsta))_
- "How many types of database languages are?" _(Tpoint Tech DBMS Q10; PrepInsta DBMS list Q46)_
- "What are the main types of SQL commands?" _(GeeksforGeeks SQL interview questions, Q27)_

**You'll learn:**
- The four groups of SQL commands and why there are groups at all
- DDL: CREATE, ALTER, DROP, TRUNCATE, RENAME
- DML: SELECT, INSERT, UPDATE, DELETE, and what DQL means
- DCL (GRANT, REVOKE) and TCL (COMMIT, ROLLBACK, SAVEPOINT)
- Which commands can be rolled back, in MySQL and in PostgreSQL
- DDL vs DML, the most asked difference
- A 30-second interview answer

---

## 1. One language, four jobs  _(Why it matters)_

A database needs four kinds of work. Someone must **build** the tables, someone must **put in and read** the data, someone must decide **who is allowed** to do what, and every change must be **saved or undone** safely.

SQL does all four jobs, so its commands are grouped by job. **DDL** defines the structure, **DML** works on the data, **DCL** controls access, and **TCL** controls transactions. In Lesson 2 you met the schema and the instance: DDL changes the schema, and DML changes the instance.

| Group | Its job | Commands |
|---|---|---|
| **DDL**: Data Definition Language | Define and change the structure | CREATE, ALTER, DROP, TRUNCATE, RENAME |
| **DML**: Data Manipulation Language | Read and change the rows | SELECT, INSERT, UPDATE, DELETE |
| **DCL**: Data Control Language | Give and take back permissions | GRANT, REVOKE |
| **TCL**: Transaction Control Language | Save or undo a group of changes | COMMIT, ROLLBACK, SAVEPOINT |

_This four-group answer is the one most interview lists give (Tpoint Tech DBMS Q10, PrepInsta Q46, GeeksforGeeks SQL Q27). Some lists add a fifth group, DQL, just for SELECT (step 3)._

> **What the textbook says:** Silberschatz, Korth and Sudarshan introduce two database languages first: a **data-definition language** and a **data-manipulation language**. Their SQL chapter then lists further parts of SQL, including **transaction control** and **authorization** (permissions). TCL and DCL are the interview names for those parts.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/database-languages/1)

## 2. DDL: build and change the structure  _(Concept)_

**DDL**, the Data Definition Language, defines the **schema**: which tables exist, their columns, their data types, and their rules such as primary keys.

**CREATE** makes a new table, **ALTER** changes it, for example by adding a column, and **RENAME** gives it a new name. **TRUNCATE** removes every row but keeps the empty table, and **DROP** removes the table completely. The DBMS records these definitions in its **data dictionary**, which holds metadata, that is, data about data.

```sql
CREATE TABLE Hostel (
  room_no  VARCHAR(6) PRIMARY KEY,
  roll_no  INTEGER REFERENCES Student(roll_no),
  block    CHAR(1)
);
-- change the structure, then rename the table
ALTER TABLE Hostel ADD COLUMN fee INTEGER;
ALTER TABLE Hostel RENAME TO Hostel_Room;
-- the definition, as stored in the data dictionary
SELECT sql FROM sqlite_master WHERE name = 'Hostel_Room';
-- TRUNCATE TABLE Hostel_Room;  (not in SQLite)
-- the table is gone:
DROP TABLE Hostel_Room;
```
_`sqlite_master` is SQLite's data dictionary: it keeps the CREATE text, updated by every ALTER. TRUNCATE works in MySQL, PostgreSQL and Oracle; SQLite has no TRUNCATE command. MySQL also has a separate `RENAME TABLE` statement._

> **📝 GATE / Govt exams:** UGC NET (December 2023, Paper 2, Q13) asked: *"CREATE TABLE T" in SQL is an example of:* Normalization, DML, DDL or Primary key. The answer is **DDL**.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/database-languages/2)

## 3. DML: put in, change, remove and read the rows  _(Concept)_

**DML**, the Data Manipulation Language, works on the **data inside** the tables. **INSERT** adds rows, **UPDATE** changes values, **DELETE** removes rows, and **SELECT** reads rows without changing them.

The textbook and the MySQL and Oracle manuals keep SELECT inside DML. Some lists put it alone in a fifth group called **DQL**, the Data Query Language. You will see both in interviews, so mention both.

There are two styles of DML. A **procedural** DML makes you say what data you want and how to get it. A **declarative**, or non-procedural, DML asks only what you want. SQL is declarative.

```sql
INSERT INTO Student VALUES (111, 'Tanvi Desai', 10, 'Nashik', 8.3, 1);
UPDATE Student SET cgpa = 7.2 WHERE roll_no = 104;
SELECT roll_no, name, cgpa FROM Student WHERE roll_no IN (104, 111);
DELETE FROM Student WHERE roll_no = 111;
-- back to 10 rows:
SELECT COUNT(*) AS students FROM Student;
```
_Four DML commands on the sample Student table. The first SELECT shows 104 with CGPA 7.2 and the new student 111._

> **📝 GATE / Govt exams:** UGC NET (6 January 2025, Shift 1) asked which commands can **modify** data in a table: INSERT, DELETE, UPDATE, SELECT. Answer: **INSERT, DELETE and UPDATE only**. SELECT only reads.

> **Inside the DBMS (awareness):** The **DDL interpreter** records DDL definitions in the data dictionary. The **DML compiler** turns a DML statement into a low-level evaluation plan and picks the cheapest plan (query optimization). Source: Silberschatz, ch. 1.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/database-languages/3)

## 4. DCL and TCL: permissions, and saving or undoing changes  _(Concept)_

**DCL**, the Data Control Language, decides who may do what. **GRANT** gives a user a permission, such as reading the Account table, and **REVOKE** takes it back. Lesson 20 covers permissions in detail.

**TCL**, the Transaction Control Language, manages a group of DML changes called a **transaction**. **COMMIT** makes the changes permanent, **ROLLBACK** undoes them, and **SAVEPOINT** marks a point that you can roll back to without losing the earlier work. Lesson 37 covers transactions fully.

```sql
-- MySQL / PostgreSQL syntax (SQLite, used by the Playground, has no GRANT)
GRANT SELECT ON Account TO clerk;      -- clerk may now read Account
REVOKE SELECT ON Account FROM clerk;   -- the permission is taken back
```

```sql
BEGIN;
UPDATE Account SET balance = balance + 500
  WHERE acc_no = 5001;
SAVEPOINT s1;
UPDATE Account SET balance = balance - 9000
  WHERE acc_no = 5001;
ROLLBACK TO SAVEPOINT s1;   -- undo the - 9000
COMMIT;                     -- keep the + 500
SELECT * FROM Account;      -- 5001: 25500
```
_MySQL writes `START TRANSACTION` (BEGIN also works). After COMMIT or a full ROLLBACK, all savepoints are deleted (MySQL manual)._

> **📝 GATE / Govt exams:** UPPCL AE (CS) 2019: *Which is not a transaction control command?* Rollback, Savepoint, **Grant**, Commit. · ISRO 2007: commands that control access to objects: **GRANT & REVOKE**. · IBPS SO IT Mains 2025 (memory-based): balance 1500, SAVEPOINT, add 100, ROLLBACK TO SAVEPOINT, COMMIT: the balance **remains the same** (1500).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/database-languages/4)

## 5. Which commands can still be undone?  _(How it works)_

By default, MySQL and PostgreSQL run in **autocommit** mode: each statement is committed the moment it succeeds. So a plain DELETE cannot be undone. To keep the choice, start a transaction with BEGIN first. Then ROLLBACK can undo your DML until you COMMIT.

DDL is where databases differ. MySQL and Oracle commit automatically around DDL, so CREATE, ALTER, DROP and TRUNCATE cannot be rolled back there, and any open transaction is committed too. PostgreSQL keeps most DDL inside the transaction, so even CREATE TABLE and TRUNCATE can be rolled back.

```sql
BEGIN;
DELETE FROM Account WHERE acc_no = 5003;
SELECT * FROM Account;   -- 2 rows
ROLLBACK;
SELECT * FROM Account;   -- 3 rows: undone
```
_The second SELECT shows all 3 accounts again: ROLLBACK undid the DELETE because it ran inside a transaction._

| Command | MySQL 8.4 (InnoDB tables) | PostgreSQL 19 |
|---|---|---|
| INSERT / UPDATE / DELETE with autocommit on | Committed at once; ROLLBACK cannot undo it | Committed at once (autocommit mode) |
| INSERT / UPDATE / DELETE after BEGIN | Can be rolled back until COMMIT | Can be rolled back until COMMIT |
| CREATE / ALTER / DROP / RENAME TABLE | Implicit commit: cannot be rolled back | Can be rolled back inside a transaction (not adding or dropping a database or tablespace) |
| TRUNCATE | Implicit commit: "cannot be rolled back" | "Transaction-safe": rolled back if the transaction does not commit |
| GRANT / REVOKE | Implicit commit | Not checked for this lesson |

_From the MySQL 8.4 manual (implicit commit, TRUNCATE TABLE, COMMIT pages), the PostgreSQL 19 docs (TRUNCATE, BEGIN) and the PostgreSQL wiki on transactional DDL. Oracle: "implicitly commits the current transaction before and after every DDL statement". SQL Server: "A TRUNCATE TABLE operation can be rolled back within a transaction."_

> **📝 GATE / Govt exams:** IBPS SO IT Mains 2023 (memory-based, Q45): *which command is generally rollback-able before COMMIT?* SELECT, COMMIT, **DELETE**, CREATE, ALTER. · IBPS SO IT Mains 2024 (Q58) asked for the **incorrect** statement, and it was: *"TRUNCATE can always be reversed using ROLLBACK regardless of the DBMS implementation."* In exams, use the classic rule (DML can be rolled back, DDL commits itself), but never accept "always" or "in every DBMS".

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/database-languages/5)

## 6. DDL vs DML  _(Differences)_

This is one of the most asked questions. **DDL** works on the structure: it creates, changes and removes tables. **DML** works on the data: it inserts, updates, deletes and reads rows.

DDL acts on a whole table at once, while DML acts on the rows you choose with WHERE. In MySQL and Oracle, DDL commits by itself, while DML can be rolled back until you commit. A quick preview: DELETE is DML, but TRUNCATE and DROP are DDL. Lesson 8 compares the three in full.

|  | DDL | DML |
|---|---|---|
| Full form | Data Definition Language | Data Manipulation Language |
| Works on | The structure (schema): tables, views, indexes | The data (rows) inside the tables |
| Commands | CREATE, ALTER, DROP, TRUNCATE, RENAME | SELECT, INSERT, UPDATE, DELETE |
| Scope | The whole table or object | The rows picked by WHERE (or all rows) |
| Rollback | Commits itself in MySQL and Oracle; PostgreSQL can roll it back | Can be rolled back before COMMIT (inside a transaction) |
| Records go to | The data dictionary (metadata) | The stored data itself |

> **Spot the wrong answer:** Some prep sites get this wrong. One SQL list says *"TRUNCATE is a DML command"* and another says *"The DML commands can only perform read-only operations on data"* (both Tpoint Tech SQL, Q48 and Q7). Two lists put DELETE under DDL (Tpoint Tech SQL Q6, Edureka SQL Q2). The MySQL manual says TRUNCATE *"is classified as a DDL statement rather than a DML statement"*, DELETE is DML, and INSERT, UPDATE and DELETE all change data.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/database-languages/6)

## 7. How to answer "What are DDL and DML commands?"  _(Interview)_

Name the four groups with two commands each, then give the difference between DDL and DML. If there is time, add one line on rollback.

> 🗣️ **Definition:** SQL commands are grouped by the job they do: DDL defines the structure of the database, DML works on the data, DCL controls permissions, and TCL controls transactions.

> 🗣️ **30-second answer:** SQL commands fall into four groups. DDL, the Data Definition Language, defines the structure with CREATE, ALTER, DROP, TRUNCATE and RENAME. DML, the Data Manipulation Language, works on the rows with SELECT, INSERT, UPDATE and DELETE; some books put SELECT in a separate group called DQL. DCL controls access with GRANT and REVOKE, and TCL controls transactions with COMMIT, ROLLBACK and SAVEPOINT. The key difference: DDL changes the structure and, in MySQL and Oracle, commits automatically, while DML changes the data and can be rolled back before COMMIT.

- **What is the difference between DDL and DML?** DDL defines or changes the structure (CREATE, ALTER, DROP, TRUNCATE, RENAME) and acts on whole tables. DML reads or changes the rows (SELECT, INSERT, UPDATE, DELETE). In MySQL and Oracle, DDL commits automatically; DML can be rolled back before COMMIT.
- **Is TRUNCATE DDL or DML?** DDL. It works on the table as a whole (MySQL drops and re-creates the table). The MySQL manual: "classified as a DDL statement rather than a DML statement". DELETE is the DML way to remove rows.
- **Is SELECT DML or DQL?** Both labels are used. The textbook and the MySQL and Oracle manuals put SELECT in DML; some lists make a separate group, DQL, for it. Say: "SELECT is DML; some books call it DQL."
- **Can DDL be rolled back?** Depends on the DBMS. MySQL and Oracle commit implicitly around DDL, so no. PostgreSQL runs most DDL inside the transaction, so CREATE TABLE or TRUNCATE can be rolled back before COMMIT.
- **What are DCL and TCL commands?** DCL: GRANT gives a permission, REVOKE takes it back. TCL: COMMIT makes a transaction permanent, ROLLBACK undoes it, SAVEPOINT marks a point to roll back to.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/database-languages/7)

## 8. Recap and a quick drill  _(Recap)_

DDL builds the structure, DML works on the rows, DCL decides who may do what, and TCL saves or undoes changes. Try the drill below before you open each answer. Next, in Lesson 4, we look at data models, types of DBMS, and one, two and three-tier architecture.

- **TRUNCATE?** **DDL.** It removes all rows but keeps the table, and works on the table as a whole.
- **SAVEPOINT?** **TCL.** It marks a point inside a transaction that you can roll back to.
- **REVOKE?** **DCL** in most lists (with GRANT). Note: Oracle's manual lists GRANT and REVOKE under DDL, and the accepted answer to UGC NET June 2014 Q50 matched REVOKE with DDL, because DCL was not an option.
- **SELECT?** **DML** (some books: **DQL**). It reads data without changing it.
- **RENAME?** **DDL.** It changes the name of a table, which is part of the structure.
- **INSERT, UPDATE, DELETE?** **DML.** They change the rows.

- ✅ **DDL** defines the structure: CREATE, ALTER, DROP, TRUNCATE, RENAME
- ✅ **DML** works on rows: SELECT, INSERT, UPDATE, DELETE (SELECT is sometimes called **DQL**)
- ✅ **DCL** controls access (GRANT, REVOKE); **TCL** controls transactions (COMMIT, ROLLBACK, SAVEPOINT)
- ✅ DML can be rolled back before COMMIT; DDL commits itself in MySQL and Oracle, but PostgreSQL can roll it back
- ✅ SQL is a **declarative** (non-procedural) language: you say what you want, not how

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/database-languages/8)

