# Lesson 4: Data Models, Types of DBMS and 1/2/3-Tier Architecture  🟡 IMPORTANT

> ▶️ **[Open the animated lesson (with voice)](https://harshvardhanpatil246.github.io/DBMS/#/learn/data-models-architecture/1)** · 🧩 [Question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/data-models-architecture) · Module: Foundations · ~14 min

**In one line:** What a data model is, the main data models and types of DBMS, 1-tier, 2-tier and 3-tier architecture, database users, the DBA and the main parts of a DBMS.

**📌 Asked in interviews as:**
- "What are the various types of DMBS?" _(Infosys interview questions, non-CS section, Q7 (PrepInsta))_
- "What are the different types of DBMS?" _(GeeksforGeeks DBMS interview questions, Q4)_
- "What is the difference between two and three-tier architectures?" _(Edureka DBMS interview questions, Q19)_
- "What do you understand by Data Model?" _(Tpoint Tech DBMS interview questions, Q11)_
- "In a DBMS, what is the function of a database administrator (DBA)?" _(Tpoint Tech DBMS interview questions, Q53)_
- "What is OODBMS?" _(IBM technical interview questions, Q8 (PrepInsta))_

**You'll learn:**
- What a data model is, and why we need one
- The main data models, with one real example each
- The types of DBMS that interviewers ask about
- 1-tier and 2-tier (client-server) architecture
- 3-tier architecture, and why web apps use it
- Database users, the DBA and the parts of a DBMS
- Interview answers for this topic

---

## 1. A data model is the plan for how data is organised  _(Concept)_

A **data model** is a set of ideas for describing a database. It describes the data itself, how pieces of data are related, what they mean, and the rules they must follow.

Why do we need one? Before anything is stored, the designer, the DBMS and the developers must agree on one shape for the data. The model you choose decides that shape: tables, documents or objects.

> **💡 Key idea:** Silberschatz, Korth and Sudarshan: a data model is "a collection of tools for describing data, data relationships, data semantics, data constraints". Elmasri and Navathe add the operations on the data (insert, delete, update) to the definition.

> **Data model vs schema:** The data model is the *kind* of structure, for example "tables". A schema is one particular database described in that model, for example Student(roll_no, name, dept_id, cgpa). Schemas and their levels are in Lesson 2.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/data-models-architecture/1)

## 2. The four main data models, with one example each  _(Concept)_

The **relational model** stores data in tables of rows and columns. Almost every company database you will meet uses it. The **entity-relationship model**, or ER model, is a picture of entities and the relationships between them. We use it to design a database, and then turn the design into tables.

The **object-based** models store objects: data together with its methods, like objects in Java. The **semi-structured** model stores documents in JSON or XML, where each record can have different fields. MongoDB is the best-known example.

| Model | Data looks like | Real example |
|---|---|---|
| Relational | Tables of rows and columns, linked by keys | MySQL, PostgreSQL, Oracle, SQL Server |
| Entity-Relationship (ER) | A diagram of entities, attributes and relationships | Designing a college database before building it (Lessons 21–24) |
| Object-based | Objects with attributes and methods; object-relational adds object features to tables | PostgreSQL calls itself an object-relational DBMS |
| Semi-structured | JSON or XML documents; flexible schema | MongoDB stores documents in BSON, a binary form of JSON |

_Silberschatz et al. list these four as the main models today; network and hierarchical are "other older models" (slide 1.10)._

```sql
SELECT roll_no, name, cgpa
FROM Student
WHERE dept_id = 10;   -- 4 rows: the CSE students
```
_The relational model in action: data in a table that you can query. Press "Try it"._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/data-models-architecture/2)

## 3. Types of DBMS: named after their data model  _(Concept)_

When an interviewer asks for the **types of DBMS**, they usually mean the data model the DBMS uses. The two oldest were **hierarchical**, a tree where each child has exactly one parent, and **network**, a graph where a record can have many parents. Both are history now.

Then came **relational** DBMSs, which are still the most used. Later came **object-oriented** DBMSs and, in the 2000s, **NoSQL** systems like MongoDB. You can also classify a DBMS by its users, single-user or multi-user, and by its sites, centralized on one computer or distributed over many.

| Type | Structure | Example |
|---|---|---|
| Hierarchical | Tree: each child has one parent (one-to-many) | IBM IMS |
| Network | Graph: a record can have many parents (many-to-many) | IDS, IDMS |
| Relational | Tables linked by keys, queried with SQL | MySQL, Oracle, PostgreSQL |
| Object-oriented | Objects, as in object-oriented programming | ObjectDB |
| NoSQL | Documents, key-value pairs, wide columns or graphs | MongoDB, Redis (Lesson 44) |

_Interview lists (GeeksforGeeks Q4, GUVI Q2, PrepInsta Infosys Q7) give the first four. Elmasri and Navathe classify DBMSs as legacy (network, hierarchical), current (relational, object-oriented, object-relational) and recent (NoSQL, native XML)._

> **📝 GATE / Govt exams:** UGC NET June 2013 asked which is NOT a type of DBMS: hierarchical, network, relational or sequential. Answer: sequential (it is a way of arranging records in a file, Lesson 33). The same paper asked what a network schema allows: many-to-many relationships. UGC NET 2023 asked which models use parent-child links: hierarchical and network.

> **Relational vs NoSQL, in one line:** Relational: tables with a fixed schema, queried with SQL. NoSQL: not tables, but documents, key-value pairs, wide columns or graphs. Full comparison in Lesson 44.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/data-models-architecture/3)

## 4. 1-tier and 2-tier: where the programs run  _(How it works)_

**Tiers** describe where the parts of a database application run. In a **1-tier** setup, the user interface, the DBMS and the data are all on one machine. Practising SQL on your own laptop is 1-tier, and so is this course Playground, which runs SQLite inside your browser.

In a **2-tier** setup, also called client-server, the application runs on the client machine and talks **directly** to the database server, through drivers such as JDBC or ODBC. A library desk app on the college computers, connected to one MySQL server, is a classic example.

**1-tier**
- UI, DBMS and data on one machine
- Simple and cheap, but one user at a time
- Example: SQLite or MySQL on your own laptop

**2-tier (client-server)**
- Client app → database server
- The client sends SQL directly (JDBC / ODBC)
- Example: a library desk app on the campus network

> **Sources disagree on one example:** GeeksforGeeks calls MS Access 1-tier; Guru99 calls a contact-management app built with MS Access 2-tier. The tier depends on where the data sits, not on the product: data on your own PC is 1-tier, data on a shared server that many clients reach directly is 2-tier. In an interview, give a clear example instead of a product name.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/data-models-architecture/4)

## 5. 3-tier: how web apps reach the database  _(How it works)_

A **3-tier** architecture adds a middle layer, the **application server**, also called the backend. The browser or mobile app only shows screens. The application server holds the business logic, and it is the only part that talks to the database.

This is the usual design for web and mobile apps. The app never holds the database password, the rules live in one place, and each tier can be scaled or changed on its own. Do not mix it up with the three-schema architecture from Lesson 2: that is about levels of describing data, not about machines.

|  | 2-tier | 3-tier |
|---|---|---|
| Layers | Client + database server | Client + application server + database server |
| Who talks to the database | Every client, directly | Only the application server |
| Business logic | In the client app (or in the database) | In the application server |
| Security | Every client can reach the database | Database hidden behind the middle tier |
| Many users | Harder: each client is a database connection | Easier: add more application servers |
| Cost and speed | Simpler, fewer hops | More parts, a little more latency |
| Example | Library desk app using JDBC | Results portal: browser → backend → MySQL |

_Sources: Silberschatz et al. slide 1.30; Elmasri and Navathe slides 2-37 and 2-38 (three-tier is "Common for Web applications"; "Clients cannot directly access database server"); IBM, "What is three-tier architecture?"._

```sql
-- the app server (not the browser) sends this:
SELECT name, cgpa
FROM Student
WHERE roll_no = 108;   -- Meera Nair, 9.4
```
_The query from the picture. Press "Try it" to run it._

> **3-tier is not three-schema:** Three-tier = where the programs run (client, application server, database server). Three-schema = levels of describing the data (external, conceptual, internal), from Lesson 2. Interviewers notice when the two are mixed up.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/data-models-architecture/5)

## 6. Who uses a database, and what is inside a DBMS  _(Concept)_

**Naive users** just use an app, like a student checking results. **Application programmers** write those apps. **Sophisticated users**, like data analysts, write SQL queries directly. The **database administrator**, or DBA, has central control: they define the schema, grant access, take backups and watch performance.

Inside, a DBMS has two main parts. The **query processor** understands your SQL. Its DDL interpreter records table definitions in the data dictionary, its DML compiler picks the cheapest plan for a query, and its evaluation engine runs that plan. The **storage manager** stores and fetches the data on disk.

| User | What they do | College example |
|---|---|---|
| Naive user | Uses apps that were written for them | A student checks marks on the portal |
| Application programmer | Writes those apps | The developer who builds the portal |
| Sophisticated user | Writes queries or uses analysis tools | An analyst finds the topper in each department |
| Specialized user | Writes special apps (CAD, audio, video) | Rare; one line is enough |
| DBA | Has central control of the data and the DBMS | Creates tables, gives access, takes backups |

_Silberschatz et al. list four kinds of users plus the DBA (slides 1.32 and 1.33)._

> **DBA functions (textbook list):** Schema definition; storage structure and access-method definition; schema and physical-organization changes; granting authorization for data access; routine maintenance: backups, enough free disk space, and monitoring performance.

```sql
SELECT name, sql
FROM sqlite_master
WHERE type = 'table';   -- the data dictionary
```
_The data dictionary is stored like a table too. In SQLite it is called sqlite_master: every CREATE TABLE you run is recorded here._

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/data-models-architecture/6)

## 7. How to answer "types of DBMS" and "2-tier vs 3-tier"  _(Interview)_

Start with a one-line definition, name the types, then give one example. For architecture questions, draw the boxes in the air: client, app server, database. Then stop and let the interviewer ask the next question.

> 🗣️ **Definition:** A data model is a set of concepts for describing the structure of a database: the data, the relationships between data, its meaning and its constraints. The main ones are the relational, ER, object-based and semi-structured models.

> 🗣️ **30-second answer: types of DBMS:** DBMSs are usually classified by their data model. The oldest were hierarchical DBMSs, which store data as a tree, like IBM IMS, and network DBMSs, which store it as a graph with many-to-many links. Today the most used are relational DBMSs like MySQL, Oracle and PostgreSQL, which store data in tables and use SQL. There are also object-oriented DBMSs, which store objects, and NoSQL systems like MongoDB, which store documents or key-value pairs. We can also classify them as single-user or multi-user, and centralized or distributed.

- **What is the difference between 2-tier and 3-tier architecture?** In 2-tier (client-server), the client app talks directly to the database server, for example through JDBC or ODBC. In 3-tier, an application server sits in between: the client only shows screens, the app server holds the business logic, and only the app server talks to the database. 3-tier is more secure and scales better, which is why web apps use it.
- **What is the difference between the hierarchical and network models?** Hierarchical: a tree, so each child has exactly one parent (one-to-many). Network: a graph, so a record can have many parents and many-to-many links are possible. Both follow pointers record by record; the relational model replaced them.
- **What is the role of a DBA?** Central control of the database: defining the schema and storage structures, granting and revoking access, taking backups and planning recovery, monitoring and tuning performance, and managing disk space and upgrades.
- **What are the main components of a DBMS?** The query processor (DDL interpreter, DML compiler with the query optimizer, query evaluation engine), the storage manager (authorization and integrity manager, transaction manager, file manager, buffer manager) and transaction management. On disk: data files, the data dictionary and indexes.
- **What is an OODBMS?** An object-oriented DBMS stores data as objects with attributes and methods, the way Java or C++ objects work. Example: ObjectDB. Object-relational DBMSs such as PostgreSQL add object features to tables instead.
- **Which architecture do modern web apps use, and why?** 3-tier: browser or mobile app → backend application server → database. The database stays hidden behind the backend, the business rules live in one place, and each tier can be scaled or changed on its own.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/data-models-architecture/7)

## 8. Recap  _(Recap)_

A data model describes how data is organised, and the type of a DBMS is named after its data model. Tiers tell you where the programs run, and modern web apps use three tiers. The DBA keeps the whole system healthy. Next, in Lesson 5, we study the relational model in detail.

- ✅ **Data model** = how data is described: the data, its relationships, its meaning and its constraints
- ✅ Main models: **relational** (tables), **ER** (for design), **object-based**, **semi-structured** (JSON, XML)
- ✅ **Types of DBMS** (by data model): hierarchical (tree), network (graph), relational, object-oriented, NoSQL
- ✅ **1-tier** = one machine · **2-tier** = client → database server · **3-tier** = client → app server → database (web apps)
- ✅ Users: naive, application programmers, sophisticated; the **DBA** controls schema, access and backups. DBMS parts: query processor + storage manager

> **GATE / Govt corner:** GATE CS does not name this topic in its syllabus, and we found no GATE question on it. UGC NET (Unit 4) does list "Data Models, Schemas, and Instances" and "Centralized and Client/Server Architectures for DBMS"; its past questions here are one-liners: sequential is not a type of DBMS, a network schema allows many-to-many, hierarchical and network models use parent-child links, the hierarchical model uses a tree.

[▶ Watch this step](https://harshvardhanpatil246.github.io/DBMS/#/learn/data-models-architecture/8)

