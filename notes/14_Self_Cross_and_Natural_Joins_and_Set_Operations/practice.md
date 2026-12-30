# Lesson 14 Practice: Self, Cross and Natural Joins, and Set Operations

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/self-cross-set-ops), which opens the model answer after you write yours.

## A. Most asked: say these out loud

1. What is the difference between UNION and UNION ALL? _(Source: GD Q31 ("What is the difference between UNION and UNION ALL in SQL?"), GS Q12, DCS Q34, FR Q10; per R2 also ED-SQL 4, G9D 21, ST 11, DCD 16)_
2. What is a self join, and when is it used? _(Source: GS Q31 ("What is a SELF JOIN and when is it used?"), G9S Q31, DCS Q69, TS Q42, ES Q5 (repeated as Q23), IQ Advanced bullet 14)_
3. Write a query that lists every employee with their manager's name. _(Source: GS Q31 (its example returns each employee with their manager's name); DCS Q69 (a LEFT JOIN keeps employees with no manager))_
4. What are the UNION, MINUS and INTERSECT commands? _(Source: ES Q8 ("What are UNION, MINUS and INTERSECT commands?", repeated as Q26), G9S Q41, TS Q43, GS Q23, DCS Q56, ES Q96)_
5. How do you fetch the common records of two tables? _(Source: G9S Q46 ("How to fetch common records from two tables?"), DCS Q35, ES Q94, IQ Advanced bullet 12)_
6. What is the difference between CROSS JOIN and INNER JOIN? _(Source: GS Q21 ("What is the difference between CROSS JOIN and INNER JOIN?"); G9S Q32)_
7. What is a cross join? _(Source: G9S Q32 ("What is Cross-Join?"), GD Q23, DCS Q18, ES Q77)_
8. What is the difference between a cross join and a natural join? _(Source: ES Q77 ("What is the difference between cross join and natural join?"))_
9. What is the purpose of the EXCEPT operator? _(Source: GS Q61 ("What is the purpose of the SQL EXCEPT operator?"); GS Q23)_
10. What must be true of two queries before you can UNION, INTERSECT or EXCEPT them? _(Source: ES Q8 (each SELECT needs the same number of columns, comparable types, same order); DCS Q34 and Q35 (same number of columns, compatible types))_
11. Why is UNION ALL faster than UNION? When would you still use UNION? _(Source: GS Q12 (UNION "performs DISTINCT operation, so it can be slower"), DCS Q34, GD Q31; PostgreSQL SELECT reference)_

## B. Concepts

12. Why does a self join need table aliases?
13. Is a self join a different kind of join from inner and outer joins?
14. What does JOIN ... USING (column) do, and how many times does the column appear in the result?
15. What does a NATURAL JOIN do if the two tables have no column name in common?
16. Why do the SQLite and PostgreSQL manuals warn against NATURAL JOIN?
17. Where can ORDER BY go in a query that uses UNION?
18. Which column names does the result of a UNION have?
19. How are NULLs treated by UNION and INTERSECT, and how is that different from a join?
20. Do INTERSECT and EXCEPT remove duplicates? What are INTERSECT ALL and EXCEPT ALL?
21. Is MINUS the same as EXCEPT? Which databases use which?
22. In a cross join of R (r rows, a columns) and S (s rows, b columns), how many rows and columns are there?

## C. Write the SQL (sample database)

23. Which employee has no manager? Write it as a self join.
24. How many people report directly to each manager?
25. Find the employees who earn more than their manager.
26. List the pairs of employees who earn the same salary, each pair once.
27. Who has the same manager as Sana Shaikh (not counting Sana)?
28. List the pairs of students who live in the same city.
29. How many rows and columns does SELECT * FROM Student CROSS JOIN Course; return?
30. Using a set operator, list the roll numbers of students with cgpa >= 8 who also took CS201.
31. Which courses were taken in both semesters, 2026-ODD and 2025-EVEN?
32. Make one list of every person in the college (students and instructors) with a column saying which they are.
33. List the students who have not enrolled in any course, using EXCEPT. Compare with Lesson 13's way.
34. Which employees manage nobody? Why does the NOT IN version return nothing?
35. Student NATURAL JOIN Instructor returns 0 rows. Why? How do you list students with the instructors of their department?
36. Which students have no bank account (the Account table)?

## D. Differences

37. What is the difference between a JOIN and a UNION? _(Source: TS Q43 (set operators combine rows, joins combine columns))_
38. NATURAL JOIN vs INNER JOIN?
39. NATURAL JOIN vs JOIN ... USING?
40. INTERSECT vs INNER JOIN for finding common records?
41. EXCEPT vs LEFT JOIN ... IS NULL vs NOT IN for "in A but not in B"?
42. What is the difference between an equi join and a non-equi join? _(Source: GeeksforGeeks "SQL | EQUI Join and NON EQUI JOIN" (updated 15 Jul 2025))_

## E. Past exam questions (GATE, UGC NET, ISRO, IBPS) and MCQs

43. Which type of SQL JOIN automatically matches rows from two tables using columns that have the same name in both tables? _(Source: IBPS SO IT Officer Mains, 2024 cycle (held 14 Dec 2024), Q44 (Adda247, memory-based; see R3))_
   (a) Inner Join
   (b) Cross Join
   (c) Self Join
   (d) Natural Join
   (e) Left Join
44. student(roll_no, name, dept_id) has the rows (1, Navin, 1), (2, Mukesh, 2), (3, Gita, 1); department(dept_id, dept_name) has (1, Mathematics), (2, Physics). How many rows and columns does Select * from student, department retrieve? _(Source: GATE IT 2004 Q74 (GATE Overflow, gateoverflow.in/3718))_
   (a) 0 row and 4 columns
   (b) 3 rows and 4 columns
   (c) 3 rows and 5 columns
   (d) 6 rows and 5 columns
45. Student(Roll_no, Student_name) has 5 rows (Amit, Priya, Vinit, Rohan, Smita); Performance(Roll_no, Subject_code, Marks) has 6 rows, of which 5 have Marks > 84 (86, 95, 90, 89, 92). How many rows does SELECT S.Student_name, sum(P.Marks) FROM Student S, Performance P WHERE P.Marks > 84 GROUP BY S.Student_name; return? _(Source: GATE CSE 2019 Q51 (GATE Overflow, gateoverflow.in/302797))_
46. Consider the join of a relation R with a relation S. If R has m tuples and S has n tuples, then the maximum and minimum sizes of the join respectively are _(Source: GATE CSE 1999 Q1.18, also ISRO 2016 Q53 (GATE Overflow, gateoverflow.in/1471))_
   (a) m + n and 0
   (b) mn and 0
   (c) m + n and |m − n|
   (d) mn and m + n
47. Given two tables R1(x, y) and R2(y, z) with 50 and 30 tuples respectively, find the maximum number of tuples in the output of the natural join R1 ⋈ R2. _(Source: UGC NET CSE December 2019, Part 2, Q21 (GATE Overflow, gateoverflow.in/360812))_
   (a) 30
   (b) 20
   (c) 50
   (d) 1500
48. The FDs B → A and A → C hold for R(A, B, C) and S(B, D, E). R has 200 tuples and S has 100 tuples. What is the maximum number of tuples possible in the natural join R ⋈ S? _(Source: GATE CSE 2010 Q43 (GATE Overflow, gateoverflow.in/2344))_
   (a) 100
   (b) 200
   (c) 300
   (d) 2000
49. Overtime_allowance(Employee, Department, OT_allowance) has 4 rows: (RAMA, Mechanical, 5000), (GOPI, Electrical, 2000), (SINDHU, Computer, 4000), (MAHESH, Civil, 1500). What is the output of select count(*) from ((select Employee, Department from Overtime_allowance) natural join (select Department, OT_allowance from Overtime_allowance) as T); _(Source: ISRO CSE 2017 Q7 (GATE Overflow, gateoverflow.in/128552))_
   (a) 16
   (b) 4
   (c) 8
   (d) None of the above
50. Which of the following is true? I. Implementation of self-join is possible in SQL with table alias. II. Outer-join operation is basic operation in relational algebra. III. Natural join and outer join operations are equivalent. _(Source: UGC NET CSE December 2014, Part 2, Q17 (GATE Overflow, gateoverflow.in/59140))_
   (a) I and II are correct
   (b) II and III are correct
   (c) Only III is correct
   (d) Only I is correct
51. Three SQL queries on a people table: (a) Select Name from people where Age>21; (b) Select Name from people where Height>180; (c) Select Name from people where Age>21 or Height>180; If (a) and (b) return 10 rows and 7 rows, what is one possible number of rows returned by (c)? _(Source: UGC NET CSE December 2015, Part 3, Q61 (GATE Overflow, gateoverflow.in/62731))_
   (a) 3
   (b) 7
   (c) 10
   (d) 21
52. With respect to relational algebra, which of the following operations are included from mathematical set theory? (i) Join (ii) Intersection (iii) Cartesian product (iv) Project _(Source: UGC NET CSE June 2019, Part 2, Q33 (GATE Overflow, gateoverflow.in/316246))_
   (a) (i) and (iv)
   (b) (ii) and (iii)
   (c) (iii) and (iv)
   (d) (ii) and (iv)
53. Give a relational algebra expression using only the minimum number of operators from (∪, −) which is equivalent to R ∩ S. _(Source: GATE CSE 1994 Q3.8 (GATE Overflow, gateoverflow.in/2494))_
54. SQL allows duplicate tuples in relations, and correspondingly defines the multiplicity of tuples in the result of joins. Which one of the following queries always gives the same answer as the nested query: select * from R where a in (select S.a from S) _(Source: GATE CSE 2014 Set 2 Q54 (GATE Overflow, gateoverflow.in/2021; also examside))_
   (a) select R.* from R, S where R.a=S.a
   (b) select distinct R.* from R,S where R.a=S.a
   (c) select R.* from R,(select distinct a from S) as S1 where R.a=S1.a
   (d) select R.* from R,S where R.a=S.a and is unique R
55. account(customer, balance): customer is the primary key, no nulls. Customers are ranked by decreasing balance; ties share a rank and the next ranks are skipped (two customers with the largest balance both get rank 1, and rank 2 is not assigned). Query1: select A.customer, count(B.customer) from account A, account B where A.balance <= B.balance group by A.customer. Query2: select A.customer, 1+count(B.customer) from account A, account B where A.balance < B.balance group by A.customer. Statements: 1. Query1 will produce the same row set as Query2 for some but not all databases. 2. Both Query1 and Query2 are a correct implementation of the specification. 3. Query1 is a correct implementation of the specification but Query2 is not. 4. Neither Query1 nor Query2 is a correct implementation of the specification. 5. Assigning rank with a pure relational query takes less time than scanning in decreasing balance order assigning ranks using ODBC. Which two statements are correct? _(Source: GATE CSE 2006 Q67 (GATE Overflow, gateoverflow.in/1845; also examside))_
   (a) 2 and 5
   (b) 1 and 3
   (c) 1 and 4
   (d) 3 and 5
56. A(x) has the rows 1, 1, 2, 3 and B(x) has 1, 3, 3, 4. How many rows do A UNION B, A UNION ALL B, A INTERSECT B and A EXCEPT B return?
   (a) 4, 8, 2, 1
   (b) 4, 8, 2, 2
   (c) 5, 8, 3, 1
   (d) 4, 7, 2, 1
57. Same A = (1, 1, 2, 3) and B = (1, 3, 3, 4). In PostgreSQL, how many rows do A INTERSECT ALL B and A EXCEPT ALL B return?
   (a) 2 and 2
   (b) 2 and 1
   (c) 3 and 2
   (d) 1 and 1
58. R has 4 rows and 3 columns; S has 5 rows and 2 columns. What does R CROSS JOIN S return?
   (a) 20 rows, 5 columns
   (b) 9 rows, 5 columns
   (c) 20 rows, 6 columns
   (d) 9 rows, 6 columns
59. R(A, B) has (1, x), (2, y), (2, z); S(B, C) has (x, 10), (y, 20), (y, 30), (w, 40). What does R NATURAL JOIN S return?
   (a) 3 rows with columns A, B, C
   (b) 3 rows with columns A, R.B, S.B, C
   (c) 2 rows with columns A, B, C
   (d) 12 rows with columns A, B, C
60. How many rows does SELECT dept_id FROM Student UNION SELECT dept_id FROM Course; return on the sample database? (Both columns hold 10, 20, 30, 40 and NULL.)
   (a) 4
   (b) 5
   (c) 6
   (d) 18

## F. True or false (common misconceptions)

61. UNION keeps duplicate rows; UNION ALL removes them.
   (True / False)
62. UNION also removes duplicates that come from just one of the two queries.
   (True / False)
63. SQL has a special SELF JOIN keyword.
   (True / False)
64. A self join can be an outer join.
   (True / False)
65. A CROSS JOIN must have an ON clause.
   (True / False)
66. If two tables have no column name in common, their NATURAL JOIN returns no rows.
   (True / False)
67. The column names of a UNION result come from the first query.
   (True / False)
68. A EXCEPT B always gives the same rows as B EXCEPT A.
   (True / False)
69. MySQL 8.4 supports the MINUS operator.
   (True / False)
70. INTERSECT (or UNION) always returns its rows sorted in ascending order. _(Source: TS Q43 (claims INTERSECT output is "sorted ascending by default"))_
   (True / False)

