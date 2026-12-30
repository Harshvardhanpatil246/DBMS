# Lesson 16 Practice: Classic SQL Interview Queries

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/classic-sql-queries), which opens the model answer after you write yours.

## A. Most asked: write these without looking

1. How do you find the second highest salary from the Employee table? _(Source: PrepInsta TCS NQT interview questions Q27 ("How do you retrieve the second highest salary from a table in SQL?"); FR 3, DCS 84, GV 20, PI 25, GQ 25 and 36; R2 counts 7 lists)_
2. How do you find the Nth highest salary? _(Source: ES 43 ("How to find the nth highest salary in SQL?"); FR 27; DCS 84 ("...or the nth highest value in a column?"); GQ 22)_
3. Write a query to get the third highest salary, and the employee who earns it. _(Source: ES 19 ("Write the SQL query to get the third maximum salary of an employee from a table named employees."); ES 82 (third-highest, SQL Server TOP); TS 47 (3rd max))_
4. Find the 5th highest salary without using LIMIT. _(Source: GQ 23 ("Write an SQL query to determine the 5th highest GPA without using LIMIT keyword."); GQ 36 (second max GPA, same form))_
5. Write a query to find duplicate records in a table. _(Source: FR 30 ("Write a SQL query to find duplicate records in a table."); DCS 88 (find part); PrepInsta Wipro Q13 (its answer))_
6. How do you remove duplicate rows but keep one copy of each? _(Source: PrepInsta Wipro technical interview questions Q13 ("How to remove duplicate rows in SQL?"); ED-QRY 3; ES 38; DCS 88; GS 86)_
7. How do you select unique records from a table? _(Source: G9S 48 ("How to select unique records from a table?"); ES 101; DCS 36; FR 25; GQ 2 and 5)_
8. How do you fetch alternate (even or odd) records from a table? _(Source: G9S 47 ("How to fetch alternate records from a table?"); ES 99; DCS 81 ("How do you select all even or all odd records in a table?"); GQ 18 and 19)_
9. Write a query to get the last record (and the first record) of a table. _(Source: ES 117 ("Write a query to get the last record from a table."); GQ 31 and 32 (last and first record); DCS 86 ("How do you find the last id in a table?"))_
10. Fetch the last three records of Student, shown in normal (ascending) order. _(Source: GQ 33 ("Write an SQL query to fetch the last five records from a table."))_
11. Retrieve the top 3 highest-paid employees. _(Source: FR 15 ("Write a SQL query to retrieve the top 3 highest-paid employees from a table named Employees."); GQ 21 and 43 (top 5 / top 3 by GPA))_
12. Write a query to find the maximum salary from the Employee table, and who earns it. _(Source: PrepInsta Wipro interview experience 2025, Exp 1, Round 2 ("Write a query to find the maximum salary from EMPLOYEE table."))_
13. Show the highest salary in each department, with the employee who earns it. _(Source: GQ 37 ("Write an SQL query to fetch MAJOR subjects along with the max GPA in each of these MAJOR subjects."); R2 counts 3 lists for highest / top N per group)_
14. Find the employees who earn more than the average salary of their department. _(Source: DCS 90 ("How do you find employees who earn more than the average salary in their department?"))_
15. Find the students who have not enrolled in any course. _(Source: FR 43 ("Write a SQL query to find records that exist in one table but not in another."); FR 19; GQ 27; GS 18 ("Explain anti-joins."))_
16. How do you fetch the common records of two tables? _(Source: G9S 46 ("How to fetch common records from two tables?"); DCS 35 ("How to select common records from two tables?"))_
17. How do you find the top N rows in each group (for example the 2 highest salaries per department)? _(Source: DCS 94 ("How do you find the top 3 products by sales in each category?"); FR 62 ("...top N customers by sales in each region."))_
18. How do you prevent duplicate records? _(Source: DCS 82 ("How to prevent duplicate records when making a query?"))_
19. How can you remove duplicates from a query result without using DISTINCT? _(Source: GS 65 ("How can you handle duplicates in a query without using DISTINCT?"))_

## B. Concepts behind the queries

20. Why is MAX(salary) WHERE salary < (SELECT MAX(salary) ...) safe when salaries tie or are NULL?
21. What does each second-highest query return when there is no second salary (only one employee in the group)?
22. Why does the LIMIT / OFFSET answer include WHERE salary IS NOT NULL? _(Source: PostgreSQL 19 docs, 7.5 Sorting Rows)_
23. Why is ORDER BY salary DESC LIMIT 1 OFFSET N-1 (without DISTINCT) wrong for the Nth highest salary? _(Source: R2 section 5.7 (TS 47, GQ 22))_
24. On the sample Employee table, what do ROW_NUMBER, RANK and DENSE_RANK (ORDER BY salary DESC) give to 60000, and which one fits "Nth highest salary"?
25. Why is "N - 1 = (SELECT COUNT(DISTINCT e2.salary) FROM Employee e2 WHERE e2.salary > e1.salary)" less safe than "N = (... e2.salary >= e1.salary)"?
26. Why does MySQL reject DELETE FROM t WHERE id NOT IN (SELECT MIN(id) FROM t GROUP BY ...), and why does a derived table fix it? _(Source: MySQL 8.4: 15.2.15.11 Subquery Errors, 15.2.15.12 Restrictions on Subqueries, 10.2.2.4)_
27. A table has duplicate rows and no id column at all. How can you keep one copy in SQLite? _(Source: SQLite docs, CREATE TABLE ("ROWIDs and the INTEGER PRIMARY KEY"))_
28. Why does a table have no "first" or "last" row?
29. When does WHERE id % 2 = 0 fail to return alternate rows?
30. What is an anti-join? _(Source: GS 18 ("Explain anti-joins."))_
31. Why can't SELECT dept, name, MAX(salary) FROM Employee GROUP BY dept be trusted to give the top earner's name?

## C. SQL practice on the sample database

32. Find the second highest salary in the IT department.
33. Find the second lowest salary.
34. Find the third highest CGPA and the student who has it.
35. Find the 4th highest salary and everyone who earns it.
36. List the employees who share their salary with at least one other employee.
37. Delete the duplicate sign-ups with ROW_NUMBER instead of MIN. _(Source: DCS 88 ("How do you find and remove duplicate records from a table?"; its delete uses ROW_NUMBER in a CTE))_
38. Write MySQL's self-join DELETE that keeps the first copy of each duplicate. _(Source: GS 86 ("Delete duplicate data from table only first data remains constant."; DELETE M1 From managers M1, managers M2 Where M2.Name = M1.Name AND M1.Id>M2.Id))_
39. Show the odd-numbered students (by roll number).
40. Find the topper (highest CGPA) of each department, with the department name.
41. Find the lowest-paid employee in each department. How many rows come back, and why?
42. Without window functions, find the 2 highest distinct salaries of each department (with names).
43. Which departments have an average salary above the company average?
44. Which courses has nobody enrolled in? Give two ways.
45. List the students who have not taken CS201.

## D. Differences

46. MAX(...) < MAX(...) vs DISTINCT ... LIMIT 1 OFFSET 1 for the second highest salary: how do they differ?
47. Finding duplicates vs deleting duplicates: what is the difference in the query?
48. NOT IN vs NOT EXISTS vs LEFT JOIN ... IS NULL for "rows in A that are not in B"?
49. DISTINCT vs GROUP BY for unique values? _(Source: GQ 2 (gives both answers))_
50. GROUP BY with MAX vs a correlated subquery for "highest salary per department"?

## E. PYQs and MCQs

51. In MySQL, which query correctly returns the salary appearing in the nth row after sorting all salaries in descending order from the Employees table? _(Source: IBPS SO IT Officer Mains 2024 cycle (held 14 Dec 2024), Q51 (Adda247, memory-based; also in Lesson 9's bank))_
   (a) SELECT SALARY FROM Employees ORDER BY SALARY DESC LIMIT n, 1;
   (b) SELECT SALARY FROM Employees ORDER BY SALARY ASC LIMIT n-1, 1;
   (c) SELECT SALARY FROM Employees ORDER BY SALARY DESC LIMIT 1, n-1;
   (d) SELECT SALARY FROM Employees ORDER BY SALARY DESC LIMIT n-1, 1;
   (e) SELECT MAX(SALARY) FROM Employees WHERE SALARY < n;
52. The relation book(title, price) contains the titles and prices of different books. Assuming that no two books have the same price, what does this list? SELECT title FROM book AS B WHERE (SELECT COUNT(*) FROM book AS T WHERE T.price > B.price) < 5; _(Source: GATE CSE 2005, 2 marks (examside); repeated as ISRO 2016 Q55 (cracku); also in Lesson 15's bank)_
   (a) Titles of the four most expensive books
   (b) Title of the fifth most inexpensive book
   (c) Title of the fifth most expensive book
   (d) Titles of the five most expensive books
53. On the sample Employee table, what does SELECT salary FROM Employee ORDER BY salary DESC LIMIT 1 OFFSET 4; return?
   (a) 60000
   (b) 75000
   (c) 82000
   (d) 55000
54. Which query returns the 3rd highest salary correctly even when salaries tie?
   (a) SELECT salary FROM Employee ORDER BY salary DESC LIMIT 1 OFFSET 2;
   (b) SELECT DISTINCT salary FROM Employee WHERE salary IS NOT NULL ORDER BY salary DESC LIMIT 1 OFFSET 2;
   (c) SELECT salary FROM Employee ORDER BY salary DESC LIMIT 3;
   (d) SELECT MAX(salary) FROM Employee WHERE salary < 3;
55. What does SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee)); return on the sample table?
   (a) 150000
   (b) 90000
   (c) 82000
   (d) 75000
56. SELECT COUNT(*) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee); returns:
   (a) 10
   (b) 9
   (c) 8
   (d) 7
57. In MySQL, DELETE FROM Registration WHERE reg_id NOT IN (SELECT MIN(reg_id) FROM Registration GROUP BY name, company); gives error 1093. What is the usual fix? _(Source: MySQL 8.4, 15.2.15.11 Subquery Errors)_
   (a) Add DISTINCT to the subquery
   (b) Wrap the subquery in a derived table: (SELECT keep_id FROM (SELECT MIN(reg_id) AS keep_id ...) AS k)
   (c) Replace NOT IN with IN
   (d) Use TRUNCATE instead of DELETE
58. In MySQL 8.4, which of these column aliases causes a syntax error unless it is quoted? _(Source: MySQL 8.4 Keywords and Reserved Words (via R2 5.6))_
   (a) rnk
   (b) rank
   (c) pos
   (d) nth
59. How many rows does SELECT name FROM Employee WHERE emp_id NOT IN (SELECT manager_id FROM Employee); return on the sample table?
   (a) 0
   (b) 4
   (c) 6
   (d) 10
60. Which query lists the employees who earn more than the average salary of their own department?
   (a) SELECT name FROM Employee WHERE salary > (SELECT AVG(salary) FROM Employee);
   (b) SELECT name FROM Employee GROUP BY dept HAVING salary > AVG(salary);
   (c) SELECT e.name FROM Employee e WHERE e.salary > (SELECT AVG(x.salary) FROM Employee x WHERE x.dept = e.dept);
   (d) SELECT name FROM Employee WHERE salary > AVG(salary);
61. Which query returns the last 3 students by roll number, in ascending order?
   (a) SELECT * FROM Student ORDER BY roll_no LIMIT 3;
   (b) SELECT * FROM Student ORDER BY roll_no DESC LIMIT 3;
   (c) SELECT * FROM (SELECT * FROM Student ORDER BY roll_no DESC LIMIT 3) AS t ORDER BY roll_no;
   (d) SELECT * FROM Student LIMIT 3 OFFSET 7;

## F. True or false (common misconceptions)

62. ORDER BY salary DESC LIMIT 1 OFFSET 1 always returns the second highest salary.
   (True / False)
63. If there is no second highest salary, SELECT MAX(salary) ... WHERE salary < (SELECT MAX(salary) ...) returns no rows.
   (True / False)
64. GROUP BY name, company HAVING COUNT(*) > 1 removes the duplicate rows from the table.
   (True / False)
65. In MySQL, a DELETE can use a plain subquery on the same table in its WHERE clause. _(Source: MySQL 8.4 DELETE ("You cannot delete from a table and select from the same table in a subquery."))_
   (True / False)
66. WHERE id % 2 = 0 always returns every second row of a table.
   (True / False)
67. Without ORDER BY, LIMIT 3 returns the first three rows that were inserted.
   (True / False)
68. DENSE_RANK gives tied salaries the same number and leaves no gap after them.
   (True / False)
69. WHERE e.salary = (SELECT MAX(x.salary) FROM Employee x WHERE x.dept = e.dept) returns both employees if two of them share their department's top salary.
   (True / False)

