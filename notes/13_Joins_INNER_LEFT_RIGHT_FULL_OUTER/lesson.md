# Lesson 13: Joins: INNER, LEFT, RIGHT, FULL OUTER  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/joins/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/joins) · Module: Joins and Subqueries · ~16 min

**In one line:** Why joins exist (normalized data lives in several tables, linked by keys), INNER JOIN, LEFT JOIN, RIGHT JOIN and FULL OUTER JOIN with NULL padding, inner vs outer joins, MySQL's missing FULL OUTER JOIN and its UNION workaround, joining three tables, finding rows with no match, the ON vs WHERE trap in outer joins, and the GATE-style "how many rows?" questions.

**📌 Asked in interviews as:**
- "What is a join in SQL? Name and explain different types of joins." _(GeeksforGeeks DBMS interview questions, Q23)_
- "What are the types of joins?" _(Cognizant GenC technical interview questions, Q16 (PrepInsta))_
- "SQL joins" _(TCS Digital off-campus interview experience, Technical Round item 10 (GeeksforGeeks))_
- "What is the difference between INNER JOIN and OUTER JOIN?" _(GeeksforGeeks DBMS interview questions, Q34)_
- "Explain the difference between INNER JOIN and LEFT JOIN with examples." _(Final Round AI SQL interview questions, Q2)_
- "Write a SQL query to find records that exist in one table but not in another." _(Final Round AI SQL interview questions, Q43)_
- "In RDBMS, which type of Join returns all rows that satisfy the join condition?" _(UGC NET CS July 2018, Paper 2, Q61 (GATE Overflow))_

**You'll learn:**
- Why joins are needed: normalized data is split into tables linked by keys
- INNER JOIN: only matching rows, and why NULL never matches
- LEFT JOIN: every left row, with NULLs where there is no match
- RIGHT JOIN, FULL OUTER JOIN, inner vs outer, and the MySQL UNION workaround
- Joining three tables: Student, Enrollment, Course
- Finding rows with no match, and the ON vs WHERE trap
- A 30-second interview answer on the types of joins
- GATE and govt exam questions that count the rows of a join

---

## 1. Why joins: the facts you need are split across tables  _(Why it matters)_

Ask a simple question: which department is each student in? The Student table stores only a number, the dept_id. The department's name sits in another table, Department. Neither table can answer the question alone.

This split is on purpose. If every student row also carried the department name and building, "Computer Science, A Block" would be typed again and again, and moving the department would mean changing many rows. Normalization, later in the course, splits such data into tables. The keys from Lessons 6 and 7 link them: Student.dept_id is a foreign key that points to the primary key of Department.

A **join** puts the pieces back together when you query. Think of it like this: pair every student with every department, then keep only the pairs where the two dept_id values are equal. Ten students times four departments make forty pairs, and nine of them match. Real databases find those rows with quicker methods, but the result is the same.

```sql
SELECT s.name, d.dept_name
FROM Student s
JOIN Department d ON s.dept_id = d.dept_id;   -- 9 rows
```
_`s` and `d` are short names (aliases) for the tables. `ON` gives the join condition: which pairs of rows belong together._

| Part | What it means |
|---|---|
| `FROM Student s` | The first (left) table, called s in this query |
| `JOIN Department d` | The second (right) table, called d |
| `ON s.dept_id = d.dept_id` | The join condition: a foreign key compared with the primary key it points to |
| `SELECT s.name, d.dept_name` | Columns can now come from both tables |

> **A join = all pairs, then a filter:** The PostgreSQL manual: pairing every row with every row (a cross join) gives "N * M rows" for tables of N and M rows. An inner join keeps only the pairs for which the ON condition is true. ON may hold any condition, not only `=`, because it "takes a Boolean value expression of the same kind as is used in a WHERE clause".

```sql
SELECT COUNT(*) AS all_pairs FROM Student, Department;      -- 40: no join condition
SELECT COUNT(*) AS matching_pairs
FROM Student s, Department d
WHERE s.dept_id = d.dept_id;                                -- 9
```
_A comma between tables with no condition pairs everything: a cross product. GATE CSE 2019 Q51 and ISRO 2023 Q27 test exactly this (step 8). Cross, self and natural joins are covered in Lesson 14._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/joins/1)

## 2. INNER JOIN: only the rows that match  _(How it works)_

An **INNER JOIN** keeps only the pairs of rows that satisfy the ON condition. Each student is matched with the department that has the same dept_id, and the department name comes along into the result.

Nine students have a department, so nine rows come out. Arjun Das has NULL in dept_id. NULL is not equal to anything, not even to another NULL, so Arjun matches no department and is left out. One department can match many students: the Computer Science row is used four times.

The word INNER is optional: JOIN on its own means INNER JOIN. Put the table alias in front of every column that both tables share, like dept_id, or the database cannot tell which one you mean.

```sql
SELECT s.roll_no, s.name, d.dept_name
FROM Student s
INNER JOIN Department d
  ON s.dept_id = d.dept_id;   -- 9 rows: Arjun (dept_id NULL) is missing
```

| s.dept_id | d.dept_id | s.dept_id = d.dept_id | Pair kept by INNER JOIN? |
|---|---|---|---|
| 10 | 10 | true | Yes |
| 10 | 20 | false | No |
| NULL | 10 | unknown | No |
| NULL | NULL | unknown | No |

_From Lesson 10: any comparison with NULL is unknown, and a join keeps a pair only when the condition is true._

```sql
SELECT name, dept_name
FROM Student JOIN Department ON dept_id = dept_id;   -- error: ambiguous column name: dept_id
```
_Both tables have a dept_id, so SQLite refuses. Write `Student.dept_id = Department.dept_id`, or use aliases as above._

```sql
-- the older comma style: the same 9 rows
SELECT s.name, d.dept_name
FROM Student s, Department d
WHERE s.dept_id = d.dept_id;
```
_PostgreSQL: `FROM T1 CROSS JOIN T2` "is equivalent to FROM T1 INNER JOIN T2 ON TRUE" and "to FROM T1, T2". So a comma plus a WHERE condition gives the inner join. Leave the WHERE out and you get all 40 pairs. The JOIN ... ON form keeps the condition next to the table it belongs to._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/joins/2)

## 3. LEFT JOIN: keep every row of the left table  _(How it works)_

Often you want *every* student in the list, even those without a department. A **LEFT JOIN**, also called LEFT OUTER JOIN, keeps every row of the left table, the one written before the word JOIN. Rows that find a match are joined as usual.

A left row with no match is still kept, once, and every column from the right table is filled with NULL. So the result has ten rows: the nine matches, plus Arjun Das with NULL as his department name.

The PostgreSQL manual says it simply: the joined table always has at least one row for each row of the left table. The same happens to the course HS101, Professional Communication, which belongs to no department: an inner join drops it, a left join keeps it.

```sql
SELECT s.name, s.dept_id, d.dept_name
FROM Student s
LEFT JOIN Department d ON s.dept_id = d.dept_id;   -- 10 rows: Arjun has dept_name NULL
```

```sql
SELECT c.course_id, c.title, d.dept_name
FROM Course c
LEFT JOIN Department d ON c.dept_id = d.dept_id;   -- 8 rows: HS101 has NULL
-- with INNER JOIN instead: 7 rows, HS101 is gone
```

**INNER JOIN**
- Only the pairs that match
- Student with Department: 9 rows
- Arjun (no department) is dropped
- Use it when every row needs data from both tables

**LEFT JOIN**
- All left rows, plus their matches
- Student with Department: 10 rows
- Arjun is kept, with NULL as dept_name
- Use it when every left row must appear

> **Which NULL is which?:** Arjun's dept_id is a NULL stored in the Student table. His dept_name is a NULL made by the join, because no Department row matched. To show a label instead, write `COALESCE(d.dept_name, 'No department')` (Lesson 10).

> **LEFT JOIN or LEFT OUTER JOIN?:** The same thing. PostgreSQL: "The words INNER and OUTER are optional in all forms. INNER is the default; LEFT, RIGHT, and FULL imply an outer join." DataCamp's SQL list asks it as Q52, and its answer is "They are interchangeable."

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/joins/3)

## 4. RIGHT JOIN and FULL OUTER JOIN, and inner vs outer  _(How it works)_

A **RIGHT JOIN** is the mirror image: it keeps every row of the right table. In the sample database every department already has students, so a right join adds nothing. So here we add a new department, Chemical, number 50, with no students yet. Now the right join gives ten rows: the nine matches, plus Chemical with NULL as the student name.

A **FULL OUTER JOIN** keeps the unmatched rows of *both* tables: the nine matches, Arjun with no department, and Chemical with no student. That makes eleven. Inner nine, left ten, right ten, full eleven: an outer join is the inner join plus the rows that found no partner.

MySQL has no FULL OUTER JOIN: its join syntax has inner, cross, left, right and natural joins, but no FULL. The usual workaround is a LEFT JOIN, then UNION, then the same query as a RIGHT JOIN; UNION removes the second copy of the matched rows. PostgreSQL has FULL JOIN, and SQLite added RIGHT and FULL joins in version 3.39, in 2022.

```sql
BEGIN;
INSERT INTO Department (dept_id, dept_name, building, budget) VALUES (50, 'Chemical', 'D Block', 300000);
SELECT s.name, d.dept_id, d.dept_name
FROM Student s RIGHT JOIN Department d ON s.dept_id = d.dept_id;        -- 10 rows: Chemical, name NULL
SELECT s.name, d.dept_name
FROM Student s FULL OUTER JOIN Department d ON s.dept_id = d.dept_id;   -- 11 rows: + Arjun + Chemical
ROLLBACK;   -- Chemical is removed again
```

| Join | Keeps | Rows here |
|---|---|---|
| INNER JOIN | Only the pairs that match | 9 |
| LEFT JOIN | Matches + left rows with no match (Arjun) | 10 |
| RIGHT JOIN | Matches + right rows with no match (Chemical) | 10 |
| FULL OUTER JOIN | Matches + unmatched rows of both tables | 11 |

_`Student s ... JOIN Department d ON s.dept_id = d.dept_id`, with Chemical (50) added. Definitions from the PostgreSQL manual, 7.2.1.1._

```sql
-- MySQL has no FULL OUTER JOIN: LEFT JOIN + UNION + RIGHT JOIN
BEGIN;
INSERT INTO Department (dept_id, dept_name, building, budget) VALUES (50, 'Chemical', 'D Block', 300000);
SELECT s.name, d.dept_name FROM Student s LEFT JOIN Department d ON s.dept_id = d.dept_id
UNION
SELECT s.name, d.dept_name FROM Student s RIGHT JOIN Department d ON s.dept_id = d.dept_id;   -- 11 rows
ROLLBACK;
```
_MySQL 8.4: "By default, duplicate rows are removed from results of set operations", which removes the second copy of the 9 matches. If real duplicate rows must stay, use UNION ALL and add `WHERE s.roll_no IS NULL` to the second half, so it brings only the right rows with no match. UNION itself is Lesson 14._

**Inner join**
- Returns only rows that satisfy the join condition
- One kind: INNER JOIN (plain JOIN)
- Rows with no partner are lost
- Never adds NULL-filled rows

**Outer join**
- Returns the matches plus unmatched rows of one or both tables
- Three kinds: LEFT, RIGHT, FULL
- Rows with no partner are kept, padded with NULL
- At least as many rows as the inner join on the same condition

> **Spot the wrong answer: FULL JOIN:** Guru99's SQL list (Q10) says "Full join return rows when there are matching rows in any one of the tables", and GeeksforGeeks DBMS Q23 says "Returns all rows when there is a match in either the left or the right table." Both read as if only matched rows come back. The PostgreSQL manual: first an inner join, then every unmatched row of T1 and of T2 is added with NULLs. Chemical matches nothing, and it is still in the result.

> **Do you ever need RIGHT JOIN?:** `A RIGHT JOIN B` gives the same rows as `B LEFT JOIN A` (only the column order differs). MySQL 8.4: "To keep code portable across databases, it is recommended that you use LEFT JOIN instead of RIGHT JOIN." With INNER JOIN, the order of the tables does not change which rows come back.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/joins/4)

## 5. Joining three tables: Student, Enrollment, Course  _(Example)_

Which courses has each student taken, and with what grade? Names are in Student, course titles are in Course, and Enrollment links them: each of its rows holds one roll number and one course ID. So we join three tables, one JOIN at a time.

First, Student joins Enrollment on the roll number. Aarav has three enrollment rows, so he appears three times. Then each of those rows joins Course on the course ID, which brings in the title. Vihaan has no enrollment rows, so an inner join drops him.

Rule of thumb: three tables need two join conditions, and n tables need n minus one. Leave one out, and every row gets paired with every row of that table. On the full sample, the three-table join gives sixteen rows, one for each enrollment.

```sql
SELECT s.name, c.title, e.grade
FROM Student s
JOIN Enrollment e ON s.roll_no = e.roll_no
JOIN Course c     ON e.course_id = c.course_id
ORDER BY s.roll_no;   -- 16 rows: one per enrollment
```

```sql
-- keep students with no enrollment too: LEFT JOIN both times
SELECT s.name, c.title, e.grade
FROM Student s
LEFT JOIN Enrollment e ON s.roll_no = e.roll_no
LEFT JOIN Course c     ON e.course_id = c.course_id
ORDER BY s.roll_no;   -- 18 rows: Vihaan and Arjun with NULLs
```
_If the second join were an INNER JOIN, Vihaan's and Arjun's rows (course_id NULL) would match no course and be dropped again: 16 rows. Note also that a LEFT JOIN can return more rows than the left table has (18 > 10), because Aarav matches three enrollments._

```sql
-- four tables: students who take at least one Computer Science course
SELECT DISTINCT s.name
FROM Student s
JOIN Enrollment e ON s.roll_no = e.roll_no
JOIN Course c     ON e.course_id = c.course_id
JOIN Department d ON c.dept_id = d.dept_id
WHERE d.dept_name = 'Computer Science';   -- 5 names
```
_Without DISTINCT a student appears once per matching course (9 rows). ISRO 2018 Q42 is the same shape: names of students with grade A in courses taught by one instructor (step 8)._

> **The same shape in real apps:** In a food-delivery database, "every order with the customer's name and the restaurant's name" joins Customer, Order and Restaurant, with Order in the middle, just like Enrollment here. A table in the middle that links two others is usually how a many-to-many relationship is stored.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/joins/5)

## 6. Find rows with no match, and the ON vs WHERE trap  _(Common mistake)_

A classic task: which students have not enrolled in any course? LEFT JOIN Student to Enrollment. A student with no enrollment still appears, but every Enrollment column in that row is NULL. So keep only the rows where the enrollment's roll number IS NULL. The answer is Vihaan Gupta and Arjun Das. This pattern is often called an anti-join.

Now the trap. We want every student with their CS201 grade, and NULL for those who did not take it. If the CS201 test is written in WHERE, it runs after the join, and the NULL rows fail it, so only five students are left. The left join has quietly turned into an inner join.

Put the test in ON instead. The PostgreSQL manual explains why: a condition in ON is applied before the join, and a condition in WHERE after it. With inner joins that makes no difference, but with outer joins it matters a lot. With the test in ON, all ten students stay.

```sql
-- students with no enrollments
SELECT s.roll_no, s.name
FROM Student s
LEFT JOIN Enrollment e ON s.roll_no = e.roll_no
WHERE e.roll_no IS NULL;   -- 107 Vihaan Gupta, 109 Arjun Das
```
_MySQL 8.4 shows this exact pattern for finding rows "with no corresponding row" in another table. Final Round AI (Q43) asks "Write a SQL query to find records that exist in one table but not in another." NOT EXISTS and NOT IN do the same job (Lesson 15)._

```sql
-- courses nobody has enrolled in
SELECT c.course_id, c.title
FROM Course c
LEFT JOIN Enrollment e ON c.course_id = e.course_id
WHERE e.course_id IS NULL;   -- CE201 Structural Analysis
```

```sql
-- the trap: the right-table test in WHERE
SELECT s.name, e.grade
FROM Student s LEFT JOIN Enrollment e ON s.roll_no = e.roll_no
WHERE e.course_id = 'CS201';                                -- 5 rows
-- correct: the right-table test in ON
SELECT s.name, e.grade
FROM Student s LEFT JOIN Enrollment e ON s.roll_no = e.roll_no AND e.course_id = 'CS201';   -- 10 rows
```

```sql
-- students who have NOT taken CS201
SELECT s.roll_no, s.name
FROM Student s
LEFT JOIN Enrollment e ON s.roll_no = e.roll_no AND e.course_id = 'CS201'
WHERE e.roll_no IS NULL;   -- 5 students: 105, 106, 107, 109, 110
```
_Move `AND e.course_id = 'CS201'` into WHERE and the answer is 0 rows: no row can have course_id CS201 and roll_no NULL at the same time. Final Round AI Q68 ("customers who haven't placed orders in the last 6 months") puts its date test in ON for the same reason._

> **Which column to test for IS NULL:** Test a column that is never NULL in a real match: the join key or a primary-key column of the right table. Testing `e.grade IS NULL` would also return Sneha, because her CS202 grade really is NULL.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/joins/6)

## 7. How to answer "What are the types of joins?"  _(Interview)_

This question is on almost every interview list, and the follow-up is usually "inner versus outer" or "inner versus left". Define a join in one line, name the four types with one sentence each, and give one example from the same two tables. Mention the NULL padding, because that is what makes outer joins different.

> 🗣️ **Definition:** A join combines rows from two or more tables into one result by matching related columns, usually a foreign key with the primary key it refers to. The join condition, written in ON, decides which pairs of rows match.

> 🗣️ **30-second answer:** There are four main types. INNER JOIN returns only the rows that match in both tables. LEFT JOIN returns every row of the left table, with NULLs in the right table's columns where there is no match. RIGHT JOIN is the mirror: every row of the right table. FULL OUTER JOIN returns every row of both tables, with NULLs on whichever side is missing. For example, joining Student and Department on dept_id, an inner join drops Arjun, who has no department, while a left join keeps him with a NULL department name. Outer joins also find missing data: to list students with no enrollments, I LEFT JOIN Enrollment and keep the rows where the enrollment key IS NULL. MySQL has no FULL OUTER JOIN, so there I combine a LEFT JOIN and a RIGHT JOIN with UNION.

- **What is the difference between INNER JOIN and OUTER JOIN?** An inner join returns only the matching rows. An outer join returns the matching rows plus the unmatched rows of one table (LEFT or RIGHT) or both (FULL), with NULLs filled in. So an outer join never returns fewer rows than the inner join with the same condition.
- **INNER JOIN vs LEFT JOIN, with an example?** Student INNER JOIN Department ON dept_id gives 9 rows: Arjun, whose dept_id is NULL, is dropped. Student LEFT JOIN Department gives 10: Arjun is kept, with dept_name NULL.
- **How do you find records in one table that are not in another?** LEFT JOIN the other table and keep the rows where its key IS NULL: `SELECT s.name FROM Student s LEFT JOIN Enrollment e ON s.roll_no = e.roll_no WHERE e.roll_no IS NULL;` (Vihaan, Arjun). NOT EXISTS also works.
- **Is LEFT JOIN the same as LEFT OUTER JOIN? Is JOIN the same as INNER JOIN?** Yes to both. OUTER and INNER are optional words; a plain JOIN is an inner join.
- **Does MySQL support FULL OUTER JOIN?** No. Its join syntax has no FULL. Emulate it with a LEFT JOIN, UNION, and the same query as a RIGHT JOIN. PostgreSQL and SQLite (3.39 and later) support FULL OUTER JOIN directly.
- **Can you join more than two tables? What if a condition is missing?** Yes: chain the JOINs, for example Student, Enrollment, Course. n tables need n minus 1 join conditions. A missing condition pairs every row with every row of that table (a cross product), so the row count explodes.

> **Where it was asked:** **Cognizant GenC** technical interview Q16: "What are the types of joins?" (PrepInsta), and the GenC Pro test topics list "Simple join". **TCS Digital** off-campus experience, Technical Round: "SQL joins" (GeeksforGeeks). A Capgemini prep guide that compiles 45+ candidate experiences (freshershunt.in, March 2026) says "Capgemini asks about joins more than most". On the general lists, joins appear on 17 of the 20 pages counted for this course.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/joins/7)

## 8. Exam corner and recap  _(Recap)_

Exams turn joins into counting. In UGC NET December 2015, R full join S has four rows: two matches, plus one R row and one S row that found no partner. The inner join has just the two matches. For the largest possible size, remember: with no keys known, a join of m rows and n rows can have m times n rows. If the join column is the key of one table, each row of the other table matches at most once. Next, in Lesson 14, we meet self, cross and natural joins, and set operations like UNION.

| Paper | What it tests | Answer |
|---|---|---|
| GATE CSE 2018 Q12 | Inner, left, right and full outer join of Book and Stock on isbn: which output is always a superset of the others? | Query 4, the FULL OUTER JOIN |
| GATE CSE 2015 Set 2 Q32 | Full natural outer join of R1 (1,5), (3,7) and R2 (1,7), (4,9) | (C): (1,5,7), (3,7,null), (4,null,9) |
| GATE CSE 2018 Q41 | Where a selection may go around a left outer join | (C) r LOJ σ(s) is not equivalent (step 6) |
| GATE CSE 2004 Q14 | Student (120 rows) natural join Enroll (8 rows); rollno is Student's key | 8 and 8 (needs Enroll.rollno to be a foreign key; disputed) |
| GATE IT 2006 Q14 | r1 (2000 rows) ⋈ r2 (2500 rows) on R, the key of r2: maximum size | 2000 |
| GATE CSE 2019 Q51 · ISRO 2023 Q27 | No join condition: `FROM R, S` is a cross product | 5 rows · "select * from R cross join S" |
| UGC NET Dec 2015 Paper 3 Q60 | R FULL JOIN S and R INNER JOIN S on R.B = S.B | 4 and 2 |
| UGC NET July 2018 Q61 · KVS PGT 2018 | Join returning only rows that satisfy the condition · operation that keeps tuples lost in a natural join | Inner join · outer join |
| NIELIT 2017 Q56 · ISRO 2018 Q42 | Maximum size of R (m) ⋈ S (n) · a three-table join with a condition | mn · "at least one" course |

_Answers are GATE Overflow's (Testbook for KVS), not official keys, and each count was re-checked by running the query in SQLite. Full questions are in section E of the question bank._

- ✅ A **join** combines rows of several tables by a condition in ON, usually foreign key = primary key. Logically: all pairs, then keep the pairs where ON is true. No condition = a cross product (m × n rows).
- ✅ **INNER JOIN** (plain JOIN) keeps only matching pairs. NULL never matches anything, so Arjun is dropped: 9 rows.
- ✅ **LEFT JOIN** keeps every left row; with no match, the right columns are NULL (10 rows). **RIGHT JOIN** is the mirror. **FULL OUTER JOIN** keeps unmatched rows of both sides (11 rows with Chemical). MySQL has no FULL: LEFT JOIN UNION RIGHT JOIN.
- ✅ n tables need n − 1 join conditions. Rows with no match: `LEFT JOIN ... WHERE right.key IS NULL`.
- ✅ In an outer join, a test on the right table belongs in **ON**; in WHERE it removes the NULL rows and the join acts like an inner join.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/joins/8)

