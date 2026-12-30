# Lesson 7: Foreign Keys and Integrity Constraints  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/integrity-constraints/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/integrity-constraints) · Module: Relational Model · ~15 min

**In one line:** What constraints are and why the DBMS checks them, NOT NULL, CHECK and DEFAULT, entity integrity, foreign keys and referential integrity, ON DELETE / ON UPDATE CASCADE, SET NULL and RESTRICT, self-referencing keys, and primary key vs foreign key.

**📌 Asked in interviews as:**
- "What is a foreign key in SQL?" _(TCS NQT technical/managerial round, Q21 (PrepInsta))_
- "What is a foreign key?" _(HCL technical interview questions, Q4 (PrepInsta))_
- "Explain the difference between primary key and foreign key." _(Wipro NTH technical interview questions, Q19 (PrepInsta))_
- "Write queries to declare the primary key and foreign key for the same table." _(TCS Digital interview questions, Q21 (PrepInsta))_
- "What are the two integrity rules in a DBMS?" _(TCS Prime technical round, Q16 (PrepInsta))_
- "What is a constraint?" _(Capgemini technical interview questions for freshers, Q10 (PrepInsta))_
- "Which referential integrity action of a foreign key constraint automatically deletes related child records when the corresponding parent record is deleted?" _(IBPS SO IT Officer Mains, 2024 cycle, Q59 (memory-based, Adda247))_

**You'll learn:**
- What a constraint is, and the integrity rules a DBMS checks
- NOT NULL, CHECK, DEFAULT and entity integrity on one table
- What a foreign key is: referencing (child) and referenced (parent) tables
- What happens when a parent row is deleted or updated: NO ACTION, RESTRICT, CASCADE, SET NULL
- Self-referencing foreign keys, and primary key vs foreign key
- Following a cascade chain the way GATE asks it

---

## 1. Why a database needs constraints  _(Why it matters)_

A college database is used by many apps and many people. Sooner or later someone types a CGPA of 11.5, forgets a student's name, or gives a department that does not exist. If the database accepted that, every report built on it would be wrong.

A **constraint** is a rule written into the table design. The DBMS checks it on every INSERT, UPDATE and DELETE. If a change breaks a rule, the DBMS refuses the statement, so the bad data never gets in.

Textbooks group the rules into **domain constraints** on the values of a column, key and **entity integrity** rules for the primary key, and **referential integrity** between two tables. When an interviewer asks for "the two integrity rules", they mean entity integrity and referential integrity.

```sql
INSERT INTO Student VALUES (112, 'Riya Sen', 99, 'Surat', 11.5, 1);
```
_SQLite reports one broken rule: "CHECK constraint failed: cgpa BETWEEN 0 AND 10". Fix the CGPA and it reports the next one, the foreign key._

| Kind of rule | What it guards | Example from the sample tables |
|---|---|---|
| Domain constraint | Which values a column may hold (type, NOT NULL, CHECK) | cgpa between 0 and 10; every student has a name |
| Key constraint | No two rows share a key value | Two students cannot both be roll_no 101 |
| Entity integrity | The primary key is never NULL | Every student has a roll_no |
| Referential integrity | A foreign key matches a row of the other table, or is NULL | dept_id in Student must exist in Department |

_Elmasri and Navathe (ch. 5) list key, entity integrity and referential integrity constraints plus the implicit domain constraint. Silberschatz says integrity constraints "guard against accidental damage to the database"._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/integrity-constraints/1)

## 2. Rules on one table: domain constraints and entity integrity  _(Concept)_

Each column has a **domain**, the set of values it may hold, as you saw in Lesson 5. The data type is the first limit. **NOT NULL** says a value must always be given, so every student needs a name. **CHECK** adds a condition every row must pass: CGPA between 0 and 10, and year between 1 and 4.

**DEFAULT** does not reject anything. It is a helper: when an INSERT leaves a column out, the DBMS fills in the default value, like a starting wallet balance of 0. **UNIQUE**, from Lesson 6, stops repeated values.

**Entity integrity** is the rule for the primary key: it must be unique and never NULL, because the primary key is how we tell one row from another. A second student with roll number 101, or a student with no roll number at all, is refused.

```sql
CREATE TABLE Student (
  roll_no  INTEGER PRIMARY KEY,                       -- entity integrity
  name     VARCHAR(40) NOT NULL,                      -- must be given
  dept_id  INTEGER REFERENCES Department(dept_id) ON DELETE SET NULL,
  city     VARCHAR(30),
  cgpa     DECIMAL(3,1) CHECK (cgpa BETWEEN 0 AND 10),
  year     INTEGER CHECK (year BETWEEN 1 AND 4)
);
```
_This is how the sample database defines Student. Lesson 8 covers CREATE TABLE in full._

```sql
INSERT INTO Student VALUES (112, 'Riya Sen', 10, 'Surat', 11.5, 1);   -- CGPA out of range
```
_Expected: "CHECK constraint failed: cgpa BETWEEN 0 AND 10". Then try NULL in place of the name: "NOT NULL constraint failed: Student.name"._

```sql
INSERT INTO Student VALUES (101, 'Kiran Rao', 10, 'Pune', 8.0, 2);   -- roll_no 101 is taken
```
_Expected: "UNIQUE constraint failed: Student.roll_no". The primary key never accepts a duplicate._

```sql
DROP TABLE IF EXISTS Wallet;   -- start fresh
CREATE TABLE Wallet (
  user_id  INTEGER PRIMARY KEY,
  phone    CHAR(10) NOT NULL UNIQUE,
  balance  INTEGER NOT NULL DEFAULT 0 CHECK (balance >= 0)
);
INSERT INTO Wallet (user_id, phone) VALUES (1, '9876543210');   -- balance left out
SELECT * FROM Wallet;   -- balance is 0, filled in by DEFAULT
```
_A UPI-style wallet. The table lives only in the Playground; "Reset database" removes it._

> **CHECK lets NULL through:** The PostgreSQL manual says a check constraint "is satisfied if the check expression evaluates to true or the null value". So `CHECK (cgpa BETWEEN 0 AND 10)` still accepts a missing CGPA. If the value must be present, add NOT NULL too. (One SQLite quirk: an INTEGER PRIMARY KEY given NULL picks a new number by itself instead of storing NULL.)

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/integrity-constraints/2)

## 3. A foreign key points to a row of another table  _(Concept)_

Student has a column dept_id. It stores the id of the student's department, and the department itself lives in the Department table. A **foreign key** is a column, or a set of columns, whose values must match the primary key, or another unique key, of a row in another table.

The table that holds the foreign key, Student, is the **referencing** or **child** table. The table it points to, Department, is the **referenced** or **parent** table. The rule that every foreign key value must match an existing parent row is called **referential integrity**.

Two things surprise beginners. A foreign key value can repeat: four students share department 10. And it can be NULL, unless you add NOT NULL: Arjun has no department yet. What it can never hold is a value with no parent row, like 99.

```sql
dept_id INTEGER REFERENCES Department(dept_id)          -- written with the column
FOREIGN KEY (dept_id) REFERENCES Department(dept_id)    -- or as a separate line in CREATE TABLE
```
_Both forms mean the same. If you leave out the column list, the foreign key refers to the parent's primary key (Silberschatz, PostgreSQL docs)._

```sql
INSERT INTO Student VALUES (111, 'Test Student', 99, 'Mumbai', 8.0, 1);   -- department 99 does not exist
```
_Expected: "FOREIGN KEY constraint failed"._

```sql
SELECT roll_no, name, dept_id FROM Student WHERE dept_id = 10 OR dept_id IS NULL;
```
_Four students with dept_id 10 and one with NULL: repeats and NULL are both fine in a foreign key._

> **One table, many foreign keys:** Enrollment has two: roll_no refers to Student and course_id refers to Course. The PostgreSQL manual says "A table can have more than one foreign key constraint", and that is how many-to-many relationships are stored. A foreign key may also span several columns, and it may refer to a UNIQUE column instead of the primary key.

> **SQLite checks foreign keys only when asked:** The SQLite docs say foreign key constraints "are disabled by default" and must be switched on for each connection with `PRAGMA foreign_keys = ON`. The Playground does this for you. MySQL checks them by default (its foreign_key_checks setting is on).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/integrity-constraints/3)

## 4. Deleting or updating a parent row: ON DELETE and ON UPDATE  _(How it works)_

Adding a department, or deleting a student, can never break this foreign key. The risky changes are the other two: giving a child a value that points nowhere, and deleting or changing a parent row that children still point to. Those children would become **orphans**.

For a parent delete or update, the designer chooses what happens. **NO ACTION**, the default, and **RESTRICT** both refuse the change. **CASCADE** deletes the child rows too, or on an update copies the new key value into them. **SET NULL** keeps the child rows but empties their foreign key. SET DEFAULT puts the column default there instead.

The sample database uses these ideas. Deleting a student cascades to their enrollments, and the dept_id of Student is SET NULL. But Course and Instructor keep the default, so deleting department 30 is refused while its course and its teacher still refer to it.

| Action | When the parent row is deleted | When the parent key is updated |
|---|---|---|
| NO ACTION (the default) | Refused with an error | Refused |
| RESTRICT | Refused, checked at once | Refused |
| CASCADE | Child rows are deleted too | The new key value is copied into the child rows |
| SET NULL | Child foreign key becomes NULL | Child foreign key becomes NULL |
| SET DEFAULT | Child foreign key gets its default value | Same |

_From the PostgreSQL, MySQL 8.4 and SQLite docs. PostgreSQL: RESTRICT cannot be deferred to the end of a transaction, NO ACTION can. MySQL (InnoDB): NO ACTION is the same as RESTRICT, and SET DEFAULT is rejected._

```sql
DELETE FROM Department WHERE dept_id = 30;   -- course ME201 and Dr. Farah Khan still use 30
```
_Expected: "FOREIGN KEY constraint failed". The whole statement is undone, so students 105 and 110 keep dept_id 30 as well._

```sql
SELECT COUNT(*) AS enrollments_of_105 FROM Enrollment WHERE roll_no = 105;   -- 1
DELETE FROM Student WHERE roll_no = 105;                                     -- ON DELETE CASCADE
SELECT COUNT(*) AS enrollments_of_105 FROM Enrollment WHERE roll_no = 105;   -- 0
```
_Kabir's enrollment row disappears with him. "Reset database" brings both back._

```sql
INSERT INTO Department VALUES (50, 'Chemical', 'D Block', 300000);
INSERT INTO Student VALUES (120, 'Riya Sen', 50, 'Surat', 8.3, 1);
DELETE FROM Department WHERE dept_id = 50;                  -- ON DELETE SET NULL
SELECT roll_no, name, dept_id FROM Student WHERE roll_no = 120;   -- dept_id is now NULL
```
_A new department with one student, then the department closes. Run it once; press "Reset database" before running it again._

> **Which action should you choose?:** CASCADE for rows that mean nothing without the parent: a student's enrollments, an order's items. SET NULL when the child can live on its own: a student whose department closes. The default (refuse) when history must stay: a bank's transactions should never vanish because an account row was deleted. The PostgreSQL manual's own example: order items CASCADE with their order, but RESTRICT on the product.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/integrity-constraints/4)

## 5. A self-referencing foreign key, and primary key vs foreign key  _(Differences)_

A foreign key can point into its own table. In Employee, every manager is also an employee, so manager_id refers to emp_id in the same table. This is a **self-referencing**, or recursive, foreign key. Priya is the top boss, so her manager_id is NULL.

This answers the TCS Digital task "declare the primary key and foreign key for the same table": one CREATE TABLE in which emp_id is the primary key and manager_id is a foreign key. GATE 2021 tested the same idea: a foreign key may refer to its own table, and a table may have more than one foreign key.

Now the most asked difference. A primary key identifies the rows of its own table, so it is unique, never NULL, and there is only one. A foreign key points to a row somewhere else; it may repeat, it may be NULL, and a table can have many.

```sql
CREATE TABLE Employee (
  emp_id      INTEGER PRIMARY KEY,                    -- primary key
  name        VARCHAR(40) NOT NULL,
  dept        VARCHAR(20),
  salary      INTEGER,
  manager_id  INTEGER REFERENCES Employee(emp_id)     -- foreign key to the same table
);
```
_The sample database's Employee table. PrepInsta's own answer to the TCS Digital question shows one table whose foreign key points to a different table; that also has "a primary key and a foreign key in the same table". The self-reference is the classic example._

```sql
DELETE FROM Employee WHERE emp_id = 7;   -- Pooja still manages Karan and Lakshmi
```
_Expected: "FOREIGN KEY constraint failed". The default action protects the employees who report to her._

```sql
SELECT e.name AS employee, m.name AS manager
FROM Employee e
LEFT JOIN Employee m ON e.manager_id = m.emp_id;
```
_A self join follows the foreign key back into the same table. Joins come in Lessons 13 and 14._

|  | Primary key | Foreign key |
|---|---|---|
| Job | Identifies each row of its own table | Links a row to a row of another (or the same) table |
| Repeats? | Never | Allowed |
| NULL? | Never | Allowed, unless declared NOT NULL |
| How many per table | One | Any number |
| Must match | Nothing | An existing primary key or unique value in the parent |
| Integrity rule | Entity integrity | Referential integrity |
| Index | Created automatically | MySQL creates one; PostgreSQL and SQL Server do not |

_From the PostgreSQL, MySQL 8.4 and SQL Server docs. Wipro NTH asks exactly this question._

> **Rows that point at each other:** Silberschatz asks how to insert a person whose mother and father columns refer to the same person table. Insert the parents first; or insert NULL for them and fill it in later with an UPDATE (not possible if the columns are NOT NULL); or defer the check to the end of the transaction.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/integrity-constraints/5)

## 6. How to answer foreign key and constraint questions  _(Interview)_

The usual order is: what is a foreign key, then primary key versus foreign key, then which constraints do you know. Define it in one line, give the Student and Department example, say what happens on a delete, and stop.

> 🗣️ **Definition:** A foreign key is a column, or a set of columns, in one table that refers to the primary key or a unique key of another table, or of the same table. The DBMS makes sure every foreign key value matches an existing row there, or is NULL. That rule is called referential integrity.

> 🗣️ **30-second answer: constraints and foreign keys:** Constraints are rules on a table that the DBMS checks on every insert, update and delete, so wrong data is refused. Domain constraints such as the data type, NOT NULL and CHECK limit the values of a column, and DEFAULT fills in a value that was left out. Entity integrity says the primary key is unique and never NULL. Referential integrity is enforced with foreign keys: for example, dept_id in Student refers to dept_id in Department, so a student cannot be given a department that does not exist. When a department is deleted, the foreign key's rule decides what happens to its students: by default the delete is refused, with CASCADE they are deleted too, and with SET NULL their dept_id becomes NULL.

- **Primary key vs foreign key?** A primary key identifies each row of its own table: unique, never NULL, one per table. A foreign key refers to a primary or unique key of another (or the same) table: it may repeat, may be NULL, and a table can have many.
- **Can a foreign key be NULL? Can it have duplicates?** Yes to both, unless you add NOT NULL. Many students can share dept_id 10, and a student with no department has NULL. It can never hold a value with no matching parent row.
- **What are the two integrity rules?** Entity integrity: the primary key is never NULL (and unique). Referential integrity: a foreign key value is NULL or matches an existing key value in the referenced table.
- **What does ON DELETE CASCADE do?** When a parent row is deleted, the child rows that refer to it are deleted automatically. Example: deleting a student deletes their Enrollment rows. ON UPDATE CASCADE copies a changed key into the child rows.
- **Can a foreign key refer to the same table? Can a table have several foreign keys?** Yes to both. Employee.manager_id refers to Employee.emp_id, and Enrollment has two foreign keys (to Student and to Course). GATE 2021 asked exactly this.
- **Which constraints do you know?** NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK and DEFAULT.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/integrity-constraints/6)

## 7. GATE drill: follow a cascade chain  _(Practice drill)_

GATE likes cascades that run in a chain. Here table R has two columns, A and C. A is the primary key, and C is a foreign key that refers to A in the same table, with ON DELETE CASCADE. We delete the row 2, 4.

Work in waves. Deleting that row removes the key value 2, so every row whose C is 2 must go: 5, 2 and 7, 2. That removes the keys 5 and 7, so the row 9, 5 goes next. No row has C equal to 9, so the chain stops. Three more rows are deleted, which is option C.

A SET NULL link stops a chain, because the child row stays and only its foreign key is emptied. That is the trick in GATE 2017.

1. GATE CSE 2017 Set 2 Q19: T1(P, Q) has P as primary key, and Q refers to R in T2 with ON DELETE CASCADE and ON UPDATE CASCADE. T2(R, S) has R as primary key, and S refers to P in T1 with ON DELETE SET NULL. T1 = (2,2), (3,8), (7,3), (5,8), (6,9), (8,5), (9,8); T2 = (2,2), (8,3), (3,2), (9,7), (5,7), (7,2). Delete (3, 8) from T1. How many more rows of T1 must be deleted?
2. Which rows point at P = 3? Only T2 rows can, through S. The one with S = 3 is (8, 3).
3. That link is ON DELETE SET NULL, so (8, 3) becomes (8, NULL) and stays in T2.
4. No T2 row was deleted, so the CASCADE from T1.Q to T2 never fires. (5, 8) and (9, 8) stay.
5. Answer: **0**, which matches GATE Overflow. We also checked it in SQLite.

```sql
DROP TABLE IF EXISTS R;   -- start fresh
CREATE TABLE R (A INTEGER PRIMARY KEY, C INTEGER REFERENCES R(A) ON DELETE CASCADE);
INSERT INTO R VALUES (2, 4), (3, 4), (4, 3), (5, 2), (7, 2), (9, 5), (6, 4);
DELETE FROM R WHERE A = 2;
SELECT * FROM R;   -- left: (3, 4), (4, 3), (6, 4)
```
_Run the GATE 2005 question yourself: the DBMS follows the whole chain._

> **❌ Common mistake:** Do not stop after the first wave: (9, 5) is the row people miss. And do not cascade through a SET NULL link: in GATE 2017 some answers wrongly deleted (5, 8) and (9, 8) as well.

> **Where this is asked:** GATE CSE asked foreign key questions in 1997 (which operations can break it), 2005 (cascade chain), 2012, 2017 (cascade with SET NULL) and 2021 (self-reference, many foreign keys), and GATE DA in 2026. UGC NET (2012, 2013, 2017, 2019, 2022), ISRO (2009, 2025), NIELIT and the IBPS SO IT mains (2023, 2024 and 2025 cycles, memory-based) asked definitions, CASCADE and domain constraints. Section E of the question bank has them all with answers.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/integrity-constraints/7)

## 8. Recap  _(Recap)_

Constraints are rules the DBMS checks on every change. Domain constraints limit a column's values, entity integrity protects the primary key, and foreign keys enforce referential integrity, with ON DELETE and ON UPDATE deciding what happens to child rows. Next, in Lesson 8, we write all of this with CREATE and ALTER TABLE.

- ✅ A **constraint** is a rule in the table design; a change that breaks it is refused.
- ✅ **Domain**: data type, NOT NULL, CHECK (CHECK lets NULL through). **DEFAULT** fills a column left out of an INSERT.
- ✅ **Entity integrity**: the primary key is unique and never NULL. **Referential integrity**: a foreign key is NULL or matches a row of the parent table.
- ✅ A **foreign key** may repeat, may be NULL, may refer to its own table, and a table can have many. Primary key: one per table, unique, not null.
- ✅ Parent delete or update: **NO ACTION** (default) / **RESTRICT** refuse it, **CASCADE** spreads it, **SET NULL** empties the child's key. Follow cascade chains wave by wave.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/integrity-constraints/8)

