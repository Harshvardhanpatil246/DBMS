# Lesson 4 Practice: Data Models, Types of DBMS and 1/2/3-Tier Architecture

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/data-models-architecture), which opens the model answer after you write yours.

## A. Most asked: say these out loud

1. What are the different types of DBMS? _(Source: GD Q4, ED Q2, GV Q2, PI Q2, DCS Q12, TS Q16, ES Q3; Infosys interview, non-CS section, Q7 ("What are the various types of DMBS?", PrepInsta))_
2. What is the difference between 2-tier and 3-tier architecture? _(Source: ED Q19 ("What is the difference between two and three-tier architectures?"), TD Q47 + Q48, UN Q36, HK Q23, PI Q60 + Q61)_
3. What is 2-tier architecture? _(Source: TD Q47 ("What is 2-Tier architecture?"), UN Q35, HK Q14, PI Q61)_
4. What is 3-tier architecture? _(Source: TD Q48 ("What is the 3-Tier architecture?"), PI Q60)_
5. What is a data model? _(Source: TD Q11 ("What do you understand by Data Model?"), PI Q54)_
6. What is the difference between the network and hierarchical data models? _(Source: ED Q33 ("What are the differences between network and hierarchical database model?"), HK Q28; G9D Q64 ("What is Network Model in DBMS?"))_
7. What is an object-oriented database (OODBMS)? _(Source: UN Q15 ("What is an object-oriented model?"), HK Q31, IDB advanced list item 20; IBM technical interview Q8 ("What is OODBMS?", PrepInsta))_
8. What is the role of a DBA? _(Source: TD Q53 ("In a DBMS, what is the function of a database administrator (DBA)?"), GD Q21, HK Q42)_
9. What are the main components of a DBMS? _(Source: GD Q8 ("What are the primary components of a DBMS?"); G9D Q27 ("What is Database Architecture?"))_
10. What do the DML compiler and the DDL interpreter do? _(Source: IDB advanced list item 2 ("What do you know about the DML compiler and DDL interpreter?"); TD Q20 ("Explain the functionality of DML Compiler."))_
11. What is the storage manager? _(Source: G9D Q51 ("What is Storage Manager?") and Q52 ("What is Buffer Manager?"))_
12. What is a data dictionary? _(Source: TD Q62 ("What do you mean by data dictionary?"), G9D Q50, UN Q38, HK Q47, IDB basic list item 15 (as counted in R2))_
13. What are the benefits (and drawbacks) of the hierarchical data model? _(Source: TD Q69 ("What are the benefits of hierarchical data model?"))_
14. What are the benefits of the relational model? _(Source: TD Q65 ("List the various benefits of relational model."))_

## B. Concepts

15. According to Silberschatz et al., what four things does a data model describe?
16. What is the ER model used for?
17. What is semi-structured data? Name two formats.
18. What is an object-relational DBMS? Give an example.
19. Which data model is the most used today?
20. What is 1-tier architecture? Give an example.
21. What does the application server do in a 3-tier architecture?
22. What are the types of database users?
23. What is a distributed database? (one line) _(Source: HK Q35 ("What is a distributed database?"), G9D Q25)_
24. What is MongoDB? (one line) _(Source: UN Q37 ("What is 'MongoDB'?"), HK Q40)_

## C. Scenarios

25. Your college results portal uses a React front end in the browser, a Node.js backend and a MySQL database. Which architecture is it, and what is each tier?
26. A small shop runs billing software on one PC, and the data is in a database on that same PC. Which architecture is this?
27. A library desk app on 10 campus PCs connects straight to a MySQL server with JDBC. The college now wants 500 students to use it from home. What problems appear, and what is the usual fix?
28. A beginner's mobile app connects directly to the cloud database, with the database password stored inside the app. Why is this a bad design?
29. Each student profile in a placement portal has different extra fields: some have certificates, some have internships, some have neither. Which data model fits, and what is the relational alternative?
30. In a college: Aarav checks his marks on the portal, Rahul builds the portal, an analyst writes SQL to find toppers, and Priya creates tables, grants access and takes nightly backups. Name each kind of user.
31. Run SELECT name, sql FROM sqlite_master WHERE type = 'table'; in the Playground. What do you see, and which part of the DBMS wrote it?
32. Interviewer: "Explain the architecture of your project." What should a good answer include?

## D. Differences

33. 1-tier vs 2-tier architecture.
34. 3-tier architecture vs three-schema architecture.
35. Hierarchical vs relational model.
36. Relational DBMS vs NoSQL (in brief).
37. OODBMS vs ORDBMS.
38. Query processor vs storage manager.
39. Data model vs database schema.

## E. Past exam questions (PYQs) and MCQ practice

40. Which of the following is not a type of Database Management System? _(Source: UGC NET CSE June 2013 Paper 2 Q10 (GATE Overflow; site answer: Sequential))_
   (a) Hierarchical
   (b) Network
   (c) Relational
   (d) Sequential
41. A Network Schema _(Source: UGC NET CSE June 2013 Paper 2 Q12 (GATE Overflow; site answer: B))_
   (a) restricts to one to many relationship
   (b) permits to many to many relationship
   (c) Stores Data in a Database
   (d) Stores Data in a Relation
42. Which of the following database model, we have a parent-child relationship? A. hierarchical databases B. network databases C. relational databases _(Source: UGC NET Computer Science Paper 2, 11 March 2023 official paper (Testbook; answer: A, B))_
   (a) A, B
   (b) A, C
   (c) B, C
   (d) A, B, C
43. Which data structure is used in Hierarchical model records? _(Source: DSSSB Librarian, 10 July 2023 Shift 1 official paper (Testbook; answer: Tree))_
   (a) Graph
   (b) Linked List
   (c) Tree
   (d) Stacks
44. In a 3-tier web application, the browser sends its request to:
   (a) The database server directly
   (b) The application server
   (c) The data dictionary
   (d) The buffer manager
45. In a 3-tier architecture, the business logic lives in the:
   (a) Presentation tier
   (b) Application tier
   (c) Data tier
   (d) Data dictionary
46. In a 2-tier architecture, JDBC and ODBC are used to:
   (a) Draw ER diagrams
   (b) Let the client program connect to the database server
   (c) Store JSON documents
   (d) Back up the disk
47. Which of these is NOT a DBA function?
   (a) Granting authorization for data access
   (b) Periodically backing up the database
   (c) Schema definition
   (d) Checking one's own marks through the student portal
48. Which part of the DBMS translates a query into a low-level evaluation plan and picks the cheapest plan?
   (a) DDL interpreter
   (b) DML compiler
   (c) File manager
   (d) Buffer manager
49. The DDL interpreter records table definitions in the:
   (a) Buffer
   (b) Data dictionary
   (c) Application server
   (d) Browser cache
50. JSON and XML are examples of:
   (a) Hierarchical DBMSs
   (b) Semi-structured data models
   (c) Network schemas
   (d) Query processors
51. PostgreSQL describes itself in its documentation as:
   (a) A hierarchical DBMS
   (b) A network DBMS
   (c) An object-relational DBMS
   (d) A key-value store only
52. Which data model do Silberschatz et al. describe as "mainly for database design"?
   (a) Relational model
   (b) Entity-Relationship model
   (c) Network model
   (d) Hierarchical model
53. Users who work with the database only through application programs written earlier are called:
   (a) Sophisticated users
   (b) Naive users
   (c) Application programmers
   (d) Database administrators

## F. True or false: common misconceptions

54. 3-tier architecture and three-schema architecture mean the same thing.
   (True / False)
55. In a 3-tier web app, the browser sends SQL straight to the database.
   (True / False)
56. The ER model is mainly used to design a database.
   (True / False)
57. In the hierarchical model, a child record can have many parents.
   (True / False)
58. MongoDB is a relational DBMS.
   (True / False)
59. 2-tier architecture is basically the client-server model.
   (True / False)
60. The DBA grants and revokes users' access to the data.
   (True / False)
61. The query processor is the part of the DBMS that stores and fetches data on disk.
   (True / False)
62. Naive users usually write their own SQL queries.
   (True / False)

