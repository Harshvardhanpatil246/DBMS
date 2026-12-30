# Lesson 11: Aggregates, GROUP BY and HAVING  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/group-by-having/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/group-by-having) · Module: SQL Essentials · ~15 min

**In one line:** Aggregate functions (COUNT, SUM, AVG, MIN, MAX) and NULLs, how GROUP BY splits rows into groups, WHERE vs HAVING, the logical order SQL runs a query in, and the classic GROUP BY tasks asked in interviews and GATE.

**📌 Asked in interviews as:**
- "Difference between Having and Where Clause." _(TCS Digital interview questions, Q22 (PrepInsta))_
- "Name some aggregate functions." _(HCL technical interview questions, Q20 (PrepInsta))_
- "What is the purpose of the GROUP BY clause?" _(GeeksforGeeks SQL interview questions, Q32)_
- "Write a SQL query to find duplicate records in a table." _(Final Round AI SQL query questions, Q30)_
- "What is the primary purpose of the GROUP BY clause in SQL?" _(IBPS SO IT Officer Mains 2024, Q39 (Adda247, memory-based))_
- "An SQL query can contain a HAVING clause even if it does not have a GROUP BY clause" (true or false?) _(GATE CSE 2012 Q15, statement P (GATE Overflow))_

**You'll learn:**
- What aggregate functions do, and how they treat NULL
- How GROUP BY splits rows into groups and returns one row per group
- Which columns you may SELECT when you use GROUP BY
- WHERE vs HAVING, the most asked question on this topic
- The logical order in which SQL runs a query
- Classic tasks: count per group, groups above a number, duplicates
- GATE questions that count the rows of a GROUP BY query

---

## 1. Aggregate functions: many rows in, one value out  _(Concept)_

Questions like "how many employees do we have?" or "what is the average salary?" are not about one row. They are about many rows at once. SQL answers them with **aggregate functions**: each one takes a whole column of values and returns a single value.

There are five you must know: COUNT, SUM, AVG, MIN and MAX. Here, ten employee rows go in, and one number comes out of each function.

Watch the NULL. Deepak's salary is unknown, so SUM, AVG, MIN and MAX simply skip it. `COUNT(*)` counts every row, so it gives ten, but `COUNT(salary)` counts only the nine known salaries. That is why the average is the total divided by nine, not by ten.

| Function | Returns | NULLs | On Employee |
|---|---|---|---|
| COUNT(*) | Number of rows | Counted like any row | 10 |
| COUNT(col) | Number of non-NULL values | Skipped | COUNT(salary) = 9 |
| COUNT(DISTINCT col) | Number of different non-NULL values | Skipped | COUNT(DISTINCT dept) = 4 |
| SUM(col) | Total | Skipped | 690000 |
| AVG(col) | Average = SUM ÷ COUNT(col) | Skipped | 76666.67 |
| MIN(col) / MAX(col) | Smallest / largest value | Skipped | 48000 / 150000 |

_From the PostgreSQL and SQLite documentation. MIN and MAX also work on text and dates; SUM and AVG are meant for numbers._

```sql
SELECT COUNT(*)             AS all_rows,
       COUNT(salary)        AS with_salary,
       COUNT(DISTINCT dept) AS departments,
       SUM(salary)          AS total,
       ROUND(AVG(salary), 2) AS average,
       MIN(salary)          AS lowest,
       MAX(salary)          AS highest
FROM Employee;
```
_Returns one row: 10, 9, 4, 690000, 76666.67, 48000, 150000._

> **No matching rows? COUNT gives 0, the others give NULL:** If no row matches, `COUNT` returns 0, but `SUM`, `AVG`, `MIN` and `MAX` return NULL. The PostgreSQL manual says "sum of no rows returns null, not zero". Wrap it as `COALESCE(SUM(salary), 0)` when you need a zero (Lesson 10).

```sql
SELECT COUNT(*) AS how_many, SUM(salary) AS total
FROM Employee
WHERE dept = 'Finance';   -- no such dept: 0 and NULL
```

> **Aggregate vs scalar functions:** An aggregate function gives one value for many rows (`COUNT`, `SUM`). A scalar function gives one value for each row (`UPPER(name)`, `ROUND(cgpa)`). DataCamp's SQL list asks this as "What types of SQL functions do you know?"

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/group-by-having/1)

## 2. GROUP BY: split the rows, then one row per group  _(How it works)_

Now ask a sharper question: how many students are there **in each department**? One number for the whole table is not enough. `GROUP BY dept_id` first splits the rows into groups, one group for each different dept_id. Every aggregate is then worked out **inside each group**, and each group collapses into a single result row.

The sample has five different dept_id values, counting NULL, so the result has five rows. Department 10 has four students with an average CGPA of 8.53. Arjun has no department: GROUP BY puts all the NULL values together into one group of their own.

Because each group becomes one row, the SELECT list may only hold the grouped columns and aggregates. Department 10 has four different names, so which name should its one row show? Standard SQL treats that as an error.

```sql
SELECT dept_id, COUNT(*) AS students,
       ROUND(AVG(cgpa), 2) AS avg_cgpa
FROM Student
GROUP BY dept_id;
```
_Five rows: NULL 1 7.1 · 10 4 8.53 · 20 2 7.8 · 30 2 7.9 · 40 1 6.5. Without ORDER BY the order of groups is not guaranteed._

> **The rule (Silberschatz, Korth and Sudarshan):** "Attributes in select clause outside of aggregate functions must appear in group by list." So with `GROUP BY dept_id` you may select `dept_id`, `COUNT(*)`, `AVG(cgpa)`, but not plain `name`.

|  | Standard SQL / PostgreSQL | MySQL 8.4 (default) | SQLite (the Playground) |
|---|---|---|---|
| SELECT dept_id, name, COUNT(*) … GROUP BY dept_id | Error: name is not grouped | Error: ONLY_FULL_GROUP_BY is on by default | Runs: name comes from an arbitrary row of the group |
| GROUP BY a primary key, then SELECT other columns of that table | Allowed: they depend on the key (SQL:1999 feature T301) | Allowed: MySQL detects the dependency | Allowed |

_From the PostgreSQL 19, MySQL 8.4 and SQLite documentation. SQLite calls such a column a "bare column" and says other engines usually raise an error. In interviews, follow the strict rule._

```sql
-- SQLite accepts this; PostgreSQL and MySQL (default mode) reject it
SELECT dept_id, name, COUNT(*)
FROM Student
GROUP BY dept_id;   -- which name? SQLite just picks one
```

> **GROUP BY vs DISTINCT, and window functions:** `SELECT dept_id FROM Student GROUP BY dept_id` returns the same values as `SELECT DISTINCT dept_id FROM Student`; use GROUP BY when you also need a count or an average per value. GROUP BY collapses each group into one row, while a window function (Lesson 18) keeps every row and adds the group's value beside it.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/group-by-having/2)

## 3. WHERE filters rows, HAVING filters groups  _(Differences)_

This is the most asked question on this topic. Both clauses filter, but at different moments. **WHERE** filters single rows *before* they are grouped. **HAVING** filters whole groups *after* they are made, so it can test the COUNT, SUM or AVG of a group.

In the picture we want departments with at least two students in third or fourth year. WHERE removes the four younger students, one row at a time. GROUP BY makes three groups from what is left. Then HAVING removes department 30, because only one student is left in it.

WHERE cannot use COUNT, because when WHERE runs the groups do not exist yet. And a condition on a plain column, like year, belongs in WHERE: dropping rows before grouping saves work.

```sql
SELECT dept_id, COUNT(*) AS students
FROM Student
WHERE year >= 3            -- filters rows
GROUP BY dept_id
HAVING COUNT(*) >= 2       -- filters groups
ORDER BY students DESC;
```
_Two rows: department 10 with 3 students, department 20 with 2._

|  | WHERE | HAVING |
|---|---|---|
| Filters | Individual rows | Groups made by GROUP BY |
| Runs | Before GROUP BY | After GROUP BY |
| Aggregates such as COUNT(*) | Not allowed | Allowed: its main use |
| Used in | SELECT, UPDATE, DELETE | SELECT only |
| Without GROUP BY | The usual case | Allowed in standard SQL: the whole table is one group (step 4) |

_PostgreSQL manual: "WHERE selects input rows before groups and aggregates are computed ..., whereas HAVING selects group rows after groups and aggregates are computed."_

```sql
-- Wrong: an aggregate inside WHERE
SELECT dept_id, COUNT(*)
FROM Student
WHERE COUNT(*) >= 2
GROUP BY dept_id;   -- SQLite: "misuse of aggregate: COUNT()"
```
_Tpoint Tech's SQL list asks exactly this: a query with `WHERE AVG(marks) > 70` does not run. Move the condition to HAVING._

> **✅ Tip:** A query can have both: WHERE filters the rows first, then HAVING filters the groups. HAVING may also use an aggregate that is not in the SELECT list, for example `HAVING MAX(cgpa) > 9`.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/group-by-having/3)

## 4. The order SQL works in: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY  _(How it works)_

We write a query starting with SELECT. But the database works through it in a different, logical order: first FROM, then WHERE, then GROUP BY, then HAVING, then SELECT, then ORDER BY, and LIMIT last.

This one order explains the rules of this lesson. WHERE runs before GROUP BY, so it cannot use aggregates. SELECT runs after WHERE and HAVING, so in standard SQL a column alias made in SELECT cannot be used in WHERE. ORDER BY comes after SELECT, so it can use the alias.

It is a *logical* order. The database may run things differently inside, for speed, but the result must be the same as if it had followed these steps.

1. **FROM** (and joins): pick the table, 10 students.
2. **WHERE**: keep rows with year >= 3, 6 rows left.
3. **GROUP BY**: make one group per dept_id, 3 groups.
4. **HAVING**: keep groups with COUNT(*) >= 2, 2 groups left.
5. **SELECT**: work out dept_id and COUNT(*) AS students (DISTINCT is applied right after).
6. **ORDER BY**: sort; it may use the alias students.
7. **LIMIT** / OFFSET: keep only the first n rows.

| Use a SELECT alias in… | Standard SQL / PostgreSQL | MySQL 8.4 | SQLite |
|---|---|---|---|
| ORDER BY | Yes | Yes | Yes |
| HAVING | No: repeat the expression | Yes (a MySQL extension) | Yes |
| WHERE | No | No | Accepted (an SQLite quirk) |

_From the PostgreSQL SELECT page, MySQL 8.4 "Problems with Column Aliases" and "MySQL Handling of GROUP BY", and a test in SQLite. Write the expression again in WHERE and HAVING, and your query runs everywhere._

> **Can HAVING be used without GROUP BY? Sources disagree:** The PostgreSQL manual says yes: HAVING alone turns the query into a grouped query and the whole table is one group, so you get one row or none. SQLite allows it since version 3.39.0 (2022). Testbook's key for a KVS PGT 2018 question says the same. But the GATE CSE 2012 key (Q15) treats "HAVING only with GROUP BY" as true, following SQL-92, and LearnSQL's interview list says HAVING "cannot be used without GROUP BY". Safe answer: "Most databases allow it; the whole table is then one group."

```sql
-- HAVING without GROUP BY: the whole table is one group
SELECT COUNT(*) AS students
FROM Student
HAVING COUNT(*) > 5;   -- one row: 10. Try > 50: no rows
```

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/group-by-having/4)

## 5. Classic tasks: count per group, groups above a number, duplicates  _(Example)_

Three GROUP BY tasks come up again and again in interviews and online tests. First, count per group: how many employees in each department. Second, groups that pass a test, like departments with more than two employees: that needs HAVING.

Third, find duplicates. Group by the column that should not repeat, and keep the groups whose COUNT is more than one. Here two salaries appear twice: 55000 and 75000.

To find rows that repeat in several columns, group by all of them. GROUP BY dept, salary makes one group for each different pair, and it finds IT with 75000 and Sales with 55000.

```sql
-- 1. Count per group
SELECT dept, COUNT(*) AS employees
FROM Employee
GROUP BY dept
ORDER BY employees DESC;
```
_IT 4, Sales 3, HR 2, Management 1._

```sql
-- 2. Groups above a number
SELECT dept, COUNT(*) AS employees
FROM Employee
GROUP BY dept
HAVING COUNT(*) > 2;
```
_IT 4 and Sales 3._

```sql
-- 3. Find duplicate values
SELECT salary, COUNT(*) AS how_many
FROM Employee
GROUP BY salary
HAVING COUNT(*) > 1;
```
_55000 twice and 75000 twice. Change it to GROUP BY dept, salary to find repeats of the pair._

```sql
-- NULLs inside groups: IT has 4 staff but only 3 known salaries
SELECT dept, COUNT(*) AS staff, COUNT(salary) AS paid,
       AVG(salary) AS avg_salary
FROM Employee
GROUP BY dept;
```
_IT: staff 4, paid 3, average 80000 (240000 ÷ 3)._

> **Finding duplicates is not deleting them:** Wipro asks "How to remove duplicate rows in SQL?" (PrepInsta Q13), and that page's answer finds them with GROUP BY … HAVING count > 1. To delete the extra copies and keep one, you need more: ROW_NUMBER() (Lessons 16 and 18). A query copied on some sites, `DELETE … WHERE ID IN (SELECT ID, COUNT(ID) … GROUP BY ID HAVING COUNT(ID) > 1)`, is broken: IN needs one column, it would delete every copy, and an ID that is a key never repeats.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/group-by-having/5)

## 6. How to answer GROUP BY and HAVING questions  _(Interview)_

Interviewers usually ask "what is GROUP BY?" and then "WHERE versus HAVING". Define it, give one example from the same table, then mention the order of execution: that shows you know why the rule exists, not just the rule.

> 🗣️ **Definition:** GROUP BY puts rows that have the same values in the given columns into groups, so that aggregate functions like COUNT, SUM and AVG return one result row per group. HAVING then filters those groups, while WHERE filters individual rows before grouping.

> 🗣️ **30-second answer: WHERE vs HAVING:** WHERE filters individual rows before grouping, so it cannot use aggregate functions. HAVING filters groups after GROUP BY, so it can use COUNT, SUM or AVG. For example, to find departments with at least two third- or fourth-year students, I write WHERE year >= 3 to keep only those rows, GROUP BY dept_id to make one group per department, and HAVING COUNT(*) >= 2 to keep the bigger groups. Logically SQL runs FROM, WHERE, GROUP BY, HAVING, SELECT and then ORDER BY, which is why WHERE cannot see the groups.

- **What are aggregate functions? Name some.** Functions that return one value from many rows: COUNT, SUM, AVG, MIN and MAX. All of them except COUNT(*) ignore NULLs.
- **COUNT(*) vs COUNT(column) vs COUNT(DISTINCT column)?** COUNT(*) counts rows, NULLs included. COUNT(column) counts the non-NULL values of that column. COUNT(DISTINCT column) counts the different non-NULL values. On Employee: 10, 9 and (for dept) 4.
- **Can we use an aggregate function in WHERE?** No. WHERE runs before the groups exist. Put the condition in HAVING, or compare with a subquery (Lesson 15).
- **Can HAVING be used without GROUP BY?** In standard SQL, PostgreSQL and SQLite, yes: the whole table is one group, so you get one row or none. Some sources, and the GATE 2012 key, say no, so say that it depends on the database.
- **Write a query to find duplicate values.** SELECT salary, COUNT(*) FROM Employee GROUP BY salary HAVING COUNT(*) > 1; For duplicate rows, group by every column that should be unique.
- **Can a query have both WHERE and HAVING?** Yes. WHERE filters the rows first, then GROUP BY makes groups, then HAVING filters the groups.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/group-by-having/6)

## 7. GATE and govt exam corner: count the rows of a GROUP BY query  _(GATE / Govt)_

GATE likes to give two small tables, a GROUP BY query, and ask how many rows come out. The trick is usually in what the query groups by.

In GATE 2015, two different students are both named Raj. The query groups by the name, not by the roll number, so both Rajs fall into one group. The answer is two rows, not three. When names can repeat, group by the key.

In GATE 2019, the FROM clause lists two tables with no join condition, so every student is paired with every marks row, and five names give five rows. Bank exams such as IBPS SO ask simpler questions: which function is an aggregate, and what GROUP BY is for.

1. GATE CSE 2015 Set 1 Q27. Join Student and Performance on Roll_No: 6 rows.
2. Group by Student_Name: roll 1 and roll 3 are both "Raj", so there are only two groups, Raj and Rohit.
3. Raj = 80 + 70 + 80 + 80 = 310. Rohit = 75 + 65 = 140.
4. Answer: **2** rows (GATE Overflow's answer). Grouping by Roll_No would give 3 rows: 150, 140 and 160.

> **Method for "how many rows?":** (1) Build the rows that survive FROM and WHERE (a comma between tables with no join condition is a cross product). (2) Count the different values of the GROUP BY columns among those rows; NULL counts as one value. (3) Remove the groups that fail HAVING. With no GROUP BY but an aggregate, the answer is one row.

| Paper | What it tests | Answer |
|---|---|---|
| GATE CSE 2015 Set 1 Q27 | GROUP BY a non-unique name merges two students | 2 rows |
| GATE CSE 2019 Q51 | No join condition: cross product, then GROUP BY name | 5 rows |
| GATE CSE 2004 Q53 | WHERE sex = 'M' runs before GROUP BY; HAVING compares with the whole company | (D) male average above company average |
| GATE CSE 2021 Set 2 Q31 | WHERE runs before GROUP BY; the subquery averages all employees | (B) employees in the company |
| GATE CSE 2016 Set 2 Q52 | SUM per district, then compare with the average of the sums | 2 |
| GATE CSE 2017 Set 1 Q23 | Average of per-department counts | 2.6 (query syntax disputed) |
| ISRO Dec 2017 Q11 | WHERE age >= 18, GROUP BY rating, HAVING on a count | 3 rows |
| GATE CSE 2012 Q15 | HAVING without GROUP BY; GROUP BY columns in SELECT | Key (C), disputed: see step 4 |
| IBPS SO 2023 Q29, 2024 Q39; ISRO 2007 | Which is an aggregate; purpose of GROUP BY | AVG; groups rows for aggregates |

_Answers are GATE Overflow's (examside for 2004, Adda247 for IBPS), not official keys, and each was re-checked by running the query. Full questions with tables are in section E of the question bank._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/group-by-having/7)

## 8. Recap  _(Recap)_

Aggregates turn many rows into one value and skip NULL values. GROUP BY splits rows into groups and gives one row per group. WHERE filters rows before grouping, and HAVING filters groups after it. Next, in Lesson 12, we change data with INSERT, UPDATE and DELETE.

- ✅ **Aggregates**: COUNT, SUM, AVG, MIN, MAX turn many rows into one value; all except `COUNT(*)` skip NULLs, and on no rows only COUNT gives 0 (the rest give NULL).
- ✅ `COUNT(*)` counts rows, `COUNT(col)` counts non-NULL values, `COUNT(DISTINCT col)` counts different values.
- ✅ **GROUP BY** gives one row per group (all NULLs form one group). Every other SELECT column must be inside an aggregate: PostgreSQL and MySQL enforce it, SQLite does not.
- ✅ **WHERE** filters rows before grouping and cannot use aggregates; **HAVING** filters groups after grouping. Duplicates: `GROUP BY col HAVING COUNT(*) > 1`.
- ✅ Logical order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/group-by-having/8)

