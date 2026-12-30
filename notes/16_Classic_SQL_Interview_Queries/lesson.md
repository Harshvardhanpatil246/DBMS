# Lesson 16: Classic SQL Interview Queries  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/classic-sql-queries/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/classic-sql-queries) · Module: Joins and Subqueries · ~18 min

**In one line:** The SQL tasks interviewers ask most, each with one recommended answer and at most one alternative, run on the sample database: second and Nth highest salary (and why LIMIT without DISTINCT is wrong when salaries tie), finding and deleting duplicate rows (keep MIN(id); MySQL error 1093 and the derived-table fix), distinct records, alternate rows, first and last N rows, the highest salary per department, employees above their department average, and rows in one table but not in another.

**📌 Asked in interviews as:**
- "How do you retrieve the second highest salary from a table in SQL?" _(PrepInsta TCS NQT interview questions, Q27 (also Final Round AI Q3, DataCamp Q84, GUVI Q20, PrepInsta DBMS Q25, GeeksforGeeks SQL query Q25 and Q36))_
- "How to find the nth highest salary in SQL?" _(Edureka SQL interview questions, Q43 (also Final Round AI Q27, GeeksforGeeks SQL query Q22 and Q23, Tpoint Tech SQL Q47))_
- "How to remove duplicate rows in SQL?" _(PrepInsta Wipro technical interview questions, Q13 (also Edureka SQL Q38, Edureka DBMS query Q3, DataCamp Q88, GeeksforGeeks SQL Q86))_
- "How to select unique records from a table?" _(Guru99 SQL interview questions, Q48 (also Edureka SQL Q101, DataCamp Q36, Final Round AI Q25, GeeksforGeeks SQL query Q2))_
- "How to fetch alternate records from a table?" _(Guru99 SQL interview questions, Q47 (also Edureka SQL Q99, DataCamp Q81, GeeksforGeeks SQL query Q18 and Q19))_
- "Write a query to get the last record from a table." _(Edureka SQL interview questions, Q117 (also GeeksforGeeks SQL query Q31 to Q33, DataCamp Q86))_
- "How do you find employees who earn more than the average salary in their department?" _(DataCamp SQL interview questions, Q90)_
- "Write a SQL query to find records that exist in one table but not in another." _(Final Round AI, Q43 (also Final Round AI Q19, GeeksforGeeks SQL query Q27; GeeksforGeeks SQL Q18 "Explain anti-joins."))_

**You'll learn:**
- Second highest salary: the largest salary below the maximum
- Nth highest: count distinct salaries, not rows (and spot the LIMIT answer that is wrong with ties)
- Find duplicate rows, and delete them while keeping one
- Unique records, alternate rows, first and last N rows
- Highest salary per department, and employees above their department average
- Rows in one table but not in another: NOT EXISTS and LEFT JOIN … IS NULL
- A 30-second interview answer for the salary question
- Exam questions: the nth row with LIMIT, and the top five with a correlated COUNT

---

## 1. Second highest salary: the most asked SQL task  _(How it works)_

The most asked SQL task is the second highest salary. TCS asks it in the technical round, and seven of the twenty interview lists counted for this course have it.

The recommended answer is a subquery from Lesson 15. The inner query finds the highest salary, 150,000. The outer query takes the largest salary below it: 90,000, which is Rahul's. Ties and Deepak's NULL cause no trouble, because MAX compares values, not rows, and skips NULLs.

The alternative sorts the distinct salaries from the top, skips one and takes one. Keep the word DISTINCT: step 2 shows why.

```sql
SELECT MAX(salary) AS second_highest
FROM Employee
WHERE salary < (SELECT MAX(salary) FROM Employee);   -- 90000

-- alternative: distinct salaries, skip 1, take 1
SELECT DISTINCT salary FROM Employee
WHERE salary IS NOT NULL
ORDER BY salary DESC
LIMIT 1 OFFSET 1;   -- 90000
```
_The TCS NQT page (PrepInsta Q27) gives the first query and mentions LIMIT / OFFSET in MySQL. Wipro's simpler version, "find the maximum salary", is just `SELECT MAX(salary) FROM Employee;` (150000)._

```sql
-- the usual follow-up: WHO earns it?
SELECT name, salary FROM Employee
WHERE salary = (SELECT MAX(salary) FROM Employee
                WHERE salary < (SELECT MAX(salary) FROM Employee));   -- Rahul Verma
```

> **Two edge cases interviewers like:** **No second salary.** In the Management department there is only Priya. `MAX(...) WHERE salary < MAX` then returns one row holding NULL, while the LIMIT version returns no row at all (the Playground then shows no table). Try both with `AND dept = 'Management'` added. **NULL first.** PostgreSQL sorts NULLs first in descending order ("NULLS FIRST is the default for DESC order"), so without `WHERE salary IS NOT NULL` its LIMIT version would skip a NULL instead of the top salary (Lesson 10).

> **Where it was asked:** TCS: PrepInsta TCS NQT interview questions, Q27. Lists: Final Round AI Q3, DataCamp Q84, GUVI Q20, PrepInsta DBMS Q25, GeeksforGeeks SQL query Q25 and Q36, Edureka SQL Q19 and Q43, Tpoint Tech SQL Q47: **7 of the 20 lists**, the most asked query task. GeeksforGeeks Q25 writes `WHERE GPA NOT IN (SELECT MAX(GPA) ...)` instead of `<`: the same answer.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/classic-sql-queries/1)

## 2. Nth highest salary, and the LIMIT answer that is wrong  _(Common mistake)_

Now the Nth highest, say the fifth. From the top, the salaries are 150,000, 90,000, 82,000, then 75,000 twice. Some sites sort and skip four rows. That returns the fifth **row**: 75,000 again. But the fifth highest **salary** is 60,000, because a tie counts once. So add DISTINCT before you skip.

The alternative works even without LIMIT. For each salary, count the distinct salaries greater than or equal to it. The top salary gets 1, the two 75,000s both get 4, and 60,000 gets 5. That count is the **dense rank**. Keep the salary whose count is N.

```sql
-- WRONG when salaries tie: the 5th ROW
SELECT salary FROM Employee ORDER BY salary DESC LIMIT 1 OFFSET 4;   -- 75000

-- recommended: distinct salaries, skip N-1, take 1
SELECT DISTINCT salary FROM Employee
WHERE salary IS NOT NULL
ORDER BY salary DESC
LIMIT 1 OFFSET 4;   -- 60000
```

```sql
-- alternative, no LIMIT needed: N distinct salaries are >= it
SELECT DISTINCT e1.salary FROM Employee e1
WHERE 5 = (SELECT COUNT(DISTINCT e2.salary) FROM Employee e2
           WHERE e2.salary >= e1.salary);   -- 60000

-- the same with a window function (Lesson 18), in one line
SELECT DISTINCT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM Employee WHERE salary IS NOT NULL) AS t WHERE rnk = 5;   -- 60000
```
_GeeksforGeeks SQL query Q23 ("5th highest GPA without using LIMIT") uses the COUNT(DISTINCT) form; DataCamp Q84 and Edureka Q43 use DENSE_RANK. With `>=` the NULL row counts 0 and is never picked. The `N-1 = COUNT(... >)` version is not safe: for N = 1 it returns 150000 **and** NULL._

> **Spot the wrong answer:** Tpoint Tech SQL Q47 ("LIMIT 1 OFFSET 2") and GeeksforGeeks SQL query Q22 ("ORDER BY GPA DESC LIMIT 4, 1") skip **rows** with no DISTINCT: wrong as soon as two values tie. Final Round AI Q27 names its column `rank`; in MySQL 8.4, RANK, DENSE_RANK and ROW_NUMBER are reserved words, so call it `rnk`. Not a mistake: IBPS SO 2024 asked for "the salary appearing in the nth row", and there `LIMIT n-1, 1` is right (step 8, Lesson 9).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/classic-sql-queries/2)

## 3. Find duplicate rows, then delete all but one  _(How it works)_

Duplicates often come from a sign-up form that was sent twice, into a table with no rule to stop them.

To **find** them, group by the columns that should be unique and keep the groups with more than one row, as in Lesson 11. Aarav signed up for TCS three times, and Diya for Infosys twice.

To **delete** the extra copies but keep one, keep the smallest reg_id of each group and delete every other row. MySQL refuses this direct form with error 1093, because the statement reads the table it is changing. Wrap the subquery in a derived table, and it works. Afterwards, add a UNIQUE constraint so that it cannot happen again.

```sql
BEGIN;
CREATE TABLE Registration (reg_id INTEGER PRIMARY KEY, name VARCHAR(40), company VARCHAR(20));
INSERT INTO Registration VALUES (1, 'Aarav Sharma', 'TCS'), (2, 'Diya Patel', 'Infosys'), (3, 'Aarav Sharma', 'TCS'),
  (4, 'Rohan Iyer', 'Wipro'), (5, 'Diya Patel', 'Infosys'), (6, 'Aarav Sharma', 'TCS'), (7, 'Sneha Kulkarni', 'TCS');
-- 1. find the duplicates
SELECT name, company, COUNT(*) AS copies
FROM Registration
GROUP BY name, company
HAVING COUNT(*) > 1;   -- Aarav/TCS 3, Diya/Infosys 2
-- 2. delete the extra copies, keep the smallest reg_id of each group (SQLite, PostgreSQL)
DELETE FROM Registration
WHERE reg_id NOT IN (SELECT MIN(reg_id) FROM Registration GROUP BY name, company);
SELECT * FROM Registration;   -- 4 rows left: 1, 2, 4, 7
ROLLBACK;   -- the practice table disappears again
```
_BEGIN … ROLLBACK keeps the Playground clean, as in Lesson 12. MIN(reg_id) is never NULL here (reg_id is the key), so NOT IN is safe in this query._

```sql
-- MySQL: the DELETE above fails with
-- ERROR 1093: You can't specify target table 'Registration' for update in FROM clause
-- fix: put the subquery inside a derived table, which MySQL reads first
DELETE FROM Registration
WHERE reg_id NOT IN (SELECT keep_id FROM
         (SELECT MIN(reg_id) AS keep_id FROM Registration GROUP BY name, company) AS k);
```
_MySQL 8.4: "you cannot modify a table and select from the same table in a subquery", except through a derived table that "is materialized rather than merged", so "the relevant rows in t have already been selected". GROUP BY and aggregates prevent merging. This version also runs in SQLite and PostgreSQL. Other answers (ROW_NUMBER, MySQL's self-join DELETE) are in the question bank._

> **Finding is not deleting:** The Wipro page (PrepInsta Q13, "How to remove duplicate rows in SQL?") answers with `GROUP BY Name, Age, Gender HAVING COUNT(*) > 1`: that only **finds** them. Edureka SQL Q38 deletes with `WHERE ID IN (SELECT ID, COUNT(ID) ... GROUP BY ID ...)`, which is broken (Lesson 11): IN needs one column, it would delete every copy, and a key never repeats. **No id column?** SQLite gives every ordinary table a hidden `rowid`, so `MIN(rowid)` works the same way.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/classic-sql-queries/3)

## 4. Unique records, alternate rows, first and last N rows  _(How it works)_

Three quick tasks on the Student table. **Unique records**: DISTINCT removes repeated result rows, so ten students give nine cities, and Pune appears once.

**Alternate rows**: the sites divide the key by 2 and keep remainder 0 for even rows. That works here only because the roll numbers have no gaps. Take only department 10: the keys are 101, 102, 104 and 108, and the even test keeps three of four. To be safe, number the rows first with ROW NUMBER, then keep the even numbers.

**First or last N**: a table has no order of its own, so sort first, then LIMIT.

```sql
SELECT DISTINCT city FROM Student;   -- 9 rows: Pune once

SELECT roll_no, name FROM Student WHERE roll_no % 2 = 0;   -- even: 102, 104, 106, 108, 110
SELECT roll_no, name FROM Student WHERE roll_no % 2 = 1;   -- odd: 101, 103, 105, 107, 109
```
_DataCamp Q81 gives both `MOD(ID_column, 2) = 0` and `ID_column % 2 = 0`. SQLite has mod() only when its math functions are compiled in (the Playground's build has them); `%` works in SQLite, MySQL and PostgreSQL._

```sql
-- alternate rows when the keys have gaps: number the rows first (Lesson 18)
SELECT roll_no, name FROM (
  SELECT roll_no, name, ROW_NUMBER() OVER (ORDER BY roll_no) AS rn
  FROM Student WHERE dept_id = 10
) AS t
WHERE rn % 2 = 0;   -- 102 Diya, 108 Meera
```

```sql
SELECT * FROM Student ORDER BY roll_no LIMIT 3;   -- first 3: 101, 102, 103

-- last 3, shown in normal order (GeeksforGeeks SQL query Q33)
SELECT * FROM (SELECT * FROM Student ORDER BY roll_no DESC LIMIT 3) AS t
ORDER BY roll_no;   -- 108, 109, 110

SELECT * FROM Student WHERE roll_no = (SELECT MAX(roll_no) FROM Student);   -- the last record: 110
```

> **What the lists say:** Unique records: **6 lists** (Guru99 Q48, Edureka Q101, DataCamp Q36, Final Round AI Q25, GeeksforGeeks query Q2 and Q5). Alternate rows: **6 pages** (Guru99 Q47, Edureka Q99, DataCamp Q81, GeeksforGeeks query Q18 and Q19, Edureka DBMS, SoftwareTestingHelp). Guru99 uses Oracle's ROWNUM and itself says to use ROW_NUMBER() elsewhere; DataCamp and GeeksforGeeks use `id % 2` on the key. First / last N: 4 lists (Edureka Q117, GeeksforGeeks Q31 to Q33, DataCamp Q86). "Last" only means something after ORDER BY (Lessons 5 and 9).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/classic-sql-queries/4)

## 5. Highest salary in each department, and above the department average  _(How it works)_

Who earns the most in each department? GROUP BY dept with MAX gives the four top salaries, but not who earns them: Lesson 11 showed that a plain column next to an aggregate is not allowed.

To get the names, compare each employee with the maximum of their own department. That is a correlated subquery from Lesson 15. Neha, Rahul, Priya and Pooja come back. If two people shared a department's top salary, both would appear. The alternative joins Employee with the grouped result.

The cousin task, employees who earn more than their department average, has the same shape with AVG: Rahul, Neha and Pooja.

```sql
SELECT dept, MAX(salary) AS top_salary FROM Employee GROUP BY dept;   -- values only

-- recommended: correlated subquery, one row per top earner
SELECT e.name, e.dept, e.salary
FROM Employee e
WHERE e.salary = (SELECT MAX(x.salary) FROM Employee x
                  WHERE x.dept = e.dept);   -- Priya, Rahul, Neha, Pooja
```

```sql
-- alternative: join with the grouped result (a derived table)
SELECT e.name, e.dept, e.salary
FROM Employee e
JOIN (SELECT dept, MAX(salary) AS top FROM Employee GROUP BY dept) AS m
  ON e.dept = m.dept AND e.salary = m.top;   -- the same 4 rows

-- DataCamp Q90: more than the average of their own department
SELECT e.name, e.dept, e.salary FROM Employee e
WHERE e.salary > (SELECT AVG(x.salary) FROM Employee x WHERE x.dept = e.dept);   -- Rahul, Neha, Pooja
```
_Lesson 15, step 4 walked through the average version row by row._

> **Top N per group:** GeeksforGeeks query Q37 asks only for "the max GPA in each" major, so `GROUP BY` is enough there. When the task says "top 3 per category" (DataCamp Q94, Final Round AI Q62), number the rows inside each group with DENSE_RANK or ROW_NUMBER `OVER (PARTITION BY dept ORDER BY salary DESC)` and keep rank <= 3: that is Lesson 18. The correlated form also works: keep rows with fewer than 3 distinct higher salaries in the same department (question bank).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/classic-sql-queries/5)

## 6. Rows in one table but not in another: the anti-join  _(How it works)_

Which students have not enrolled in any course? This is an **anti-join**: the rows of one table with no match in another.

The recommended answer is NOT EXISTS from Lesson 15: keep each student for whom no enrollment row has their roll number. Vihaan and Arjun come back. The alternative is a LEFT JOIN from Lesson 13. Every student is kept, the ones with no match get NULLs, and WHERE e.roll_no IS NULL keeps only them.

Many sites answer with NOT IN. It gives the same two names here, but if the inner column ever holds a NULL, NOT IN returns nothing at all.

```sql
-- recommended
SELECT s.name FROM Student s
WHERE NOT EXISTS (SELECT 1 FROM Enrollment e WHERE e.roll_no = s.roll_no);   -- Vihaan Gupta, Arjun Das

-- alternative
SELECT s.name FROM Student s
LEFT JOIN Enrollment e ON e.roll_no = s.roll_no
WHERE e.roll_no IS NULL;   -- the same 2
```

```sql
-- the trap: who manages nobody?
SELECT COUNT(*) AS found FROM Employee
WHERE emp_id NOT IN (SELECT manager_id FROM Employee);   -- 0!

SELECT m.name FROM Employee m
WHERE NOT EXISTS (SELECT 1 FROM Employee e WHERE e.manager_id = m.emp_id);   -- 6 rows
```
_Priya's manager_id is NULL, so `emp_id NOT IN (…, NULL)` is never TRUE (Lesson 10). NOT EXISTS ignores the NULL._

> **Spot the risky answer:** GeeksforGeeks query Q27 (students with no scholarship) and Final Round AI Q19 (products never sold) both use `NOT IN (SELECT ... FROM other_table)`. Correct only while that column has no NULLs. Final Round AI Q43 gives the safe pair, `LEFT JOIN ... WHERE b.id IS NULL` and `NOT EXISTS`; GeeksforGeeks SQL Q18 ("Explain anti-joins") uses NOT EXISTS. **Common** records of two tables (4 lists) are the opposite task: INTERSECT or an inner join (Lesson 14).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/classic-sql-queries/6)

## 7. How to answer "Find the second highest salary"  _(Interview)_

In the interview, write the recommended query first and say in one sentence why it is correct. Then show you know the traps: ties, NULLs and the empty case. Offer one alternative, and stop there. If they ask for the Nth highest, move to DISTINCT with LIMIT and OFFSET, or to the dense rank. The same habit works for every task in this lesson: say what the query keeps, then run it on a tiny example in your head.

> 🗣️ **The key idea:** The second highest salary is the largest salary that is smaller than the maximum: SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee). For the Nth highest, count distinct values, not rows: SELECT DISTINCT salary ... ORDER BY salary DESC LIMIT 1 OFFSET N-1, or keep the salary whose DENSE_RANK is N.

> 🗣️ **30-second answer:** I use a subquery. The inner query finds the maximum salary, and the outer query takes the maximum of the salaries below it. On our table that gives 90,000. It is safe with ties, because it compares values, and with NULLs, because MAX skips them; if there is no second salary, it returns NULL. For the Nth highest I sort the distinct salaries in descending order and use LIMIT 1 OFFSET N minus 1. Without DISTINCT that would count rows, and two equal salaries would push the answer up. In MySQL 8 or PostgreSQL I can also use DENSE_RANK in a derived table and keep rank N.

- **Second highest salary?** `SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);` → 90000. Alternative: `SELECT DISTINCT salary ... ORDER BY salary DESC LIMIT 1 OFFSET 1`.
- **Nth highest salary?** `SELECT DISTINCT salary FROM Employee WHERE salary IS NOT NULL ORDER BY salary DESC LIMIT 1 OFFSET N-1;` or `WHERE N = (SELECT COUNT(DISTINCT e2.salary) FROM Employee e2 WHERE e2.salary >= e1.salary)`. 5th highest → 60000.
- **Find duplicate rows?** `SELECT name, company, COUNT(*) FROM Registration GROUP BY name, company HAVING COUNT(*) > 1;`
- **Delete duplicates but keep one?** `DELETE FROM Registration WHERE reg_id NOT IN (SELECT MIN(reg_id) FROM Registration GROUP BY name, company);` In MySQL wrap the subquery in a derived table (error 1093). Then add a UNIQUE constraint.
- **Highest-paid employee in each department?** `SELECT e.name, e.dept, e.salary FROM Employee e WHERE e.salary = (SELECT MAX(x.salary) FROM Employee x WHERE x.dept = e.dept);`
- **Rows in A that are not in B?** `WHERE NOT EXISTS (SELECT 1 FROM B WHERE B.id = A.id)` or `LEFT JOIN B ... WHERE B.id IS NULL`. Avoid NOT IN if B.id can be NULL.

> **How often each task was asked:** From the 20 general lists counted for this course (notes/research R2, section 4): second / Nth highest **7 lists** (and TCS NQT Q27), unique records **6**, alternate rows **6 pages**, find or delete duplicates **5 pages** (and Wipro Q13), common records 4 (Lesson 14), first / last records 4, highest or top N per group 3, top N overall 2, in one table but not another 2, above the department average 1 (DataCamp Q90). Duplicates come second in this lesson because a company page (Wipro) asks it.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/classic-sql-queries/7)

## 8. Exam corner and recap  _(Recap)_

Exams test the same ideas as small output questions. GATE 2005, repeated by ISRO in 2016, counts for each book how many books are dearer, and keeps the books with fewer than five. The dearest book has zero, the fifth has four, so the answer is the five most expensive books. With tied or missing prices it can return more.

IBPS SO 2024 asked for the salary in the nth row in MySQL: skip n minus 1 rows, take one.

Next, Lesson 17: views.

| Paper | What it tests | Answer |
|---|---|---|
| GATE CSE 2005 (repeated as ISRO 2016 Q55) | SELECT title FROM book AS B WHERE (SELECT COUNT(*) FROM book AS T WHERE T.price > B.price) < 5; no two prices equal | D: titles of the five most expensive books |
| IBPS SO IT Mains 2024 cycle, Q51 | MySQL: the salary in the nth row after sorting in descending order | ORDER BY SALARY DESC LIMIT n-1, 1 |

_Answers are examside's, cracku's and Adda247's (memory-based), not official keys; full questions are in section E of the question bank. No GATE, UGC NET or IBPS question on duplicates or alternate rows was found._

```sql
-- the GATE idea on our table: the top 3 salaries (count distinct higher salaries)
SELECT e.name, e.salary FROM Employee e
WHERE e.salary IS NOT NULL
  AND (SELECT COUNT(DISTINCT x.salary) FROM Employee x WHERE x.salary > e.salary) < 3;   -- Priya, Rahul, Pooja
```
_Remove `e.salary IS NOT NULL` and Deepak appears too: for a NULL salary no salary is "higher", the count is 0, and 0 < 3 is TRUE._

- ✅ **Second highest**: `MAX(salary) WHERE salary < (SELECT MAX(salary) …)`; it returns NULL when there is no second salary.
- ✅ **Nth highest**: count **distinct** values: `DISTINCT … ORDER BY … DESC LIMIT 1 OFFSET N-1`, a correlated `COUNT(DISTINCT …) >=`, or DENSE_RANK. Without DISTINCT, ties give the wrong answer.
- ✅ **Duplicates**: find with `GROUP BY cols HAVING COUNT(*) > 1`; delete with "keep MIN(id) per group". MySQL needs a derived table (error 1093). Then add UNIQUE.
- ✅ **Alternate rows** need a row number (ROW_NUMBER) unless the key has no gaps; **first / last N** need ORDER BY before LIMIT.
- ✅ **Top per group**: `salary = (SELECT MAX … WHERE x.dept = e.dept)`. **Not in another table**: NOT EXISTS or LEFT JOIN … IS NULL, not NOT IN.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/classic-sql-queries/8)

