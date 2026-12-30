# Lesson 12: INSERT, UPDATE, DELETE  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/insert-update-delete/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/insert-update-delete) · Module: SQL Essentials · ~16 min

**In one line:** Change the data in tables with DML: INSERT one row, many rows or rows copied by a SELECT; UPDATE values with SET and WHERE, also from a subquery; DELETE rows and see what foreign keys do; why a broken constraint cancels the whole statement; UPSERT (ON CONFLICT, ON DUPLICATE KEY UPDATE, MERGE); and the safe way to change data inside a transaction.

**📌 Asked in interviews as:**
- "write queries to Insert and Update" _(IBM Associate System Engineer 2023, Round 4 interview (GeeksforGeeks interview experience))_
- "How do you add a record to a table?" _(DataCamp SQL interview questions, Q76)_
- "How to update a table?" _(DataCamp SQL interview questions, Q30)_
- "How do you insert many rows in a table?" _(DataCamp SQL interview questions, Q83)_
- "How can you insert NULL values in a column while inserting the data?" _(Edureka SQL interview questions, Q85)_
- "What is the purpose of the SQL MERGE statement?" _(GeeksforGeeks SQL interview questions, Q64)_
- "Which of the following command can be used to modify data in an SQL Table?" _(UGC NET Computer Science Paper 2, 6 January 2025, Shift 1 (Testbook))_

**You'll learn:**
- What INSERT, UPDATE and DELETE do, and what they leave alone
- INSERT one row, several rows, NULL and DEFAULT values, and rows copied with INSERT ... SELECT
- UPDATE with SET expressions, WHERE and subqueries
- DELETE with WHERE, and how foreign keys (CASCADE, SET NULL, NO ACTION) affect it
- Why one broken constraint cancels the whole statement, and UPSERT
- The missing-WHERE mistake, and changing data safely with BEGIN ... COMMIT / ROLLBACK
- A 30-second interview answer and the exam questions on DML

---

## 1. INSERT, UPDATE and DELETE change the rows  _(Concept)_

A table is not frozen. A new student joins, results change a CGPA, a student leaves. SQL keeps the table up to date with three commands of the **DML**, the Data Manipulation Language from Lesson 3. **INSERT** adds new rows. **UPDATE** changes values in rows that are already there. **DELETE** removes rows.

All three work on rows only. The columns, their data types and the constraints stay exactly as they were. Changing those is the job of ALTER TABLE, from Lesson 8.

Every Try it in this lesson that changes data starts with BEGIN and ends with ROLLBACK. You see the change, and then the sample database goes back to how it was. Step 6 explains why this is a good habit.

```sql
BEGIN;
INSERT INTO Student VALUES (111, 'Tanvi Desai', 10, 'Nashik', 8.3, 1);   -- add a row
UPDATE Student SET cgpa = 7.2 WHERE roll_no = 104;                        -- change a value
DELETE FROM Student WHERE roll_no = 103;                                  -- remove a row
SELECT * FROM Student;     -- 10 rows: 111 is in, 103 is gone, Sneha has 7.2
ROLLBACK;                  -- undo all three
SELECT COUNT(*) AS students FROM Student;   -- 10 again, the original rows
```
_Remove the ROLLBACK line and the changes stay in the Playground until you press "Reset database"._

| Command | What it does | Basic form | Rows it touches |
|---|---|---|---|
| INSERT | Adds new rows | `INSERT INTO t (col1, col2) VALUES (v1, v2);` | The new rows only |
| UPDATE | Changes values in existing rows | `UPDATE t SET col1 = v1 WHERE condition;` | Rows that match WHERE (all rows if there is no WHERE) |
| DELETE | Removes whole rows | `DELETE FROM t WHERE condition;` | Rows that match WHERE (all rows if there is no WHERE) |

_MySQL 8.4: "With no WHERE clause, all rows are updated" and "With no WHERE clause, all rows are deleted." SELECT is also DML, but it only reads (Lesson 9)._

> **Asked in a real interview:** An IBM Associate System Engineer interview (2023, Round 4, GeeksforGeeks experience) asked "Which database you have used in college", then "what important operations have you done in MySQL", then **"write queries to Insert and Update"**. Be ready to write all three commands on paper, with a WHERE.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/insert-update-delete/1)

## 2. INSERT: one row, many rows, or rows copied from a query  _(How it works)_

INSERT INTO names the table and, in brackets, the columns you will fill. Then VALUES gives the data, in the same order, left to right. Text and dates go in single quotes; numbers do not.

You may leave the column list out, but then you must give a value for every column, in the order the table was created. Swap two of them, like name and city here, and the database may accept it without any error. So always name the columns. A column you leave out gets its **DEFAULT** value, or NULL if it has no default. If it is NOT NULL with no default, the INSERT fails.

One INSERT can add several rows: put a comma between the brackets. And INSERT can take its rows from a SELECT instead of VALUES. That copies rows from one table into another table that already exists.

```sql
BEGIN;
-- 1. one row, every column named (the safest form)
INSERT INTO Student (roll_no, name, dept_id, city, cgpa, year)
VALUES (111, 'Tanvi Desai', 10, 'Nashik', 8.3, 1);
-- 2. only some columns: the others become NULL
INSERT INTO Student (roll_no, name) VALUES (112, 'Kunal Shah');
-- 3. several rows in one statement
INSERT INTO Student (roll_no, name, dept_id, city, cgpa, year) VALUES
  (113, 'Farhan Ali', 20, 'Bhopal', 7.6, 2),
  (114, 'Riya Sen',   30, 'Surat',  8.1, 1);
SELECT * FROM Student WHERE roll_no > 110;   -- 4 new rows; 112 has NULLs
ROLLBACK;
```
_DataCamp's list asks both "How do you add a record to a table?" (Q76) and "How do you insert many rows in a table?" (Q83). MySQL 8.4 and PostgreSQL both accept several bracketed rows after one VALUES._

```sql
BEGIN;
-- no column list: values must follow the table's column order
INSERT INTO Student VALUES (115, 'Pune', 10, 'Om Patil', 7.0, 2);   -- name and city swapped!
SELECT * FROM Student WHERE roll_no = 115;   -- name = Pune, city = Om Patil, and no error
ROLLBACK;
```
_With too few values and no column list, SQLite refuses: "table Student has 6 columns but 2 values were supplied". MySQL 8.4: without a column list, "values for every column in the table must be provided"._

```sql
DROP TABLE IF EXISTS FeePayment;   -- a small new table for this demo
CREATE TABLE FeePayment (
  pay_id   INTEGER PRIMARY KEY,
  roll_no  INTEGER NOT NULL REFERENCES Student(roll_no),
  amount   INTEGER NOT NULL CHECK (amount > 0),
  mode     VARCHAR(10) DEFAULT 'UPI'
);
INSERT INTO FeePayment (pay_id, roll_no, amount) VALUES (1, 101, 45000);           -- mode left out: DEFAULT
INSERT INTO FeePayment (pay_id, roll_no, amount, mode) VALUES (2, 102, 45000, 'Card');
INSERT INTO FeePayment (pay_id, roll_no, amount, mode) VALUES (3, 103, 20000, NULL);  -- NULL written: no default
SELECT * FROM FeePayment;   -- UPI, Card, NULL
```
_An explicit NULL wins over the DEFAULT. "Reset database" removes the FeePayment table again._

| You want | Write | Works in |
|---|---|---|
| The column's default (NULL if it has none) | Leave the column out of the list | All databases |
| NULL, even if there is a default | Write `NULL` in VALUES | All databases |
| The default, while still listing the column | `VALUES (1, 101, 45000, DEFAULT)` | MySQL, PostgreSQL. Not SQLite: "syntax error" |
| A row of defaults only | `INSERT INTO t DEFAULT VALUES;` (MySQL: `INSERT INTO t () VALUES ();`) | PostgreSQL, SQLite; MySQL with its own form |

_Edureka (SQL Q85) asks "How can you insert NULL values in a column while inserting the data?": leave the column out (implicit) or write NULL (explicit). PostgreSQL: "Each column not present in the explicit or implicit column list will be filled with a default value, either its declared default value or null if there is none." MySQL in strict mode gives an error if a column with no default gets no value._

```sql
DROP TABLE IF EXISTS Alumni;
CREATE TABLE Alumni (roll_no INTEGER PRIMARY KEY, name VARCHAR(40) NOT NULL,
                     cgpa DECIMAL(3,1), batch INTEGER DEFAULT 2027);
-- INSERT ... SELECT: copy the final-year students
INSERT INTO Alumni (roll_no, name, cgpa)
SELECT roll_no, name, cgpa FROM Student WHERE year = 4;
SELECT * FROM Alumni;   -- 101, 102, 106, each with batch 2027
```
_No VALUES keyword: the SELECT supplies the rows. Silberschatz: the SELECT "is evaluated fully before any of its results are inserted", so even `INSERT INTO t SELECT * FROM t` copies each row only once._

> **INSERT ... SELECT vs CREATE TABLE ... AS SELECT:** `INSERT INTO Alumni SELECT ...` adds rows to a table that **already exists**, and its keys and constraints check every copied row. `CREATE TABLE t AS SELECT ...` (Lesson 8) **builds a new table** with no keys. Guru99's MCQ 17 tests the order: `INSERT INTO movies_archive SELECT * FROM movies;` is right; `SELECT * FROM movies INSERT INTO movies_archive` is an error.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/insert-update-delete/2)

## 3. UPDATE: SET the new values, WHERE picks the rows  _(How it works)_

UPDATE names the table. SET says which columns get which new values, and WHERE says which rows. Only the rows that match the WHERE change, and only the columns named in SET. Every other column keeps its old value. Separate several columns with commas.

A new value can be worked out from the old one. Salary times one point one gives a ten percent raise: for each matching row, the database reads the current salary and writes the new one back. Here only the two HR employees get it.

The WHERE, and even the new value, can come from a subquery. Deepak's salary is unknown, so we set it to the lowest IT salary, which a subquery finds: 75000. In the same way, a subquery on the Department table can pick the instructors of the Electronics department by its name.

```sql
BEGIN;
UPDATE Employee
SET salary = ROUND(salary * 1.10)   -- a 10% raise
WHERE dept = 'HR';
SELECT name, dept, salary FROM Employee WHERE dept = 'HR';   -- 66000 and 52800
ROLLBACK;
```
_ROUND avoids a floating-point tail: without it, 48000 * 1.10 gives 52800.00000000001 in SQLite. GeeksforGeeks (SQL query Q41) asks the same shape: "update the GPA of all the students in 'Computer Science' MAJOR subject to 7.5"._

```sql
BEGIN;
-- several columns at once; year + 1 uses the old year
UPDATE Student SET city = 'Mumbai', year = year + 1 WHERE roll_no = 107;
SELECT * FROM Student WHERE roll_no = 107;   -- Vihaan: Mumbai, year 2
ROLLBACK;
```

```sql
BEGIN;
-- a subquery in WHERE: instructors of the department named Electronics
UPDATE Instructor SET salary = salary + 5000
WHERE dept_id IN (SELECT dept_id FROM Department
                  WHERE dept_name = 'Electronics');
SELECT name, dept_id, salary FROM Instructor;   -- Anil 96000, Neha Bose 110000
ROLLBACK;
```
_Instructor has no dept_name column, so the subquery turns the name into dept_id 20. This is exactly the UGC NET 2020 question in step 8._

```sql
BEGIN;
-- a subquery in SET: give Deepak (salary NULL) the lowest IT salary
UPDATE Employee SET salary = (SELECT MIN(salary) FROM Employee WHERE dept = 'IT')
WHERE emp_id = 10;
SELECT name, salary FROM Employee WHERE dept = 'IT';   -- Deepak now 75000
ROLLBACK;
```
_SQLite and PostgreSQL run this. MySQL 8.4 refuses it: "You cannot update a table and select directly from the same table in a subquery" (ERROR 1093). The MySQL fix is a multi-table UPDATE with a derived table._

> **Two UPDATEs: the order matters (Silberschatz):** Goal: +6000 for salaries up to 60000, +3000 for the rest. Two statements in this order go wrong: `UPDATE Employee SET salary = salary + 6000 WHERE salary <= 60000;` lifts Neha to 66000, and then `... + 3000 WHERE salary > 60000;` raises her **again**, to 69000 (Karan and Lakshmi too: 64000). One statement with CASE gives each row exactly one raise: `UPDATE Employee SET salary = CASE WHEN salary <= 60000 THEN salary + 6000 ELSE salary + 3000 END;` (Neha 66000, Karan 61000). The textbook's own example uses 3% and 5% with a 100000 limit.

> **Two engine details:** The PostgreSQL manual says SET expressions "can use the old values of this and other columns". MySQL 8.4 evaluates single-table assignments "from left to right", so in `SET col1 = col1 + 1, col2 = col1` MySQL puts the **new** col1 in col2, and its manual says this "differs from standard SQL". An UPDATE that matches no row is not an error: it simply changes 0 rows.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/insert-update-delete/3)

## 4. DELETE: remove the rows that match WHERE  _(How it works)_

DELETE FROM names the table, and WHERE picks the rows to remove. Whole rows go: you cannot delete just one value. To empty a single cell, UPDATE it to NULL. Leave the WHERE out and every row is deleted, but the empty table stays.

Foreign keys from Lesson 7 still guard the data. Deleting Aarav cascades to his three enrollment rows, because Enrollment says ON DELETE CASCADE. Deleting department 30 is refused, because a course and an instructor still point to it with the default rule, NO ACTION.

A subquery can choose the rows too. Delete the students whose CGPA is below the average: the database works out the average once, first, and then deletes. Lesson 8 compares DELETE with TRUNCATE and DROP, and Lesson 16 shows how to delete duplicate rows but keep one copy.

```sql
BEGIN;
DELETE FROM Enrollment WHERE grade IS NULL;            -- 1 row: (104, CS202)
SELECT COUNT(*) AS enrollments_left FROM Enrollment;   -- 15 of 16
ROLLBACK;
```
_DataCamp Q77: "How do you delete a record from a table?" Write `IS NULL`, never `= NULL` (Lesson 10): `WHERE grade = NULL` deletes nothing._

```sql
BEGIN;
-- every enrollment in a course of department 20 (Electronics)
DELETE FROM Enrollment
WHERE course_id IN (SELECT course_id FROM Course WHERE dept_id = 20);   -- 3 rows
-- every student below the average CGPA (the average is 7.91)
DELETE FROM Student WHERE cgpa < (SELECT AVG(cgpa) FROM Student);          -- 5 students
SELECT roll_no, name, cgpa FROM Student;   -- 101, 102, 106, 108, 110 remain
ROLLBACK;
```
_Silberschatz: as rows are deleted the average would change, so SQL first computes avg and finds all rows to delete, then deletes them "without recomputing avg or retesting the tuples". (After the delete the average of the rest is 8.68.)_

```sql
BEGIN;
SELECT COUNT(*) AS before FROM Enrollment WHERE roll_no = 101;   -- 3
DELETE FROM Student WHERE roll_no = 101;                          -- ON DELETE CASCADE
SELECT COUNT(*) AS after FROM Enrollment WHERE roll_no = 101;    -- 0
ROLLBACK;
```

```sql
DELETE FROM Department WHERE dept_id = 30;   -- fails: FOREIGN KEY constraint failed
```
_Course ME201 and Dr. Farah Khan refer to department 30 with no ON DELETE rule, so the delete is refused and nothing changes. (Student.dept_id says SET NULL, but the refusal wins.)_

| Foreign key rule on the child | DELETE of a parent row | Sample database |
|---|---|---|
| ON DELETE CASCADE | Child rows are deleted too | Enrollment.roll_no → Student |
| ON DELETE SET NULL | Child's foreign key becomes NULL | Student.dept_id → Department |
| NO ACTION (the default) / RESTRICT | The DELETE is refused | Course and Instructor → Department |

_Full details in Lesson 7. Deleting a child row (for example one enrollment) never breaks a foreign key._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/insert-update-delete/4)

## 5. Break a rule and the whole statement fails; UPSERT for expected duplicates  _(Concept)_

The DBMS checks every constraint on every INSERT, UPDATE and DELETE. If even one row breaks a rule, the whole statement fails, and none of its rows change.

Here every balance should drop by 5000. Aarav and Diya could afford it, but Rohan has only 3000, so the CHECK rule fails. The database does not change two rows and then stop. It undoes the statement, and all three balances stay as they were. The same happens when one row of a multi-row INSERT repeats a primary key.

Sometimes a repeated key is expected. Add money to a wallet, or create the wallet if it does not exist yet. That is an **UPSERT**: insert, or update if the key already exists. PostgreSQL and SQLite write ON CONFLICT, MySQL writes ON DUPLICATE KEY UPDATE, and the SQL standard has MERGE.

```sql
UPDATE Account SET balance = balance - 5000;   -- fails: CHECK constraint failed: balance >= 0
```

```sql
INSERT INTO Student (roll_no, name) VALUES (115, 'Om Patil'), (101, 'Duplicate Roll');
-- fails: UNIQUE constraint failed: Student.roll_no
```

| Rule | Breaking statement (sample database) | SQLite message |
|---|---|---|
| PRIMARY KEY / UNIQUE | `INSERT INTO Student (roll_no, name) VALUES (101, 'X');` | UNIQUE constraint failed: Student.roll_no |
| NOT NULL | `INSERT INTO Student (roll_no, city) VALUES (116, 'Mumbai');` | NOT NULL constraint failed: Student.name |
| CHECK | `UPDATE Student SET cgpa = cgpa + 1;` (Meera would have 10.4) | CHECK constraint failed: cgpa BETWEEN 0 AND 10 |
| FOREIGN KEY (child) | `UPDATE Student SET dept_id = 99 WHERE roll_no = 101;` | FOREIGN KEY constraint failed |
| FOREIGN KEY (parent) | `UPDATE Student SET roll_no = 201 WHERE roll_no = 101;` (enrollments point to 101) | FOREIGN KEY constraint failed |

_Each was run on the sample database. The UGC NET syllabus calls this "Update Operations and Dealing with Constraint Violations"._

```sql
BEGIN;
-- deposit 1000: update the account if it exists, otherwise open it
INSERT INTO Account (acc_no, holder, balance) VALUES (5003, 'Rohan Iyer', 1000)
  ON CONFLICT (acc_no) DO UPDATE SET balance = balance + excluded.balance;   -- 3000 + 1000
INSERT INTO Account (acc_no, holder, balance) VALUES (5004, 'Meera Nair', 1000)
  ON CONFLICT (acc_no) DO UPDATE SET balance = balance + excluded.balance;   -- new row
SELECT * FROM Account;   -- 5003 has 4000, 5004 is new with 1000
ROLLBACK;
```
_`excluded.balance` is the value that the INSERT tried to put in (1000); plain `balance` is the old value in the table. SQLite added UPSERT in version 3.24.0 (2018) and "follows the syntax established by PostgreSQL". `ON CONFLICT DO NOTHING` simply skips the duplicate row._

| Database | Insert-or-update in one statement |
|---|---|
| PostgreSQL, SQLite | `INSERT ... ON CONFLICT (key) DO UPDATE SET col = excluded.col` or `DO NOTHING` |
| MySQL 8.4 | `INSERT ... VALUES (...) AS new ON DUPLICATE KEY UPDATE balance = balance + new.balance` |
| SQL standard: MERGE | PostgreSQL (since version 15), Oracle, SQL Server. Not in MySQL 8.4 or SQLite |

_MySQL: if a row "would cause a duplicate value in a UNIQUE index or PRIMARY KEY, an UPDATE of the old row occurs"; the older `VALUES(balance)` form is deprecated. PostgreSQL: ON CONFLICT DO UPDATE "guarantees an atomic INSERT or UPDATE outcome". Careful: SQLite's `INSERT OR REPLACE` and MySQL's `REPLACE` delete the old row first, so columns you do not give are lost._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/insert-update-delete/5)

## 6. The classic mistake: UPDATE or DELETE without WHERE  _(Common mistake)_

The most common accident in SQL is a missing WHERE. You meant to change only Amit's salary, but you wrote UPDATE Employee SET salary equals 50000, and forgot the WHERE. All ten rows now earn 50000, even Deepak, whose salary was unknown. A DELETE without WHERE is worse: every row is gone.

By default, MySQL and SQLite save each statement the moment it finishes. This is called **autocommit**, and after it there is no undo, unless you started a transaction first.

So build a habit. First run a SELECT with the same WHERE, to see exactly which rows will change. Then BEGIN, run the change, and check the result. COMMIT keeps it; ROLLBACK undoes it. Lesson 37 covers transactions in depth.

```sql
BEGIN;
UPDATE Employee SET salary = 50000;     -- meant for Amit only: WHERE forgotten
SELECT name, salary FROM Employee;      -- all 10 rows say 50000
ROLLBACK;                               -- saved by the transaction
SELECT name, salary FROM Employee;      -- the real salaries are back
```

1. **Preview:** `SELECT * FROM Employee WHERE emp_id = 6;` shows the exact rows the change will touch.
2. **BEGIN;** (MySQL also accepts `START TRANSACTION;`).
3. **Change** with the same WHERE: `UPDATE Employee SET salary = 50000 WHERE emp_id = 6;`
4. **Check:** SELECT again, or add RETURNING to the change itself (SQLite, PostgreSQL).
5. **COMMIT;** to keep the change, or **ROLLBACK;** to undo it.

```sql
SELECT * FROM Employee WHERE emp_id = 6;              -- 1. preview: only Amit
BEGIN;                                                 -- 2.
UPDATE Employee SET salary = 50000 WHERE emp_id = 6   -- 3. change
  RETURNING emp_id, name, salary;                      -- 4. see the changed row
ROLLBACK;                                              -- 5. or COMMIT to keep it
```
_RETURNING gives back one row for every row inserted, updated or deleted. SQLite has it since 3.35.0 (2021) and models it on PostgreSQL. MySQL 8.4 has no RETURNING; check with a SELECT, or ROW_COUNT() for the number of rows._

> **Guard rails in real projects:** MySQL's safe-updates mode (`SET sql_safe_updates = 1`, or start the mysql client with `--safe-updates`) makes an UPDATE or DELETE fail if it has no key condition in WHERE and no LIMIT. MySQL 8.4: autocommit is on by default, and then "You cannot use ROLLBACK to undo the effect". SQLite: automatic transactions "are committed when the last SQL statement finishes".

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/insert-update-delete/6)

## 7. How to answer INSERT, UPDATE and DELETE questions  _(Interview)_

Interviewers usually ask you to write the statements, so say the definition in one line and then write each command with a WHERE. Mention two things that show real experience: a missing WHERE changes every row, and you make risky changes inside a transaction.

> 🗣️ **Definition:** INSERT, UPDATE and DELETE are DML commands that change the data in a table, not its structure. INSERT adds new rows, UPDATE changes column values in existing rows, and DELETE removes rows. UPDATE and DELETE use a WHERE clause to choose the rows.

> 🗣️ **30-second answer:** INSERT INTO adds rows: I name the columns and give VALUES, and one statement can add several rows, or copy rows with INSERT ... SELECT. Columns I leave out get their default or NULL. UPDATE ... SET changes values, and the new value can use the old one, like salary times 1.1. DELETE FROM removes the rows that match the WHERE. Without a WHERE, UPDATE and DELETE affect every row, so I first run a SELECT with the same WHERE and make the change inside a transaction, so I can roll it back. If any row breaks a constraint, the whole statement fails. For insert-or-update there is UPSERT: ON CONFLICT in PostgreSQL, ON DUPLICATE KEY UPDATE in MySQL, or MERGE.

- **How do you add a record, and many records, to a table?** `INSERT INTO Student (roll_no, name) VALUES (112, 'Kunal Shah');` For many rows, list several bracketed rows after one VALUES, separated by commas, or use `INSERT INTO t (cols) SELECT ...`.
- **How do you update a table? What if you forget WHERE?** `UPDATE Employee SET salary = salary + 5000 WHERE dept = 'HR';` Without WHERE every row is updated (MySQL: "With no WHERE clause, all rows are updated"). With autocommit on, that is saved at once.
- **How can you insert NULL values in a column while inserting?** Implicitly: leave the column out of the column list (it gets NULL, or its DEFAULT if it has one). Explicitly: write NULL in VALUES. Not possible for NOT NULL or primary key columns.
- **What is the difference between UPDATE and ALTER?** UPDATE is DML: it changes values in rows. ALTER TABLE is DDL: it changes the structure (add, drop or rename a column). "Raise salaries" is UPDATE; "add a bonus column" is ALTER.
- **What happens if one row of an INSERT or UPDATE breaks a constraint?** The whole statement fails with an error and none of its rows change. Earlier statements in the same transaction are not undone automatically: decide with COMMIT or ROLLBACK.
- **What is UPSERT? What is MERGE for?** UPSERT inserts a row, or updates it if its key already exists: `INSERT ... ON CONFLICT (key) DO UPDATE` (PostgreSQL, SQLite) or `ON DUPLICATE KEY UPDATE` (MySQL). MERGE is the SQL-standard statement that matches a source table with a target and updates matched rows, inserts the rest (and can delete).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/insert-update-delete/7)

## 8. Exam corner and recap  _(Recap)_

Government exams test the same ideas with a twist. In UGC NET 2020, only option A is a valid query: it finds the department's number with a subquery and then updates those employees. Option B writes UPDATE TABLE and uses a column that the table does not have, and option C uses ALTER, which never changes values. Next, in Lesson 13, we combine the rows of two tables with joins.

> **UGC NET Computer Science:** **2020 Paper 2 (Testbook):** EMPLOYEE(NAME, EID, DEPTNO, HODEID, SALARY), DEPARTMENT(DID, DNAME, HODID, HODNAME). "University decided to give all employees in the 'SCIENCE' department a 20% rise in salary. Which of the following query/queries will compute the above results?" (A) `UPDATE EMPLOYEE SET SALARY = SALARY*1.20 WHERE DEPTNO IN (SELECT DID FROM DEPARTMENT WHERE DNAME='SCIENCE');` (B) `UPDATE TABLE EMPLOYEE SET SALARY = SALARY*1.20 WHERE DNAME='SCIENCE';` (C) `ALTER TABLE EMPLOYEE SET SALARY=SALARY*1.20 WHERE DEPTNO IN (SELECT DNAME FROM DEPARTMENT WHERE DNAME ='SCIENCE')`. **Answer: (A) only.** · **6 January 2025, Shift 1:** which commands modify data in a table: INSERT, DELETE, UPDATE, SELECT? **Answer: INSERT, DELETE and UPDATE**; SELECT only reads.

> **IBPS SO IT Officer, GATE and ISRO:** **IBPS SO Mains 2024 cycle, Q36** (memory-based, Adda247): inserting a non-NULL value into a foreign key column: "The value must match an existing value in the referenced primary key or unique key column." · **IBPS SO Mains 2023 cycle, Q45:** which command is "generally rollback-able before COMMIT"? **DELETE.** · **GATE CSE 1997 (also ISRO 2016):** with S.d a foreign key to R, which operations can break referential integrity? **Insert into S and delete from R.** · **ISRO 2020 Q48:** DELETE can be undone with ROLLBACK before COMMIT, TRUNCATE cannot (Lesson 8). Full questions are in section E of the question bank.

- ✅ **INSERT INTO t (cols) VALUES (...), (...);** adds rows. Name the columns: without a list, values must follow the table's column order. Left-out columns get their DEFAULT or NULL. `INSERT INTO t SELECT ...` copies rows.
- ✅ **UPDATE t SET col = expr WHERE ...;** changes values. The expression can use the old value; WHERE and SET can use subqueries (MySQL refuses a subquery on the same table).
- ✅ **DELETE FROM t WHERE ...;** removes whole rows; foreign keys then CASCADE, SET NULL or refuse. No WHERE = every row, the table stays.
- ✅ One row breaking a constraint makes the **whole statement fail**. UPSERT: `ON CONFLICT` (PostgreSQL, SQLite), `ON DUPLICATE KEY UPDATE` (MySQL), MERGE (SQL standard).
- ✅ Safe changes: SELECT with the same WHERE first, then BEGIN, change, check, and COMMIT or ROLLBACK. Autocommit saves each statement at once.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/insert-update-delete/8)

