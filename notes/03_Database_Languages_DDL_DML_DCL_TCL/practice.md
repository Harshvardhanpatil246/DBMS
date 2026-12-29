# Lesson 3 Practice: Database Languages: DDL, DML, DCL, TCL

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/database-languages), which opens the model answer after you write yours.

## A. Most asked: say these out loud

1. What are the different types of database languages (types of SQL commands)? _(Source: TD Q10 ("How many types of database languages are?"), PI Q46, ED Q4, G9D Q11, ST Q5, HK Q4, GS Q27 ("What are the main types of SQL commands?"), TS Q5, ES Q2, DCS Q10, IQ Common Q2, IDB SQL Q2)_
2. What is the difference between DDL and DML commands? _(Source: Cognizant GenC technical Q12; Infosys (CS section) Q1 ("What are DDL and DML commands in SQL?"); Wipro NTH technical Q12 ("What are DDL, and DML commands?"); GS Q45; IDB SQL Q2; HK Q33)_
3. What is DDL? Give some examples of DDL commands. _(Source: TD Q18 ("What is DDL (Data Definition Language)?"); TS Q6; IDB (basic list: "Give some examples of DDL commands."))_
4. What is DML? Give examples. _(Source: TD Q19 ("What is DML (Data Manipulation Language)?"); UN Q17 ("Can you define DML?"); TS Q7)_
5. What is DCL? Which commands does it have? _(Source: TS Q8 ("What is the purpose of DCL Language?"); HK Q33; IDB SQL Q2)_
6. What is an SQL transaction? What are the transaction control (TCL) commands? _(Source: IQ Common Q7 ("What is an SQL transaction? What are the different types of transaction controls?"))_
7. What are procedural and non-procedural DMLs? _(Source: TD Q19 (its answer splits DML into procedural and non-procedural); UN Q17 (calls DML a non-procedural query language))_
8. What do you mean by query language? _(Source: TD Q77 ("What do you mean by Query Language?"))_
9. Explain the functionality of the DML compiler. _(Source: TD Q20 ("Explain the functionality of DML Compiler."))_
10. What do you mean by data dictionary? _(Source: TD Q62 ("What do you mean by data dictionary?"))_

## B. Concepts

11. Why are SQL commands divided into groups such as DDL and DML?
12. Is SELECT a DML command or a DQL command?
13. Is TRUNCATE a DDL or a DML command?
14. Are GRANT and REVOKE DCL or DDL?
15. What is a SAVEPOINT?
16. What is autocommit mode?
17. What is an implicit commit?
18. Which part of the database does each group change: the schema or the instance?
19. Is SQL a procedural or a non-procedural language?
20. The textbook Database System Concepts first introduces only two database languages. Which two, and where do permissions and transactions fit?
21. Which DDL command adds a new column to an existing table, and what do the old rows get in it?

## C. SQL and scenarios

22. Write SQL to create a table Hostel(room_no, roll_no, block) with room_no as the primary key and roll_no referring to Student, then add a column fee.
23. Write DML to add student 111 (Tanvi Desai, department 10, Nashik, CGPA 8.3, year 1), change student 104's CGPA to 7.2, and then remove student 111.
24. Write the SQL that lets the user clerk read the Account table, and later takes that permission back. Which group is this?
25. Aarav's balance is 25000. BEGIN; add 500; SAVEPOINT s1; subtract 9000; ROLLBACK TO SAVEPOINT s1; COMMIT. What is the final balance?
26. In MySQL with default settings, you run `DELETE FROM Account WHERE acc_no = 5003;` and then `ROLLBACK;`. Is the row back?
27. MySQL: `START TRANSACTION; UPDATE Account SET balance = balance - 2000 WHERE acc_no = 5001; CREATE TABLE audit_log (id INT); ROLLBACK;` What happens to the UPDATE?
28. PostgreSQL: `BEGIN; CREATE TABLE foo (bar int); INSERT INTO foo VALUES (1); ROLLBACK; SELECT * FROM foo;` What is the result?
29. You must empty a staging table in MySQL, but you want to be able to undo it if a later step fails. TRUNCATE or DELETE?
30. A teammate ran DROP TABLE Hostel but only wanted the rows gone. What should they have used, and what did DROP remove?

## D. Differences

31. What is the difference between DCL and TCL?
32. What is the difference between COMMIT and ROLLBACK?
33. ROLLBACK vs ROLLBACK TO SAVEPOINT?
34. Which group is DELETE in, and which group are TRUNCATE and DROP in?
35. MySQL vs PostgreSQL: can a TRUNCATE be rolled back?
36. DML vs DQL: what is the difference?
37. Procedural vs declarative query language: give one example of each.

## E. Past exam questions and MCQ practice

38. "CREATE TABLE T" in SQL is an example of: _(Source: UGC NET CSE December 2023, Paper 2, Q13 (GATE Overflow; answer C))_
   (a) Normalization
   (b) DML
   (c) DDL
   (d) Primary key
39. Which of the following command can be used to modify data in an SQL Table? A. INSERT  B. DELETE  C. UPDATE  D. SELECT _(Source: UGC NET Computer Science Paper 2, 6 January 2025, Shift 1 (Testbook))_
   (a) A and D only
   (b) A, B and C only
   (c) D only
   (d) A, B, C and D
40. Which of the following is not a transaction control command in SQL? _(Source: UPPCL AE (CS) 2019 official paper, held 5 Nov 2019 (Testbook))_
   (a) Rollback
   (b) Savepoint
   (c) Grant
   (d) Commit
41. Which commands are used to control access over objects in relational database? _(Source: ISRO 2007 (btechcsonline blog; the key is not stated to be official))_
   (a) CASCADE & MVD
   (b) GRANT & REVOKE
   (c) QUE & QUIST
   (d) None of these
42. A bank account starts with a balance of 1500. A transaction begins, a SAVEPOINT is set, 100 is added to the account, then a ROLLBACK TO SAVEPOINT is performed, and finally a COMMIT is issued. What is the final account balance? _(Source: IBPS SO IT Officer Mains, 2025 cycle (held 9 Nov 2025), Q44, memory-based (Adda247))_
   (a) Account increases
   (b) Account decreases
   (c) Account remains same
   (d) Account becomes 0
43. Under standard DBMS transaction theory used in basic SQL classification, which of the following commands is generally rollback-able before COMMIT? _(Source: IBPS SO IT Officer Mains, 2023 cycle (held 28 Jan 2024), Q45, memory-based (Adda247))_
   (a) SELECT
   (b) COMMIT
   (c) DELETE
   (d) CREATE
44. In most standard SQL implementations, which of the following statements regarding DROP and TRUNCATE commands is incorrect? _(Source: IBPS SO IT Officer Mains, 2024 cycle (held 14 Dec 2024), Q58, memory-based (Adda247))_
   (a) DROP removes both the table structure and table data.
   (b) TRUNCATE removes all rows while preserving the table structure.
   (c) TRUNCATE is generally faster than DELETE for removing all rows from a table.
   (d) TRUNCATE can always be reversed using ROLLBACK regardless of the DBMS implementation.
45. Match List I with List II. List I: a. DDL, b. DML, c. TCL, d. BINARY Operation. List II: i. LOCK TABLE, ii. COMMIT, iii. Natural Difference, iv. REVOKE. _(Source: UGC NET CSE June 2014, Paper 2, Q50 (GATE Overflow; accepted answer: option 4))_
   (a) a-ii, b-i, c-iii, d-iv
   (b) a-i, b-ii, c-iv, d-iii
   (c) a-ii, b-iii, c-i, d-iv
   (d) a-iv, b-i, c-ii, d-iii
46. ISRO 2020: "Properties of DELETE and TRUNCATE commands indicate that (a) after the execution of TRUNCATE operation, COMMIT and ROLLBACK statements cannot be performed to retrieve the lost data, while DELETE allow it; (b) after DELETE and TRUNCATE, retrieval is easily possible; (c) after the execution of DELETE operation, COMMIT and ROLLBACK statements can be performed to retrieve the lost data, while TRUNCATE do not allow it; (d) after DELETE and TRUNCATE, no retrieval is possible." Which options are correct, and is the claim true in every DBMS? _(Source: ISRO CSE 2020, Q48 (GATE Overflow: answer "A;C"; no official key named))_
47. Which of these is a DDL command?
   (a) INSERT
   (b) UPDATE
   (c) ALTER
   (d) SELECT
48. Which of these is NOT a DML command?
   (a) INSERT
   (b) DELETE
   (c) UPDATE
   (d) TRUNCATE
49. SAVEPOINT belongs to:
   (a) DDL
   (b) DML
   (c) DCL
   (d) TCL
50. Which command removes all rows but keeps the table structure?
   (a) DROP
   (b) TRUNCATE
   (c) ALTER
   (d) REVOKE
51. Which command gives a user a permission?
   (a) COMMIT
   (b) GRANT
   (c) ALTER
   (d) INSERT
52. DCL stands for:
   (a) Data Control Language
   (b) Data Communication Language
   (c) Data Column Language
   (d) Database Copy Language
53. SQL is a ___ language.
   (a) procedural
   (b) declarative (non-procedural)
   (c) machine
   (d) assembly
54. The definitions created by DDL statements are stored in the:
   (a) data dictionary
   (b) index only
   (c) application code
   (d) transaction log only
55. In MySQL, with autocommit on (the default), you run `DELETE FROM Account WHERE acc_no = 5003;` and then `ROLLBACK;`. The row is:
   (a) back in the table
   (b) gone: the DELETE was already committed
   (c) moved to a backup table
   (d) locked until COMMIT
56. Which statement about PostgreSQL is correct?
   (a) TRUNCATE inside a transaction can be rolled back
   (b) TRUNCATE always causes an implicit commit
   (c) CREATE TABLE can never be rolled back
   (d) DML cannot be rolled back
57. Which command makes the changes of a transaction permanent?
   (a) SAVEPOINT
   (b) ROLLBACK
   (c) COMMIT
   (d) GRANT
58. RENAME belongs to:
   (a) DDL
   (b) DML
   (c) DCL
   (d) TCL

## F. True or false: common misconceptions

59. TRUNCATE can be rolled back in every DBMS.
   (True / False)
60. TRUNCATE can never be rolled back, in any DBMS.
   (True / False)
61. A DELETE can always be undone with ROLLBACK.
   (True / False)
62. SELECT changes the data in a table.
   (True / False)
63. "DML commands can only perform read-only operations on data."
   (True / False)
64. In MySQL, a CREATE TABLE inside an open transaction commits that transaction.
   (True / False)
65. Oracle's SQL Language Reference lists GRANT and REVOKE as DDL statements.
   (True / False)
66. DDL changes the schema, and DML changes the instance (the data).
   (True / False)
67. A COMMIT can be undone with ROLLBACK.
   (True / False)
68. In Oracle, DML statements such as UPDATE commit automatically.
   (True / False)
69. Some books treat SELECT as a separate group called DQL.
   (True / False)

