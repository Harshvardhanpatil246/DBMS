# Lesson 5: Relational Model: Tables, Tuples, Attributes, Domains  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/relational-model/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/relational-model) · Module: Relational Model · ~12 min

**In one line:** What a relation, tuple, attribute and domain are, schema vs instance, how to find degree and cardinality, the rules every relation follows, and where real SQL tables differ.

**📌 Asked in interviews as:**
- "What is a degree of Relation?" _(Tpoint Tech DBMS interview questions Q13; PrepInsta DBMS list)_
- "Which one of the options given below refers to the degree (or arity) of a relation in relational database systems?" _(GATE CSE 2023 Q6 (GATE Overflow))_
- "What are tables and fields in the database?" _(Tpoint Tech SQL Q9; also Guru99 SQL Q5, Edureka SQL Q21, DataCamp SQL Q14)_
- "What is a relation in DBMS?" _(GeeksforGeeks DBMS interview questions Q5)_
- "Define a Relation Schema and a Relation." _(Tpoint Tech DBMS interview questions Q12)_
- "What is the name for a relation's rows?" _(Tech Mahindra Computer Science test, sample Q9 (PrepInsta))_

**You'll learn:**
- What a relation, a tuple and an attribute are
- What a domain is, and what NULL means
- Relation schema vs relation instance
- How to find the degree and the cardinality
- The rules every relation follows, and how SQL tables differ
- The interview answer and the exam traps

---

## 1. The relational model keeps data in relations (tables)  _(Concept)_

In Lesson 4 you met data models. The **relational model**, proposed by E. F. Codd at IBM in 1970, stores all data in one simple shape: tables. Its strength is a formal base in the mathematics of sets and relations, so every query has an exact meaning.

A table is called a **relation**. Each row is a **tuple**, and each column is an **attribute**. In SQL books you will also hear *record* for a row and *field* for a column.

| Everyday word | Formal term | Also called |
|---|---|---|
| Table | Relation |  |
| Row | Tuple | Record |
| Column (header) | Attribute | Field |
| All values a column may hold | Domain | step 2 |
| Table definition | Relation schema | step 3 |
| Rows stored right now | Relation instance | Relation state |

_The informal and formal terms, as in Elmasri & Navathe, ch. 5. A row with n values is called an n-tuple: a Student row is a 6-tuple._

> **💡 Key idea:** Why the name? "Relation is essentially a mathematical term for table" (PostgreSQL documentation, section 2.2). Every RDBMS, such as MySQL, PostgreSQL and Oracle, is built on this model.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/relational-model/1)

## 2. Every attribute has a domain of allowed values  _(Concept)_

Every attribute has a **domain**: the set of values it is allowed to take. The domain of `year` is just 1, 2, 3 and 4. The domain of `cgpa` is decimals from 0 to 10, so a CGPA of 11.5 is not allowed.

Two attributes can share a domain: `name` and `city` are both short text. In SQL you give the domain through the column's data type, and you can narrow it with a CHECK rule, which comes in Lesson 7.

When a value is unknown or does not apply, the database stores a special marker called **NULL**. Arjun Das has no department yet, so his department number is NULL.

> **NULL in one minute:** Textbooks treat NULL as a special value that belongs to every domain (Silberschatz). It can mean "value unknown", "value exists but is not available yet", or "does not apply to this row" (Elmasri). NULL is **not** zero and **not** a blank space. How NULL behaves in comparisons and counts is Lesson 10. Sources differ: the Wikipedia article on the relational model says SQL's NULL has no place in the pure model; exam books include it, so follow them in exams.

```sql
SELECT roll_no, name, dept_id
FROM Student
WHERE dept_id IS NULL;   -- 109, Arjun Das, NULL
```
_IS NULL is how SQL finds missing values (more in Lesson 10)._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/relational-model/2)

## 3. Relation schema vs relation instance  _(Concept)_

A relation has two sides. The **relation schema** is its design: the relation name and its list of attributes, like Department with its id, name, building and budget. It is decided once and rarely changes.

The **relation instance**, also called the relation state, is the set of tuples stored at one moment. On 1 July the Department relation had three tuples. On 2 July a new department was added, so the instance changed, but the schema did not. This is Lesson 2's schema versus instance, for one table.

> **Formula:** `Schema:  R(A1, A2, …, An)        Instance:  r(R) = { t1, t2, …, tm }` — R is the relation name, A1 … An its attributes, and each t is a tuple (notation from Elmasri & Navathe, ch. 5).

**Relation schema**
- The design: name + attributes (+ domains)
- Department(dept_id, dept_name, building, budget)
- Changes rarely (ALTER TABLE)
- Fixes the degree

**Relation instance (state)**
- The data: the set of tuples right now
- The 4 departments stored today
- Changes with every INSERT, UPDATE, DELETE
- Gives the cardinality

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/relational-model/3)

## 4. Degree counts attributes, cardinality counts tuples  _(How it works)_

Two numbers describe a relation. The **degree**, also called arity, is the number of attributes. The **cardinality** is the number of tuples.

The Student relation has 6 attributes and 10 tuples, so its degree is 6 and its cardinality is 10. Insert one more student and the cardinality becomes 11, but the degree stays 6. The degree changes only when the schema changes, for example when a column is added.

> **Formula:** `degree = number of attributes (columns)      cardinality = number of tuples (rows)` — GATE CSE 2023 Q6 asked exactly this: degree (arity) = "Number of attributes of its relation schema".

```sql
SELECT COUNT(*) AS cardinality FROM Student;                  -- 10
SELECT COUNT(*) AS degree FROM pragma_table_info('Student');  -- 6
```
_The second line works in SQLite only; other products list the columns in their own catalog tables._

> **Do not mix these words up:** Two popular interview lists (Tpoint Tech Q13 and PrepInsta) say a degree of relation "is also known as Cardinality". That is wrong: the degree counts attributes and the cardinality counts tuples. "Cardinality" also has two other meanings you will meet later: mapping cardinality in ER diagrams (1:1, 1:N, M:N, Lesson 22), and the number of distinct values in one column, used for indexes (GeeksforGeeks' relational-model page uses this meaning). And the degree of an ER relationship is the number of entity sets it links.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/relational-model/4)

## 5. The rules of a relation, and where SQL tables differ  _(Differences)_

Because a relation is a **set** of tuples, a few rules follow. No two tuples can be exactly the same. The order of the tuples carries no meaning, and neither does the order of the attributes, because each value is found by its attribute name. Every cell holds one **atomic** value from its domain, and no two attributes share a name.

Real SQL tables bend these rules. A table without a primary key can store the same row twice, and a query result can repeat rows unless you write DISTINCT. SQL also does not promise any row order unless you use ORDER BY, and its columns keep the order in which they were created.

**Relation (the model)**
- A set of tuples: no duplicate tuples
- Order of tuples does not matter
- Attributes are found by name, not position
- One atomic value per cell, from the domain
- Attribute names are unique in a relation

**SQL table (real products)**
- Duplicate rows allowed if there is no primary key or UNIQUE rule
- Query results can repeat rows: use DISTINCT
- Row order not guaranteed: use ORDER BY
- Columns have a fixed order (SELECT * shows it)
- NULL marks missing values

```sql
DROP TABLE IF EXISTS Visit;
CREATE TABLE Visit (roll_no INTEGER, city VARCHAR(30));  -- no key
INSERT INTO Visit VALUES (101, 'Pune'), (101, 'Pune');   -- same row twice
SELECT * FROM Visit;            -- 2 identical rows: SQL allows this
SELECT DISTINCT * FROM Visit;   -- 1 row: what a pure relation keeps
```
_Silberschatz: "SQL allows duplicates in relations as well as in query results." Lesson 6 shows how a primary key stops this._

> **Books differ on column order:** Elmasri & Navathe first write a tuple as an ordered list of values, so there the attribute order is fixed; they add that a more general definition (a tuple as attribute–value pairs) needs no order. Wikipedia's Relation article and most exam answers treat both rows and columns as unordered. Everyone agrees that the order of rows does not matter.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/relational-model/5)

## 6. How to answer "What is a relation? What is degree?"  _(Interview)_

Interviewers usually ask for the terms first, then degree versus cardinality. Define the terms with one example table, give the two numbers, and stop.

> 🗣️ **Definition:** The relational model, proposed by E. F. Codd in 1970, stores data in relations, which are tables. A row is a tuple, a column is an attribute, and the set of values an attribute may take is its domain.

> 🗣️ **30-second answer:** In the relational model all data is kept in relations, which we draw as tables. Each row is a tuple, each column is an attribute, and each attribute takes atomic values from its domain; a missing value is stored as NULL. The relation schema is the design, like Student with roll number, name and CGPA, and the instance is the set of rows stored right now. The degree is the number of attributes and the cardinality is the number of tuples, so a Student table with 6 columns and 10 rows has degree 6 and cardinality 10. A pure relation has no duplicate rows and no row order, but SQL tables can hold duplicates when there is no key.

- **What is a relation?** A table of rows and columns. Formally, a set of tuples that all have the same attributes, each value taken from that attribute's domain.
- **What are tuples, attributes, records and fields?** Tuple = row = record (one student). Attribute = column = field (one property, like city).
- **What is the degree of a relation? How is it different from cardinality?** Degree = number of attributes (columns); cardinality = number of tuples (rows). Inserting rows changes only the cardinality.
- **What is a domain?** The set of allowed (atomic) values of an attribute, for example year ∈ {1, 2, 3, 4}.
- **Relation schema vs relation instance?** Schema = the design: name + attributes, e.g. Department(dept_id, dept_name, building, budget). Instance = the set of tuples stored at a given moment.
- **What does NULL represent? Is it zero or blank?** A value that is unknown, not available, or not applicable. It is not zero and not a blank space.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/relational-model/6)

## 7. GATE and govt exams: one-mark questions and their traps  _(GATE / Govt)_

In GATE and government exams this topic comes as quick one-mark questions. GATE 2023 asked what the degree of a relation is, and UGC NET asked the same in January 2025.

Watch for three traps. Degree counts attributes and cardinality counts tuples. Inserting or deleting rows changes only the cardinality. And in the pure model a repeated row counts once, so five written rows with one repeat give a cardinality of four.

| Exam | Asked | Answer |
|---|---|---|
| GATE CSE 2023 Q6 | Degree (or arity) of a relation? | Number of attributes of its relation schema |
| UGC NET CS, 6 Jan 2025 | The degree of a relation is… | The number of attributes |
| HTET PGT CS 2016 | The number of rows in a relation is called… | Cardinality |
| CIL 2026 (System) Q33 | Each row in a relational table represents… | A tuple |
| NIELIT Scientist B, Dec 2021 | Logical design vs snapshot at one instant | Schema, instance |
| IBPS SO IT Mains, 2023 cycle | A missing, unknown or unavailable attribute value is… | A NULL value |

_Full questions and sources: question bank, section E. GATE and NET labels from GATE Overflow and Testbook; the IBPS paper is memory-based (Adda247)._

> **A preview from Lesson 31:** Degree and cardinality also appear with the Cartesian product R × S, which pairs every tuple of R with every tuple of S. So degree(R × S) = degree(R) + degree(S), and cardinality(R × S) = cardinality(R) × cardinality(S). Example: 3 + 2 = 5 attributes and 4 × 5 = 20 tuples.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/relational-model/7)

## 8. Recap  _(Recap)_

A relation is a table: tuples are rows, attributes are columns, and each attribute takes atomic values from its domain, with NULL for unknown. The schema is the design and the instance is the data right now. Degree counts attributes and cardinality counts tuples. Next, Lesson 6 shows the keys that tell one tuple from another.

- ✅ **Relation** = table; **tuple** = row (record); **attribute** = column (field)
- ✅ **Domain** = allowed atomic values of an attribute; **NULL** = unknown or not applicable, not 0 or blank
- ✅ **Schema** = design R(A1, …, An); **instance** = tuples stored now
- ✅ **Degree** = number of attributes; **cardinality** = number of tuples; INSERT changes only cardinality
- ✅ A relation has no duplicate tuples and no row order; SQL tables can hold duplicates without a key

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/relational-model/8)

