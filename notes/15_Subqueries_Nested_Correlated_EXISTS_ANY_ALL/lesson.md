# Lesson 15: Subqueries: Nested, Correlated, EXISTS, ANY, ALL  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/subqueries/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/subqueries) · Module: Joins and Subqueries · ~16 min

**In one line:** What a subquery is and where it goes (WHERE, FROM as a derived table, SELECT as a scalar subquery), single-row vs multi-row subqueries with =, IN and NOT IN, correlated subqueries (once per outer row: employees above their own department's average), EXISTS and NOT EXISTS, ANY / SOME and ALL (and > ALL over an empty list), subquery vs join, the WITH clause (CTE), and the GATE row-count drills.

**📌 Asked in interviews as:**
- "What is a subquery in SQL? Provide an example." _(GeeksforGeeks DBMS interview questions, Q24 (also GeeksforGeeks SQL Q5, Guru99 SQL Q20, DataCamp Q6, Edureka SQL Q78, Final Round AI Q8))_
- "What is Correlated Subquery in DBMS?" _(Guru99 DBMS interview questions, Q22 (also GeeksforGeeks SQL Q16, roadmap.sh SQL questions))_
- "What is the difference between nested and correlated subqueries?" _(DataCamp SQL interview questions, Q70 (Final Round AI Q41: "correlated and non-correlated"))_
- "What types of SQL subqueries do you know?" _(DataCamp SQL interview questions, Q15 (also Guru99 SQL Q21, Edureka SQL Q79))_
- "What are EXISTS and NOT EXISTS and how do they differ from IN?" _(GeeksforGeeks SQL interview questions, Q17 (DataCamp Q66: "What is the difference between EXISTS and IN?"))_
- "What is a CTE (Common Table Expression) and when would you use it?" _(GeeksforGeeks SQL interview questions, Q10 (also DataCamp Q41, Final Round AI Q29))_
- "How do you find employees who earn more than the average salary in their department?" _(DataCamp SQL interview questions, Q90)_

**You'll learn:**
- What a subquery is: the inner query runs first, the outer query uses its result
- Single-row vs multi-row subqueries: =, IN and NOT IN
- Subqueries in FROM (derived tables) and SELECT, and the WITH clause (CTE)
- Correlated subqueries: once per outer row
- EXISTS and NOT EXISTS, and subquery vs join
- ANY, SOME and ALL, and ALL over an empty list
- A 30-second interview answer
- GATE and govt exam questions: row counts with ALL, ANY, NOT EXISTS and WITH

---

## 1. A subquery is a query inside a query  _(Concept)_

Who earns more than the average salary? WHERE cannot use AVG directly: Lesson 11 showed that aggregates are not allowed in WHERE. You need the average first, and then the comparison.

A **subquery** does both in one statement. It is a SELECT in brackets, inside another query. The **inner query** runs first and returns one value: about 76,667, the average of nine salaries, because Deepak's NULL is skipped. The **outer query** then keeps the rows above it: Priya, Rahul and Pooja.

A subquery can sit in WHERE, in FROM, or in SELECT. This lesson uses all three.

```sql
SELECT AVG(salary) FROM Employee;   -- 76666.67 (nine salaries, the NULL is skipped)

SELECT name, salary
FROM Employee
WHERE salary > (SELECT AVG(salary) FROM Employee);   -- Priya, Rahul, Pooja
```
_Now try `SELECT name FROM Employee WHERE salary > AVG(salary);` and SQLite refuses: "misuse of aggregate function AVG()"._

| Where it goes | What it must return | Example |
|---|---|---|
| WHERE (or HAVING) | a value, or a list, to compare with | salary > (SELECT AVG(salary) FROM Employee) |
| FROM | a whole table: a derived table (step 3) | FROM (SELECT dept, AVG(salary) ... GROUP BY dept) AS d |
| SELECT | one value for each output row: a scalar subquery | (SELECT AVG(salary) FROM Employee) AS company_avg |

_DataCamp SQL Q6: a subquery "can appear in the SELECT, FROM, WHERE, and HAVING clauses". GeeksforGeeks DBMS Q24 adds INSERT, UPDATE and DELETE statements (Lesson 12 used `DELETE FROM Enrollment WHERE course_id IN (SELECT course_id FROM Course WHERE dept_id = 20)`)._

> **The most asked question of this lesson:** "What is a subquery in SQL? Provide an example." is on **12 of the 20** interview lists counted for this course (GeeksforGeeks DBMS Q24 and SQL Q5, Guru99 SQL Q20, DataCamp Q6, Edureka SQL Q78, Final Round AI Q8, Tpoint Tech DBMS Q59 and others). Answer: a query nested inside another query, also called an inner query; its result is used by the outer query. Example: employees who earn more than the average salary. GeeksforGeeks uses the same idea: students older than the average age.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/subqueries/1)

## 2. Single-row and multi-row subqueries: =, IN and NOT IN  _(How it works)_

The operator must fit what the subquery returns. A **single-row** subquery returns one value, so you compare with equals, less-than or greater-than. A **multi-row** subquery returns a list, so you need **IN**, NOT IN, ANY, ALL or EXISTS.

Which students took CS201? The inner query lists five roll numbers from Enrollment. IN keeps each student whose roll number is in that list. NOT IN, used on the list of all enrolled roll numbers, gives the two students with no course: Vihaan and Arjun.

Remember Lesson 10: if the list contains a NULL, NOT IN returns nothing.

```sql
SELECT name FROM Student
WHERE roll_no IN (SELECT roll_no FROM Enrollment WHERE course_id = 'CS201');   -- 5 students

SELECT name FROM Student
WHERE roll_no NOT IN (SELECT roll_no FROM Enrollment);   -- Vihaan Gupta, Arjun Das

SELECT name FROM Employee
WHERE salary = (SELECT MAX(salary) FROM Employee);   -- single-row: Priya Menon
```

| Kind | Returns | Use it with |
|---|---|---|
| Single-row (scalar) | one value | = < > <= >= <> |
| Multi-row | one column, many rows | IN, NOT IN, ANY, ALL, EXISTS |
| Multi-column (row) | several columns | a row comparison: (dept, salary) IN (SELECT dept, MAX(salary) ... GROUP BY dept) |

_DataCamp SQL Q15 lists five types: single-row, multi-row, multi-column, correlated, and nested (non-correlated). Guru99 SQL Q21 and Edureka SQL Q79 list two: correlated and non-correlated. GeeksforGeeks DBMS Q24: single-row and multiple-row._

> **A single-row operator with many rows:** `WHERE salary = (SELECT salary FROM Employee WHERE dept = 'IT')` compares with four IT salaries. MySQL stops with **ERROR 1242 "Subquery returns more than 1 row"**, and its manual suggests `= ANY` instead. PostgreSQL: "It is an error to use a query that returns more than one row ... as a scalar subquery". SQLite does not complain: it uses "the first row of the result", here 90000, so only Rahul comes back. If the subquery can return several rows, use IN.

> **The NOT IN trap, in one line:** `SELECT name FROM Employee WHERE emp_id NOT IN (SELECT manager_id FROM Employee);` returns **0 rows**, because Priya's manager_id is NULL (Lesson 10, step 4). Add `WHERE manager_id IS NOT NULL` inside, or use NOT EXISTS (step 5).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/subqueries/2)

## 3. Subqueries in FROM and SELECT, and the WITH clause  _(How it works)_

A subquery in FROM is a **derived table**: its result is used as a table. Here it finds the average salary of each department, and the outer query keeps those above 60,000: IT, Management and Sales. MySQL insists that a derived table has an alias.

A subquery in SELECT must return one value for each row: a **scalar subquery**. It can show the company average next to every salary.

The **WITH** clause, a common table expression, gives the derived table a name first, so the query reads from top to bottom. GATE 2016 used one.

```sql
SELECT dept, avg_sal
FROM (SELECT dept, AVG(salary) AS avg_sal
      FROM Employee GROUP BY dept) AS d
WHERE avg_sal > 60000;   -- IT 80000, Management 150000, Sales 64000
```

```sql
SELECT name, salary,
       ROUND((SELECT AVG(salary) FROM Employee), 0) AS company_avg
FROM Employee WHERE dept = 'Sales';   -- 76667 on every row
```

```sql
WITH d AS (
  SELECT dept, AVG(salary) AS avg_sal FROM Employee GROUP BY dept
)
SELECT dept, avg_sal FROM d WHERE avg_sal > 60000;   -- the same 3 rows
```
_GeeksforGeeks SQL Q10: a CTE is a "temporary named result set created using the WITH clause". PostgreSQL: CTEs are like "temporary tables that exist just for one query". A view (Lesson 17) is the version that is saved in the database._

> **Rules for derived tables:** MySQL 8.4: "The [AS] tbl_name clause is mandatory because every table in a FROM clause must have a name". The SQL standard also requires the alias; PostgreSQL and SQLite let you leave it out, but write it anyway. A derived table also solves "an aggregate of an aggregate": `AVG(COUNT(*))` is refused ("misuse of aggregate function"), but `SELECT AVG(n) FROM (SELECT COUNT(*) AS n FROM Enrollment GROUP BY roll_no) AS t;` gives 2, the average number of courses per enrolled student.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/subqueries/3)

## 4. A correlated subquery runs once for each outer row  _(Concept)_

Now: who earns more than the average of their own department? The inner query must know which department to average, so it uses the outer row's department: x.dept equals e.dept. A subquery that refers to the outer query is **correlated**.

It cannot run on its own. For each employee, the inner query runs again with that employee's department. Rahul is compared with the IT average, 80,000; Neha with HR, 54,000; Pooja with Sales, 64,000. These three pass. Priya only equals her average.

A plain, or non-correlated, subquery runs once. A correlated one runs again for each outer row.

```sql
SELECT e.name, e.dept, e.salary
FROM Employee e
WHERE e.salary > (SELECT AVG(x.salary) FROM Employee x
                  WHERE x.dept = e.dept);   -- Rahul, Neha, Pooja
```
_DataCamp Q90 and GeeksforGeeks SQL Q16 use exactly this task. The aliases e and x keep the two copies of Employee apart, as in a self join (Lesson 14)._

```sql
-- a correlated subquery in SELECT: courses taken by each student
SELECT s.name,
       (SELECT COUNT(*) FROM Enrollment e WHERE e.roll_no = s.roll_no) AS courses
FROM Student s;   -- Aarav 3 ... Vihaan 0, Arjun 0
```

**Non-correlated (simple, nested)**
- Does not use the outer query
- Can run on its own
- Runs once; the result is reused
- Example: salary > (SELECT AVG(salary) FROM Employee)

**Correlated**
- Uses a column of the outer row (e.dept)
- Cannot run on its own
- Runs again for each outer row
- Example: x.dept = e.dept inside the subquery

> **Words and speed:** Sources use "nested" in two ways: DataCamp Q70 calls a non-correlated subquery "nested", while Guru99 DBMS Q22 says correlated subqueries "are also called nested queries". Say "non-correlated" and "correlated" to be clear. Guru99 SQL Q20 says the subquery "is always executed first": true only for a non-correlated one. SQLite: "A correlated subquery is reevaluated each time its result is required. An uncorrelated subquery is evaluated only once." Final Round AI Q41: correlated ones are often slower; real optimizers may rewrite them as joins.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/subqueries/4)

## 5. EXISTS and NOT EXISTS, and subquery vs join  _(How it works)_

**EXISTS** asks a yes-or-no question: does the subquery return at least one row? It ignores what the rows contain, and it is almost always correlated. Which employees are managers? Keep each employee m for whom someone has m's emp_id as their manager_id: Priya, Rahul, Neha and Pooja.

**NOT EXISTS** keeps the rows with no match. Who manages nobody? Six employees. With NOT IN, Lesson 10 got zero rows here, because manager_id holds a NULL. NOT EXISTS is not fooled by the NULL.

A join can often give the same rows. Use it when you also need columns from the other table.

```sql
SELECT m.name FROM Employee m
WHERE EXISTS (SELECT 1 FROM Employee e WHERE e.manager_id = m.emp_id);       -- 4 managers

SELECT m.name FROM Employee m
WHERE NOT EXISTS (SELECT 1 FROM Employee e WHERE e.manager_id = m.emp_id);   -- 6 rows

SELECT name FROM Employee
WHERE emp_id NOT IN (SELECT manager_id FROM Employee);   -- 0 rows: the NULL trap
```

```sql
-- one question, three ways: students who took CS201 (5 rows each)
SELECT name FROM Student WHERE roll_no IN (SELECT roll_no FROM Enrollment WHERE course_id = 'CS201');
SELECT s.name FROM Student s WHERE EXISTS (SELECT 1 FROM Enrollment e WHERE e.roll_no = s.roll_no AND e.course_id = 'CS201');
SELECT s.name, e.grade FROM Student s JOIN Enrollment e ON e.roll_no = s.roll_no WHERE e.course_id = 'CS201';

-- but a join repeats a student once per match: 9 rows for LIKE 'CS%', against 5 with IN
SELECT s.name FROM Student s JOIN Enrollment e ON e.roll_no = s.roll_no WHERE e.course_id LIKE 'CS%';
```

|  | IN (subquery) | EXISTS (subquery) | JOIN |
|---|---|---|---|
| Checks | is the value in the list? | is there at least one matching row? | combines matching rows |
| Columns of the other table in the result? | no | no | yes |
| A student with 2 matches appears | once | once | twice (add DISTINCT) |
| A NULL in the inner list | NOT IN: 0 rows | NOT EXISTS: still correct | LEFT JOIN ... IS NULL: still correct |

_PostgreSQL: the EXISTS subquery "will generally only be executed long enough to determine whether at least one row is returned". Which form is fastest depends on the database: GeeksforGeeks notes "Some optimizers can convert subqueries to joins internally". Check the query plan with EXPLAIN (Lesson 36) rather than guessing._

> **EXISTS vs IN, in two lines:** GeeksforGeeks SQL Q17 and DataCamp Q66 ask it. Say: IN compares a value with the list the subquery returns; EXISTS only checks whether the subquery returns any row, and stops at the first match. NOT EXISTS is safe when the inner column has NULLs; NOT IN is not. SQLite: the values EXISTS returns "have no effect", so `SELECT 1` and `SELECT *` mean the same.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/subqueries/5)

## 6. ANY, SOME and ALL: compare with a whole list  _(How it works)_

**ANY** and **ALL** put a comparison in front of a list. Greater than ANY means greater than at least one value, so greater than the smallest. Greater than ALL means greater than every value, so greater than the largest. SOME is another name for ANY.

Sales salaries are 82,000, 55,000 and 55,000. Greater than ANY of them keeps six employees. Greater than ALL keeps two: Priya and Rahul.

Equals ANY means the same as IN, and not-equal-to ALL means NOT IN. The Playground's SQLite has no ANY or ALL, so run the MIN and MAX versions.

```sql
-- MySQL, PostgreSQL, Oracle, SQL Server (not SQLite)
SELECT name, salary FROM Employee
WHERE salary > ANY (SELECT salary FROM Employee WHERE dept = 'Sales');   -- 6 rows

SELECT name, salary FROM Employee
WHERE salary > ALL (SELECT salary FROM Employee WHERE dept = 'Sales');   -- 2 rows: Priya, Rahul
```
_SQLite gives "syntax error" for both: its expression grammar has IN, NOT IN and EXISTS, but no ANY, SOME or ALL._

```sql
-- the same answers in SQLite
SELECT name, salary FROM Employee WHERE salary > (SELECT MIN(salary) FROM Employee WHERE dept = 'Sales');   -- 6 rows
SELECT name, salary FROM Employee WHERE salary > (SELECT MAX(salary) FROM Employee WHERE dept = 'Sales');   -- 2 rows
```

| With a subquery | Means | Same as (non-empty list, no NULLs) |
|---|---|---|
| x > ANY (...) | x is greater than at least one value | x > (SELECT MIN ...) |
| x > ALL (...) | x is greater than every value | x > (SELECT MAX ...) |
| x < ANY (...) | x is less than at least one value | x < (SELECT MAX ...) |
| x < ALL (...) | x is less than every value | x < (SELECT MIN ...) |
| x = ANY (...) | x equals some value | x IN (...) |
| x <> ALL (...) | x differs from every value | x NOT IN (...) |

_MySQL 8.4: "IN is an alias for = ANY", "SOME is an alias for ANY", "NOT IN is an alias for <> ALL". Careful: `x <> ANY (...)` means "x differs from at least one value", not "x is in none of them" (MySQL manual)._

> **The empty list: ALL is TRUE, ANY is FALSE:** PostgreSQL: ALL is "true" if all rows yield true, "including the case where the subquery returns no rows"; ANY is "false" when there are no rows. MySQL: the `> ALL` expression "is TRUE if table t2 is empty", but `> (SELECT MAX(...))` of an empty table is NULL. Try it: there is no Finance department, so `SELECT COUNT(*) FROM Employee WHERE salary > (SELECT MAX(salary) FROM Employee WHERE dept = 'Finance');` gives **0**, while `> ALL` would return every row. The exact SQLite rewrite of `> ALL` is NOT EXISTS: `WHERE NOT EXISTS (SELECT 1 FROM Employee x WHERE x.dept = 'Finance' AND x.salary >= e.salary)` keeps all 10. GATE 2012 Q51 and GATE 2017 Q46 test exactly this (step 8).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/subqueries/6)

## 7. How to answer "What is a subquery?" and "What is a correlated subquery?"  _(Interview)_

Interviewers ask "What is a subquery?", want an example, and then ask how a correlated subquery is different. Give a one-line definition and the average salary example. Then the contrast: a plain subquery runs once, on its own; a correlated one uses the outer row and runs once for each row. Keep EXISTS, and the NOT IN trap with NULL, ready as follow-ups.

> 🗣️ **Definitions:** A subquery is a query nested inside another query, also called an inner query; the outer query uses its result. It can appear in WHERE, HAVING, FROM or SELECT. A correlated subquery refers to a column of the outer query, so it cannot run on its own and is evaluated once for each row of the outer query. A non-correlated subquery is independent and runs once.

> 🗣️ **30-second answer:** A subquery is a SELECT inside another statement. For example, to find employees who earn more than the average salary, I write WHERE salary is greater than, in brackets, SELECT AVG of salary FROM Employee. The inner query runs once and returns one value, and the outer query compares every row with it. If I want employees who earn more than their own department's average, the inner query must use the outer row's department, x.dept equals e.dept. That makes it a correlated subquery: it runs again for each employee. For "not in another table", I prefer NOT EXISTS, because NOT IN returns nothing if the list contains a NULL.

- **What is a subquery? Give an example.** A query nested inside another query, whose result the outer query uses. `SELECT name FROM Employee WHERE salary > (SELECT AVG(salary) FROM Employee);` returns Priya, Rahul and Pooja.
- **What is a correlated subquery?** A subquery that uses a column of the outer query, such as `x.dept = e.dept`. It cannot run alone and is evaluated for each outer row. Employees above their own department's average: Rahul, Neha, Pooja.
- **Difference between a nested (non-correlated) and a correlated subquery?** Non-correlated: independent, runs once, the result is reused. Correlated: depends on the outer row, runs once per outer row, often slower, more flexible.
- **What are the types of subqueries?** By result: single-row (scalar), multi-row, multi-column. By dependence: non-correlated and correlated. By place: in WHERE / HAVING, in FROM (derived table), in SELECT (scalar).
- **EXISTS vs IN?** IN checks whether a value is in the list the subquery returns. EXISTS checks only whether any row comes back, and can stop at the first match. NOT EXISTS stays correct with NULLs; NOT IN does not.
- **What is a CTE?** A common table expression: a temporary named result set defined with WITH, used by one statement. `WITH d AS (SELECT dept, AVG(salary) AS avg_sal FROM Employee GROUP BY dept) SELECT * FROM d WHERE avg_sal > 60000;`

> **Where it was asked:** On the general lists counted for this course: "What is a subquery?" on **12** of 20 pages, the correlated subquery on **11** (Guru99 DBMS Q22, GeeksforGeeks SQL Q16, DataCamp Q70, Final Round AI Q41 and others), the types of subquery on 3 (DataCamp Q15, Guru99 Q21, Edureka Q79), CTEs on 3 (GeeksforGeeks Q10, DataCamp Q41, Final Round AI Q29), EXISTS vs IN on 2 (GeeksforGeeks Q17, DataCamp Q66). ANY and ALL were on none of the lists opened: they are exam topics. No company page opened for the course names subqueries in a verified question, so none is tied to a company here.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/subqueries/7)

## 8. Exam corner and recap  _(Recap)_

GATE asks subqueries as row counts on small tables. Three rules cover most of them. Greater than ALL over an empty list is true, so every row passes, while greater than ANY over an empty list is false.

NOT EXISTS with EXCEPT finds the students who took every course of a department: nothing is left after removing the courses they took. And WITH names a temporary result that later parts of the query can use.

Next, Lesson 16: classic interview queries, like the second highest salary and deleting duplicates.

| Paper | What it tests | Answer |
|---|---|---|
| GATE CSE 2017 Set 2 Q46 | goals > ALL (Spain: no rows) AND goals > ANY (Germany: 16, 14, 11, 10, 10) on 13 rows | 7 |
| GATE CSE 2012 Q51 | A.Age > ALL (SELECT B.Age FROM B WHERE B.Name = 'Arun'); B has no Arun | 3 (all rows of A) |
| GATE CSE 2007 Q61 | NOT EXISTS (s.salary >= e.salary) vs > ANY, for "higher than everyone in department 5" | NOT EXISTS (Q1) is correct |
| GATE CSE 2016 Set 2 Q52 | WITH total (sum per district), total_avg (average of the totals); totals 20, 40, 30, 10 | 2 (Bikaner, Churu) |
| GATE CSE 2022 Q46 | NOT EXISTS (D01 courses EXCEPT the courses student S registered for) | 2 (took both D01 courses) |
| GATE CSE 2014 Set 3 Q54 | NOT EXISTS (a customer of E with rating <> 'GOOD') | employees whose customers are all GOOD |
| GATE CSE 2010 | class = 'AC' AND EXISTS (passenger with the same pid and age > 65) | pids 1, 3 |
| GATE CSE 2004 Q53 · UGC NET June 2015 | WHERE sex = 'M' GROUP BY dept HAVING AVG(salary) > (SELECT AVG(salary) FROM Employee) | male average above the company average |

_Answers are GATE Overflow's or examside's, not official keys; the counts were re-checked by running the queries in SQLite (ANY / ALL through their rewrites). Full questions, and the GATE 2005 / ISRO 2016 "five most expensive books" query, are in section E of the question bank._

```sql
-- "every" (division): students who took every Electronics course (dept 20: EC201, EC202)
SELECT s.name FROM Student s
WHERE NOT EXISTS (
  SELECT course_id FROM Course WHERE dept_id = 20
  EXCEPT
  SELECT course_id FROM Enrollment e WHERE e.roll_no = s.roll_no
);   -- Ananya Reddy
```
_The pattern of GATE 2022 Q46: required courses EXCEPT taken courses is empty, so NOT EXISTS is true. Relational algebra calls this division (Lesson 31)._

- ✅ A **subquery** is a SELECT inside another statement; the **inner query** feeds the **outer query**. It can go in WHERE / HAVING, FROM (a **derived table**, with an alias) or SELECT (a **scalar** subquery).
- ✅ **Single-row** subqueries use = < >; **multi-row** ones need IN, NOT IN, ANY, ALL or EXISTS. A NULL in the list makes NOT IN return nothing.
- ✅ **Correlated** = uses the outer row (x.dept = e.dept) and runs once per outer row; **non-correlated** runs once.
- ✅ **EXISTS** checks for at least one row; **NOT EXISTS** is the NULL-safe "not in". A join gives the same rows but repeats on many matches.
- ✅ **> ANY** = above the smallest, **> ALL** = above the largest; = ANY is IN, <> ALL is NOT IN; ALL over no rows is TRUE. **WITH** (a CTE) names a temporary result.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/subqueries/8)

