# Lesson 12 Practice: INSERT, UPDATE, DELETE

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/insert-update-delete), which opens the model answer after you write yours.

## A. Most asked: say these out loud

1. How do you add a record to a table? _(Source: DCS Q76 ("How do you add a record to a table?"); IBM ASE 2023 Round 4 ("write queries to Insert and Update", GeeksforGeeks); TS Q7 (its DML example is an INSERT))_
2. How do you update a table? _(Source: DCS Q30 ("How to update a table?"); IBM ASE 2023 Round 4 ("write queries to Insert and Update"))_
3. How do you delete a record from a table? _(Source: DCS Q77 ("How do you delete a record from a table?"))_
4. How do you insert many rows in a table with one statement? _(Source: DCS Q83 ("How do you insert many rows in a table?"))_
5. How can you insert NULL values in a column while inserting the data? _(Source: ES Q85 ("How can you insert NULL values in a column while inserting the data?"))_
6. What is the purpose of the MERGE statement? _(Source: GS Q64 ("What is the purpose of the SQL MERGE statement?"); ES Q88 ("What is the need for MERGE statement?"))_
7. Write a query to update the email address of a customer in a table named Customers. _(Source: FR Q11 ("Write a SQL query to update the email address of a customer in a table named Customers."))_
8. Write a query to delete all records from a table named Logs where created_at is older than 1 year. _(Source: FR Q13 ("Write a SQL query to delete all records from a table named Logs where the created_at date is older than 1 year."))_
9. Write a query to set the GPA of all students whose MAJOR is 'Computer Science' to 7.5. _(Source: GQ Q41 ("Write an SQL query to update the GPA of all the students in 'Computer Science' MAJOR subject to 7.5."))_
10. What is the purpose of DML? _(Source: TS Q7 ("What is the purpose of DML Language?"))_
11. Which command removes records from a table while keeping the table itself? _(Source: G9S MCQ 19 ("Which command removes records from a table while keeping the table itself?"))_
   (a) DROP TABLE
   (b) DELETE
   (c) ALTER TABLE ... DROP COLUMN
   (d) REMOVE
12. True or false: SELECT * FROM movies INSERT INTO movies_archive; copies the rows of movies into movies_archive. _(Source: G9S MCQ 17 ("Does the query SELECT * FROM `movies` INSERT INTO `movies_archive` run without errors?"))_
   (True / False)

## B. Concepts

13. What happens to a column that you leave out of an INSERT's column list?
14. Why should you always write the column list in an INSERT?
15. What does INSERT ... SELECT do? Why does INSERT INTO t SELECT * FROM t not run forever?
16. In UPDATE Employee SET salary = salary + 5000, which salary is used on the right side?
17. Why can the order of two UPDATE statements matter? How do you avoid it?
18. DELETE FROM Student WHERE cgpa < (SELECT AVG(cgpa) FROM Student); As rows are deleted the average changes. Which average is used?
19. Can DELETE remove one value from a row?
20. How do foreign keys affect a DELETE?
21. What happens when one row of an UPDATE breaks a constraint?
22. What is an UPSERT? What does excluded mean in ON CONFLICT?
23. What is autocommit, and why does it matter for UPDATE and DELETE?
24. What does the RETURNING clause do? Which databases have it?

## C. SQL and scenarios

25. Give every IT employee a raise of 5000. What happens to Deepak, whose salary is NULL?
26. Move Deepak (emp_id 10) to the Finance department with a salary of 70000, in one statement.
27. Raise the salary of every instructor in the department named 'Electronics' by 5000. Instructor has only dept_id.
28. Set Deepak's unknown salary to the lowest IT salary. Will the same query run in MySQL?
29. Delete student 108 (Meera). How many rows of Enrollment are left?
30. Delete every enrollment in a course of department 20.
31. You run DELETE FROM Department WHERE dept_id = 40; What happens?
32. UPDATE Account SET balance = balance - 3000; and then UPDATE Account SET balance = balance - 5000; on the original sample. What does each do?
33. INSERT INTO Student (roll_no, name, dept_id) VALUES (115, 'A', 10), (116, 'B', 99); What happens to row 115?
34. Which of these fail, and why? (1) INSERT INTO Enrollment VALUES (109, 'CS201', '2026-ODD', NULL); (2) INSERT INTO Enrollment VALUES (101, 'CS201', '2026-ODD', 'B'); (3) INSERT INTO Enrollment VALUES (120, 'CS201', '2026-ODD', 'A');
35. Write one statement that adds 500 to account 5001, or opens it with 500 if it does not exist (SQLite / PostgreSQL).
36. Copy the Electronics students (dept_id 20) into an existing table EceStudent(roll_no, name).
37. Transfer 2000 from account 5001 to 5002 safely.
38. A colleague wants to delete the enrollments that have no grade and writes DELETE FROM Enrollment WHERE grade = NULL; How many rows go?

## D. Differences

39. UPDATE vs ALTER TABLE?
40. DELETE FROM t (no WHERE) vs TRUNCATE TABLE t?
41. INSERT INTO t SELECT ... vs CREATE TABLE t AS SELECT ...?
42. ON CONFLICT DO UPDATE (UPSERT) vs INSERT OR REPLACE / REPLACE?
43. UPSERT vs MERGE?
44. Inserting NULL implicitly vs explicitly?

## E. Past exam questions (UGC NET, IBPS SO, GATE, ISRO) and MCQs

45. EMPLOYEE(NAME, EID, DEPTNO, HODEID, SALARY) and DEPARTMENT(DID, DNAME, HODID, HODNAME). "University decided to give all employees in the 'SCIENCE' department a 20% rise in salary. Which of the following query/queries will compute the above results?" (A) UPDATE EMPLOYEE SET SALARY = SALARY*1.20 WHERE DEPTNO IN (SELECT DID FROM DEPARTMENT WHERE DNAME='SCIENCE'); (B) UPDATE TABLE EMPLOYEE SET SALARY = SALARY*1.20 WHERE DNAME='SCIENCE'; (C) ALTER TABLE EMPLOYEE SET SALARY=SALARY*1.20 WHERE DEPTNO IN (SELECT DNAME FROM DEPARTMENT WHERE DNAME ='SCIENCE') _(Source: UGC NET Computer Science Paper 2, 2020 (Testbook; key: option 2, "(A) only"))_
   (a) (A) and (B) only
   (b) (A) only
   (c) (B) and (C) only
   (d) (C) only
46. "Which of the following command can be used to modify data in an SQL Table?" A. INSERT  B. DELETE  C. UPDATE  D. SELECT _(Source: UGC NET Computer Science Paper 2, 6 January 2025, Shift 1 (Testbook; key: option 4))_
   (a) A, B, D only
   (b) A, C, D only
   (c) B, C, D only
   (d) A, B, C only
47. "When a foreign key constraint is enforced in a relational database, which condition must normally be satisfied while inserting a non-NULL value into the foreign key column?" _(Source: IBPS SO IT Officer Mains, 2024 cycle (held 14 Dec 2024), Q36, memory-based (Adda247; key: b))_
   (a) The value can be inserted without checking the referenced table.
   (b) The value must match an existing value in the referenced primary key or unique key column.
   (c) A new primary key value is automatically generated in the parent table.
   (d) The foreign key checks only uniqueness of the inserted value.
   (e) The foreign key column must always contain NULL values.
48. "Under standard DBMS transaction theory used in basic SQL classification, which of the following commands is generally rollback-able before COMMIT?" _(Source: IBPS SO IT Officer Mains, 2023 cycle (held 28 Jan 2024), Q45, memory-based (Adda247; key: c))_
   (a) SELECT
   (b) COMMIT
   (c) DELETE
   (d) CREATE
   (e) ALTER
49. "In DBMS, which referential integrity action of a foreign key constraint automatically deletes related child records when the corresponding parent record is deleted?" _(Source: IBPS SO IT Officer Mains, 2024 cycle (held 14 Dec 2024), Q59, memory-based (Adda247; key: d))_
   (a) Restrict
   (b) Commit
   (c) Rollback
   (d) Cascade
   (e) Savepoint
50. "A bank account starts with a balance of 1500. A transaction begins, a SAVEPOINT is set, 100 is added to the account, then a ROLLBACK TO SAVEPOINT is performed, and finally a COMMIT is issued. What is the final account balance?" _(Source: IBPS SO IT Officer Mains, 2025 cycle (held 9 Nov 2025), Q44, memory-based (Adda247; key: c))_
   (a) Account increases
   (b) Account decreases
   (c) Account remains same
   (d) Account becomes 0
   (e) None of the above
51. R(a, b, c) and S(d, e, f): d is the foreign key of S that refers to the primary key of R. Which of these can violate referential integrity? I. insert into R, II. insert into S, III. delete from R, IV. delete from S. _(Source: GATE CSE 1997 Q6.10, also ISRO 2016 Q54 (GATE Overflow, gateoverflow.in/2266))_
   (a) Both I and IV
   (b) Both II and III
   (c) All of these
   (d) None of these
52. ISRO 2020: "Properties of 'DELETE' and 'TRUNCATE' commands indicate that" (a) after TRUNCATE, COMMIT and ROLLBACK cannot retrieve the lost data, while DELETE allows it; (b) after DELETE and TRUNCATE retrieval is easily possible; (c) after DELETE, COMMIT and ROLLBACK can be performed to retrieve the lost data, while TRUNCATE does not allow it; (d) after DELETE and TRUNCATE no retrieval is possible. Which is correct? _(Source: ISRO CSE 2020, Q48 (GATE Overflow; answer label "A;C"))_
53. What is the result of INSERT INTO students (student name) VALUE ('James Lenon'); in MySQL? _(Source: G9S MCQ 18 ("What will be the result of the query INSERT INTO students (student name) VALUE ('James Lenon');?"))_
   (a) One row is inserted
   (b) An error, because the column name has a space and is not quoted
   (c) An error, because VALUE is not a keyword
   (d) The row is inserted with a NULL name
54. On the sample DB, how many students remain after DELETE FROM Student WHERE cgpa < (SELECT AVG(cgpa) FROM Student);?
   (a) 0
   (b) 3
   (c) 5
   (d) 9
55. UPDATE Account SET balance = balance - 5000; with CHECK (balance >= 0) and balances 25000, 12000, 3000. How many rows change?
   (a) 0
   (b) 1
   (c) 2
   (d) 3
56. Rohan (5003) has 3000. INSERT INTO Account (acc_no, holder, balance) VALUES (5003, 'Rohan Iyer', 1000) ON CONFLICT (acc_no) DO UPDATE SET balance = balance + excluded.balance; What is his balance now?
   (a) 1000
   (b) 3000
   (c) 4000
   (d) Error: duplicate key
57. In MySQL 8.4, an INSERT ... ON DUPLICATE KEY UPDATE finds an existing row and changes it. What affected-rows value does it report for that row?
   (a) 0
   (b) 1
   (c) 2
   (d) -1
58. Which of these has no MERGE statement?
   (a) PostgreSQL 15 and later
   (b) Oracle Database
   (c) SQL Server
   (d) MySQL 8.4
59. Neha earns 60000. You run UPDATE Employee SET salary = salary + 6000 WHERE salary <= 60000; and then UPDATE Employee SET salary = salary + 3000 WHERE salary > 60000; What is her salary?
   (a) 63000
   (b) 66000
   (c) 69000
   (d) 60000
60. Which INSERT copies rows from another table?
   (a) INSERT INTO Alumni VALUES (SELECT * FROM Student);
   (b) INSERT INTO Alumni (roll_no, name, cgpa) SELECT roll_no, name, cgpa FROM Student WHERE year = 4;
   (c) INSERT Student INTO Alumni;
   (d) COPY Student TO Alumni;

## F. True or false: common misconceptions

61. An UPDATE without a WHERE clause changes only the first row.
   (True / False)
62. DELETE FROM Student; (no WHERE) removes the Student table.
   (True / False)
63. If one row of a multi-row INSERT repeats a primary key, the other rows are still inserted.
   (True / False)
64. An INSERT without a column list must give a value for every column, in the order the columns were created.
   (True / False)
65. If you write NULL in VALUES for a column that has a DEFAULT, the default is stored instead.
   (True / False)
66. With autocommit on, you can run ROLLBACK to undo the UPDATE you just ran.
   (True / False)
67. An UPDATE whose WHERE matches no row gives an error.
   (True / False)
68. Enrollment.roll_no is ON DELETE CASCADE, so deleting an Enrollment row also deletes the student.
   (True / False)
69. RETURNING is part of standard SQL and works in MySQL.
   (True / False)
70. UPDATE can change a primary key value.
   (True / False)

