# Lesson 9: SELECT, WHERE, ORDER BY, DISTINCT, LIKE, IN, BETWEEN  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/select-where/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/select-where) · Module: SQL Essentials · ~16 min

**In one line:** Your first real queries: pick columns with SELECT, filter rows with WHERE (AND, OR, NOT, LIKE, IN, BETWEEN), remove duplicates with DISTINCT, sort with ORDER BY and take the top rows with LIMIT, plus the order in which the database works through a query.

**📌 Asked in interviews as:**
- "How do you perform pattern matching in SQL ?" _(GeeksforGeeks SQL interview questions, Q14)_
- "How to write an SQL query to find students' names starting with 'A'?" _(Tpoint Tech SQL interview questions, Q46)_
- "How to select unique records from a table?" _(Guru99 SQL interview questions, Q48)_
- "How to fetch alternate records from a table?" _(Guru99 SQL interview questions, Q47)_
- "What is the default ordering of data using the ORDER BY clause? How could it be changed?" _(Tpoint Tech SQL Q58; Edureka SQL Q70)_
- "What SQL term should I choose to retrieve the unique values?" _(Tech Mahindra online test, sample Q10 (PrepInsta))_
- "Which SQL operator is used to filter rows by checking whether a value matches any value in a specified list?" _(IBPS SO IT Officer Mains 2023 cycle, Q24 (Adda247, memory-based))_

**You'll learn:**
- How SELECT and FROM pick columns, and what * and AS do
- How WHERE filters rows with comparisons, AND, OR, NOT, and why AND is applied before OR
- Pattern matching with LIKE, lists with IN, ranges with BETWEEN
- Removing duplicate rows with DISTINCT
- Sorting with ORDER BY and taking the top rows with LIMIT / OFFSET (TOP, FETCH FIRST)
- The logical order FROM → WHERE → SELECT → ORDER BY, and the interview answers
- How GATE and IBPS SO ask this topic

---

## 1. SELECT picks the columns, FROM names the table  _(Concept)_

A query is a question you ask a table. The answer is a new, temporary table. **FROM** says which table to read, and **SELECT** lists the columns you want to see.

Here we ask for only the name and the CGPA, so all ten students come back, but with just two columns. A star, `SELECT *`, means every column. You can also rename a column in the result with **AS**, for example `name AS student`. In Lesson 8 you created tables; now we read them.

```sql
SELECT name, cgpa
FROM Student;
-- 10 rows, 2 columns
```

```sql
SELECT *
FROM Student;
-- 10 rows, every column
```

```sql
SELECT name AS student, cgpa AS score
FROM Student;
-- same data, new column names
```
_**AS** gives a column (or a table) a new name in the result: an *alias*. The textbook notes the keyword AS is optional; writing it is clearer._

```sql
SELECT dept_name,
       budget / 100000.0 AS budget_lakh
FROM Department;
-- 9.0, 6.5, 5.0, 4.2
```
_A SELECT can compute new columns. In SQLite, dividing two whole numbers drops the decimals, so we write 100000.0._

> **✅ Tip:** SQL keywords and names are not case-sensitive: `select`, `SELECT` and `Select` are the same. We write keywords in capitals only so they stand out. Text *values* inside quotes are a different story (see LIKE in step 3).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/select-where/1)

## 2. WHERE keeps only the rows that pass the test  _(How it works)_

**WHERE** checks a condition on every row and keeps only the rows where it is true. Conditions use comparisons: equal, not equal, less than, greater than, and so on. Text values go in single quotes, like `'Pune'`; numbers do not.

Combine conditions with **AND** (both must be true), **OR** (at least one is true) and **NOT** (turns true into false). Here we want Computer Science students, department 10, with CGPA above 8. Sneha is in department 10, but her CGPA is 6.9, so AND rejects her.

Careful: **AND is applied before OR**, just as multiplication comes before addition. When you mix them, put brackets around the OR part.

| Operator | Meaning | Example |
|---|---|---|
| `=` | equal | `city = 'Pune'` |
| `<>` (or `!=`) | not equal | `dept_id <> 10` |
| `<`  `>`  `<=`  `>=` | less / greater (or equal) | `cgpa >= 8` |
| AND | both conditions true | `dept_id = 10 AND cgpa > 8` |
| OR | at least one true | `city = 'Pune' OR city = 'Kochi'` |
| NOT | reverses a condition | `NOT city = 'Pune'` |

_The textbook lists `<`, `<=`, `>`, `>=`, `=` and `<>`; `!=` also works in MySQL, PostgreSQL and SQLite._

```sql
SELECT *
FROM Student
WHERE dept_id = 10 AND cgpa > 8;
-- Aarav, Diya, Meera
```

> **The AND-before-OR trap:** We want students from Pune or Kochi with CGPA above 9. Without brackets, the database reads `city = 'Pune' OR (city = 'Kochi' AND cgpa > 9)`, so every Pune student comes back, even Sneha with 6.9. Run both queries below and compare.

```sql
SELECT name, city, cgpa FROM Student
WHERE city = 'Pune'
   OR city = 'Kochi' AND cgpa > 9;
-- 3 rows: wrong
```

```sql
SELECT name, city, cgpa FROM Student
WHERE (city = 'Pune' OR city = 'Kochi')
  AND cgpa > 9;
-- 1 row: Meera
```
_Order of the logical operators (PostgreSQL and SQLite docs): NOT first, then AND, then OR._

> **📌 Note:** To find a missing value, write `dept_id IS NULL`, not `dept_id = NULL` (that matches nothing, even Arjun). Lesson 10 explains why.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/select-where/2)

## 3. LIKE for patterns, IN for lists, BETWEEN for ranges  _(How it works)_

**LIKE** matches text against a pattern. A percent sign stands for any number of characters, even none, and an underscore stands for exactly one character. So `'A%'` means "starts with A", and it finds Aarav, Ananya and Arjun.

**IN** checks whether a value is one of a list: city in Pune, Delhi or Kochi gives four students. **BETWEEN** checks a range, and both ends are included: CGPA between 7 and 8 includes Ishita with exactly 8.0.

Each one has a NOT form: NOT LIKE, NOT IN and NOT BETWEEN.

| Pattern | Means | Matches in Student |
|---|---|---|
| 'A%' | starts with A | Aarav, Ananya, Arjun |
| '%a' | ends with a | Aarav Sharma, Vihaan Gupta |
| '%sh%' | contains "sh" | Aarav Sharma, Ishita Joshi |
| '_i%' | second letter is i | Diya Patel, Vihaan Gupta |
| '% S%' | a word after a space starts with S | Aarav Sharma, Kabir Singh |

_🟢 To search for a real % or _, mark it with an escape character, e.g. `LIKE '100\%' ESCAPE '\'` (textbook example)._

```sql
SELECT name, city
FROM Student
WHERE name LIKE 'A%';
-- Aarav, Ananya, Arjun
```

```sql
SELECT name, city
FROM Student
WHERE city IN ('Pune', 'Delhi', 'Kochi');
-- 4 rows
```

```sql
SELECT name, cgpa
FROM Student
WHERE cgpa BETWEEN 7 AND 8;
-- 4 rows; Ishita (8.0, shown as 8) is in
```

**IN**
- A list of exact values
- city IN ('Pune', 'Delhi')
- same as `city = 'Pune' OR city = 'Delhi'`

**BETWEEN**
- A range, both ends included
- cgpa BETWEEN 7 AND 8
- same as `cgpa >= 7 AND cgpa <= 8`

> **Is LIKE case-sensitive? It depends on the database:** The SQL textbook says patterns are case sensitive, and **PostgreSQL** follows that (it adds `ILIKE` to ignore case). **SQLite**, our Playground, ignores case for English letters, so `'a%'` also finds Aarav. **MySQL** ignores case with its default collation (utf8mb4_0900_ai_ci). Also write the smaller value first in BETWEEN: `BETWEEN 8 AND 7` returns no rows.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/select-where/3)

## 4. DISTINCT removes duplicate rows  _(How it works)_

SQL keeps duplicate rows in a result unless you ask otherwise. Ten employees work in only four departments, so selecting the department column gives IT four times and Sales three times.

Write **DISTINCT** right after SELECT, and each different row appears only once: four rows. DISTINCT compares the **whole row**. With two columns, department and salary, a row is dropped only when both values repeat, so we get eight rows.

```sql
SELECT DISTINCT dept
FROM Employee;
-- Management, IT, HR, Sales
```

```sql
SELECT DISTINCT dept, salary
FROM Employee;
-- 8 rows: the pair must repeat
```
_IT 75000 (Sana, Vikram) and Sales 55000 (Karan, Lakshmi) now appear once each._

> **"How to select unique records from a table?":** Answer: `SELECT DISTINCT col1, col2 FROM table;`. DISTINCT removes rows whose values are the same in every selected column. The opposite keyword, ALL, is the default and keeps duplicates (MySQL and PostgreSQL docs).

> **DISTINCT or UNIQUE?:** The standard keyword is DISTINCT, so pick it in an MCQ like the Tech Mahindra test question ("DISTINCTIVE, UNIQUE, DISTINCT, DIFFERENT"). Oracle's manual says DISTINCT and UNIQUE "are synonymous" in its SELECT, but that is Oracle-only. Do not confuse it with the UNIQUE *constraint* from Lesson 6.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/select-where/4)

## 5. ORDER BY sorts the result, LIMIT keeps the first rows  _(How it works)_

A table has no promised order. **ORDER BY** sorts the result: ascending, smallest first, is the default, and the word **DESC** makes it descending. You can sort by several columns: the second one only breaks ties in the first.

After sorting, **LIMIT 3** keeps the first three rows, which gives the top three students. **OFFSET 3** skips three rows first, which gives the next page. Always use ORDER BY with LIMIT, or the database may hand you any three rows.

LIMIT works in MySQL, PostgreSQL and SQLite. SQL Server writes TOP instead, and Oracle writes FETCH FIRST.

```sql
SELECT name, cgpa
FROM Student
ORDER BY cgpa DESC
LIMIT 3;
-- Meera 9.4, Diya 9.1, Aarav 8.7
```

```sql
SELECT name, cgpa
FROM Student
ORDER BY cgpa DESC
LIMIT 3 OFFSET 3;
-- page 2: Ananya, Ishita, Kabir
```

```sql
SELECT name, year, cgpa
FROM Student
ORDER BY year DESC, cgpa DESC;
-- year 4 first; best CGPA first in a year
```

| Database | Top 3 | Skip 3, then take 3 |
|---|---|---|
| MySQL | LIMIT 3 | LIMIT 3 OFFSET 3  or  LIMIT 3, 3 (offset first) |
| PostgreSQL | LIMIT 3 | LIMIT 3 OFFSET 3 |
| SQLite (Playground) | LIMIT 3 | LIMIT 3 OFFSET 3  or  LIMIT 3, 3 |
| SQL Server | SELECT TOP (3) … | OFFSET 3 ROWS FETCH NEXT 3 ROWS ONLY |
| Oracle (19c manual) | FETCH FIRST 3 ROWS ONLY | OFFSET 3 ROWS FETCH NEXT 3 ROWS ONLY |

_All of these go with ORDER BY. In MySQL "the offset of the initial row is 0 (not 1)". Older Oracle answers on interview sites use ROWNUM instead._

> **"How to fetch alternate (even / odd) records?":** When the rows carry a number such as `roll_no`, the simple answer is `WHERE roll_no % 2 = 0` for even and `= 1` for odd (`%` is the remainder). Strictly, that picks even *numbers*, not every second row; for real row positions you number the rows with ROW_NUMBER(), a window function (Lesson 18). The Oracle-style answers on Guru99 and Edureka use ROWNUM with MOD().

```sql
SELECT roll_no, name
FROM Student
WHERE roll_no % 2 = 0;
-- 102, 104, 106, 108, 110
```

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/select-where/5)

## 6. How to answer: the clauses and the order they run in  _(Interview)_

Interviewers ask what each clause does, and in which order the database works through them. You write SELECT first, but logically the database starts with FROM, then WHERE, then SELECT, then ORDER BY, and LIMIT comes last.

That order explains a classic question. An alias made in SELECT does not exist yet when WHERE runs, so MySQL and SQL Server reject it there. ORDER BY runs later, so sorting by an alias works. Our SQLite Playground is lenient and accepts the alias in WHERE, so do not rely on that.

> 🗣️ **Definition:** SELECT retrieves data from tables. SELECT chooses the columns, FROM names the table, WHERE filters the rows, DISTINCT removes duplicate rows, ORDER BY sorts the result and LIMIT keeps only the first rows.

> 🗣️ **30-second answer:** A SELECT query reads the table named in FROM, keeps the rows whose WHERE condition is true, builds the columns listed in SELECT, removes repeats if I write DISTINCT, sorts with ORDER BY, which is ascending by default and descending with DESC, and LIMIT then keeps the first few rows. In WHERE I can use comparisons with AND, OR and NOT, LIKE with percent and underscore for patterns, IN for a list of values and BETWEEN for an inclusive range. For example, the top three students by CGPA: SELECT name, cgpa FROM Student ORDER BY cgpa DESC LIMIT 3.

- **How do you perform pattern matching in SQL?** With LIKE and two wildcards: % matches zero or more characters, _ matches exactly one. `name LIKE 'A%'` = starts with A, `'%a'` = ends with a, `'%sh%'` = contains sh.
- **What is the default order of ORDER BY? How do you change it?** Ascending (ASC). Write DESC after a column to sort it descending; each column in ORDER BY can have its own direction.
- **How do you select unique records from a table?** `SELECT DISTINCT col1, col2 FROM t;` DISTINCT removes rows that repeat in every selected column.
- **What is the difference between IN and BETWEEN?** IN matches a list of exact values (`city IN ('Pune','Delhi')`); BETWEEN matches a range with both ends included (`cgpa BETWEEN 7 AND 8` = `>= 7 AND <= 8`).
- **In which order are the clauses of a SELECT executed?** Logically: FROM (and joins) → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT / TOP. The optimizer may run things differently, but the result is as if in this order (SQL Server docs).
- **Can you use a column alias in WHERE? In ORDER BY?** Not in WHERE: WHERE runs before SELECT creates the alias (MySQL docs: "not permissible"). Yes in ORDER BY, which runs after SELECT.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/select-where/6)

## 7. GATE and IBPS SO: check every row, mind the boundary  _(GATE / Govt)_

In exams this topic comes as small output questions. GATE 2023 gave a five-row table and asked how many rows a WHERE with AND returns. Test each row against every condition, and watch the boundary: 65 is not greater than 65, so Swati is out. The answer is 2.

IBPS SO asks which operator matches a list, which query uses LIKE correctly, and how LIMIT picks the nth row. In MySQL the offset starts at 0, so the nth row is LIMIT n minus 1, 1.

> **IBPS SO IT Mains 2024 cycle, Q51 (memory-based):** "In MySQL, which query correctly returns the salary appearing in the nth row after sorting all salaries in descending order from the Employees table?" Answer: `SELECT SALARY FROM Employees ORDER BY SALARY DESC LIMIT n-1, 1;` (skip n-1 rows, take 1).

```sql
SELECT salary FROM Employee
ORDER BY salary DESC
LIMIT 4, 1;
-- 5th ROW: 75000 (Sana and Vikram tie)
```

```sql
SELECT DISTINCT salary FROM Employee
ORDER BY salary DESC
LIMIT 4, 1;
-- 5th highest SALARY: 60000
```
_The nth row is not the nth highest salary when values tie. Add DISTINCT; Lesson 16 (classic SQL queries) covers the other methods._

| Exam | What was asked | Answer |
|---|---|---|
| IBPS SO 2023, Q24 | Operator that matches any value in a list | IN |
| IBPS SO 2024, Q25 | First_Name and Last_Name match a pattern, City does not | LIKE '%A%' AND LIKE '%K%' AND NOT LIKE '%Delhi%' |
| IBPS SO 2024, Q51 | Salary in the nth row, sorted descending (MySQL) | LIMIT n-1, 1 |
| UGC NET CS 2020 | Distinct EMPIDs working on projects 20, 30 and 40 | SELECT DISTINCT EMPID … WHERE PROJNO IN (20, 30, 40) |
| GATE CSE 2023, Q51 | Rows with `gender = 'F' AND marks > 65` | 2 |

_IBPS papers are memory-based (Adda247). Full questions with all options are in the question bank._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/select-where/7)

## 8. Recap  _(Recap)_

SELECT picks columns and FROM names the table. WHERE keeps the rows that pass, with comparisons, AND, OR, NOT, LIKE, IN and BETWEEN. DISTINCT removes repeated rows, ORDER BY sorts, and LIMIT keeps the first rows. Next lesson: NULL, the missing value that makes equal and not-equal behave strangely.

- ✅ **SELECT** columns **FROM** table; `*` = every column; **AS** renames a column in the result
- ✅ **WHERE**: `=` `<>` `<` `>` `<=` `>=`, AND, OR, NOT. AND is applied before OR, so use brackets
- ✅ **LIKE**: % = any number of characters, _ = exactly one; **IN** = a list; **BETWEEN** = a range with both ends included
- ✅ **DISTINCT** removes duplicate rows (whole rows). **ORDER BY** is ascending unless DESC; **LIMIT / OFFSET** with ORDER BY (TOP in SQL Server, FETCH FIRST in Oracle)
- ✅ Logical order: FROM → WHERE → SELECT → DISTINCT → ORDER BY → LIMIT, so an alias works in ORDER BY but not in WHERE

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/select-where/8)

