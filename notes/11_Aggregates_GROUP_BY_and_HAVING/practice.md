# Lesson 11 Practice: Aggregates, GROUP BY and HAVING

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/group-by-having), which opens the model answer after you write yours.

## A. Most asked: say these out loud

1. What is the difference between the WHERE and HAVING clauses? _(Source: TCS Digital interview Q22 ("Difference between Having and Where Clause.", PrepInsta); GS Q7, TS Q60, DCS Q75, FR Q28, LearnSQL Q4; per R2 also ED-SQL 6, GV 12, ES 91, PI 27)_
2. What are aggregate functions in SQL? Name a few. _(Source: HCL technical interview Q20 ("Name some aggregate functions.", PrepInsta); GS Q33, DCS Q46, TS Q61, LearnSQL Q5; per R2 also GD 25, G9S 44, ES 69, IS 11, IQ Common 6)_
3. What is the purpose of the GROUP BY clause? Give an example. _(Source: GS Q32 ("What is the purpose of the GROUP BY clause?"), FR Q20, LearnSQL Q1; per R2 also GD 49, IDB bullet-Basic, PI 27)_
4. Write a query to find duplicate values in a table. _(Source: FR Q30 ("Write a SQL query to find duplicate records in a table."), DCS Q88; Wipro technical Q13 ("How to remove duplicate rows in SQL?", PrepInsta; its answer groups with HAVING count > 1); per R2 also ED-QRY 3, ES 38, GS 86)_
5. Write a query to count the number of employees in each department. _(Source: FR Q7 ("Write a SQL query to count the number of employees in each department from a table named Employees."); GQ Tasks 16 and 30 (count per MAJOR); LearnSQL Q2a)_
6. What is the difference between COUNT(*), COUNT(column) and COUNT(DISTINCT column)? _(Source: LearnSQL Q6 ("What is the difference between COUNT(*), COUNT(expression), and COUNT(DISTINCT expression)?"); DCS Q46 (answer); GS Q53 ("What happens if you use COUNT() on NULLs?"))_
7. Write a query to find the departments that have more than 2 employees. _(Source: FR Q9 ("...find all customers who have placed more than 5 orders..."); GQ Task 29 ("...fetch the MAJOR subject that have less than 4 people in it."); LearnSQL Q2c)_
8. Write a query to find the average salary in each department. _(Source: FR Q23 ("Write a SQL query to find the average salary of employees in each department..."); GQ Task 42 (average GPA for each major))_
9. Does this query run? SELECT subject_code, AVG(marks) FROM Students WHERE AVG(marks) > 70 GROUP BY subject_code; _(Source: TS Q59 ("Does the following query return the output?"))_
10. In which order does SQL logically run the clauses of a SELECT query? _(Source: DCS Q61 ("In which order does the interpreter execute the common statements in the SELECT query?"); SQLBolt lesson 12)_
11. What happens to NULLs when you use GROUP BY? _(Source: LearnSQL Q7 ("What happens to NULLs when you use GROUP BY?"))_
12. What is the difference between COUNT() and SUM()? _(Source: GS Q50 ("What are the differences between SQL's COUNT() and SUM() functions?"))_
13. How do you get the number of records in a table? _(Source: DCS Q32 ("How to get the count of records in a table?"); per R2 also ES 80)_
14. What is a clause in SQL? Name the clauses of a SELECT query. _(Source: IBM interview questions Q4 ("What do you mean by CLAUSE in SQL?", PrepInsta); per R2 also ED-SQL 5, ST 23, HK 19, G9S 39, DCS 27, ES 90, IS 7)_
15. Write a query to find the number of students in each department who have a CGPA above 7.5. _(Source: GQ Task 44 ("Write an SQL query to find the number of students in each major who have a GPA greater than 7.5."))_

## B. Concepts

16. What do COUNT, SUM and AVG return when no row matches?
17. On Employee, why is AVG(salary) 76666.67 and not 69000?
18. What is the difference between an aggregate function and a scalar function? _(Source: DCS Q45 ("What types of SQL functions do you know?"))_
19. With GROUP BY, which columns can appear in the SELECT list?
20. What is ONLY_FULL_GROUP_BY in MySQL?
21. What does SQLite (our Playground) do with SELECT dept_id, name, COUNT(*) FROM Student GROUP BY dept_id?
22. Can HAVING be used without GROUP BY?
23. Can a column alias from SELECT be used in WHERE, HAVING and ORDER BY?
24. Does GROUP BY return the groups in sorted order?
25. Why should a condition on a plain column go in WHERE rather than in HAVING?

## C. SQL and scenarios

26. Count the students in each department, biggest department first.
27. List the departments that have at least 2 students.
28. List the departments whose average CGPA is above 7.5, with the average rounded to 2 places.
29. How many different cities do the students come from?
30. Which courses have more than 2 enrolments?
31. Show the total salary bill of each department.
32. Which departments have an average salary above 70000?
33. Show how many enrolments got each grade.
34. Fix this query: SELECT dept, name, COUNT(*) FROM Employee GROUP BY dept;
35. GROUP BY course_id on Enrollment gives 7 rows. How many rows does GROUP BY course_id, semester give, and why?
36. For each department, how many employees have an unknown (NULL) salary?

## D. Differences

37. What is the difference between GROUP BY and ORDER BY?
38. What is the difference between GROUP BY and DISTINCT? _(Source: GQ Task 2 (its answer gives both SELECT DISTINCT MAJOR and SELECT MAJOR ... GROUP BY(MAJOR)))_
39. How is an aggregate function with GROUP BY different from a window function? _(Source: FR Q26 ("What are window functions and how do they differ from aggregate functions?"))_
40. How do standard SQL, PostgreSQL, MySQL and SQLite differ on non-grouped columns in SELECT?

## E. Past exam questions (GATE, ISRO, UGC NET, KVS, IBPS) and MCQs

41. Student(Roll_No, Student_Name) has the rows (1, Raj), (2, Rohit), (3, Raj); Roll_No is the key. Performance(Roll_No, Course, Marks) has (1, Math, 80), (1, English, 70), (2, Math, 75), (3, English, 80), (2, Physics, 65), (3, Math, 80). How many rows does this return? SELECT S.Student_Name, SUM(P.Marks) FROM Student S, Performance P WHERE S.Roll_No = P.Roll_No GROUP BY S.Student_Name; _(Source: GATE CSE 2015 Set 1 Q27 (GATE Overflow, gateoverflow.in/8225))_
42. Student(Roll_no, Student_name): (1, Amit), (2, Priya), (3, Vinit), (4, Rohan), (5, Smita). Performance(Roll_no, Subject_code, Marks): (1, A, 86), (1, B, 95), (1, C, 90), (2, A, 89), (2, C, 92), (3, C, 80). How many rows does this return? SELECT S.Student_name, SUM(P.Marks) FROM Student S, Performance P WHERE P.Marks > 84 GROUP BY S.Student_name; _(Source: GATE CSE 2019 Q51 (GATE Overflow, gateoverflow.in/302797))_
43. Which of the following statements are TRUE about an SQL query? P: An SQL query can contain a HAVING clause even if it does not have a GROUP BY clause. Q: An SQL query can contain a HAVING clause only if it has a GROUP BY clause. R: All attributes used in the GROUP BY clause must appear in the SELECT clause. S: Not all attributes used in the GROUP BY clause need to appear in the SELECT clause. _(Source: GATE CSE 2012 Q15 (GATE Overflow, gateoverflow.in/47; tagged "ambiguous"))_
   (a) P and R
   (b) P and S
   (c) Q and R
   (d) Q and S
44. Employee(name, sex, salary, deptName). SELECT deptName FROM Employee WHERE sex = 'M' GROUP BY deptName HAVING AVG(salary) > (SELECT AVG(salary) FROM Employee); It returns the names of the departments in which: _(Source: GATE CSE 2004 Q53 (examside, GATE CSE 2004, 2 marks))_
   (a) the average salary is more than the average salary in the company
   (b) the average salary of male employees is more than the average salary of all male employees in the company
   (c) the average salary of male employees is more than the average salary of employees in the same department
   (d) the average salary of male employees is more than the average salary in the company
45. emp(empId, name, gender, salary, deptId). select deptId, count(*) from emp where gender = "female" and salary > (select avg(salary) from emp) group by deptId; For each department, this gives the number of female employees whose salary is greater than the average salary of: _(Source: GATE CSE 2021 Set 2 Q31 (GATE Overflow, gateoverflow.in/357509))_
   (a) employees in the department
   (b) employees in the company
   (c) female employees in the department
   (d) female employees in the company
46. water_schemes(scheme_no, district_name, capacity) has (1, Ajmer, 20), (1, Bikaner, 10), (2, Bikaner, 10), (3, Bikaner, 20), (1, Churu, 10), (2, Churu, 20), (1, Dungargarh, 10). A query first finds the total capacity of each district (SUM ... GROUP BY district_name), then the average of those totals, and returns the districts whose total is at least that average. How many tuples does it return? (It is written with WITH, a common table expression: Lesson 15.) _(Source: GATE CSE 2016 Set 2 Q52 (GATE Overflow, gateoverflow.in/39604))_
47. EMP(EmpId, EmpName, DeptName) has 13 rows. An inner query counts the employees of each department (COUNT(EmpId) ... GROUP BY DeptName), and the outer query takes the AVG of those counts. GATE Overflow's working finds 4, 3, 3, 2 and 1 employees in departments AA, AB, AC, AD and AE. What does the query return? _(Source: GATE CSE 2017 Set 1 Q23 (GATE Overflow, gateoverflow.in/118303))_
48. Sailors(sid, sname, rating, age): (22, Dustin, 7, 45), (29, Borg, 1, 33), (31, Pathy, 8, 55), (32, Robert, 8, 25), (58, Raghu, 10, 17), (64, Herald, 7, 35), (71, Vishnu, 10, 16), (74, King, 9, 35), (85, Archer, 3, 26), (84, Bob, 3, 64), (96, Flinch, 3, 17). SELECT S.rating, AVG(S.age) AS avgage FROM Sailors S WHERE S.age >= 18 GROUP BY S.rating HAVING 1 < (SELECT COUNT(*) FROM Sailors S2 WHERE S.rating = S2.rating); The number of rows returned is: _(Source: ISRO Scientist/Engineer CS, December 2017, Q11 (GATE Overflow, gateoverflow.in/182061))_
   (a) 6
   (b) 5
   (c) 4
   (d) 3
49. Given the following two statements about SQL: (a) An SQL query can contain HAVING clause only if it has GROUP BY clause. (b) In an SQL query "SELECT_FROM_WHERE_GROUP BY_HAVING", HAVING is executed before WHERE. Which of the following is correct? _(Source: KVS PGT Computer Science 2018 (Testbook))_
   (a) (a) and (b) are true
   (b) (a) is true, (b) is false
   (c) (a) is false, (b) is true
   (d) (a) and (b) both are false
50. Which of the following is an aggregate function in SQL? _(Source: IBPS SO IT Officer Mains, 2023 cycle (held 28 Jan 2024), Q29 (Adda247, memory-based))_
   (a) CONCAT()
   (b) AVG()
   (c) SUBSTRING()
   (d) LENGTH()
   (e) NOW()
51. What is the primary purpose of the GROUP BY clause in SQL? _(Source: IBPS SO IT Officer Mains, 2024 cycle (held 14 Dec 2024), Q39 (Adda247, memory-based))_
   (a) To sort rows in ascending or descending order
   (b) To group rows with identical values in specified columns for aggregate processing
   (c) To permanently remove duplicate rows from a table
   (d) To filter rows before retrieval
   (e) To combine records from multiple tables
52. Which SQL feature allows calculations to be performed across a group of related rows while still returning each individual row separately, typically using the PARTITION BY clause? _(Source: IBPS SO IT Officer Mains, 2024 cycle (held 14 Dec 2024), Q46 (Adda247, memory-based))_
   (a) Nested Query
   (b) Window Function
   (c) Trigger Function
   (d) Scalar Function
   (e) Aggregate Constraint
53. Which of the following is aggregate function in SQL? _(Source: ISRO 2007 (btechcsonline blog, see R3; not stated to be the official key))_
   (a) Avg
   (b) Select
   (c) Ordered by
   (d) distinct
54. EMPLOYEE(NAME, EID, DEPTNO, HODEID, SALARY) and DEPARTMENT(DID, DNAME, HODID, HODNAME), with DEPTNO referencing DID and DNAME unique. Statement I: SELECT SUM(SALARY), MAX(SALARY), MIN(SALARY), AVG(SALARY) FROM EMPLOYEE, DEPARTMENT WHERE DEPTNO = DID AND DNAME = 'ENGLISH'; Statement II: the same query without DEPTNO = DID. (Commas fixed; as printed both had comma typos.) _(Source: UGC NET CS October 2020, Paper 2, Q97 (GATE Overflow, gateoverflow.in/349576))_
   (a) Both Statement I and Statement II are true
   (b) Both Statement I and Statement II are false
   (c) Statement I is correct but Statement II is false
   (d) Statement I is incorrect but Statement II is true
55. On Employee (10 rows, one NULL salary), what are COUNT(*) and COUNT(salary)?
   (a) 10 and 10
   (b) 10 and 9
   (c) 9 and 9
   (d) 9 and 10
56. A column x holds 10, 20 and NULL. What is AVG(x)?
   (a) 10
   (b) 15
   (c) 30
   (d) NULL
57. SELECT SUM(salary) FROM Employee WHERE dept = 'Finance'; (no such department) returns:
   (a) 0
   (b) NULL
   (c) An error
   (d) The number of rows
58. How many rows does SELECT dept_id, COUNT(*) FROM Student GROUP BY dept_id; return on the sample database? (dept_id values: 10, 20, 30, 40 and one NULL)
   (a) 4
   (b) 5
   (c) 10
   (d) 1
59. Which is the correct logical order of execution?
   (a) SELECT, FROM, WHERE, GROUP BY, HAVING
   (b) FROM, WHERE, GROUP BY, HAVING, SELECT
   (c) FROM, GROUP BY, WHERE, HAVING, SELECT
   (d) FROM, WHERE, HAVING, GROUP BY, SELECT
60. Which clause can filter on COUNT(*)?
   (a) WHERE
   (b) HAVING
   (c) FROM
   (d) GROUP BY

## F. True or false: common misconceptions

61. COUNT(*) and COUNT(salary) always give the same number.
   (True / False)
62. AVG(salary) treats a NULL salary as 0.
   (True / False)
63. A query with an aggregate function and no GROUP BY (and no HAVING) returns exactly one row.
   (True / False)
64. SQL has exactly seven aggregate functions, including FIRST() and LAST().
   (True / False)
65. WHERE can use COUNT(*) to filter groups.
   (True / False)
66. One query can have both a WHERE and a HAVING clause.
   (True / False)
67. HAVING is executed before WHERE.
   (True / False)
68. GROUP BY puts all NULL values of the grouping column into one group.
   (True / False)
69. GROUP BY always returns the groups sorted.
   (True / False)
70. In PostgreSQL, MySQL and SQLite, every column used in GROUP BY must also appear in the SELECT list.
   (True / False)

