# Lesson 6: Keys: Super, Candidate, Primary, Alternate, Composite  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/keys/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/keys) · Module: Relational Model · ~14 min

**In one line:** Why tables need keys, what super, candidate, primary, alternate, composite and unique keys are, primary key vs unique key, and how GATE asks you to count super keys.

**📌 Asked in interviews as:**
- "What is the difference between primary key constraint and unique key constraint?" _(Wipro technical interview questions, Q2 (PrepInsta))_
- "What is the difference between a Primary Key and Unique Key in SQL?" _(Accenture technical interview questions, Q2 (PrepInsta))_
- "What are the different types of Keys in Database Management Systems?" _(Accenture technical interview questions, Q11 (PrepInsta))_
- "What is a unique key?" _(Capgemini technical interview questions for freshers, Q18 (PrepInsta))_
- "What is the difference between a superkey and a candidate key?" _(GeeksforGeeks DBMS interview questions, Q41)_
- "The maximum number of superkeys for the relation schema R(E,F,G,H) with E as the key is ____." _(GATE CSE 2014 Set 2 Q21 (GATE Overflow))_

**You'll learn:**
- Why every table needs a key, and why a key is a rule, not luck in today's data
- Super key vs candidate key (a minimal super key)
- Primary key, alternate key, and natural vs surrogate keys
- Composite keys made of two or more columns
- Primary key vs unique key, the most asked comparison
- Counting super keys the way GATE asks it

---

## 1. Why every table needs a key  _(Why it matters)_

A college table can have thousands of rows. To change one student's CGPA, the database must find exactly that student's row, and no other.

A **key** is a column, or a set of columns, whose values never repeat in two rows. City is not a key, because two students live in Pune. Name looks unique today, but a second Aarav Sharma could join next year. The roll number is a key, because the college never gives one number to two students.

So a key is a rule the designer decides from the meaning of the data. It must hold for every row the table could ever have, not just for the rows of today.

```sql
SELECT roll_no, name FROM Student WHERE city = 'Pune';   -- 2 rows: city is not a key
SELECT roll_no, name FROM Student WHERE roll_no = 101;   -- 1 row: roll_no is a key
```
_Press "Try it": the Playground shows both results._

> **A key is a rule, not a coincidence:** The classic textbook (Silberschatz, Korth and Sudarshan) says a superkey must identify a unique row "of each possible relation". GATE 1994 asked: if one instance has different values of A in every row, can you conclude that A is a candidate key? The answer is no. One snapshot of the data cannot prove a key.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/keys/1)

## 2. Super keys and candidate keys  _(Concept)_

A **super key** is any set of one or more columns that identifies every row uniquely. In Department, dept_id is a super key. So is dept_id together with building, because adding extra columns never breaks uniqueness.

A **candidate key** is a *minimal* super key: remove any one of its columns and it stops being unique. Department has two candidate keys, dept_id and dept_name. The pair dept_id and building is a super key, but not a candidate key, because building is extra.

Building is not a key at all, because C Block appears twice. Budget happens to be different in every row today, but no rule promises that, so it is not a key either.

| Set of columns | Super key? | Candidate key? |
|---|---|---|
| {dept_id} | Yes | Yes (minimal) |
| {dept_name} | Yes | Yes (minimal) |
| {dept_id, building} | Yes | No: building is extra |
| {dept_id, dept_name} | Yes | No: either one alone is enough |
| {building} | No: C Block repeats | No |
| {budget} | No: no rule keeps it unique | No |

_Every candidate key is a super key, but not every super key is a candidate key._

> **Prime attributes (a word you will need later):** A column that is part of at least one candidate key is called a **prime attribute**: here dept_id and dept_name. GATE CSE 2014 asked for this definition, and the normal forms (Lessons 27–28) depend on it.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/keys/2)

## 3. Primary key and alternate keys: choose one candidate  _(Concept)_

A table can have several candidate keys, but the designer picks just one as the **primary key**: the main way to identify a row. For Department we pick dept_id. It is short, it never changes, and it can never be empty.

The candidate keys that were not picked are **alternate keys**. dept_name is an alternate key. It is still unique, so we protect it with UNIQUE and NOT NULL. A table has exactly one primary key, but it can have many alternate keys.

Other tables point to the primary key. The dept_id column in Student stores a department's id: that is a **foreign key**, the topic of Lesson 7.

```sql
CREATE TABLE Department (
  dept_id    INTEGER PRIMARY KEY,           -- primary key
  dept_name  VARCHAR(40) NOT NULL UNIQUE,   -- alternate key
  building   VARCHAR(20),
  budget     INTEGER CHECK (budget > 0)
);
```
_This is how the course's sample database defines Department._

```sql
SELECT * FROM Department WHERE dept_name = 'Civil';   -- an alternate key also finds exactly one row
```

> **Choosing the primary key, and natural vs surrogate keys:** Pick a candidate key that is never NULL, rarely or never changes, and is short (the MySQL manual advises keeping the primary key short). A **natural key** comes from real data, like an email address. A **surrogate key** is a value the system makes up, like an auto-increment id; the MySQL manual says to add one when no natural column is unique and non-null.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/keys/3)

## 4. Composite key: when one column is not enough  _(Example)_

Sometimes no single column is unique. In Enrollment, one student takes many courses, and one course has many students. So neither roll_no nor course_id can identify a row on its own.

A key made of two or more columns is a **composite key**. Our college lets a student take the same course again in a later semester, so the sample database uses three columns together: roll_no, course_id and semester. Each column repeats, but the combination never does.

```sql
-- The same student, course and semester again: rejected
INSERT INTO Enrollment VALUES (101, 'CS201', '2026-ODD', 'B');
```
_SQLite answers "UNIQUE constraint failed": a primary key never accepts a duplicate._

```sql
-- Same student and course, new semester: a new combination, accepted
INSERT INTO Enrollment VALUES (103, 'CS201', '2027-EVEN', NULL);
SELECT * FROM Enrollment WHERE roll_no = 103;
```

> **Composite or compound?:** Most interview pages use the two words for the same thing. Some sources give "compound key" a narrower meaning (Wikipedia: a composite key whose parts are each foreign keys). Write a composite primary key as a separate clause, `PRIMARY KEY (roll_no, course_id, semester)`, not by putting PRIMARY KEY after each column.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/keys/4)

## 5. Primary key vs unique key  _(Differences)_

This is one of the most asked questions at service companies. Both constraints stop duplicate values, and the database builds an index for each of them.

The differences are simple. A primary key can never be NULL, and a table has only one. A unique key can hold NULL, and a table can have many. In one line: a primary key is unique plus not null, and it is the main identity of the row.

|  | Primary key | Unique key |
|---|---|---|
| Duplicate values | Not allowed | Not allowed |
| NULL | Never (its columns become NOT NULL) | Allowed, unless you also write NOT NULL |
| How many per table | Only one | Many |
| Purpose | Main identity of the row; the default target of foreign keys | Other values that must not repeat (email, phone) |
| Index it creates | A unique index (SQL Server: clustered by default; MySQL InnoDB: the clustered index) | A unique index (SQL Server: nonclustered by default) |

_From the PostgreSQL, MySQL 8.4 and Microsoft SQL Server documentation._

> **How many NULLs can a unique key hold? Sources disagree:** GeeksforGeeks says at most one NULL. That is SQL Server's rule: Microsoft's docs allow "only one null value" per column. PostgreSQL, MySQL and SQLite allow many NULLs in a UNIQUE column, because one NULL is not equal to another (DataCamp lists Oracle with them). A safe interview answer: "A unique key allows NULL; SQL Server allows only one."

```sql
-- dept_name is UNIQUE: a second 'Civil' is rejected
INSERT INTO Department VALUES (50, 'Civil', 'D Block', 300000);
```

```sql
-- A UNIQUE column without NOT NULL: SQLite accepts many NULLs
CREATE TABLE Contact (
  roll_no INTEGER PRIMARY KEY,
  email   VARCHAR(50) UNIQUE
);
INSERT INTO Contact VALUES (101, 'aarav@college.edu'), (102, NULL), (103, NULL);
SELECT * FROM Contact;
```
_The table lives only in the Playground; "Reset database" removes it._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/keys/5)

## 6. How to answer key questions in an interview  _(Interview)_

Interviewers usually start with "what are the types of keys", then ask primary key versus unique key. Define each key in one line, give one example from the same table, and stop.

> 🗣️ **Definition:** A key is one or more columns that uniquely identify each row of a table. A super key is any such set, a candidate key is a minimal super key, and the primary key is the candidate key we choose as the main identifier: it must be unique and not null, and a table has only one.

> 🗣️ **30-second answer: types of keys:** Keys identify rows uniquely. A super key is any set of columns that is unique for every row, like dept_id, or dept_id with building. A candidate key is a minimal super key; the Department table has two, dept_id and dept_name. We choose one as the primary key, dept_id, which must be unique and not null, and only one is allowed per table. The other candidate key, dept_name, becomes an alternate key, protected with a UNIQUE constraint. A composite key uses two or more columns, like roll number, course and semester in Enrollment. And a foreign key refers to another table's primary key, like dept_id in Student.

- **Primary key vs unique key?** Both stop duplicates. A primary key allows no NULL, there is only one per table, and it is the main identity that foreign keys point to. A unique key allows NULL (SQL Server: only one NULL; PostgreSQL and MySQL: many), and a table can have many unique keys.
- **Super key vs candidate key?** A super key is any set of columns that identifies rows uniquely, possibly with extra columns. A candidate key is a minimal super key: no column can be removed. Every candidate key is a super key, not the other way round.
- **What is a composite key?** A key made of two or more columns, used when no single column is unique. Example: (roll_no, course_id, semester) in Enrollment.
- **What is an alternate key?** A candidate key that was not chosen as the primary key, like dept_name in Department. It is usually declared UNIQUE NOT NULL.
- **Can a table have two primary keys? Can a primary key be NULL?** No to both. A table has one primary key, though it may span several columns, and primary key columns are always NOT NULL.
- **What is a surrogate key?** A key the system makes up, like an auto-increment id, used when no natural column is a good key. A natural key comes from real data, like an email.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/keys/6)

## 7. GATE drill: counting super keys  _(Practice drill)_

GATE likes to ask how many super keys a table has. Take a table with n columns and one candidate key of k columns. Every super key must contain the whole key. Each of the other columns can be in or out, so the count is two raised to the number of other columns.

With two candidate keys, count the super keys of each, then subtract the sets you counted twice: the ones that contain both keys. For Department, eight sets contain dept_id, eight contain dept_name, and four contain both. Eight plus eight minus four gives twelve.

> **Formula:** `One candidate key:  super keys = 2^(n − k)` — n = columns in the table, k = columns in the key. Example: R(E, F, G, H) with key E gives 2^(4 − 1) = 8 (GATE CSE 2014 Set 2 Q21).

> **Formula:** `Two candidate keys X and Y:  S(X) + S(Y) − S(X ∪ Y)` — S(Z) = 2^(n − size of Z) counts the super keys that contain every column of Z.

1. GATE CSE 2026 Set 1 Q55: R(A, B, C, D) has exactly two candidate keys, {A, B} and {A, C}. How many super keys?
2. Sets that contain A and B: 2^(4 − 2) = 4 (AB, ABC, ABD, ABCD).
3. Sets that contain A and C: 2^(4 − 2) = 4 (AC, ABC, ACD, ABCD).
4. Counted twice, the sets that contain A, B and C: 2^(4 − 3) = 2 (ABC, ABCD).
5. Answer: 4 + 4 − 2 = **6**, which matches GATE Overflow's answer.

> **❌ Common mistake:** Do not forget the key itself, and do not count the empty set. With E as the only key of R(E, F, G, H), E alone is a super key too, so the answer is 8 (not 7, and not 15).

> **Where this is asked:** GATE CSE asked numerical key questions in 2013, 2014 (two questions), 2022 and 2026. ISRO 2014, UGC NET (2008, 2016, 2022, 2025, 2026), NIELIT and the IBPS SO IT mains (2023 cycle) asked definitions. When the keys are not given, you first find them from functional dependencies with attribute closure (Lesson 26). Section E of the question bank has these questions with answers.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/keys/7)

## 8. Recap  _(Recap)_

Keys tell rows apart. Super keys are any unique sets of columns, candidate keys are the minimal ones, the primary key is the one we choose, and the rest are alternate keys. Next, in Lesson 7, foreign keys link tables, and integrity constraints keep the data correct.

- ✅ **Super key**: any set of columns that never repeats. **Candidate key**: a minimal super key.
- ✅ **Primary key**: the chosen candidate key: unique, never NULL, only one per table. The other candidate keys are **alternate keys**.
- ✅ **Composite key**: two or more columns together, like (roll_no, course_id, semester).
- ✅ **Primary key vs unique key**: both stop duplicates; a unique key allows NULL (SQL Server: only one) and a table can have many.
- ✅ GATE: one key of k columns in n columns gives 2^(n − k) super keys; with two keys, add both counts and subtract the overlap.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/keys/8)

