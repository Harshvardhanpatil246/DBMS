# Lesson 17: Views and Materialized Views  🟡 IMPORTANT

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/views/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/views) · Module: Advanced SQL · ~15 min

**In one line:** A view is a named, stored SELECT query that you use like a table (a virtual table with no rows of its own). Why views are used (hide columns or rows, hide a join, a stable interface), CREATE VIEW, CREATE OR REPLACE and DROP VIEW, why a view always shows current data, which views can be updated (and WITH CHECK OPTION), and materialized views, which store the result and need REFRESH. With the two most asked differences: view vs table and view vs materialized view.

**📌 Asked in interviews as:**
- "What is a view in DBMS? How does it differ from a table?" _(GeeksforGeeks DBMS interview questions, Q14 (the question is on 14 of the 20 lists counted for this course; also Final Round AI Q16))_
- "What is a View?" _(Infosys technical questions for CS candidates, Q8 (PrepInsta); also Guru99 SQL Q14, Edureka SQL Q104)_
- "What is purpose of using views?" _(Tpoint Tech DBMS interview questions, Q67 (also Edureka SQL Q105 "What are Views used for?", Final Round AI Q47))_
- "What is the use of the "WITH CHECK OPTION" in SQL views?" _(GeeksforGeeks DBMS interview questions, Q53)_
- "What is a materialized view and how does it differ from a standard view?" _(GeeksforGeeks SQL interview questions, Q59 (also GeeksforGeeks DBMS Q47, GUVI Q23, DataCamp DBMS, Final Round AI Q52))_
- "Can we still use a view if the original table is deleted?" _(DataCamp SQL interview questions, Q64 (and Q63 "Can we create a view based on another view in SQL?"))_

**You'll learn:**
- What a view is: a stored query, a virtual table with no data of its own
- Why use views: security, simplicity and a stable interface
- CREATE VIEW, querying a view, a view on a view, CREATE OR REPLACE and DROP VIEW
- Why a view always shows current data, and what happens if its table is dropped
- Which views can be updated, and what WITH CHECK OPTION does
- Materialized views and REFRESH; view vs table vs materialized view
- A 30-second interview answer for "What is a view?"
- How ISRO, UGC NET and GATE ask about views

---

## 1. A view is a saved query that looks like a table  _(Concept)_

A **view** is a named SELECT query that is saved in the database. You use it like a table, so it is often called a **virtual table**.

Here the view cs_students saves the query "students of department 10". The view stores no rows of its own. Each time you select from it, the database runs the saved query on the Student table, the **base table**, and you get four rows: Aarav, Diya, Sneha and Meera.

That is also the most asked difference: a table stores data, a view stores only a query.

```sql
BEGIN;
CREATE VIEW cs_students AS
SELECT roll_no, name, cgpa
FROM Student
WHERE dept_id = 10;

SELECT * FROM cs_students;   -- 4 rows: 101, 102, 104, 108

-- what is saved: only the query text
SELECT type, name, sql FROM sqlite_schema WHERE type = 'view';
ROLLBACK;   -- the view disappears again
```
_BEGIN … ROLLBACK keeps the Playground clean (Lesson 12). SQLite: "The CREATE VIEW command assigns a name to a pre-packaged SELECT statement." PostgreSQL: "The view is not physically materialized. Instead, the query is run every time the view is referenced in a query."_

> **Where it was asked:** **Infosys**: PrepInsta, Infosys technical questions for CS candidates, Q8 "What is a View?". The lists: "What is a view in DBMS? How does it differ from a table?" (GeeksforGeeks DBMS Q14) is on **14 of the 20** general lists counted for this course, rank 9 of all DBMS questions. For example GeeksforGeeks SQL Q2, Tpoint Tech SQL Q24, Guru99 SQL Q14, GUVI Q17, DataCamp SQL Q62, Edureka SQL Q104, Final Round AI Q16.

> **One name space:** A view and a table cannot have the same name. MySQL 8.4: "Within a database, base tables and views share the same namespace". In SQLite, `CREATE VIEW Student AS …` fails with "table Student already exists".

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/views/1)

## 2. Why use views: security, simplicity, a stable interface  _(Why it matters)_

Views solve three everyday problems. **Security**: the company phone list should not show salaries. A view with only emp_id, name and dept hides the salary column, and a WHERE clause can hide rows, such as everyone outside Sales.

**Simplicity**: write a long join once, inside a view, and everyone queries the short name.

**A stable interface**: if the tables are later split or renamed, you change only the view's query. Programs that read the view keep working. That is logical data independence from Lesson 2.

```sql
BEGIN;
-- 1. security: a phone list without salaries
CREATE VIEW emp_directory AS
SELECT emp_id, name, dept FROM Employee;
SELECT * FROM emp_directory;   -- 10 rows, no salary column

-- 2. simplicity: hide a join
CREATE VIEW student_info AS
SELECT s.roll_no, s.name, d.dept_name, s.cgpa
FROM Student s LEFT JOIN Department d ON d.dept_id = s.dept_id;
SELECT name, dept_name FROM student_info WHERE cgpa >= 9;   -- Diya, Meera: Computer Science
ROLLBACK;
```
_A row filter works the same way: `CREATE VIEW sales_team AS SELECT emp_id, name, salary FROM Employee WHERE dept = 'Sales';` shows only Pooja, Karan and Lakshmi._

> **A view hides data only together with permissions:** If users can still read Employee itself, the view hides nothing. With GRANT (Lesson 20) a user gets SELECT on emp_directory and no access to Employee: that is column-level security. PostgreSQL: "By default, access to the underlying base relations referenced in the view is determined by the permissions of the view owner." ISRO asked this in 2025 (step 8).

> **What the lists say:** Tpoint Tech DBMS Q67 ("What is purpose of using views?"): security by "hiding parts of database from the users", data from several tables, the same data seen in different ways. Edureka SQL Q105 ("What are Views used for?"): restricting access, simplifying complex queries, data independence. Final Round AI Q47 adds the costs: "performance overhead", dependencies, and "complex views may not be updatable".

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/views/2)

## 3. CREATE, use, change and drop a view  _(How it works)_

CREATE VIEW, a name, AS, and then any SELECT makes a view. After that you query it like a table: add WHERE, ORDER BY or a join. You can even build a view on another view, sometimes called a nested view.

To change the query, MySQL and PostgreSQL have CREATE OR REPLACE VIEW. SQLite does not, so there you drop the view and create it again. DROP VIEW removes only the saved query. The rows stay in the Student table.

```sql
BEGIN;
CREATE VIEW cs_students AS
SELECT roll_no, name, cgpa FROM Student WHERE dept_id = 10;

SELECT name, cgpa FROM cs_students WHERE cgpa > 9 ORDER BY cgpa DESC;   -- Meera 9.4, Diya 9.1

-- a view on a view
CREATE VIEW cs_toppers AS SELECT * FROM cs_students WHERE cgpa >= 9;
SELECT * FROM cs_toppers;   -- Diya, Meera

DROP VIEW cs_toppers;
DROP VIEW cs_students;
SELECT COUNT(*) AS students FROM Student;   -- still 10: dropping a view deletes no data
ROLLBACK;
```

```sql
-- MySQL / PostgreSQL: change the query of an existing view
CREATE OR REPLACE VIEW cs_students AS
SELECT roll_no, name, cgpa, city FROM Student WHERE dept_id = 10;

DROP VIEW IF EXISTS cs_students;
```
_MySQL 8.4: "The CREATE VIEW statement creates a new view, or replaces an existing view if the OR REPLACE clause is given." PostgreSQL: the new query "must generate the same columns" in the same order, "but it may add additional columns to the end of the list" (city here). SQLite has `CREATE VIEW IF NOT EXISTS` but no OR REPLACE: it reports "near "OR": syntax error"._

> **Spot the wrong syntax:** Edureka DBMS, SQL section Q10 ("…mention the steps to create, update and drop a view") writes `CREATE VIEW OR REPLACE ViewName AS …`. The correct order is `CREATE OR REPLACE VIEW`. Note also that "update a view" can mean two things: **change its query** (this step) or **change data through it** (step 5). DataCamp SQL Q63 asks "Can we create a view based on another view in SQL?": yes, "nested views", but long chains are hard to read and debug.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/views/3)

## 4. A view always shows the current data  _(Example)_

Because a view stores no rows, it can never be out of date. Watch the picture. We raise Sneha's CGPA in the Student table, and the view shows the new value at once. We add a new Computer Science student, Riya, and she appears in the view too. Nobody touched the view.

The flip side: a view depends on its tables. Drop the Student table and the view breaks. PostgreSQL refuses to drop a table that a view uses, unless you add CASCADE, which drops the view as well.

```sql
BEGIN;
CREATE VIEW cs_students AS
SELECT roll_no, name, cgpa FROM Student WHERE dept_id = 10;

UPDATE Student SET cgpa = 7.6 WHERE roll_no = 104;
INSERT INTO Student VALUES (111, 'Riya Sen', 10, 'Mumbai', 8.8, 1);

SELECT * FROM cs_students;   -- 5 rows: Sneha now 7.6, Riya is new
ROLLBACK;   -- Student is back to its 10 rows
```

```sql
-- PostgreSQL
DROP TABLE Student;           -- refused: the view cs_students (and Enrollment's foreign key) depend on it
DROP TABLE Student CASCADE;   -- drops the table AND the view; from Enrollment only the foreign key goes
```
_PostgreSQL DROP TABLE: "to drop a table that is referenced by a view … CASCADE must be specified", and CASCADE "will remove a dependent view entirely, but in the foreign-key case it will only remove the foreign-key constraint"; RESTRICT, which refuses, "is the default". SQLite lets you drop the table; using the view then fails with "no such table: main.Student". DataCamp SQL Q64 ("Can we still use a view if the original table is deleted?"): "Not in a usable way"._

> **Half true on one list:** The Indeed India database page says that because views store no data, restructuring the base tables does not affect them. Adding a column is harmless, but MySQL 8.4 says a view's definition is "frozen" at creation time: with `SELECT *`, new columns do not appear in the view, and "columns dropped from the table result in an error when selecting from the view". Lesson 2 said the same: drop a column a view uses, and the view breaks.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/views/4)

## 5. Can you INSERT, UPDATE or DELETE through a view?  _(How it works)_

Sometimes. An UPDATE on a view really changes its base table, so it only works when every row of the view comes from exactly one row of one table. A simple view, one table with plain columns, is updatable in MySQL and PostgreSQL.

A view with GROUP BY, DISTINCT, an aggregate like AVG, or UNION is read-only: if you change a department's average, which rows should change? In SQLite, which the Playground runs, every view is read-only.

WITH CHECK OPTION stops an insert or update that would move a row out of the view.

```sql
-- MySQL / PostgreSQL
CREATE VIEW toppers AS
SELECT roll_no, name, cgpa FROM Student WHERE cgpa >= 9.0;

UPDATE toppers SET cgpa = 9.3 WHERE roll_no = 102;   -- works: Diya's row in Student changes
UPDATE toppers SET cgpa = 8.5 WHERE roll_no = 102;   -- also works, and Diya vanishes from the view

CREATE VIEW dept_avg AS
SELECT dept, AVG(salary) AS avg_salary FROM Employee GROUP BY dept;
UPDATE dept_avg SET avg_salary = 70000 WHERE dept = 'HR';   -- error: the view is not updatable
```
_MySQL 8.4: "For a view to be updatable, there must be a one-to-one relationship between the rows in the view and the rows in the underlying table"; aggregate functions, DISTINCT, GROUP BY, HAVING and UNION make it not updatable. PostgreSQL: "exactly one entry in its FROM list", and no DISTINCT, GROUP BY, HAVING, LIMIT, OFFSET, UNION or aggregates. For INSERT, MySQL also needs "all columns in the base table that do not have a default value" in the view._

```sql
-- MySQL / PostgreSQL: keep rows inside the view
CREATE OR REPLACE VIEW toppers AS
SELECT roll_no, name, cgpa FROM Student WHERE cgpa >= 9.0
WITH CHECK OPTION;

UPDATE toppers SET cgpa = 8.0 WHERE roll_no = 108;   -- rejected: Meera would leave the view
INSERT INTO toppers VALUES (112, 'Kavya Rao', 7.5);   -- rejected too: 7.5 < 9.0
-- MySQL: ERROR 1369 (HY000): CHECK OPTION failed '<database>.toppers'
```
_MySQL: it "prevents visible rows from being updated to nonvisible rows" and blocks inserts that the WHERE clause rejects; the default scope is CASCADED (the conditions of underlying views are checked too). PostgreSQL: new rows "are checked to ensure that they are visible through the view". Asked as GeeksforGeeks DBMS Q53._

```sql
DROP VIEW IF EXISTS toppers_sqlite;
CREATE VIEW toppers_sqlite AS
SELECT roll_no, name, cgpa FROM Student WHERE cgpa >= 9.0;
SELECT * FROM toppers_sqlite;   -- Diya, Meera

UPDATE toppers_sqlite SET cgpa = 9.3 WHERE roll_no = 102;
-- SQLite: cannot modify toppers_sqlite because it is a view
```
_SQLite: "You cannot DELETE, INSERT, or UPDATE a view. Views are read-only in SQLite. However, in many cases you can use an INSTEAD OF trigger on the view" (triggers: Lesson 19). This Try-it leaves the small view in the Playground; **Reset database** removes it._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/views/5)

## 6. Materialized views: the result is stored, and must be refreshed  _(Differences)_

A **materialized view** saves the query and also stores its result, like a table. Reading it is fast, because nothing is recomputed. That helps heavy reports, such as totals over millions of orders.

The price: the stored result can go **stale**. In the picture, Ritu joins HR. The normal view shows three HR staff at once, but the materialized view still shows two, until someone runs REFRESH MATERIALIZED VIEW.

PostgreSQL and Oracle have materialized views. MySQL and SQLite do not: there you keep a summary table yourself and rebuild it when needed.

```sql
-- PostgreSQL
CREATE MATERIALIZED VIEW dept_pay_mv AS
SELECT dept, COUNT(*) AS staff, SUM(salary) AS total
FROM Employee GROUP BY dept;   -- the query runs now; the result is stored

INSERT INTO Employee VALUES (11, 'Ritu Sharma', 'HR', 52000, 5);
SELECT * FROM dept_pay_mv WHERE dept = 'HR';   -- still HR | 2 | 108000 (stale)

REFRESH MATERIALIZED VIEW dept_pay_mv;          -- runs the query again, replaces the rows
SELECT * FROM dept_pay_mv WHERE dept = 'HR';   -- HR | 3 | 160000
```
_PostgreSQL 19: the query "is executed and used to populate the view at the time the command is issued … and may be refreshed later using REFRESH MATERIALIZED VIEW"; it "is similar to CREATE TABLE AS, except that it also remembers the query". REFRESH "completely replaces the contents". Access "is often much faster", but "the data is not always current". Oracle can refresh ON COMMIT or ON DEMAND; its old keyword is SNAPSHOT._

```sql
BEGIN;
-- a normal view, and a stored copy (what MySQL and SQLite users do instead)
CREATE VIEW dept_pay AS
SELECT dept, COUNT(*) AS staff, SUM(salary) AS total FROM Employee GROUP BY dept;
CREATE TABLE dept_pay_copy AS SELECT * FROM dept_pay;

INSERT INTO Employee VALUES (11, 'Ritu Sharma', 'HR', 52000, 5);
SELECT * FROM dept_pay WHERE dept = 'HR';        -- HR | 3 | 160000: current
SELECT * FROM dept_pay_copy WHERE dept = 'HR';   -- HR | 2 | 108000: stale
ROLLBACK;
```

|  | Table | View | Materialized view |
|---|---|---|---|
| Stores | the rows (the data) | only the SELECT | the SELECT and its result |
| Space | yes | almost none | yes, like a table |
| Data is | what you stored | always current | as of the last refresh |
| Reading it | fast | runs the query every time | fast: nothing recomputed |
| INSERT / UPDATE | yes | simple views only (not in SQLite) | PostgreSQL: no, REFRESH instead |
| Made with | CREATE TABLE | CREATE VIEW | CREATE MATERIALIZED VIEW (PostgreSQL, Oracle) |

_PostgreSQL: "the materialized view cannot subsequently be directly updated". "What is a materialized view?" is on 5 lists: GeeksforGeeks DBMS Q47, GeeksforGeeks SQL Q59, GUVI Q23, DataCamp DBMS, Final Round AI Q52. MySQL 8.4 has no CREATE MATERIALIZED VIEW statement._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/views/6)

## 7. How to answer "What is a view?"  _(Interview)_

Start with the one-line definition: a view is a virtual table defined by a stored query. Then say what it does not do: it stores no data, so it is always current. Give one use with an example, such as hiding the salary column. If they ask for the difference from a table or a materialized view, compare what each one stores. Bring up updatable views only if they ask, and keep it to the one-table rule.

> 🗣️ **The key idea:** A view is a named, stored SELECT query that you use like a table: a virtual table. It stores no rows; the database runs its query every time the view is used, so it always shows current data. A materialized view also stores the result, so it is fast to read but has to be refreshed.

> 🗣️ **30-second answer:** A view is a virtual table defined by a SELECT query that is saved in the database. It does not store data itself: when I query the view, the database runs the saved query on the base tables, so the result is always up to date. We use views for security, for example a view of Employee without the salary column, for simplicity, by hiding a complex join behind a short name, and to give programs a stable interface when the tables change. A simple view on one table can even be updated in MySQL or PostgreSQL. A materialized view is different: it stores the query result physically, so reads are fast, but it must be refreshed, for example with REFRESH MATERIALIZED VIEW in PostgreSQL.

- **What is a view?** A virtual table defined by a stored SELECT query. It holds no data of its own; selecting from it runs the query on the base tables.
- **View vs table?** A table stores rows. A view stores only the query and builds its rows when used: almost no space, always current, can combine several tables. Only simple views can be updated.
- **Why use views?** Security (hide columns or rows; with GRANT users get the view, not the table), simplicity (hide joins), a stable interface for programs (logical data independence), and reuse of a query.
- **Can we update a view?** Yes, if each view row comes from one row of one table: no GROUP BY, DISTINCT, aggregates or UNION (MySQL, PostgreSQL). SQLite views are read-only. WITH CHECK OPTION rejects changes that would move a row out of the view.
- **What is a materialized view?** A view whose result is stored physically. Fast to read, takes space, can be stale; refresh it with REFRESH MATERIALIZED VIEW (PostgreSQL) or ON COMMIT / ON DEMAND (Oracle). MySQL has none.
- **View on a view? Base table dropped?** A view can be built on another view (a nested view). If its base table is dropped, the view stops working; PostgreSQL refuses the DROP unless you add CASCADE, which drops the view too.

> **How often each part was asked:** What is a view / view vs table: **14 of 20 lists** (rank 9) and Infosys Q8. Uses of views: Tpoint Tech DBMS Q67, Edureka SQL Q105, Final Round AI Q47, DataCamp SQL Q62. Materialized views: **5 lists**. WITH CHECK OPTION: GeeksforGeeks DBMS Q53. View on a view, dropped base table: DataCamp SQL Q63, Q64. Create, update and drop steps: Edureka DBMS SQL Q10.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/views/7)

## 8. Exam corner and recap  _(Recap)_

Exams ask views as short facts. ISRO in 2025 asked which statement about views is true: views can restrict access to sensitive columns. They do not store a copy, they can be queried like tables, and some of them can be updated.

UGC NET in November 2017 asked whether a view is a stored procedure that runs on an event, or a virtual table: it is a virtual table. And GATE 2026 matched the external schema with views, as in Lesson 2.

Next, Lesson 18: window functions.

| Paper | What it asks | Answer |
|---|---|---|
| ISRO SC (CS) 2025, Q43 (official paper) | "Which of the following statement is true about database views?" | (b) "Views can be used to restrict access to sensitive columns" |
| UGC NET CSE Nov 2017, Paper 2, Q16 | (i) "a special stored procedure executed when certain event occurs"; (ii) "a virtual table, which occurs after executing a pre-compiled query" | Only (ii) is true |
| GATE CSE 2026 Set 2, Q5 | Match logical, physical and external schema with relations, file organization and indexes, views | External schema → views (Lesson 2) |
| ISRO 2007, Q50 | "A view of database that appears to an application program is known as" | Subschema (not "virtual table") |
| LMRC Assistant Manager IT 2018 | "Which of the following is considered a virtual table and DOES NOT necessarily exist in physical form?" | View |

_The ISRO 2025 paper has no key: (b) is this course's answer, checked against the MySQL and PostgreSQL docs. The other answers are as posted on GATE Overflow and Testbook (community or site answers, not official keys). No GATE question on CREATE VIEW, updatable views or materialized views was found. Full questions: section E of the question bank._

- ✅ **A view** is a named, stored SELECT: a virtual table with no rows of its own. A table stores data; a view stores a query.
- ✅ **Uses**: security (hide columns or rows, together with GRANT), simplicity (hide joins), a stable interface (logical data independence).
- ✅ **SQL**: `CREATE VIEW v AS SELECT …`, then query it like a table; `CREATE OR REPLACE VIEW` (MySQL, PostgreSQL); `DROP VIEW v` removes only the query.
- ✅ **Always current**: change the base table and the view shows it. **Updatable** only when each view row is one table row (no GROUP BY, DISTINCT, aggregates, UNION); SQLite views are read-only; `WITH CHECK OPTION` keeps rows inside the view.
- ✅ **Materialized view**: stores the result: fast to read, but stale until `REFRESH MATERIALIZED VIEW` (PostgreSQL, Oracle; not MySQL or SQLite).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/views/8)

