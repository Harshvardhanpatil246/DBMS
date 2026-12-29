# Lesson 2: Three-Schema Architecture and Data Independence  🔴 MUST LEARN

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/three-schema-architecture/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/three-schema-architecture) · Module: Foundations · ~12 min

**In one line:** The three levels of data abstraction (view, logical, physical), schema vs instance, the three-schema architecture with its mappings, and physical vs logical data independence.

**📌 Asked in interviews as:**
- "Define the data abstraction. Mention the different levels of data abstraction." _(TCS technical interview questions, Q19 (PrepInsta))_
- "What are the different levels of abstraction in the DBMS?" _(Capgemini technical interview questions, Q14 (PrepInsta); also Edureka Q8, SoftwareTestingHelp Q15)_
- "What is Database schema and its type ?" _(TCS Prime interview, technical round, Q2 (PrepInsta))_
- "Explain the Three-Schema Architecture in DBMS ?" _(GeeksforGeeks DBMS interview questions, Q1)_
- "What do you understand by data independence? How many types of data independence are there?" _(Indeed India database interview questions, design section Q4)_
- "What do you understand by intension and extension?" _(Edureka DBMS interview questions, Q26)_

**You'll learn:**
- What data abstraction is and why a DBMS needs it
- The three levels: view, logical and physical
- Schema vs instance (intension vs extension)
- The three-schema architecture and its two mappings
- Physical vs logical data independence, and why logical is harder
- The interview answer, and how exams ask it

---

## 1. One database, many kinds of users  _(Why it matters)_

A college keeps one shared **Student** table. But different people need very different things from it. The placement cell needs the names and marks of final-year students. The hostel office needs names and home cities. The database administrator cares about files and indexes on disk.

Showing everyone everything would be confusing and unsafe. So a DBMS hides the details that each user does not need. This is called **data abstraction**: hiding irrelevant details from the users.

> **🌍 Real world:** A bank works the same way: a customer sees only their own balance, while the people who run the bank see much more, and the DBA looks after how it is stored. Same data, different views.

> **💡 Key idea:** Abstraction has a second benefit: the DBMS can change how data is stored without disturbing the users. That is called **data independence** (step 5).

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/three-schema-architecture/1)

## 2. The three levels of data abstraction  _(Concept)_

A DBMS describes the same data at three levels. The lowest is the **physical level**: how the data is actually stored, in files, pages and indexes on disk.

In the middle is the **logical level**: what data is stored and how it is related, like the Student table with its columns and keys. At the top is the **view level**: only the part of the database that one group of users needs.

One textbook calls them physical, logical and view. The ANSI-SPARC model calls them internal, conceptual and external. They are the same three levels.

| Level | Also called | Describes | College example |
|---|---|---|---|
| View (highest) | External | Only the part of the data one user group needs | Placement cell: name and CGPA of final-year students |
| Logical | Conceptual | What data is stored and how it is related | Student(roll_no, name, dept_id, city, cgpa, year), key roll_no |
| Physical (lowest) | Internal | How the data is stored | Data files on disk, an index on roll_no |

_Silberschatz, Korth & Sudarshan use physical / logical / view; Elmasri & Navathe and ANSI-SPARC use internal / conceptual / external._

> **✅ Tip:** Say them top to bottom: **View → Logical → Physical** (External → Conceptual → Internal). Views can also hide data for security, for example an employee's salary.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/three-schema-architecture/2)

## 3. Schema vs instance: the design and the data  _(Concept)_

The **schema** is the design of the database: which tables exist, their columns, data types and constraints. It is planned once and changes rarely.

The **instance** is the actual data stored at one moment, also called the database state or snapshot. It changes every time a row is inserted, updated or deleted. Think of a variable in a program: its type is like the schema, and its current value is like the instance.

**Schema (intension)**
- The design: tables, columns, types, constraints
- Changes very rarely
- Example: Student(roll_no, name, cgpa, year)

**Instance (state, extension)**
- The data in the tables at one moment
- Changes with every insert, update or delete
- Example: the rows in Student right now

> **Interview words:** Schema = **intension**, instance (state) = **extension** (Elmasri & Navathe). One popular list says "extension is the number of tuples"; the textbooks mean the data itself at that moment, not just a count.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/three-schema-architecture/3)

## 4. The three-schema architecture and its mappings  _(How it works)_

The **three-schema architecture**, from the ANSI-SPARC committee, gives each level its own schema. There are many **external schemas**, one for each group of users. There is only **one conceptual schema** for the whole database, and **one internal schema** for storage.

In this model, programs refer only to an external schema. The DBMS uses two **mappings** to translate. The external to conceptual mapping turns a request on a view into a request on the tables. The conceptual to internal mapping turns that into reads from files and indexes. The rows found are then reshaped to fit the user's view.

```sql
CREATE VIEW PlacementView AS
  SELECT roll_no, name, cgpa
  FROM Student
  WHERE year = 4;
-- the placement cell sees 3 students:
SELECT * FROM PlacementView;
```
_In SQL, external schemas are usually built as **views**: a view gives a name to a SELECT on the tables (Lesson 17). Press "Try it" to run it._

> **Do not mix it up with 3-tier architecture:** The three-schema architecture is about three levels of **describing data**. 1-tier / 2-tier / 3-tier architecture is about **where the programs run** (client, application server, database server). That comes in Lesson 4.

> **📌 Note:** 🟢 It was first proposed in 1975 and never became a formal standard. No mainstream DBMS follows it exactly, but it is the standard way to explain how a DBMS is organised.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/three-schema-architecture/4)

## 5. Data independence: physical vs logical  _(Differences)_

**Data independence** means you can change the schema at one level without changing the schema at the next higher level. Only the mapping between them changes, so the application programs keep working.

**Physical data independence**: change the internal schema, like adding an index or moving the files to a faster disk, and the tables and queries stay the same. **Logical data independence**: change the conceptual schema, like adding a new column, and the views and programs stay the same.

Logical independence is harder to achieve, because programs depend heavily on the logical structure: the tables and columns they name. Drop a column that a view uses, and that view breaks.

| Change | Level changed | What protects the users |
|---|---|---|
| Add an index on city | Internal | Physical data independence |
| Move data files to a new disk | Internal | Physical data independence |
| Change the file organization | Internal | Physical data independence |
| Add a column email to Student | Conceptual | Logical data independence |
| Add a new table, like Hostel | Conceptual | Logical data independence |
| Drop a column that a view uses | Conceptual | Nothing: that view must be changed |

```sql
SELECT name FROM Student
WHERE city = 'Pune';
-- physical change: add an index
CREATE INDEX idx_city ON Student(city);
-- same query, same answer:
SELECT name FROM Student
WHERE city = 'Pune';
-- logical change: add a column
ALTER TABLE Student
  ADD COLUMN email VARCHAR(50);
-- still works, unchanged:
SELECT name FROM Student
WHERE city = 'Pune';
```
_All three SELECTs return Aarav Sharma and Sneha Kulkarni. CREATE INDEX and ALTER TABLE are DDL commands (Lesson 3); here, just notice that the query never had to change._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/three-schema-architecture/5)

## 6. How to answer "What are the levels of abstraction?"  _(Interview)_

Interviewers often ask three things together: the levels of abstraction, schema versus instance, and data independence. Name the three levels, give one college example, end with the two types of data independence, and then stop.

> 🗣️ **Definition:** Data abstraction is hiding the details a user does not need. A DBMS does it at three levels: the physical level, which is how the data is stored; the logical level, which is what data is stored and how it is related; and the view level, which is the part of the data one user group sees.

> 🗣️ **30-second answer:** A DBMS describes data at three levels. The physical or internal level is how the data is stored, in files and indexes. The logical or conceptual level is the whole design: tables, columns, keys and constraints, and there is only one. The view or external level is what each group of users sees, and there can be many views. This is the three-schema architecture, and the DBMS maps requests between the levels. These mappings give data independence: physical independence means storage can change without changing the tables, and logical independence means tables can change without changing the views. Logical independence is harder, because programs depend on the tables and columns.

- **What are the different levels of abstraction in a DBMS?** Physical (how data is stored), logical or conceptual (what data is stored and how it is related), and view or external (the part one user group sees).
- **What is data independence? How many types are there?** The ability to change the schema at one level without changing the schema at the next higher level. Two types: physical and logical.
- **What is the difference between intension and extension?** Intension is the schema: the design, which changes rarely. Extension is the instance: the data at one moment, which changes with every update.
- **What is a database schema, and what are its types?** The description of the database: tables, columns, data types and constraints. By level: the physical (internal) schema, the logical (conceptual) schema, and the view (external) schemas, also called subschemas.
- **Which data independence is harder to achieve, and why?** Logical, because application programs depend heavily on the logical structure (tables and columns) of the data they use.
- **Is the three-schema architecture the same as 3-tier architecture?** No. Three-schema is about levels of describing data. 3-tier is about where programs run: client, application server, database server.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/three-schema-architecture/6)

## 7. GATE and government exam corner  _(GATE / Govt)_

Exams test this topic with matching questions and one-line definitions. Remember where things belong: views are at the external level, file organization and indexes are at the physical level, and relations are at the logical level.

Remember the counts too: many external schemas, but only one conceptual schema and one internal schema. And remember that logical data independence is the harder one.

| Exam | Question (short) | Answer |
|---|---|---|
| GATE CSE 2026 Set 2, Q5 | Match logical, physical and external schema with relations, file organization and indexes, views | Logical → relations, physical → file organization and indexes, external → views |
| GATE CSE 1994, Q3.11 | True or false: logical data independence is easier to achieve than physical data independence | False |
| UGC NET June 2014, Paper 2 Q46 | "Manager's salary details are hidden from the employee. This is called as" | External level data hiding |
| ISRO Scientist CS 2018 | "Immunity of the external schemas (or application programs) to changes in the conceptual schema is referred to as" | Logical data independence |
| ISRO 2007 | "A view of database that appears to an application program is known as" | Subschema |

_Answers as shown on GATE Overflow (community answers), Testbook and a study blog; no official answer key was opened. Full questions with options: question bank, section E._

> **📝 GATE / Govt exams:** Physical data independence comes from the **conceptual/internal mapping**; logical data independence comes from the **external/conceptual mapping**.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/three-schema-architecture/7)

## 8. Recap  _(Recap)_

Data abstraction hides details through three levels: view, logical and physical. The schema is the design, and the instance is the data right now. Mappings between the levels give physical and logical data independence, and logical is the harder one. Next: the languages we use to define and use a database: DDL, DML, DCL and TCL.

- ✅ **Three levels**: view (external) → logical (conceptual) → physical (internal)
- ✅ **Schema** = the design, changes rarely (intension); **instance** = the data at one moment (extension)
- ✅ **Many** external schemas (views), **one** conceptual schema, **one** internal schema
- ✅ **Physical data independence**: change storage, tables and queries stay; **logical**: change tables, views stay
- ✅ **Logical** independence is the harder one. Three-schema architecture is **not** 3-tier architecture

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/three-schema-architecture/8)

