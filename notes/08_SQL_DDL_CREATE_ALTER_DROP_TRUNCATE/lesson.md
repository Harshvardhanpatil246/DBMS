# Lesson 8: SQL DDL: CREATE, ALTER, DROP, TRUNCATE  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/sql-ddl/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/sql-ddl) · Module: SQL Essentials · ~16 min

**In one line:** Build tables with CREATE TABLE, choose data types (CHAR vs VARCHAR), change tables with ALTER TABLE, copy a table's structure, and remove data with DELETE, TRUNCATE or DROP, including what each one does to rollback, triggers and auto-increment in MySQL and PostgreSQL.

**📌 Asked in interviews as:**
- "What is the difference between DELETE and TRUNCATE in SQL?" _(TCS NQT interview questions, Q23 (PrepInsta))_
- "Explain the difference between Drop, Truncate and Delete." _(TCS Digital interview questions, Q23 (PrepInsta))_
- "What is the difference between a char and a varchar?" _(Infosys interview questions, CS section, Q9 (PrepInsta))_
- "Write queries to declare the primary key and foreign key for the same table." _(TCS Digital interview questions, Q21 (PrepInsta))_
- "What is the purpose of the ALTER command in SQL?" _(GeeksforGeeks SQL interview questions, Q46)_
- "How can you create an empty table from an existing table?" _(Guru99 SQL interview questions, Q45)_

**You'll learn:**
- Write CREATE TABLE with data types and column-level and table-level constraints
- Choose data types, and explain CHAR vs VARCHAR
- Change a table with ALTER TABLE: add, drop, rename and modify columns
- Copy a table's structure, with or without its data
- What DELETE, TRUNCATE and DROP each remove
- DELETE vs TRUNCATE vs DROP in depth, with rollback in MySQL and PostgreSQL
- A 30-second interview answer

---

## 1. CREATE TABLE: build the empty table first  _(Concept)_

Before you can store a single student or book, the table must exist. **DDL**, the Data Definition Language from Lesson 3, builds it, and the command is **CREATE TABLE**.

You give the table a name and list its columns. Each column has a **data type**, and it can have rules called **constraints**, such as PRIMARY KEY or NOT NULL. A rule written next to one column is a **column-level** constraint. A rule written after all the columns is a **table-level** constraint, and you need that form when the rule uses two or more columns.

The result is an empty table with zero rows. INSERT fills it later, in Lesson 12.

```sql
DROP TABLE IF EXISTS BookIssue;   -- start fresh if you ran this before
CREATE TABLE BookIssue (
  issue_id    INTEGER PRIMARY KEY,           -- column-level rules
  roll_no     INTEGER NOT NULL,
  book_code   CHAR(6) NOT NULL,
  issue_date  DATE NOT NULL,
  fine        DECIMAL(6,2) DEFAULT 0 CHECK (fine >= 0),
  FOREIGN KEY (roll_no) REFERENCES Student(roll_no),   -- table-level rules
  UNIQUE (roll_no, book_code, issue_date)
);
INSERT INTO BookIssue (issue_id, roll_no, book_code, issue_date)
  VALUES (1, 101, 'DB0042', '2026-12-01');
SELECT * FROM BookIssue;   -- fine shows 0, the DEFAULT
```
_The new table appears in the Playground's table list. One book issued to student 101; `fine` was not given, so the DEFAULT 0 was used._

**Column-level constraint**
- Written inside one column's definition
- `issue_id INTEGER PRIMARY KEY`
- NOT NULL always goes here (SQLite: "may only be attached to a column definition")

**Table-level constraint**
- Written after all the columns
- `FOREIGN KEY (roll_no) REFERENCES Student(roll_no)`
- Needed for rules on 2+ columns: `UNIQUE (roll_no, book_code, issue_date)`, a composite PRIMARY KEY

> **🎯 Interview:** TCS Digital (PrepInsta, Q21) asked: *"Write queries to declare the primary key and foreign key for the same table."* The course's Employee table does exactly that: `emp_id INTEGER PRIMARY KEY` and `manager_id INTEGER REFERENCES Employee(emp_id)`, a foreign key that points back to its own table (each employee's manager is also an employee).

> **✅ Tip:** `CREATE TABLE IF NOT EXISTS t (…)` does nothing, with no error, when the table already exists (SQLite docs). Give constraints names, such as `CONSTRAINT chk_fine CHECK (fine >= 0)`, so you can drop them later by name. The rules themselves (keys, CHECK, foreign keys) are explained in Lessons 6 and 7.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/sql-ddl/1)

## 2. Data types, and CHAR vs VARCHAR  _(Differences)_

A **data type** decides what a column may hold and how it is stored. Whole numbers use INTEGER. Exact decimals, like money or CGPA, use DECIMAL: DECIMAL(5,2) means five digits in all, two of them after the point, so it holds up to 999.99. Dates use DATE, and text uses CHAR or VARCHAR.

**CHAR(n)** is fixed length: every value takes n characters, and shorter values are padded with spaces. **VARCHAR(n)** is variable length: it stores only the characters you give, plus a small length prefix, up to a maximum of n. So CHAR suits codes that always have the same length, like a six-digit PIN code, and VARCHAR suits names and emails.

Oracle's variable type is **VARCHAR2**, and its manual says to use VARCHAR2, not VARCHAR. One honest warning: the Playground runs SQLite, which ignores the length in brackets, so it cannot show padding or length errors.

| Type | Holds | Example |
|---|---|---|
| `INTEGER` (`INT`), `SMALLINT`, `BIGINT` | Whole numbers | `roll_no INTEGER` → 101 |
| `DECIMAL(p,s)` = `NUMERIC(p,s)` | Exact decimals: p digits in all, s after the point | `cgpa DECIMAL(3,1)` → 8.7 · `DECIMAL(5,2)` → −999.99 to 999.99 |
| `REAL`, `DOUBLE PRECISION` | Approximate (floating-point) numbers | a sensor reading |
| `CHAR(n)` | Fixed-length text, padded with spaces | `pin CHAR(6)` → 411001 |
| `VARCHAR(n)` | Variable-length text, at most n characters | `name VARCHAR(40)` → Aarav Sharma |
| `DATE`, `TIME`, `TIMESTAMP` | A date · a time of day · a date and time | `issue_date DATE` → 2026-12-01 |
| `BOOLEAN` | true / false | `is_hosteller BOOLEAN` |

_All of these names are in the SQL standard (PostgreSQL 19 docs, ch. 8). MySQL: DECIMAL "store[s] exact numeric data values ... for example with monetary data". Oracle uses `NUMBER(p,s)` and `VARCHAR2(n)`._

**CHAR(n): fixed length**
- Always takes n characters; short values are padded with spaces
- MySQL removes the padding again when you read the value
- MySQL: n from 0 to 255
- Best for fixed-size codes: PIN, IFSC, PAN, a one-letter grade

**VARCHAR(n): variable length**
- Stores only the characters given, up to n
- Plus a 1- or 2-byte length prefix (MySQL)
- MySQL: n from 0 to 65,535 (shared row-size limit)
- Best for names, emails, addresses

> **"Is CHAR faster?" It depends on the DBMS:** Many prep sites say CHAR is faster. The PostgreSQL manual says the opposite for PostgreSQL: *"There is no performance difference among these three types ... in fact character(n) is usually the slowest of the three because of its additional storage costs."* Safe answer: CHAR saves the length prefix for truly fixed-size values; VARCHAR saves space when lengths vary.

```sql
DROP TABLE IF EXISTS TypeTest;
CREATE TABLE TypeTest (pin CHAR(6), name VARCHAR(5), cgpa DECIMAL(3,1));
INSERT INTO TypeTest VALUES ('411001', 'Aarav Sharma', 8.7);
SELECT pin, name, length(name) AS name_length, typeof(cgpa) AS cgpa_type
FROM TypeTest;   -- SQLite kept all 12 characters!
```
_SQLite ignores the (5): lengths in brackets "are ignored by SQLite" (SQLite docs). MySQL in strict mode refuses this INSERT with an error, and PostgreSQL says "value too long for type character varying(5)". Never rely on SQLite to check lengths._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/sql-ddl/2)

## 3. ALTER TABLE: change a table that already has data  _(How it works)_

Tables change after they are built. The library now wants a return date, or a column needs a better name. You do not drop and rebuild the table. You use **ALTER TABLE**, and the rows already inside stay.

ALTER TABLE can **add** a column, **drop** a column, **rename** a column or the whole table, **change a column's type**, and **add or drop a constraint**. A new column gets NULL, or its default value, in the old rows.

Changing a type is where products differ. MySQL writes MODIFY, and PostgreSQL writes ALTER COLUMN with TYPE. SQLite, used by the Playground, allows only adding, dropping and renaming.

| Task | MySQL 8.4 | PostgreSQL 19 |
|---|---|---|
| Add a column | `ADD return_date DATE` | `ADD COLUMN return_date DATE` |
| Drop a column | `DROP COLUMN return_date` | same |
| Change a type | `MODIFY book_code CHAR(8)` | `ALTER COLUMN book_code TYPE CHAR(8)` |
| Rename a column | `RENAME COLUMN fine TO late_fee` | same |
| Rename the table | `RENAME TO LibraryIssue` | same |
| Add a constraint | `ADD CONSTRAINT chk_fee CHECK (late_fee >= 0)` | same |
| Drop a constraint | `DROP CONSTRAINT chk_fee` | same |
| Set a default | `ALTER late_fee SET DEFAULT 0` | `ALTER COLUMN late_fee SET DEFAULT 0` |

_Every line starts with `ALTER TABLE BookIssue` and ends with a semicolon, for example `ALTER TABLE BookIssue ADD return_date DATE;`. From the MySQL 8.4 and PostgreSQL 19 ALTER TABLE pages. MySQL also has `CHANGE old new type` (rename and retype together) and a separate `RENAME TABLE` statement. Careful: MySQL's MODIFY replaces the whole column definition, so repeat NOT NULL or DEFAULT if you want to keep them._

```sql
DROP TABLE IF EXISTS Club;
DROP TABLE IF EXISTS StudentClub;
CREATE TABLE Club (club_id INTEGER PRIMARY KEY, name VARCHAR(30) NOT NULL);
INSERT INTO Club VALUES (1, 'Coding Club'), (2, 'Music Club');
ALTER TABLE Club ADD COLUMN faculty_id INTEGER;   -- old rows get NULL
SELECT * FROM Club;
ALTER TABLE Club RENAME COLUMN name TO club_name;
ALTER TABLE Club DROP COLUMN faculty_id;
ALTER TABLE Club RENAME TO StudentClub;
SELECT * FROM StudentClub;              -- both rows are still there
SELECT sql FROM sqlite_master WHERE name = 'StudentClub';
```
_SQLite supports only RENAME TO, RENAME COLUMN, ADD COLUMN and DROP COLUMN. An added column may not be PRIMARY KEY or UNIQUE, and a NOT NULL column needs a non-NULL default. For other changes SQLite rebuilds: create a new table, copy the rows across, drop the old table, rename the new one (SQLite docs)._

> **📝 GATE / Govt exams:** UGC NET (2020 paper, as given by Testbook): which queries drop the column SALARY from EMPLOYEE? (A) `ALTER TABLE EMPLOYEE DROP SALARY CASCADE;` (B) `ALTER TABLE EMPLOYEE DROP SALARY RESTRICT;` (C) `ALTER EMPLOYEE DROP SALARY;`. Answer: **(A) and (B) only**; (C) has no TABLE keyword. RESTRICT refuses if another object depends on the column; CASCADE drops those objects too. In PostgreSQL, RESTRICT is the default.

> **ALTER is not UPDATE:** ALTER TABLE changes the **structure** (DDL). UPDATE changes **values in rows** (DML, Lesson 12). "Add a city column" is ALTER TABLE; "change Sneha's city to Mumbai" is UPDATE.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/sql-ddl/3)

## 4. Copy a table: with its data, or the structure only  _(Example)_

Before a risky change, developers often make a copy. **CREATE TABLE ... AS SELECT** builds a new table from the result of a query: the same column names, and the rows that the query returns.

To copy only the **structure**, add a condition that is never true, such as WHERE 1 = 0. No row passes it, so you get an empty table with the same columns. Interviewers ask this as: create an empty table from an existing table.

One catch: a copy made this way has **no primary key and no constraints** in SQLite, and MySQL creates no indexes for it. In MySQL, **CREATE TABLE ... LIKE** copies the column definitions and the indexes too, but not the foreign keys.

```sql
DROP TABLE IF EXISTS Student_copy;
DROP TABLE IF EXISTS Student_empty;
-- structure + data
CREATE TABLE Student_copy AS SELECT * FROM Student;
-- structure only: the WHERE is never true, so no row is copied
CREATE TABLE Student_empty AS SELECT * FROM Student WHERE 1 = 0;
SELECT (SELECT COUNT(*) FROM Student_copy)  AS copy_rows,
       (SELECT COUNT(*) FROM Student_empty) AS empty_rows;   -- 10 and 0
SELECT sql FROM sqlite_master WHERE name = 'Student_empty';
```
_The last line shows the copy's definition: `roll_no INT, name TEXT, dept_id INT, city TEXT, cgpa NUM, year INT`. The PRIMARY KEY, the foreign key and both CHECK rules are gone. SQLite docs: "A table created using CREATE TABLE AS has no PRIMARY KEY and no constraints of any kind."_

| DBMS | Structure only (0 rows) | Structure + data |
|---|---|---|
| MySQL | `CREATE TABLE s2 LIKE Student;` (keeps column definitions and indexes, not foreign keys) | `CREATE TABLE s2 AS SELECT * FROM Student;` (no indexes created) |
| PostgreSQL, SQLite | `CREATE TABLE s2 AS SELECT * FROM Student WHERE 1 = 0;` | `CREATE TABLE s2 AS SELECT * FROM Student;` |
| SQL Server | `SELECT * INTO s2 FROM Student WHERE 1 = 2;` | `SELECT * INTO s2 FROM Student;` |

_MySQL 8.4: CREATE TABLE ... LIKE makes "an empty table based on the definition of another table, including any column attributes and indexes", but not "any foreign key definitions"; CREATE TABLE ... SELECT "does not automatically create any indexes for you". The SQL Server line is the answer given on Guru99 (SQL Q45)._

> **🎯 Interview:** Asked as *"How can you create an empty table from an existing table?"* (Guru99 SQL Q45), *"How do I create empty tables with the same structure as another table?"* (Edureka SQL Q14) and *"Write a query to create a new table which consists of data and structure copied from the other table"* (GeeksforGeeks SQL query Q40). Mention that keys and constraints are not copied: it shows real understanding.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/sql-ddl/4)

## 5. Removing data: DELETE, TRUNCATE or DROP  _(How it works)_

There are three ways to remove things, and they remove different amounts. **DELETE** removes the rows you choose with WHERE, or every row if you leave WHERE out. It is DML: it works row by row, and the table stays.

**TRUNCATE** removes every row at once, and it takes no WHERE. The empty table stays, with its columns, constraints and indexes. It is DDL: MySQL actually drops and re-creates the table, which is much faster than deleting rows one by one.

**DROP TABLE** removes the table itself: its data, its structure, and its indexes, triggers and constraints. After that the name no longer exists, so any query on it fails.

```sql
DROP TABLE IF EXISTS Acc_copy;
CREATE TABLE Acc_copy AS SELECT * FROM Account;
DELETE FROM Acc_copy WHERE balance < 5000;   -- only Rohan's row
SELECT * FROM Acc_copy;                      -- 2 rows left
DELETE FROM Acc_copy;                        -- no WHERE: every row
SELECT COUNT(*) AS rows_left FROM Acc_copy;  -- 0, but the table is still there
DROP TABLE Acc_copy;                         -- now the table itself is gone
SELECT COUNT(*) AS tables_named_acc_copy FROM sqlite_master WHERE name = 'Acc_copy';   -- 0
```
_We work on a copy of Account, so the real table is safe. SQLite has no TRUNCATE statement: a DELETE with no WHERE (on a table with no triggers) uses its "truncate optimization", which erases the whole table without visiting each row (SQLite docs)._

```sql
-- MySQL, PostgreSQL, Oracle, SQL Server (not SQLite)
TRUNCATE TABLE Acc_copy;              -- every row gone, the table stays
DROP TABLE IF EXISTS Acc_copy;        -- no error if it is already gone
-- PostgreSQL extras
TRUNCATE Acc_copy RESTART IDENTITY;   -- also restart its id counter
TRUNCATE Department CASCADE;          -- also empties tables whose foreign keys point here
```
_With IF EXISTS, a missing table gives a note instead of an error (MySQL 8.4 and PostgreSQL 19 DROP TABLE pages). TRUNCATE CASCADE is from the PostgreSQL TRUNCATE page._

> **Which one should you use?:** Some rows → `DELETE ... WHERE`. Empty a big table but keep it → `TRUNCATE` (use DELETE instead if delete triggers must run or other tables point to it with a foreign key). The table is not needed any more → `DROP TABLE`. Before any DELETE, run a SELECT with the same WHERE to see exactly which rows will go.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/sql-ddl/5)

## 6. DELETE vs TRUNCATE vs DROP, in depth  _(Differences)_

This is the most asked question of this lesson: eighteen of the twenty interview lists we checked ask it, and so do TCS interview pages. The basics are simple. DELETE is DML and removes chosen rows. TRUNCATE is DDL and empties the table. DROP is DDL and removes the table.

The tricky part is **rollback**. In MySQL and Oracle, TRUNCATE and DROP commit by themselves, so ROLLBACK cannot undo them. PostgreSQL is different: inside a transaction, even TRUNCATE and DROP can be rolled back. And DELETE can be rolled back only inside a transaction. With autocommit on, which is the default, it is saved the moment it runs.

Three more facts: TRUNCATE does not fire delete triggers; in MySQL it resets the auto-increment counter, while DELETE does not; and you cannot TRUNCATE a table that other tables point to with a foreign key.

|  | DELETE | TRUNCATE | DROP |
|---|---|---|---|
| Group | DML | DDL | DDL |
| Removes | Rows that match WHERE (all if no WHERE) | All rows; no WHERE | The whole table |
| Table after | Stays | Stays, empty | Gone |
| Undo in MySQL | In a transaction | No: implicit commit | No: implicit commit |
| Undo in PostgreSQL | In a transaction | In a transaction | In a transaction |
| Undo in Oracle | Until COMMIT | No | No ¹ |
| Undo in SQL Server | In a transaction | In a transaction | Not checked |
| Delete triggers | Fire | Do not fire ² | Dropped |
| Auto-increment | Keeps counting | Reset ³ | Gone |
| Speed, big table | Slow: row by row | Fast | — |
| Foreign keys point here | Allowed; rows checked | Refused ⁴ | Refused ⁴ |

_¹ Oracle can bring a dropped table back from its recycle bin with FLASHBACK TABLE, unless PURGE was used. ² PostgreSQL fires ON TRUNCATE triggers instead. ³ MySQL and SQL Server reset the counter; PostgreSQL keeps it unless you add RESTART IDENTITY; after DELETE, MySQL does not reuse a deleted maximum value. ⁴ TRUNCATE is refused in MySQL (InnoDB), Oracle and SQL Server, and PostgreSQL needs CASCADE. DROP: MySQL only with foreign_key_checks off; PostgreSQL CASCADE removes the other table's foreign key; Oracle uses CASCADE CONSTRAINTS. Also: MySQL TRUNCATE reports "0 rows affected", meaning "no information". Sources: MySQL 8.4 manual (TRUNCATE TABLE, DELETE, DROP TABLE, implicit commit, CREATE TRIGGER, foreign keys); PostgreSQL 19 docs (TRUNCATE, DROP TABLE) and wiki (transactional DDL); Oracle Database 23 SQL reference; Microsoft SQL Server docs (TRUNCATE TABLE)._

```sql
DROP TABLE IF EXISTS Acc_copy;
CREATE TABLE Acc_copy AS SELECT * FROM Account;
BEGIN;
DELETE FROM Acc_copy;                                  -- every row
SELECT COUNT(*) AS inside_transaction FROM Acc_copy;   -- 0
ROLLBACK;
SELECT COUNT(*) AS after_rollback FROM Acc_copy;       -- 3: the DELETE is undone
BEGIN;
DROP TABLE Acc_copy;
ROLLBACK;
SELECT COUNT(*) AS after_drop_rollback FROM Acc_copy;  -- 3: even the DROP is undone
DROP TABLE Acc_copy;
```
_SQLite behaves like PostgreSQL here: inside BEGIN, even DROP TABLE is undone by ROLLBACK (we ran this on the sample database). MySQL would commit the DROP at once._

```sql
-- MySQL 8.4
START TRANSACTION;
TRUNCATE TABLE Acc_copy;   -- an implicit COMMIT happens here
ROLLBACK;                  -- nothing left to undo: the rows are gone

-- PostgreSQL 19
BEGIN;
TRUNCATE Acc_copy;
ROLLBACK;                  -- the rows are back
```
_MySQL: "Truncate operations cause an implicit commit, and so cannot be rolled back." PostgreSQL: "the truncation will be safely rolled back if the surrounding transaction does not commit."_

```sql
DROP TABLE Department;   -- fails: Instructor and Course rows still point at it
```
_Expected: "FOREIGN KEY constraint failed", and Department stays. With foreign keys on, SQLite first runs a hidden DELETE on the table; a foreign-key violation makes the DROP fail (SQLite docs)._

> **Spot the wrong answer:** Five lists state that TRUNCATE "cannot be rolled back" as if it were true everywhere (GeeksforGeeks DBMS Q19, Tpoint Tech DBMS Q46, Guru99 SQL Q24, Edureka SQL Q49, GUVI Q16): true for MySQL and Oracle, false for PostgreSQL and SQL Server. PrepInsta's TCS Digital answer (Q23) has it backwards: TRUNCATE "It's possible to revert", DELETE "There is no way back". Tpoint Tech says TRUNCATE "doesn't maintain a log"; SQL Server's manual says it logs the page deallocations, which is far less than DELETE's one entry per row, but not nothing. DataCamp (SQL Q73) gets it right: DELETE "is reversible only if wrapped in a transaction".

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/sql-ddl/6)

## 7. How to answer "DELETE vs TRUNCATE vs DROP"  _(Interview)_

Give one line for each command, then two or three differences, then one honest line on rollback. That order shows the basics first and the real-world detail last.

> 🗣️ **Definition:** DDL commands define the structure: CREATE TABLE builds a table, ALTER TABLE changes it, TRUNCATE empties it and DROP TABLE removes it. DELETE is a DML command that removes rows.

> 🗣️ **30-second answer:** DELETE is a DML command. It removes the rows that match a WHERE condition, or all rows without one, row by row, so it fires delete triggers and can be rolled back inside a transaction. TRUNCATE is DDL. It removes all rows at once but keeps the empty table, so it is much faster, takes no WHERE clause, does not fire delete triggers, and in MySQL resets the auto-increment counter. DROP is DDL that removes the whole table, its structure and its data. One caution: whether TRUNCATE and DROP can be rolled back depends on the database. MySQL and Oracle commit them automatically, while PostgreSQL can roll them back inside a transaction.

- **What is the difference between DELETE and TRUNCATE?** DELETE (DML) removes chosen rows with WHERE, row by row, fires delete triggers, and can be rolled back inside a transaction. TRUNCATE (DDL) removes all rows at once, keeps the table, takes no WHERE, is faster, and fires no delete triggers. In MySQL TRUNCATE commits implicitly and resets AUTO_INCREMENT.
- **What is the difference between TRUNCATE and DROP?** TRUNCATE empties the table but keeps its structure (columns, constraints, indexes), so you can insert again at once. DROP removes the table itself; queries on it then fail.
- **Can TRUNCATE be rolled back?** It depends on the DBMS. MySQL and Oracle: no (implicit commit). PostgreSQL and SQL Server: yes, inside a transaction that has not committed.
- **What is the difference between CHAR and VARCHAR?** CHAR(n) is fixed length: values are padded with spaces to n. VARCHAR(n) is variable length: it stores only the actual characters plus a 1- or 2-byte length prefix. CHAR suits fixed-size codes; VARCHAR suits names and emails. Oracle uses VARCHAR2.
- **How do you add, rename or drop a column?** `ALTER TABLE t ADD col type;` · `ALTER TABLE t RENAME COLUMN old TO new;` · `ALTER TABLE t DROP COLUMN col;`. The existing rows stay; a new column starts as NULL or its default.
- **How do you create an empty table with the same structure as another?** `CREATE TABLE t2 AS SELECT * FROM t1 WHERE 1 = 0;` (or `CREATE TABLE t2 LIKE t1;` in MySQL, which also copies indexes). Keys and constraints are not copied by the AS SELECT form.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/sql-ddl/7)

## 8. Exam corner and recap  _(Recap)_

Bank and government exams test the same facts, often with a twist in the wording. Read the exam questions below, then the five takeaways. Next, in Lesson 9, you start reading data with SELECT, WHERE and ORDER BY.

> **IBPS SO IT Officer (memory-based papers, Adda247):** **Mains 2024, Q58:** which statement about DROP and TRUNCATE is **incorrect**? (a) DROP removes both the table structure and table data (b) TRUNCATE removes all rows while preserving the table structure (c) TRUNCATE is generally faster than DELETE (d) *TRUNCATE can always be reversed using ROLLBACK regardless of the DBMS implementation* (e) DROP removes associated indexes and constraints. **Answer: (d).** · **Mains 2023, Q45:** which command is generally rollback-able before COMMIT? SELECT, COMMIT, **DELETE**, CREATE, ALTER. **Answer: DELETE.**

> **ISRO and UGC NET:** **ISRO 2020, Q48:** DELETE vs TRUNCATE: after TRUNCATE, COMMIT and ROLLBACK cannot retrieve the lost data, while DELETE allows it (GATE Overflow accepts options A and C, which say the same thing). · **UGC NET June 2015, Q18:** DROP TABLE cannot drop a table referenced by a **foreign key** constraint. · **UGC NET December 2018 (Testbook):** VARCHAR(20) holding 'xyz' and CHAR(20) holding 'lmnop' take **3 and 20** characters. · **UGC NET December 2023, Q13:** "CREATE TABLE T" is an example of **DDL**.

- ✅ **CREATE TABLE** = name + columns + data types + constraints (column-level, or table-level when a rule uses 2+ columns)
- ✅ **CHAR(n)** is fixed and padded; **VARCHAR(n)** stores only the data plus a length prefix (Oracle: VARCHAR2)
- ✅ **ALTER TABLE** adds, drops, renames and retypes columns and adds or drops constraints; the rows stay
- ✅ **DELETE** (DML) removes chosen rows; **TRUNCATE** (DDL) empties the table; **DROP** (DDL) removes the table
- ✅ Rollback depends on the DBMS: MySQL and Oracle commit TRUNCATE and DROP at once, PostgreSQL can roll them back, and DELETE is undoable only inside a transaction

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/sql-ddl/8)

