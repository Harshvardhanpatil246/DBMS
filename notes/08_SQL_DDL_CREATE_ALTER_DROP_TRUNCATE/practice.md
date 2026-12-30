# Lesson 8 Practice: SQL DDL: CREATE, ALTER, DROP, TRUNCATE

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/sql-ddl), which opens the model answer after you write yours.

## A. Most asked: say these out loud

1. What is the difference between DELETE and TRUNCATE? _(Source: TCS NQT interview Q23 (PrepInsta); GD 19, TD 46, ED-SQL 1, GV 16, UN 3, ST 10, HK 13, IDB, DCD 6, PI 21 + 38 + 57, GS 35, G9S 24, DCS 73, TS 48, ES 49, IS 3, IQ Adv 7, FR 31 (18 of 20 lists))_
2. Explain the difference between DROP, TRUNCATE and DELETE. _(Source: TCS Digital interview Q23 (PrepInsta, "Explain the difference between Drop, Truncate and Delete."); with DROP on 11 lists: ED-SQL 1, GV 16, UN 3, ST 10, IDB, DCD 6, PI 21, G9S 43, DCS 74, ES 61, FR 31)_
3. What is the difference between CHAR and VARCHAR? _(Source: Infosys interview, CS section Q9 (PrepInsta); GS 1, DCS 48, ES 46 (CHAR vs VARCHAR2), IQ Basic 21, PI 34, FR 55)_
4. What is the difference between TRUNCATE and DROP? _(Source: G9S 43 ("What is the difference between TRUNCATE and DROP statements?"); ES 61; DCS 74)_
5. Can TRUNCATE be rolled back? _(Source: Rollback is part of the DELETE vs TRUNCATE answer on GD 19, TD 46, G9S 24, ES 49, GV 16 and DCS 73; asked directly in IBPS SO IT Mains 2024 Q58 and ISRO 2020 Q48)_
6. Can DELETE be rolled back? _(Source: G9S 24 ("Commit and Rollback can be performed after delete statement"); DCS 73; GD 19)_
7. Write a CREATE TABLE that declares a primary key and a foreign key on the same table. _(Source: TCS Digital interview Q21 (PrepInsta): "Write queries to declare the primary key and foreign key for the same table.")_
8. How do you create a table in SQL? _(Source: DCS 29 ("How do you create a table in SQL?"))_
9. What is the purpose of the ALTER command in SQL? _(Source: GS 46 ("What is the purpose of the ALTER command in SQL?"))_
10. How do you add a column to an existing table? _(Source: DCS 78 ("How do you add a column to a table?"); Guru99 SQL quiz Q33)_
11. How do you rename a column? _(Source: DCS 79 ("How do you rename a column of a table?"))_
12. How do you delete a column from a table? _(Source: DCS 80 ("How do you delete a column from a table?"); HCL DBMS MCQ 2 (PrepInsta, 2019))_
13. How do you delete a table from a database? _(Source: DCS 31 ("How to delete a table from a database?"))_
14. How can you create an empty table with the same structure as an existing table? _(Source: G9S 45 ("How can you create an empty table from an existing table?"); ES 14; ED-QRY 1)_
15. Write a query to create a new table with both the structure and the data of another table. _(Source: GQ 40 ("Write a query to create a new table which consists of data and structure copied from the other table"); ED-QRY 1)_
16. What is auto increment, and what happens to it after DELETE and after TRUNCATE? _(Source: ES 112 ("What is Auto Increment in SQL?"))_

## B. Concepts

17. What is DDL, and which commands belong to it?
18. Is TRUNCATE a DDL or a DML command? Why?
19. What is the difference between a column-level and a table-level constraint?
20. When must you write a constraint at table level?
21. What does DECIMAL(5,2) mean? What range does it hold?
22. What is VARCHAR2, and why does Oracle prefer it to VARCHAR?
23. What happens if you insert a 12-character name into a VARCHAR(5) column?
24. Why should a phone number be stored as VARCHAR and not as INTEGER?
25. What exactly does DROP TABLE remove?
26. Why is TRUNCATE faster than DELETE?
27. Does TRUNCATE fire DELETE triggers?
28. You add a column to a table that already has 500 rows. What do those rows contain in the new column?
29. Does CREATE TABLE ... AS SELECT copy the primary key and constraints?

## C. SQL and scenarios

30. Write a CREATE TABLE for bank customers: an id, a name (required), a 10-character PAN (no two customers share one), an 11-character IFSC code and the date the account was opened.
31. Change the cgpa column of Student from DECIMAL(3,1) to DECIMAL(4,2) in MySQL and in PostgreSQL.
32. A 10-million-row log table must be emptied every night, and nothing references it. DELETE or TRUNCATE? What if only rows older than 30 days must go?
33. In MySQL with autocommit on (the default), you run DELETE FROM Account; and then ROLLBACK;. Are the rows back?
34. In PostgreSQL you run BEGIN; TRUNCATE Acc_copy; ROLLBACK;. In MySQL you run START TRANSACTION; TRUNCATE TABLE Acc_copy; ROLLBACK;. What is in Acc_copy afterwards in each case?
35. A MySQL InnoDB table has AUTO_INCREMENT ids 1 to 5. You remove all rows with DELETE FROM t; and insert a new row. What id does it get? And if you had used TRUNCATE TABLE t; instead?
36. In the Playground, DROP TABLE Department; fails. Why, and what would MySQL and PostgreSQL do?
37. A teammate wants to remove only the 4th-year students from a practice copy of Student. Which command, and what should they run first?

## D. Differences

38. What is the difference between ALTER and UPDATE?
39. DROP TABLE vs ALTER TABLE ... DROP COLUMN?
40. Is DELETE FROM t; (no WHERE) the same as TRUNCATE TABLE t;?
41. CREATE TABLE ... AS SELECT vs CREATE TABLE ... LIKE (MySQL)?
42. TRUNCATE in MySQL vs PostgreSQL: give three differences.

## E. Past exam questions and MCQs

43. In most standard SQL implementations, which of the following statements regarding DROP and TRUNCATE commands is incorrect? _(Source: IBPS SO IT Officer Mains 2024 (held 14 Dec 2024), Q58, memory-based (Adda247))_
   (a) DROP removes both the table structure and table data.
   (b) TRUNCATE removes all rows while preserving the table structure.
   (c) TRUNCATE is generally faster than DELETE for removing all rows from a table.
   (d) TRUNCATE can always be reversed using ROLLBACK regardless of the DBMS implementation.
   (e) DROP removes associated indexes and constraints along with the table.
44. Under standard DBMS transaction theory used in basic SQL classification, which of the following commands is generally rollback-able before COMMIT? _(Source: IBPS SO IT Officer Mains 2023 (held 28 Jan 2024), Q45, memory-based (Adda247))_
   (a) SELECT
   (b) COMMIT
   (c) DELETE
   (d) CREATE
   (e) ALTER
45. ISRO 2020: "Properties of DELETE and TRUNCATE commands indicate that" (A) after TRUNCATE, COMMIT and ROLLBACK cannot be performed to retrieve the lost data, while DELETE allows it; (B) after DELETE and TRUNCATE retrieval is easily possible; (C) after DELETE, COMMIT and ROLLBACK can be performed to retrieve the lost data, while TRUNCATE does not allow it; (D) after DELETE and TRUNCATE no retrieval is possible. Which is correct? _(Source: ISRO CSE 2020, Q48 (GATE Overflow; answer label "A;C"))_
46. "Drop Table cannot be used to drop a Table referenced by ______ constraint." (a) Primary key (b) Sub key (c) Super key (d) Foreign key _(Source: UGC NET CSE June 2015, Paper 2, Q18 (GATE Overflow, answer C))_
   (a) (a)
   (b) (a), (b) and (c)
   (c) (d)
   (d) (a) and (d)
47. An attribute A of data type varchar(20) has the value 'xyz', and an attribute B of data type char(20) has the value 'lmnop'. How many character positions ("spaces" in the paper) do A and B occupy? _(Source: UGC NET CS Paper 2, December 2018 (Testbook))_
   (a) 20, 20
   (b) 3, 20
   (c) 3, 5
   (d) 20, 5
48. Which queries drop the column SALARY from the EMPLOYEE table? (A) ALTER TABLE EMPLOYEE DROP SALARY CASCADE; (B) ALTER TABLE EMPLOYEE DROP SALARY RESTRICT; (C) ALTER EMPLOYEE DROP SALARY; _(Source: UGC NET CS 2020 official paper (Testbook); same EMPLOYEE / DEPARTMENT / PROJECT schema block as the October 2020 Q97 item in R3)_
   (a) (A) and (B) only
   (b) (A) and (C) only
   (c) (B) and (C) only
   (d) (A) only
49. "CREATE TABLE T" in SQL is an example of: _(Source: UGC NET CSE December 2023, Part 2, Q13 (GATE Overflow; answer not shown there: own working))_
   (a) Normalization
   (b) DML
   (c) DDL
   (d) Primary key
50. create table apartment(ownerID varchar(5), ownername varchar(25), floor numeric(4,0), primary key (ownerID)); Choose the correct option. _(Source: PrepInsta "Database Management Systems Questions asked in HCL" (2019), Q1; the page shows no answer: own working)_
   (a) The statement is syntactically wrong
   (b) It creates a relation with three attributes ownerID, ownername, floor in which floor cannot be null
   (c) It creates a relation with three attributes ownerID, ownername, floor in which ownerID cannot be null
   (d) It creates a relation with three attributes in which ownername must consist of at least 25 characters
51. Choose the correct command to delete an attribute A from a relation R. _(Source: PrepInsta "Database Management Systems Questions asked in HCL" (2019), Q2; the page shows no answer: own working)_
   (a) alter table R delete A
   (b) alter table R drop A
   (c) alter table drop A from R
   (d) delete A from R
52. Which command removes all rows but keeps the table and its structure?
   (a) DROP TABLE
   (b) TRUNCATE TABLE
   (c) ALTER TABLE
   (d) CREATE TABLE
53. In MySQL, what happens to an AUTO_INCREMENT counter after TRUNCATE TABLE?
   (a) It continues from the last value
   (b) It is reset to its start value
   (c) It becomes NULL
   (d) TRUNCATE is not allowed on such tables
54. In MySQL (one byte per character), how many bytes does the value 'ab' need in a CHAR(4) column and in a VARCHAR(4) column?
   (a) 2 and 2
   (b) 4 and 3
   (c) 4 and 2
   (d) 3 and 4
55. What is the largest value a DECIMAL(5,2) column can hold?
   (a) 99999
   (b) 999.99
   (c) 99.999
   (d) 9999.99
56. Which statement creates an empty copy of Student with the same columns?
   (a) CREATE TABLE s2 AS SELECT * FROM Student;
   (b) CREATE TABLE s2 AS SELECT * FROM Student WHERE 1 = 0;
   (c) DELETE FROM Student;
   (d) ALTER TABLE Student RENAME TO s2;
57. Which of these statements fires a table's DELETE triggers?
   (a) TRUNCATE TABLE t
   (b) DROP TABLE t
   (c) DELETE FROM t
   (d) ALTER TABLE t DROP COLUMN c
58. Which PostgreSQL statement changes the data type of a column?
   (a) ALTER TABLE t MODIFY c TEXT;
   (b) ALTER TABLE t ALTER COLUMN c TYPE TEXT;
   (c) UPDATE t SET TYPE c = TEXT;
   (d) CHANGE TABLE t c TEXT;

## F. True or false: common misconceptions

59. TRUNCATE can never be rolled back, in any DBMS.
   (True / False)
60. DELETE without a WHERE clause removes every row of the table.
   (True / False)
61. TRUNCATE accepts a WHERE clause to remove some of the rows.
   (True / False)
62. DROP TABLE also removes the table's indexes and triggers.
   (True / False)
63. TRUNCATE is a DML command because it removes data.
   (True / False)
64. A CHAR(10) column holding 'Pune' uses only 4 characters of storage.
   (True / False)
65. ALTER TABLE ... ADD COLUMN deletes the rows already in the table.
   (True / False)
66. CREATE TABLE copy AS SELECT * FROM original copies the original's primary key.
   (True / False)
67. In MySQL with autocommit on, ROLLBACK can undo a DELETE you just ran.
   (True / False)
68. TRUNCATE fires a table's ON DELETE triggers.
   (True / False)

