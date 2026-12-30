# Lesson 10: NULL Values and Three-Valued Logic  🟡 IMPORTANT

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/null-values/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/null-values) · Module: SQL Essentials · ~14 min

**In one line:** What NULL means (not zero, not blank), why "= NULL" finds nothing, the TRUE / FALSE / UNKNOWN logic behind WHERE, how NULL behaves in arithmetic, COUNT, SUM, AVG and ORDER BY, the NOT IN trap, and COALESCE / IFNULL / NVL.

**📌 Asked in interviews as:**
- "Do we consider NULL values the same as that of blank space or zero?" _(Edureka DBMS interview questions, Q6)_
- "How would you handle NULL values in SQL?" _(PrepInsta DBMS interview questions (Q32 in page order))_
- "What happens if you use COUNT() on NULLs?" _(GeeksforGeeks SQL interview questions, Q53)_
- "What is the usage of the NVL() function?" _(Tpoint Tech SQL interview questions, Q54; Edureka SQL, Q17)_
- "What are the syntax and use of the COALESCE function?" _(Edureka SQL interview questions, Q72; Tpoint Tech SQL, Q56)_
- "What will the query SELECT CASE WHEN NULL = NULL THEN 'YES' ELSE 'NO' END; return?" _(Guru99 SQL interview MCQs, Q29)_

**You'll learn:**
- What NULL means, and why it is not zero or a blank
- Why "= NULL" finds nothing, and how IS NULL / IS NOT NULL work
- Three-valued logic: TRUE, FALSE, UNKNOWN, and which rows WHERE keeps
- NULL in arithmetic, COUNT(*) vs COUNT(column), SUM, AVG and ORDER BY
- The NOT IN trap and how to avoid it
- Replacing NULL with COALESCE, IFNULL, NVL and ISNULL
- The interview answer, and the GATE / govt questions on NULL

---

## 1. NULL means "no value here"  _(Concept)_

You met NULL in Lesson 5. It is a marker that says **there is no value here**: the value is unknown, not entered yet, or does not apply. Arjun Das has not been given a department yet, so his `dept_id` is NULL.

NULL is **not zero** and **not an empty string**. Zero and an empty string are real values. NULL is the absence of a value.

Because NULL is unknown, comparing anything with it gives **UNKNOWN**, never TRUE. So the test "dept_id equals NULL" finds nobody, not even Arjun. To find missing values, SQL has two special tests: `IS NULL` and `IS NOT NULL`.

| Value | What it means | Example |
|---|---|---|
| `0` | A known number: zero | An account with balance ₹0 |
| `''` (empty string) | A known text that is empty | A student with no middle name |
| `NULL` | No value at all: unknown, missing or not applicable | Deepak Singh's salary, not entered yet |

_MySQL 8.4 docs: 0 and the empty string "are in fact values, whereas NULL means not having a value". 🟢 Oracle is the exception: it treats an empty string as NULL._

```sql
-- Wrong: = NULL is never TRUE, so nothing is found
SELECT COUNT(*) AS found FROM Student WHERE dept_id = NULL;   -- 0

-- Right: IS NULL
SELECT roll_no, name FROM Student WHERE dept_id IS NULL;      -- 109, Arjun Das
```
_IS NOT NULL does the opposite: it returns the other 9 students._

```sql
SELECT NULL = NULL, NULL <> 5, 5 + NULL, NULL IS NULL;
-- SQLite shows: NULL, NULL, NULL, 1   (NULL here means UNKNOWN; 1 means TRUE)
```
_PostgreSQL docs: "Do not write expression = NULL because NULL is not “equal to” NULL." 🟢 MySQL's `<=>` and the standard `IS NOT DISTINCT FROM` are special operators that do treat two NULLs as equal._

> **Where NULL is (and is not) allowed:** A **PRIMARY KEY** column can never be NULL, and a **NOT NULL** column rejects it (Lessons 6 and 7). A **UNIQUE** column usually allows NULLs, because two NULLs are not "equal": SQLite, PostgreSQL, MySQL and Oracle allow many, SQL Server allows only one. You store NULL by writing `NULL` in an INSERT, or by leaving a column with no DEFAULT out of the column list (Lesson 12).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/null-values/1)

## 2. TRUE, FALSE and a third answer: UNKNOWN  _(Concept)_

Normal logic has two answers, true and false. SQL adds a third, **UNKNOWN**, for any comparison with NULL. Is Arjun outside department 10? We do not know his department, so the answer is unknown.

AND, OR and NOT follow the tables on the left. An easy way to remember them: FALSE AND anything is FALSE, TRUE OR anything is TRUE, and NOT UNKNOWN is still UNKNOWN.

Now the key rule: **WHERE keeps a row only when the condition is TRUE**. FALSE rows and UNKNOWN rows are both dropped. That is why four students are in department 10, five are outside it, and Arjun is in neither list.

| A | B | A AND B | A OR B |
|---|---|---|---|
| TRUE | UNKNOWN | UNKNOWN | TRUE |
| FALSE | UNKNOWN | FALSE | UNKNOWN |
| UNKNOWN | UNKNOWN | UNKNOWN | UNKNOWN |

_And NOT UNKNOWN is UNKNOWN. Sources: Silberschatz, Korth and Sudarshan, ch. 3 slides ("Result of where clause predicate is treated as false if it evaluates to unknown"); Oracle docs ("NOT FALSE evaluates to TRUE, but NOT UNKNOWN evaluates to UNKNOWN")._

```sql
SELECT COUNT(*) AS in_10 FROM Student WHERE dept_id = 10;     -- 4
SELECT COUNT(*) AS not_10 FROM Student WHERE dept_id <> 10;   -- 5, not 6
SELECT COUNT(*) AS not_10_or_null FROM Student
WHERE dept_id <> 10 OR dept_id IS NULL;                       -- 6
```
_Ten students, but 4 + 5 = 9. Add OR … IS NULL when you want the NULL rows too._

```sql
SELECT NULL AND 0, NULL AND 1, NULL OR 1, NULL OR 0, NOT NULL;
-- SQLite: 0, NULL, 1, NULL, NULL   (1 = TRUE, 0 = FALSE, NULL = UNKNOWN)
```

> **🟢 CHECK works the other way round:** A CHECK constraint rejects a row only when the check is FALSE. So `CHECK (cgpa BETWEEN 0 AND 10)` still accepts a NULL cgpa. Add NOT NULL if the value is required (PostgreSQL docs, 5.5).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/null-values/2)

## 3. NULL in arithmetic, aggregates and ORDER BY  _(How it works)_

Arithmetic with NULL gives NULL. Deepak Singh's salary is unknown, so his salary times twelve is unknown too. Five plus NULL is NULL, not five.

Aggregate functions **skip NULL values**. COUNT(*) counts rows, so it gives 10. COUNT(salary) counts only the filled-in salaries, so it gives 9. SUM and AVG skip the NULL too, so the average is 690000 divided by 9, about 76,667, and not 69,000.

When you sort, all NULL values go to one end, and which end depends on the database. SQLite, MySQL and SQL Server put them first in ascending order. PostgreSQL and Oracle put them last.

```sql
SELECT COUNT(*), COUNT(salary), SUM(salary), ROUND(AVG(salary), 2)
FROM Employee;   -- 10, 9, 690000, 76666.67
```
_MySQL docs: aggregate functions "ignore NULL values. The exception to this is COUNT(*), which counts rows"._

```sql
SELECT name, salary, salary * 12 AS yearly
FROM Employee WHERE dept = 'IT';   -- Deepak Singh: NULL, NULL
```

| Database | Ascending (default) | Descending |
|---|---|---|
| SQLite | NULLs first | NULLs last |
| MySQL | NULLs first | NULLs last |
| SQL Server | NULLs first (lowest value) | NULLs last |
| PostgreSQL | NULLs last | NULLs first |
| Oracle | NULLs last | NULLs first |

_From each product's documentation. SQLite, PostgreSQL and Oracle also let you choose with NULLS FIRST or NULLS LAST._

```sql
SELECT name, salary FROM Employee ORDER BY salary;             -- Deepak (NULL) first
SELECT name, salary FROM Employee ORDER BY salary NULLS LAST;  -- Deepak last
```

> **Two more NULL facts:** If a column has **no** non-NULL values, SUM, AVG, MIN and MAX return NULL, while COUNT returns 0 (SQLite docs). And `COUNT(DISTINCT dept_id)` on Student is 4, but `SELECT DISTINCT dept_id` shows 5 rows: DISTINCT and GROUP BY (Lesson 11) put all NULLs together in one group.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/null-values/3)

## 4. The NOT IN trap: one NULL, zero rows  _(Common mistake)_

Task: list the employees who manage nobody. A natural query keeps each employee whose ID is NOT IN the list of manager IDs. It returns **no rows at all**, although six employees manage nobody.

The cause is one NULL in the list: Priya Menon has no manager. NOT IN means "not equal to every value in the list". For Sana, three is not one, two, five or seven, which is TRUE, but three compared with NULL is UNKNOWN. TRUE AND UNKNOWN is UNKNOWN, so WHERE drops Sana, and every other row too.

The fix: keep NULL values out of the list with IS NOT NULL, or use NOT EXISTS, which Lesson 15 covers. Plain IN is safe, because one TRUE match is enough.

```sql
-- Trap: the Playground says "No rows returned"
SELECT name FROM Employee
WHERE emp_id NOT IN (SELECT manager_id FROM Employee);
```

```sql
-- Fix: 6 rows (Sana, Vikram, Amit, Karan, Lakshmi, Deepak)
SELECT name FROM Employee
WHERE emp_id NOT IN (SELECT manager_id FROM Employee
                     WHERE manager_id IS NOT NULL);
```

```sql
SELECT name FROM Student WHERE dept_id NOT IN (10, 20);                     -- Kabir, Vihaan, Ishita
SELECT COUNT(*) AS found FROM Student WHERE dept_id NOT IN (10, 20, NULL);  -- 0
```
_A NULL written into the list breaks NOT IN in the same way._

> **💡 Key idea:** PostgreSQL docs: if there is no match and "at least one right-hand row yields null, the result of the NOT IN construct will be null, not true." MySQL documents the same rule for IN.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/null-values/4)

## 5. Show a value instead of NULL: COALESCE and friends  _(How it works)_

Often you want to show something in place of NULL: "Pending" for a missing grade, or zero for a missing amount. **COALESCE** takes a list of values and returns the first one that is not NULL.

COALESCE is standard SQL, so it works in every major database. Many databases also have an older two-value version with its own name: IFNULL in MySQL and SQLite, NVL in Oracle, and ISNULL in SQL Server.

Be careful inside calculations. Turning the unknown salary into zero changes the average from about 76,667 to 69,000. Unknown is not zero, so replace NULL values for display, and in maths only when zero is really the right meaning.

```sql
SELECT course_id, COALESCE(grade, 'Pending') AS grade
FROM Enrollment WHERE roll_no = 104;   -- CS201: B, CS202: Pending
```

```sql
SELECT ROUND(AVG(salary), 2) AS skip_null,
       AVG(COALESCE(salary, 0)) AS null_as_zero
FROM Employee;   -- 76666.67 and 69000
```

| Function | Arguments | Works in |
|---|---|---|
| `COALESCE(a, b, c, …)` | Two or more; the first non-NULL wins | SQL standard: MySQL, PostgreSQL, Oracle, SQL Server, SQLite |
| `IFNULL(a, b)` | Exactly two | MySQL, SQLite |
| `NVL(a, b)` | Exactly two | Oracle |
| `ISNULL(a, b)` | Exactly two | SQL Server |

_From the SQLite, MySQL, PostgreSQL, Oracle and SQL Server docs. Oracle: COALESCE "is a generalization of the NVL function". NVL does not exist in SQLite, so it fails in the Playground._

> **Same name, different job:** In MySQL, `ISNULL(x)` takes one value and returns 1 if it is NULL, otherwise 0: it does not replace anything. In SQL Server, `ISNULL(x, y)` does replace. 🟢 Oracle's `NVL2(x, a, b)` returns a when x is not NULL, otherwise b. `NULLIF(a, b)` works the other way: it returns NULL when a equals b.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/null-values/5)

## 6. How to answer "What is NULL?"  _(Interview)_

Keep it short: say what NULL means, say that it is not zero or blank, say how you test for it, and give one trap. Then stop and let the interviewer ask the next question.

> 🗣️ **Definition:** NULL is a marker for a missing value: the value is unknown, not available yet, or not applicable. It is not zero and not an empty string, and it is not equal to anything, not even another NULL.

> 🗣️ **30-second answer:** In SQL, NULL means "no value". For example, a new employee whose salary is not entered yet has salary NULL. Because NULL is unknown, any comparison with it, even = NULL, gives UNKNOWN, and WHERE keeps only TRUE rows, so we test with IS NULL or IS NOT NULL. Arithmetic with NULL gives NULL. SUM, AVG and COUNT of a column skip NULLs, but COUNT(*) counts every row. To show a default, I use COALESCE, or NVL in Oracle and IFNULL in MySQL. One trap: NOT IN with a NULL in the list returns no rows.

- **Is NULL the same as zero or a blank space?** No. Zero and an empty string are real values. NULL means there is no value: unknown, missing or not applicable.
- **How do you handle NULL values in SQL?** Test with IS NULL / IS NOT NULL (never = NULL), replace them with COALESCE (or IFNULL, NVL, ISNULL) when showing data, remember that aggregates skip them, and declare NOT NULL where a value is required.
- **COUNT(*) vs COUNT(column)?** COUNT(*) counts all rows. COUNT(column) counts only rows where that column is not NULL. In Employee: 10 and 9.
- **Why does WHERE salary = NULL return nothing?** A comparison with NULL gives UNKNOWN, never TRUE, and WHERE keeps only TRUE rows. Write WHERE salary IS NULL.
- **What do NVL and COALESCE do?** Both replace NULL. NVL(a, b) is Oracle's and takes exactly two values. COALESCE(a, b, c, …) is standard SQL and returns the first non-NULL of any number of values.
- **Can a primary key or a unique key be NULL?** A primary key, never. A unique key usually allows NULLs, since NULLs are not equal to each other (SQL Server allows only one).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/null-values/6)

## 7. GATE and govt exams: the NULL questions  _(GATE / Govt)_

GATE asks about NULL in two ways: a short SQL output question where you must remember that aggregates skip NULL values, and logic questions about UNKNOWN. Bank and other government papers ask what NULL means and which COUNT skips it.

In GATE IT 2004, the marks 10, 20, 30 and NULL each get plus five. NULL plus five is still NULL, and AVG skips it. So the answer is 15 plus 25 plus 35, divided by 3, which is 25.

| Exam | Question (short) | Answer |
|---|---|---|
| GATE IT 2004 Q76 | Marks 10, 20, 30, NULL. Run UPDATE marks = marks + 5, then SELECT AVG(marks). | 25: the NULL stays NULL and AVG skips it |
| GATE CSE 2000 Q2.26 | If every comparison with NULL were treated as FALSE, which pair is NOT equivalent? | (C) x ≠ 5 and NOT (x = 5) |
| UGC NET July 2016, Paper 2 Q18 | NULL values can be used for all but which one? | Filling primary-key columns with NULL (never allowed) |
| IBPS SO IT Mains, 2023 cycle Q47 | Which term represents a missing, unknown or unavailable attribute value? | Null value |
| GATE CSE 2017 Set 2 Q46 | goals > ALL (Spain's goals), but the table has no Spain rows | > ALL over an empty list is TRUE: 7 rows |

_Sources: GATE Overflow (GATE, UGC NET) and the Adda247 memory-based paper (IBPS). The SQL answers were checked by running them in SQLite. All five are in the question bank._

```sql
DROP TABLE IF EXISTS T1;
CREATE TABLE T1 (roll_no INTEGER, marks INTEGER);
INSERT INTO T1 VALUES (1, 10), (2, 20), (3, 30), (4, NULL);
UPDATE T1 SET marks = marks + 5;
SELECT AVG(marks) FROM T1;   -- 25 (GATE IT 2004 Q76)
```

> **GATE 2000 Q2.26 in one line:** Real SQL gives UNKNOWN for both x ≠ 5 and NOT (x = 5) when x is NULL, so they agree. The question treats NULL comparisons as FALSE on purpose: then x ≠ 5 is FALSE, but NOT (x = 5) is NOT FALSE, which is TRUE. The other two pairs still match.

> **An empty list is not a NULL:** GATE 2017 tested an empty subquery: x > ALL (no rows) is TRUE, and x > ANY (no rows) is FALSE. A NULL inside the list is different: if no comparison is FALSE but one is UNKNOWN, ALL gives UNKNOWN and the row is dropped (PostgreSQL docs 9.25). ANY and ALL come in Lesson 15.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/null-values/7)

## 8. Recap  _(Recap)_

NULL means no value. Any comparison with it is UNKNOWN, and WHERE keeps only TRUE rows, so test with IS NULL. Arithmetic with NULL gives NULL, aggregates skip it except COUNT star, NOT IN breaks on a NULL, and COALESCE replaces it. Next, Lesson 11 groups rows with GROUP BY and HAVING.

- ✅ **NULL** = no value (unknown, missing or not applicable). It is not 0 and not an empty string.
- ✅ Find it with **IS NULL / IS NOT NULL**; `= NULL` is never TRUE.
- ✅ **Three-valued logic**: TRUE, FALSE, UNKNOWN. WHERE keeps only TRUE rows.
- ✅ `NULL + 5` is NULL. **COUNT(*)** counts rows; COUNT(col), SUM and AVG skip NULLs.
- ✅ **NOT IN** with a NULL in the list returns no rows. Show defaults with **COALESCE** (IFNULL, NVL, ISNULL).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/null-values/8)

