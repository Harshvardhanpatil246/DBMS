# Lesson 15 Practice: Subqueries: Nested, Correlated, EXISTS, ANY, ALL

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/subqueries), which opens the model answer after you write yours.

## A. Most asked: say these out loud

1. What is a subquery? Give an example. _(Source: GD Q24 ("What is a subquery in SQL? Provide an example."), GS Q5, G9S Q20, DCS Q6, ES Q78, FR Q8, TD Q59; per R2 also on 5 more lists)_
2. What is a correlated subquery? _(Source: G9D Q22 ("What is Correlated Subquery in DBMS?", repeated as Q56), GS Q16, RM ("What is a correlated subquery?"); per R2 on 11 lists)_
3. What is the difference between a nested (non-correlated) and a correlated subquery? _(Source: DCS Q70 ("What is the difference between nested and correlated subqueries?"), FR Q41 ("What is the difference between correlated and non-correlated subqueries?"))_
4. What are the types of subqueries? _(Source: DCS Q15 ("What types of SQL subqueries do you know?"), G9S Q21, ES Q79; GD Q24 (single-row and multiple-row))_
5. What are EXISTS and NOT EXISTS, and how do they differ from IN? _(Source: GS Q17 ("What are EXISTS and NOT EXISTS and how do they differ from IN?"), DCS Q66 ("What is the difference between EXISTS and IN?"))_
6. What is a CTE (common table expression), and when would you use it? _(Source: GS Q10 ("What is a CTE (Common Table Expression) and when would you use it?"), DCS Q41, FR Q29)_
7. Write a query to find the employees who earn more than the average salary of their department. _(Source: DCS Q90 ("How do you find employees who earn more than the average salary in their department?"); GS Q16 uses the same example)_
8. Write a query to list the employees who earn more than the average salary of the company. _(Source: FR Q8 (its example retrieves employees with salaries above the average); GD Q24 (students older than the average age))_
9. Where can a subquery be used? _(Source: DCS Q6 (a subquery "can appear in the SELECT, FROM, WHERE, and HAVING clauses"); GD Q24 ("Subqueries can be used in SELECT, INSERT, UPDATE, or DELETE statements"); ES Q78)_
10. Guru99 says a subquery "is always executed first". Is that right? _(Source: G9S Q20 ("SubQuery is always executed first, and the result of subquery is passed on to the main query"))_
11. Can a correlated subquery be run on its own? Why? _(Source: RM ("What is a correlated subquery?": it "can't run on its own because it depends on values outside its scope"))_
12. Why can a NOT IN subquery return no rows at all? _(Source: DCS Q66 (warns that with NOT IN, a NULL in the subquery result can cause no rows to be returned); PostgreSQL 9.25)_

## B. Concepts

13. What are the inner query and the outer query?
14. What is a scalar subquery, and what does it return if it finds no rows? _(Source: PostgreSQL 19, 4.2.11; SQLite expressions)_
15. What happens if a subquery used with = returns more than one row? _(Source: MySQL 8.4, 15.2.15.11 Subquery Errors; PostgreSQL 19, 4.2.11; SQLite expressions)_
16. What is a derived table? Does it need an alias? _(Source: MySQL 8.4, 15.2.15.8 Derived Tables; PostgreSQL 19, 7.2.1.3)_
17. How do you compute an aggregate of an aggregate, such as the average number of courses per student? _(Source: MySQL 8.4, 15.2.15.8 (AVG(SUM(...)) example))_
18. Does it matter what an EXISTS subquery selects (SELECT 1, SELECT *, SELECT NULL)? _(Source: PostgreSQL 19, 9.25; SQLite expressions)_
19. What do ANY, SOME and ALL mean? _(Source: MySQL 8.4, 15.2.15.3 and 15.2.15.4)_
20. Which ANY / ALL forms are the same as IN and NOT IN? _(Source: MySQL 8.4 ("IN is an alias for = ANY"; "NOT IN is an alias for <> ALL"); PostgreSQL 19, 9.25)_
21. What do x > ALL (subquery) and x > ANY (subquery) return when the subquery returns no rows? _(Source: PostgreSQL 19, 9.25; MySQL 8.4, 15.2.15.4)_
22. What does x <> ANY (subquery) mean? _(Source: MySQL 8.4, 15.2.15.3)_
23. What is a multi-column (row) subquery? Give an example.

## C. Write the SQL (sample database)

24. List the students whose CGPA is above the average CGPA.
25. Which departments have a budget above the average budget?
26. List the employees who report to Rahul Verma, without typing his emp_id.
27. List the students whose department is in C Block, using IN with a subquery. Then try NOT IN: why is Arjun Das missing from both lists?
28. List the titles of the courses taught by instructors who earn more than 100000.
29. List the highest-paid employee of each department with a correlated subquery.
30. List the students whose CGPA is above the average of their own department.
31. Show every student with the number of courses they have taken, including students with none.
32. Which courses has nobody enrolled in? Use NOT EXISTS.
33. Which departments have at least one student with a CGPA of 9 or more? Use EXISTS.
34. List the employees who earn more than every HR employee. Give the > ALL form and a form that runs in SQLite.
35. What is the average number of courses per enrolled student? (Use a derived table.)
36. List the students who took every Electronics course (dept_id 20).

## D. Differences

37. What is the difference between a subquery and a join? When would you use each? _(Source: GeeksforGeeks "Join Operation vs Nested Query in DBMS" (18 Apr 2026); "join vs subquery" also seen in a Naukri Code360 list (search snippet only))_
38. NOT IN vs NOT EXISTS: when do they give different answers?
39. ANY vs ALL?
40. Derived table vs CTE (WITH) vs view?
41. Single-row vs multi-row subquery?

## E. Past exam questions (GATE, UGC NET, ISRO) and MCQs

42. top_scorer(player, country, goals) has 13 rows: Klose (Germany, 16), Ronaldo (Brazil, 15), G Muller (Germany, 14), Fontaine (France, 13), Pele (Brazil, 12), Klinsmann (Germany, 11), Kocsis (Hungary, 11), and six players with 10 goals: Batistuta (Argentina), Cubillas (Peru), Lato (Poland), Lineker (England), T Muller (Germany), Rahn (Germany). How many tuples does this query return? SELECT ta.player FROM top_scorer AS ta WHERE ta.goals > ALL (SELECT tb.goals FROM top_scorer AS tb WHERE tb.country = 'Spain') AND ta.goals > ANY (SELECT tc.goals FROM top_scorer AS tc WHERE tc.country = 'Germany'); _(Source: GATE CSE 2017 Set 2 Q46, NAT (GATE Overflow, gateoverflow.in/118391))_
43. A(Id, Name, Age) has the rows (12, Arun, 60), (15, Shreya, 24), (99, Rohit, 11). B(Id, Name, Age) has (15, Shreya, 24), (25, Hari, 40), (98, Rohit, 20), (99, Rohit, 11). How many tuples does SELECT A.Id FROM A WHERE A.Age > ALL (SELECT B.Age FROM B WHERE B.Name = 'Arun') return? _(Source: GATE CSE 2012 Q51 (GATE Overflow listing; question and answer from examside))_
   (a) 4
   (b) 3
   (c) 0
   (d) 1
44. employee(empId, name, department, salary). Department 5 has more than one employee. We want the employees who get a higher salary than anyone in department 5. Q1: Select e.empId From employee e Where not exists (Select * From employee s Where s.department = "5" and s.salary >= e.salary). Q2: Select e.empId From employee e Where e.salary > Any (Select distinct salary From employee s Where s.department = "5"). Which is true for any arbitrary employee table? _(Source: GATE CSE 2007 Q61 (GATE Overflow, gateoverflow.in/1259))_
   (a) Q1 is the correct query
   (b) Q2 is the correct query
   (c) Both Q1 and Q2 produce the same answer
   (d) Neither Q1 nor Q2 is the correct query
45. water_schemes(scheme_no, district_name, capacity) has 7 rows: (1, Ajmer, 20), (1, Bikaner, 10), (2, Bikaner, 10), (3, Bikaner, 20), (1, Churu, 10), (2, Churu, 20), (1, Dungargarh, 10). How many tuples does this return? with total(name, capacity) as select district_name, sum(capacity) from water_schemes group by district_name with total_avg(capacity) as select avg(capacity) from total select name from total, total_avg where total.capacity >= total_avg.capacity _(Source: GATE CSE 2016 Set 2 Q52, NAT (GATE Overflow, gateoverflow.in/39604))_
46. Student(sNo, sName, dNo): S01 James D01, S02 Rocky D01, S03 Jackson D02, S04 Jane D01, S05 Milli D02. Course(cNo, cName, dNo): C11 DS D01, C12 OS D01, C21 DE D02, C22 PT D02, C23 CV D03. Register(sNo, cNo): S01-C11, S01-C12, S02-C11, S03-C21, S03-C22, S03-C23, S04-C11, S04-C12, S05-C11, S05-C21. How many rows does this return? SELECT * FROM Student AS S WHERE NOT EXISTS (SELECT cNo FROM Course WHERE dNo = 'D01' EXCEPT SELECT cNo FROM Register WHERE sNo = S.sNo); _(Source: GATE CSE 2022 Q46, NAT (GATE Overflow, gateoverflow.in/371890))_
47. employee(empId, empName, empDept); customer(custId, custName, salesRepId, rating), where salesRepId refers to employee.empId and each employee has at least one customer. What does this return? SELECT empName FROM employee E WHERE NOT EXISTS (SELECT custId FROM customer C WHERE C.salesRepId = E.empId AND C.rating <> 'GOOD'); _(Source: GATE CSE 2014 Set 3 Q54 (GATE Overflow, gateoverflow.in/2089))_
   (a) Names of all the employees with at least one of their customers having a GOOD rating
   (b) Names of all the employees with at most one of their customers having a GOOD rating
   (c) Names of all the employees with none of their customers having a GOOD rating
   (d) Names of all the employees with all their customers having a GOOD rating
48. Passenger(pid, pname, age): (0, Sachin, 65), (1, Rahul, 66), (2, Sourav, 67), (3, Anil, 69). Reservation(pid, class, tid): (0, AC, 8200), (1, AC, 8201), (2, SC, 8201), (5, AC, 8203), (1, SC, 8204), (3, AC, 8202). What pids are returned by SELECT pid FROM Reservation WHERE class = 'AC' AND EXISTS (SELECT * FROM Passenger WHERE age > 65 AND Passenger.pid = Reservation.pid); _(Source: GATE CSE 2010, 1 mark (question and answer from examside))_
   (a) 1, 0
   (b) 1, 2
   (c) 1, 3
   (d) 1, 5
49. The relation book(title, price) contains the titles and prices of different books. Assuming that no two books have the same price, what does this list? SELECT title FROM book AS B WHERE (SELECT COUNT(*) FROM book AS T WHERE T.price > B.price) < 5; _(Source: GATE CSE 2005, 2 marks (examside); repeated as ISRO 2016 Q55 (cracku))_
   (a) Titles of the four most expensive books
   (b) Title of the fifth most inexpensive book
   (c) Title of the fifth most expensive book
   (d) Titles of the five most expensive books
50. Employee(name, sex, salary, deptName). SELECT deptName FROM Employee WHERE sex = 'M' GROUP BY deptName HAVING AVG(salary) > (SELECT AVG(salary) FROM Employee); returns the names of the departments in which _(Source: GATE CSE 2004 Q53 (question and answer from examside; GeeksforGeeks also gives D))_
   (a) the average salary is more than the average salary in the company
   (b) the average salary of male employees is more than the average salary of all male employees in the company
   (c) the average salary of male employees is more than the average salary of employees in the same department
   (d) the average salary of male employees is more than the average salary in the company
51. STUDENT(Name, SEX, Marks, DEPT_Name). SELECT DEPT_Name from STUDENT where SEX = 'M' group by DEPT_Name having avg(Marks) > (SELECT avg(Marks) from STUDENT). It returns the name of the department for which _(Source: UGC NET CS June 2015 Paper III Q8 (GeeksforGeeks; the page shows no answer key))_
   (a) The average marks of male students is more than the average marks of students in the same department
   (b) The average marks of male students is more than the average marks of students in the university
   (c) The average marks of male students is more than the average marks of male students in the university
   (d) The average marks of students is more than the average marks of male students in the university
52. Which query/queries return the employee ID and name of employees whose salary is greater than the salary of all employees in department number 20? (A) SELECT EID, NAME FROM EMPLOYEE WHERE SALARY > (SELECT SALARY FROM EMPLOYEE WHERE DEPTNO=20) ORDER BY EID; (B) SELECT EID, NAME FROM EMPLOYEE WHERE SALARY > (SELECT SALARY FROM EMPLOYEE WHERE DEPTNO=20); (C) SELECT EID, NAME FROM EMPLOYEE WHERE SALARY > ALL (SELECT SALARY FROM EMPLOYEE WHERE DEPTNO=20) ORDER BY EID _(Source: UGC NET CS 2020, Paper 2 (Testbook, "UGC NET Computer Science (Paper 2) 2020 Official Paper"))_
   (a) (A) and (B) only
   (b) (A) and (C) only
   (c) (B) only
   (d) (C) only
53. Which is the same as x IN (subquery)?
   (a) x = ALL (subquery)
   (b) x = ANY (subquery)
   (c) x <> ANY (subquery)
   (d) EXISTS (subquery)
54. In MySQL or PostgreSQL, how many Employee rows does SELECT name FROM Employee WHERE salary > ANY (SELECT salary FROM Employee WHERE dept = 'HR'); return on the sample database? (HR salaries: 60000, 48000)
   (a) 2
   (b) 5
   (c) 8
   (d) 10
55. Which kind of subquery cannot be run on its own?
   (a) A scalar subquery
   (b) A derived table
   (c) A correlated subquery
   (d) A multi-row subquery
56. Which keyword starts a common table expression?
   (a) WITH
   (b) AS
   (c) TEMP
   (d) VIEW

## F. True or false (common misconceptions)

57. A subquery is always executed once, before the outer query.
   (True / False)
58. The Playground's SQLite supports salary > ALL (SELECT ...).
   (True / False)
59. NOT IN (subquery) and NOT EXISTS (correlated subquery) always return the same rows.
   (True / False)
60. EXISTS is TRUE even if the only row the subquery returns is full of NULLs. _(Source: SQLite expressions ("rows containing NULL values are not handled any differently"))_
   (True / False)
61. In MySQL, a derived table can be written without an alias.
   (True / False)
62. x > ALL (subquery) is FALSE when the subquery returns no rows.
   (True / False)
63. A scalar subquery that finds no rows causes an error.
   (True / False)
64. A JOIN always returns the same number of rows as the matching IN subquery.
   (True / False)

