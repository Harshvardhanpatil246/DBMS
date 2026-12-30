# Lesson 14: Self, Cross and Natural Joins, and Set Operations  🟡 IMPORTANT

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/self-cross-set-ops/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/self-cross-set-ops) · Module: Joins and Subqueries · ~15 min

**In one line:** SELF JOIN (a table joined to itself with two aliases: employee and manager), equi vs non-equi joins, CROSS JOIN and the Cartesian product (N × M rows, and the missing join condition), NATURAL JOIN and USING (and why NATURAL is risky), and the set operations UNION, UNION ALL, INTERSECT and EXCEPT / MINUS with their rules, plus "common records of two tables" and the GATE set-vs-bag questions.

**📌 Asked in interviews as:**
- "What is the difference between UNION and UNION ALL in SQL?" _(GeeksforGeeks DBMS interview questions, Q31 (also GeeksforGeeks SQL Q12, DataCamp Q34, Final Round AI Q10))_
- "What is a SELF JOIN and when is it used?" _(GeeksforGeeks SQL interview questions, Q31 (also Guru99 SQL Q31, Tpoint Tech SQL Q42, DataCamp Q69))_
- "What are UNION, MINUS and INTERSECT commands?" _(Edureka SQL interview questions, Q8 (also Guru99 SQL Q41, Tpoint Tech SQL Q43))_
- "How to fetch common records from two tables?" _(Guru99 SQL interview questions, Q46 (also DataCamp Q35, Edureka SQL Q94))_
- "What is the difference between CROSS JOIN and INNER JOIN?" _(GeeksforGeeks SQL interview questions, Q21)_
- "What is the difference between cross join and natural join?" _(Edureka SQL interview questions, Q77)_
- "Which type of SQL JOIN automatically matches rows from two tables using columns that have the same name in both tables?" _(IBPS SO IT Officer Mains, 2024 cycle, Q44 (Adda247 memory-based paper))_

**You'll learn:**
- SELF JOIN: one table, two aliases, employee and manager
- Comparing rows of one table, and equi vs non-equi joins
- CROSS JOIN: the Cartesian product, N × M rows, and the missing join condition
- NATURAL JOIN and USING, and why NATURAL is risky
- UNION vs UNION ALL, and the rules for set operations
- INTERSECT, EXCEPT / MINUS, and common records of two tables
- A 30-second interview answer
- GATE and govt exam questions: row counts and set vs bag semantics

---

## 1. SELF JOIN: a table joined to itself  _(Concept)_

Who is each employee's manager? In the Employee table, manager_id holds the emp_id of another employee. Lesson 7 called this a self-referencing foreign key. So the manager's name is in the same table, just in a different row.

A **self join** joins a table to itself. Write the table twice with two aliases: e for the employee and m for the manager. Then match e's manager_id with m's emp_id. The database treats e and m as two copies of one table.

Nine rows come back. Priya has no manager, so the inner join drops her. A LEFT JOIN keeps her, with NULL as the manager.

```sql
SELECT e.name AS employee, m.name AS manager
FROM Employee e
JOIN Employee m ON e.manager_id = m.emp_id;   -- 9 rows
```
_There is no SELF JOIN keyword. It is an ordinary JOIN (inner or outer) in which both sides are the same table._

```sql
SELECT e.name AS employee, COALESCE(m.name, 'No manager') AS manager
FROM Employee e
LEFT JOIN Employee m ON e.manager_id = m.emp_id;   -- 10 rows: Priya, No manager
```

> **The aliases are not optional:** The PostgreSQL manual: table aliases are "necessary to use ... when joining a table to itself". Without them, `SELECT name FROM Employee JOIN Employee ON manager_id = emp_id;` fails in SQLite with "ambiguous column name: name". UGC NET (December 2014) asked this: "Implementation of self-join is possible in SQL with table alias" is the true statement.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/self-cross-set-ops/1)

## 2. Comparing rows of one table, and equi vs non-equi joins  _(Example)_

Self joins also compare rows with each other. Which employees earn the same salary? Join Employee a with Employee b on equal salary. But every row also matches itself, so thirteen rows come back.

Add "a's emp_id is not equal to b's" and the self-pairs go, but each pair still comes twice: Sana with Vikram, and Vikram with Sana. Use less-than instead, and each pair comes once: two rows.

A join whose condition uses only equals is an **equi join**. A condition with less-than, greater-than or not-equal makes it a **non-equi join**.

```sql
SELECT a.name AS emp1, b.name AS emp2, a.salary
FROM Employee a
JOIN Employee b ON a.salary = b.salary AND a.emp_id < b.emp_id;   -- 2 rows
```
_Sana and Vikram (75000), Karan and Lakshmi (55000). Deepak's salary is NULL, and NULL = NULL is not true (Lesson 10), so he never pairs._

```sql
-- how many people report to each manager?
SELECT m.name AS manager, COUNT(*) AS reports
FROM Employee e
JOIN Employee m ON e.manager_id = m.emp_id
GROUP BY m.emp_id, m.name;   -- Priya 3, Rahul 3, Neha 1, Pooja 2
```

```sql
-- who earns more than their manager? (0 rows in the sample)
SELECT e.name, e.salary, m.name AS manager, m.salary AS manager_salary
FROM Employee e
JOIN Employee m ON e.manager_id = m.emp_id
WHERE e.salary > m.salary;
BEGIN; UPDATE Employee SET salary = 95000 WHERE emp_id = 3;   -- give Sana a raise
SELECT e.name, e.salary, m.name AS manager, m.salary AS manager_salary
FROM Employee e JOIN Employee m ON e.manager_id = m.emp_id
WHERE e.salary > m.salary;   -- 1 row: Sana 95000 > Rahul 90000
ROLLBACK;
```
_A classic practice task. The comparison `e.salary > m.salary` is a non-equi condition on top of the equi join `e.manager_id = m.emp_id`._

**Equi join**
- The join condition uses = only
- e.manager_id = m.emp_id
- Most joins: foreign key = primary key
- NATURAL JOIN and USING are equi joins

**Non-equi join**
- The condition uses <, >, <=, >=, <> or BETWEEN
- a.emp_id < b.emp_id
- Used for pairs, ranges and rankings
- GeeksforGeeks: "comparison operator other than equal(=)"

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/self-cross-set-ops/2)

## 3. CROSS JOIN: every row with every row  _(How it works)_

A **CROSS JOIN** pairs every row of one table with every row of the other, with no condition at all. This is the Cartesian product. Three students and two courses give six rows. The rows multiply, and the columns add up.

It is useful when you really want every combination, like a blank marks sheet with one row per student per course: ten students times eight courses is eighty rows.

More often it happens by mistake. Write two tables with a comma and forget the join condition, and you get the cross product. Add the condition, and it becomes an inner join.

```sql
SELECT s.name, c.course_id
FROM Student s CROSS JOIN Course c
WHERE s.roll_no IN (101, 102, 103) AND c.course_id IN ('CS201', 'CS202');   -- 3 × 2 = 6 rows
```

```sql
SELECT COUNT(*) FROM Student CROSS JOIN Course;      -- 80 = 10 × 8
SELECT COUNT(*) FROM Student, Department;           -- 40: comma, no condition
SELECT COUNT(*) FROM Student s, Department d
WHERE s.dept_id = d.dept_id;                         -- 9: now it is an inner join
```

**CROSS JOIN**
- Cartesian product: N × M rows
- No join condition
- Every row meets every row
- Rare on purpose: all combinations

**INNER JOIN**
- Only the pairs that satisfy the condition
- Needs ON (or a WHERE condition)
- Student with Department: 9 rows
- The everyday join

> **Exams: count the rows, add the columns:** **GATE IT 2004 Q74**: student has 3 rows and 3 columns, department 2 rows and 2 columns; `Select * from student, department` gives **6 rows and 5 columns**. **GATE CSE 2019 Q51**: a query with `FROM Student S, Performance P` and no join condition pairs every student with every high mark, so all 5 students come back. GeeksforGeeks SQL Q21 and Guru99 SQL Q32 ask "cross join vs inner join"; Guru99 adds that a cross join plus a WHERE condition "will work like an INNER JOIN".

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/self-cross-set-ops/3)

## 4. NATURAL JOIN and USING  _(How it works)_

A **NATURAL JOIN** writes the condition for you. It joins on every column name the two tables share, and shows each shared column only once. Student and Department share just dept_id, so this gives the same nine rows as the inner join.

The danger is a shared name that means something else. Student and Instructor share dept_id, but they also share name. So a natural join wants the same department and the same name, and zero rows come back.

**USING** is the safer middle way: you list the shared column yourself. Joining Student and Instructor using dept_id gives fifteen rows.

```sql
SELECT * FROM Student NATURAL JOIN Department;         -- 9 rows, 9 columns (dept_id once)
SELECT * FROM Student JOIN Department USING (dept_id);  -- the same
SELECT * FROM Student s JOIN Department d ON s.dept_id = d.dept_id;   -- 9 rows, 10 columns (dept_id twice)
```

```sql
SELECT COUNT(*) FROM Student NATURAL JOIN Instructor;          -- 0: name AND dept_id must match
SELECT COUNT(*) FROM Student JOIN Instructor USING (dept_id);  -- 15: dept_id only
SELECT COUNT(*) FROM Student NATURAL JOIN Account;             -- 30: no shared name, so 10 × 3
```

> **Why the manuals say avoid NATURAL:** The SQLite manual: "Best practice is to avoid the use of NATURAL joins in any SQL database engine", because the reader cannot see the join columns and "Any ALTER TABLE that adds or renames a column can change the meaning of a NATURAL join". The PostgreSQL manual calls NATURAL "considerably more risky" than USING, and adds: "If there are no common column names, NATURAL JOIN behaves like CROSS JOIN."

> **Asked in IBPS SO:** IBPS SO IT Officer Mains (2024 cycle, Q44): "Which type of SQL JOIN automatically matches rows from two tables using columns that have the same name in both tables?" Answer: **Natural Join**. Edureka SQL Q77 asks "cross join vs natural join": a cross join pairs every row with every row; a natural join matches on the same-named columns.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/self-cross-set-ops/4)

## 5. UNION and UNION ALL  _(How it works)_

Joins put columns side by side. **Set operations** stack the rows of two queries into one result. Take two lists of roll numbers. A: students with a CGPA of 8 or more. B: students who took CS201.

**UNION** returns every roll number that is in A or in B, once. That is seven rows. **UNION ALL** just appends B to A and keeps the duplicates, so the three students in both lists appear twice: ten rows. With no duplicate check, UNION ALL is usually faster.

Both queries must return the same number of columns, with compatible types. The column names come from the first query.

```sql
SELECT roll_no FROM Student WHERE cgpa >= 8
UNION
SELECT roll_no FROM Enrollment WHERE course_id = 'CS201';   -- 7 rows

SELECT roll_no FROM Student WHERE cgpa >= 8
UNION ALL
SELECT roll_no FROM Enrollment WHERE course_id = 'CS201';   -- 10 rows: 101, 102, 108 twice
```

| Rule | Source |
|---|---|
| Same number of columns in every query; corresponding columns of compatible types ("union compatible") | PostgreSQL 7.4; Oracle: "same data type group" |
| The result's column names come from the first query | MySQL 8.4 Set Operations |
| One ORDER BY, at the very end; it sorts the whole result | SQLite SELECT; MySQL 8.4 |
| Duplicates are removed by default; ALL keeps them | PostgreSQL, MySQL, SQLite |
| For removing duplicates, two NULLs count as equal | SQLite SELECT |

_Without ORDER BY, the order of the rows is not defined (SQLite manual), so never rely on UNION to sort._

```sql
SELECT name AS person FROM Student
UNION
SELECT holder FROM Account
ORDER BY person;   -- 10 rows: the 3 account holders are also students
```
_The column is called person, from the first query. Now try `SELECT roll_no, name FROM Student UNION SELECT holder FROM Account;` and SQLite refuses: "SELECTs to the left and right of UNION do not have the same number of result columns"._

> **The most asked question of this lesson:** "What is the difference between UNION and UNION ALL?" is on 8 of the 20 interview lists counted for this course (GeeksforGeeks DBMS Q31 and SQL Q12, DataCamp Q34, Final Round AI Q10, and others). Say: UNION combines the results and removes duplicate rows; UNION ALL keeps every row, so it is faster; both need the same number of columns with compatible types.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/self-cross-set-ops/5)

## 6. INTERSECT, EXCEPT (MINUS) and common records  _(Differences)_

**INTERSECT** returns the rows that are in both results: 101, 102 and 108, the toppers who took CS201. **EXCEPT** returns the rows of the first result that are not in the second: 106 and 110. Swap the two queries and EXCEPT gives 103 and 104, so the order matters.

Oracle calls EXCEPT **MINUS**. MySQL added INTERSECT and EXCEPT only in version 8.0.31.

A common task is to fetch the records common to two tables. Student names INTERSECT Account holders gives Aarav, Diya and Rohan.

```sql
SELECT roll_no FROM Student WHERE cgpa >= 8
INTERSECT
SELECT roll_no FROM Enrollment WHERE course_id = 'CS201';   -- 101, 102, 108

SELECT roll_no FROM Student WHERE cgpa >= 8
EXCEPT
SELECT roll_no FROM Enrollment WHERE course_id = 'CS201';   -- 106, 110
```

```sql
-- common records of two tables
SELECT name FROM Student INTERSECT SELECT holder FROM Account;   -- 3 names
-- the same with a join
SELECT DISTINCT s.name FROM Student s JOIN Account a ON s.name = a.holder;

-- students with no enrollment (Lesson 13 used LEFT JOIN ... IS NULL)
SELECT roll_no FROM Student EXCEPT SELECT roll_no FROM Enrollment;   -- 107, 109
```
_Guru99 SQL Q46 and Edureka SQL Q94 answer "fetch common records" with `INTERSECT` (on student IDs). INTERSECT compares whole rows: list only the columns that should match._

| Operator | Returns | Here | Other names |
|---|---|---|---|
| UNION | rows in A or B, once | 7 |  |
| UNION ALL | all rows of A, then all of B | 10 |  |
| INTERSECT | rows in both A and B | 3 | MySQL: from 8.0.31 |
| EXCEPT | rows of A that are not in B | 2 | Oracle: MINUS; MySQL: from 8.0.31 |

_MySQL 8.4: MINUS "is not supported in MySQL". Oracle 23: "The EXCEPT operator is a synonym for MINUS". In relational algebra (Lesson 31) these are ∪, ∩ and −, and a cross join is ×._

**Join**
- Combines columns: rows side by side
- Tables can have different columns
- Matches rows by a condition
- NULL never matches NULL

**Set operation**
- Combines rows: one result under the other
- Queries need the same number of columns
- Compares whole rows
- Two NULLs count as the same row

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/self-cross-set-ops/6)

## 7. How to answer "UNION vs UNION ALL" and "What is a self join?"  _(Interview)_

Interviewers ask these as short follow-ups after "types of joins". Give a one-line definition, one example from the same sample tables, and the one fact that separates the pair: duplicates for UNION, aliases for the self join, and the missing condition for the cross join.

> 🗣️ **Definitions:** A self join joins a table to itself, using two aliases. A cross join returns every combination of rows of two tables, the Cartesian product. A natural join joins on all columns with the same name. Set operations combine the rows of two queries: UNION, UNION ALL, INTERSECT and EXCEPT, which Oracle calls MINUS.

> 🗣️ **30-second answer:** UNION combines the results of two queries and removes duplicate rows; UNION ALL keeps every row, so it is faster. Both need the same number of columns with compatible types. For example, students with a CGPA of 8 or more, combined with students who took CS201, give seven rows with UNION and ten with UNION ALL. A self join is used when rows of one table relate to each other, like employees and their managers in one Employee table: I join Employee e to Employee m on e.manager_id equals m.emp_id. With a LEFT JOIN, the top manager also appears, with NULL.

- **What is the difference between UNION and UNION ALL?** UNION removes duplicate rows from the combined result; UNION ALL keeps all of them and skips the duplicate check, so it is usually faster. Here: 7 rows vs 10.
- **What is a self join, and when is it used?** A table joined to itself with two aliases, for rows that relate to rows of the same table: employee and manager, pairs with the same salary, students from the same city.
- **How do you fetch the common records of two tables?** `SELECT name FROM Student INTERSECT SELECT holder FROM Account;` (Aarav, Diya, Rohan). An inner join on the matching columns, with DISTINCT, gives the same names.
- **What is the difference between CROSS JOIN and INNER JOIN?** A cross join has no condition and returns N × M rows; an inner join returns only the pairs that satisfy its ON condition. A cross join with a matching WHERE condition acts as an inner join.
- **What are UNION, MINUS and INTERSECT?** Set operators. UNION: rows from either query, without duplicates. INTERSECT: rows returned by both. MINUS (EXCEPT in standard SQL, PostgreSQL, SQLite and MySQL 8.0.31+): rows of the first query that are not in the second.
- **What is a natural join, and why is it risky?** A join on every column with the same name in both tables, each shown once. If two tables share a name that means something else (Student.name and Instructor.name), or a column is added later, the join silently changes.

> **Where it was asked:** On the general lists counted for this course: UNION vs UNION ALL on **8** of 20 pages (and UNION or set operators as a topic on 11), self join on **6** (GeeksforGeeks SQL Q31, Guru99 Q31, DataCamp Q69, Tpoint Tech Q42, Edureka Q5, Indeed), "UNION, MINUS and INTERSECT" on **5**, common records of two tables on **4** (Guru99 Q46, DataCamp Q35, Edureka Q94, Indeed). No company page opened for the course names these topics, so no question here is tied to a company.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/self-cross-set-ops/7)

## 8. Exam corner and recap  _(Recap)_

GATE tests these topics with counting. A cross join of m rows and n rows has m times n rows. A natural join can have anything from zero up to m times n rows. If the shared column is a key of one table, each row of the other table matches at most once.

GATE also tests duplicates. SQL tables are bags: the same row may appear twice. In GATE 2014, a join with a table that has repeated values multiplied the rows, while the IN query did not. UNION, INTERSECT and EXCEPT use set semantics and remove duplicates. UNION ALL uses bag semantics. Next, Lesson 15: subqueries.

| Paper | What it tests | Answer |
|---|---|---|
| GATE IT 2004 Q74 | Select * from student (3 rows, 3 cols), department (2 rows, 2 cols) | 6 rows and 5 columns |
| GATE CSE 2019 Q51 | FROM Student S, Performance P with no join condition, GROUP BY name | 5 rows (all with sum 452) |
| GATE CSE 1999 Q1.18 · ISRO 2016 Q53 | Maximum and minimum size of R (m tuples) join S (n tuples) | mn and 0 |
| UGC NET Dec 2019 Q21 | Maximum size of R1(x, y) natural join R2(y, z), 50 and 30 tuples | 1500 |
| GATE CSE 2010 Q43 | R(A, B, C) with B → A, A → C (200 tuples) natural join S(B, D, E) (100 tuples): maximum | 100 (B is a key of R) |
| ISRO 2017 Q7 | Natural join of two projections of one 4-row table on Department | 4 |
| UGC NET Dec 2014 P2 Q17 | Self join with table alias · outer join basic? · natural = outer? | Only I is true |
| UGC NET Dec 2015 P3 Q61 | Query a gives 10 rows, b gives 7; c = a OR b | 10 (anything from 10 to 17) |
| GATE CSE 2014 Set 2 Q54 | Which query always equals R WHERE a IN (SELECT S.a FROM S)? | (C) R joined with SELECT DISTINCT a FROM S |
| GATE CSE 1994 Q3.8 | R ∩ S with the fewest operators from ∪ and − | R − (R − S) |

_Answers are GATE Overflow's (Adda247 for IBPS), not official keys; each count was re-checked by running the query in SQLite. Full questions, and GATE 2006 Q67 (a self-join ranking query), are in section E of the question bank._

> **Set vs bag: the copies rule:** If a row appears m times in A and n times in B: `A UNION ALL B` has it m + n times. PostgreSQL also has INTERSECT ALL, which keeps it min(m, n) times, and EXCEPT ALL, which keeps it max(m − n, 0) times. Plain UNION, INTERSECT and EXCEPT keep it at most once. SQLite (the Playground) has UNION ALL but not INTERSECT ALL or EXCEPT ALL.

- ✅ **Self join**: the same table twice, with two aliases (e, m). No special keyword. LEFT JOIN keeps the employee with no manager.
- ✅ **Equi join** uses =; a **non-equi join** uses <, >, <> or BETWEEN (a.emp_id < b.emp_id lists each pair once).
- ✅ **Cross join** = Cartesian product: rows multiply (N × M), columns add. A missing join condition gives one by mistake.
- ✅ **Natural join** joins on every same-named column, shown once; none shared = cross join. Prefer USING or ON.
- ✅ **UNION** removes duplicates, **UNION ALL** keeps them; **INTERSECT** = in both; **EXCEPT** (Oracle **MINUS**) = in the first only. Same number of columns, compatible types.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/self-cross-set-ops/8)

