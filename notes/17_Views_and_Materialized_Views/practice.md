# Lesson 17 Practice: Views and Materialized Views

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/views), which opens the model answer after you write yours.

## A. Most asked: say these without looking

1. What is a view in DBMS? How does it differ from a table? _(Source: GD 14 ("What is a view in DBMS? How does it differ from a table?"); FR 16; R2 counts 14 of 20 lists)_
2. What is a view in SQL? Give an example. _(Source: PrepInsta Infosys, Technical Questions for CS Candidates Q8 ("What is a View?"); G9S 14; ES 104; GS 2; TS 24; GV 17; PI)_
3. What is the purpose of using views? _(Source: TD 67 ("What is purpose of using views?"); ES 105 ("What are Views used for?"))_
4. What are the advantages and disadvantages of views? _(Source: FR 47 ("What are the advantages and disadvantages of using views?"))_
5. How do you create, update (redefine) and drop a view? _(Source: ED-SQL 10 ("What do you understand by the view and mention the steps to create, update and drop a view?"))_
6. Can we create a view based on another view? _(Source: DCS 63 ("Can we create a view based on another view in SQL?"))_
7. Can we still use a view if its base table is deleted? _(Source: DCS 64 ("Can we still use a view if the original table is deleted?"))_
8. What is the use of WITH CHECK OPTION in a view? _(Source: GD 53 ("What is the use of the "WITH CHECK OPTION" in SQL views?"))_
9. What is a materialized view, and when should you use one? _(Source: GD 47 ("What is a materialized view in DBMS?"); GV 23; DCD ("What are materialized views, and when should you use them?"))_
10. How does a materialized view differ from a normal view? _(Source: GS 59 ("What is a materialized view and how does it differ from a standard view?"); FR 52)_

## B. Concepts

11. Why is a view called a virtual table?
12. What is a base table?
13. Where is a view stored, and how much space does it take?
14. How do views provide column-level and row-level security?
15. How do views help logical data independence?
16. Does a MySQL view defined with SELECT * show columns added to the table later?
17. Does a normal view have to be refreshed after the base table changes?
18. When is a view updatable?
19. What extra rule must a view meet before you can INSERT through it?
20. Views are read-only in SQLite. How can you still change data through one there?
21. WITH CHECK OPTION: what is the difference between LOCAL and CASCADED?
22. How do you get the effect of a materialized view in MySQL or SQLite?
23. Is reading a normal view faster than running its query?

## C. SQL practice on the sample database

24. Create a view top_earners with the name and salary of employees who earn more than 70000, and list it by salary, highest first.
25. Create a view dept_strength with each department's name and its number of students. Is it updatable?
26. Create a view enrollment_details that hides the three-table join of Enrollment, Student and Course (student name, course title, course_id, semester, grade). Who got grade O?
27. Using the view cs_students (roll_no, name, cgpa of department 10), find the average CGPA of Computer Science students, rounded to 2 places.
28. Join the view cs_students with Enrollment: how many courses has each Computer Science student taken?
29. The Sales manager may see only Sales employees, with their salaries but without manager_id. Write the view.
30. Create a view for the help desk that shows account numbers and holders but not balances.
31. Save the anti-join from Lesson 16 as a view not_enrolled: students with no enrollment at all.
32. In SQLite, change the view top_earners so that it also shows dept.
33. List the names of all views in the Playground database, with the query each one stores.

## D. Differences

34. Table vs view vs materialized view.
35. Updatable view vs read-only view.
36. View vs CTE (WITH clause).
37. View vs stored procedure vs trigger.
38. CREATE OR REPLACE VIEW vs DROP VIEW and CREATE VIEW.
39. Materialized view vs a summary table you fill yourself.

## E. PYQs and MCQs

40. Which of the following statement is true about database views? _(Source: ISRO Scientist/Engineer SC (Computer Science) 2025, Set A, Q43 (official question paper, isro.gov.in; the PDF has no answer key))_
   (a) Views always store a duplicate copy of the data
   (b) Views can be used to restrict access to sensitive columns
   (c) Views cannot be queried like normal database tables
   (d) Views cannot be updated under any condition
41. Which of the following is/are true with reference to 'view' in DBMS? (i) A 'view' is a special stored procedure executed when certain event occurs. (ii) A 'view' is a virtual table, which occurs after executing a pre-compiled query. _(Source: UGC NET CSE November 2017, Paper 2, Q16 (GATE Overflow https://gateoverflow.in/166250, answer B; Testbook: "Only (b) is true"))_
   (a) Only (i) is true
   (b) Only (ii) is true
   (c) Both (i) and (ii) are true
   (d) Neither (i) nor (ii) are true
42. A view of database that appears to an application program is known as _(Source: ISRO CSE 2007, Q50 (GATE Overflow https://gateoverflow.in/49530, answer B))_
   (a) Schema
   (b) Subschema
   (c) Virtual table
   (d) None of these
43. In the context of DBMS, consider the two sets T and S. T: I. Logical schema, II. Physical schema, III. External schema. S: L. Views, M. File organization and indexes, N. Relations. Which one of the following is the correct match from T to S? _(Source: GATE CSE 2026 Set 2, Q5, 1 mark (GATE Overflow https://gateoverflow.in/523141, answer C as posted there; via Lesson 2))_
   (a) I–L, II–M, III–N
   (b) I–M, II–L, III–N
   (c) I–N, II–M, III–L
   (d) I–N, II–L, III–M
44. Which of the following is considered a virtual table and DOES NOT necessarily exist in physical form? _(Source: LMRC (Lucknow Metro) Assistant Manager IT/CS 2018 official paper (Testbook question page, answer: View))_
   (a) Tigger
   (b) View
   (c) Stored procedure
   (d) Table
45. Which statement creates a view correctly?
   (a) CREATE VIEW cs_students FROM Student WHERE dept_id = 10;
   (b) CREATE VIEW cs_students AS SELECT roll_no, name FROM Student WHERE dept_id = 10;
   (c) CREATE TABLE VIEW cs_students AS SELECT * FROM Student;
   (d) CREATE VIEW OR REPLACE cs_students AS SELECT * FROM Student;
46. cs_students is a normal view on Student (dept_id = 10). You run UPDATE Student SET cgpa = 7.6 WHERE roll_no = 104; What does SELECT cgpa FROM cs_students WHERE roll_no = 104; return now?
   (a) 6.9, until the view is refreshed
   (b) 7.6
   (c) An error: the view is out of date
   (d) No rows
47. What does DROP VIEW cs_students; delete?
   (a) The four Computer Science rows of Student
   (b) The Student table
   (c) Only the saved definition of the view
   (d) The view and all views and tables it uses
48. In MySQL, which of these views is NOT updatable?
   (a) SELECT roll_no, name, cgpa FROM Student WHERE cgpa >= 9.0
   (b) SELECT emp_id, name, dept FROM Employee
   (c) SELECT dept, AVG(salary) AS avg_salary FROM Employee GROUP BY dept
   (d) SELECT emp_id, name, salary FROM Employee WHERE dept = 'Sales'
49. A view is defined as SELECT roll_no, name, cgpa FROM Student WHERE cgpa >= 9.0 WITH CHECK OPTION. Which statement through the view is rejected?
   (a) UPDATE … SET cgpa = 9.6 WHERE roll_no = 108
   (b) UPDATE … SET cgpa = 8.0 WHERE roll_no = 108
   (c) SELECT * FROM the view
   (d) DELETE … WHERE roll_no = 108
50. What happens in SQLite (the Playground) when you run UPDATE on a view?
   (a) The base table is updated
   (b) The update is stored in the view only
   (c) An error: cannot modify … because it is a view
   (d) Nothing happens, with no error
51. Which command brings a PostgreSQL materialized view up to date?
   (a) UPDATE MATERIALIZED VIEW dept_pay_mv;
   (b) REFRESH MATERIALIZED VIEW dept_pay_mv;
   (c) COMMIT;
   (d) ALTER VIEW dept_pay_mv REBUILD;
52. Which of these databases offer CREATE MATERIALIZED VIEW?
   (a) MySQL 8.4 and SQLite
   (b) PostgreSQL and Oracle
   (c) Only SQLite
   (d) All SQL databases
53. CREATE VIEW v AS SELECT dept, COUNT(*) AS c FROM Employee GROUP BY dept; What does SELECT c FROM v WHERE dept = 'IT'; return on the sample database?
   (a) 3
   (b) 4
   (c) 1
   (d) An error: you cannot filter a view
54. Which statement about views is FALSE?
   (a) A view can join several tables
   (b) A view can be defined on another view
   (c) A normal view stores the rows of its result
   (d) A materialized view can show old data
   (e) A view can hide columns from users

## F. True or false (common misconceptions)

55. A view stores a copy of the rows of its base table.
   (True / False)
56. Dropping a view also deletes the rows it showed.
   (True / False)
57. A view can be built on another view.
   (True / False)
58. Every view can be updated.
   (True / False)
59. No view can ever be updated.
   (True / False)
60. Without WITH CHECK OPTION, an UPDATE through a view can move a row out of the view.
   (True / False)
61. A materialized view always shows the latest data.
   (True / False)
62. MySQL 8.4 supports CREATE MATERIALIZED VIEW.
   (True / False)
63. In PostgreSQL, CREATE OR REPLACE VIEW may add new columns at the end of the view.
   (True / False)
64. If a user can still SELECT from the Employee table, a view without the salary column keeps salaries secret from that user.
   (True / False)
65. A view and a table in the same database can have the same name.
   (True / False)

