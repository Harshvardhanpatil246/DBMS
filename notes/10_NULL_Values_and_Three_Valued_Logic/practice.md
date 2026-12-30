# Lesson 10 Practice: NULL Values and Three-Valued Logic

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/null-values), which opens the model answer after you write yours.

## A. Most asked: say these out loud

1. Is a NULL value the same as zero or a blank space? _(Source: ED Q6 ("Do we consider NULL values the same as that of blank space or zero?"), ES Q76, TS Q50, DCS Q38)_
2. What is a NULL value? What does NULL represent in the relational model? _(Source: GS Q43 ("What are NULL values in SQL?"), TD Q76 ("What does the term NULL represent in the relational model?"), G9S MCQ 28)_
3. How would you handle NULL values in SQL? _(Source: PI Q32 ("How would you handle NULL values in SQL?"), FR Q32, DCS Q98 ("How do you handle NULL values in calculations and comparisons?"))_
4. What are the syntax and use of the COALESCE function? _(Source: ES Q72 ("What are the syntax and use of the COALESCE function?"), TS Q56, GS Q49, FR Q50)_
5. What is the usage of the NVL() function? _(Source: TS Q54 and ES Q17 ("What is the usage of the NVL() function?"))_
6. What happens if you use COUNT() on NULLs? How is COUNT(*) different from COUNT(column)? _(Source: GS Q53 ("What happens if you use COUNT() on NULLs?"))_
7. What is the difference between the NVL and NVL2 functions? _(Source: GS Q51 ("What is the difference between the NVL and NVL2 functions?"))_
8. What will the query SELECT CASE WHEN NULL = NULL THEN 'YES' ELSE 'NO' END; return? _(Source: G9S MCQ 29)_
   (a) 'YES'
   (b) 'NO'
   (c) NULL
   (d) An error
9. How can you insert NULL values in a column while inserting the data? _(Source: ES Q85 ("How can you insert NULL values in a column while inserting the data?"))_
10. Can a primary key contain NULL? Can a unique key? _(Source: GD Q9 and Q42 (a primary key "cannot contain NULL values"; a unique key "can contain NULL values"))_
11. create table apartment(ownerID varchar (5), ownername varchar(25), floor numeric(4,0), primary key (ownerID)); Choose the correct option regarding the above statement. _(Source: PrepInsta "DBMS questions asked in HCL", Q1 (the page shows no answer key; the answer follows from the PRIMARY KEY rule))_
   (a) The statement is syntactically wrong
   (b) It creates a relation with three attributes ownerID, ownername, floor in which floor cannot be null.
   (c) It creates a relation with three attributes ownerID, ownername, floor in which ownerID cannot be null.
   (d) It creates a relation with three attributes ownerID, ownername, floor in which ownername must consist of at least 25 characters.

## B. Concepts

12. What are the three meanings a NULL can have?
13. What is three-valued logic in SQL?
14. Give the results of TRUE AND UNKNOWN, FALSE AND UNKNOWN, TRUE OR UNKNOWN, FALSE OR UNKNOWN and NOT UNKNOWN.
15. What is the result of an arithmetic expression that contains NULL?
16. Which aggregate functions ignore NULL values?
17. What do SUM, AVG, MAX and COUNT(column) return when a column has no non-NULL values at all?
18. Where do NULLs appear when you sort with ORDER BY?
19. Do DISTINCT and GROUP BY treat two NULLs as equal?
20. Why can NOT IN return no rows when its list contains a NULL?
21. How does a CHECK constraint treat NULL?

## C. SQL and scenarios

22. Write a query to list the students who have no department.
23. How many employees have no recorded salary? Write the query.
24. SELECT COUNT(*) FROM Student WHERE dept_id <> 10; returns 5. There are 10 students and 4 are in department 10. Explain, and fix the query so it also counts students with no department.
25. Enrollment has 16 rows. 5 rows have grade = 'A' and 10 rows have grade <> 'A'. Where is the 16th row?
26. What does SELECT COUNT(*), COUNT(grade) FROM Enrollment; return?
27. AVG(salary) on Employee gives 76666.67, but SUM(salary) / COUNT(*) gives 69000. Which one is right?
28. Sort employees by salary, with unknown salaries at the end.
29. Find the employees who manage nobody. Why does WHERE emp_id NOT IN (SELECT manager_id FROM Employee) return no rows?
30. Show the enrollments of student 104, printing "Pending" where the grade is missing.
31. A food-delivery app stores a customer rating for each order. Should an order that was never rated store 0 or NULL?

## D. Differences

32. NULL vs 0 vs empty string.
33. = NULL vs IS NULL.
34. COUNT(*) vs COUNT(column) vs COUNT(DISTINCT column).
35. COALESCE vs NVL vs IFNULL vs ISNULL.
36. NOT IN vs NOT EXISTS when NULLs are present.
37. An empty subquery vs a subquery that contains a NULL: what does x > ALL (…) give?

## E. PYQs and MCQ practice

38. A table T1 in a relational database has the following rows and columns: (Roll no., Marks) = (1, 10), (2, 20), (3, 30), (4, NULL). The following sequence of SQL statements was successfully executed on table T1: Update T1 set marks = marks + 5; Select avg(marks) from T1; What is the output of the select statement? _(Source: GATE IT 2004 Q76 (GATE Overflow, gateoverflow.in/3720))_
   (a) 18.75
   (b) 20
   (c) 25
   (d) Null
39. In SQL, relations can contain null values, and comparisons with null values are treated as unknown. Suppose all comparisons with a null value are treated as false. Which of the following pairs is not equivalent? _(Source: GATE CSE 2000 Q2.26 (GATE Overflow, gateoverflow.in/673))_
   (a) x = 5 and not (not (x = 5))
   (b) x = 5 and x > 4 and x < 6, where x is an integer
   (c) x ≠ 5 and not (x = 5)
   (d) None of the above
40. In a relational database model, NULL values can be used for all but which one of the following? _(Source: UGC NET CSE July 2016, Paper 2 Q18 (GATE Overflow, gateoverflow.in/63125; accepted answer A, one commenter questioned the wording))_
   (a) To allow duplicate tuples in the table by filling the primary key column(s) with NULL
   (b) To avoid confusion with actual legitimate data values like 0 (zero) for integer columns and '' (the empty string) for string columns
   (c) To leave columns in a tuple marked as "unknown" when the actual value is unknown
   (d) To fill a column in a tuple when that column does not really "exist" for that particular tuple
41. In a relational database, which term represents a missing, unknown, or unavailable attribute value? _(Source: IBPS SO IT Officer Mains, 2023 cycle (held 28 Jan 2024) Q47, memory-based (Adda247))_
   (a) Empty table
   (b) Derived value
   (c) Null value
   (d) Default value
   (e) Zero value
42. Student(Roll_no, Name, Dept_id) has Roll_no as primary key; Department(Dept_id, Dept_name) has Dept_id as primary key, with departments 1, 2 and 3. Student.Dept_id is a foreign key to Department, and some students are in department 1. Statement (i): update Student set Dept_id = Null where Roll_no = 1. Statement (ii): update Department set Dept_id = Null where Dept_id = 1. Then: _(Source: GATE CSE 2004, 2 marks (examside.com, which shows the question number as 33 in one place and 38 in another; we could not open the GATE Overflow page, so check the number there))_
   (a) Both (i) and (ii) will fail
   (b) (i) will fail but (ii) will succeed
   (c) (i) will succeed but (ii) will fail
   (d) Both (i) and (ii) will succeed
43. top_scorer(player, country, goals) has 13 rows: Klose Germany 16, Ronaldo Brazil 15, G Muller Germany 14, Fontaine France 13, Pele Brazil 12, Klinsmann Germany 11, Kocsis Hungary 11, and six players with 10 goals each: Batistuta (Argentina), Cubillas (Peru), Lato (Poland), Lineker (England), T Muller (Germany), Rahn (Germany). How many tuples does this return? SELECT ta.player FROM top_scorer AS ta WHERE ta.goals > ALL (SELECT tb.goals FROM top_scorer AS tb WHERE tb.country = 'Spain') AND ta.goals > ANY (SELECT tc.goals FROM top_scorer AS tc WHERE tc.country = 'Germany'); _(Source: GATE CSE 2017 Set 2 Q46, numerical (GATE Overflow, gateoverflow.in/118391))_
44. Which aggregate function in SQL displays the number of values in the specified column ignoring the NULL values? _(Source: Bihar STET (Computer Science) Paper-II, 3 Nov 2025, Shift 2 (Testbook))_
   (a) len ( )
   (b) count ( )
   (c) number ( )
   (d) num ( )
45. TRUE AND UNKNOWN evaluates to:
   (a) TRUE
   (b) FALSE
   (c) UNKNOWN
   (d) An error
46. FALSE AND UNKNOWN evaluates to:
   (a) TRUE
   (b) FALSE
   (c) UNKNOWN
   (d) An error
47. NOT UNKNOWN evaluates to:
   (a) TRUE
   (b) FALSE
   (c) UNKNOWN
   (d) NULL is removed
48. Which condition finds the rows where commission is missing?
   (a) commission = NULL
   (b) commission = 0
   (c) commission = ''
   (d) commission IS NULL
49. SELECT 10 + NULL; returns:
   (a) 10
   (b) 0
   (c) NULL
   (d) An error
50. In the sample Employee table (10 rows, one NULL salary), what is COUNT(*) − COUNT(salary)?
   (a) 0
   (b) 1
   (c) 9
   (d) 10
51. A column holds 12, 19, 12, 13, 14, NULL, NULL. What do COUNT(col), SUM(col) and AVG(col) return?
   (a) 7, 70, 10
   (b) 5, 70, 14
   (c) 5, 70, 10
   (d) 7, 70, 14
52. With PostgreSQL defaults, ORDER BY salary (ascending) puts NULL salaries:
   (a) First
   (b) Last
   (c) In random places
   (d) Nowhere: it removes them
53. Which function exists only in Oracle among these?
   (a) COALESCE
   (b) NVL
   (c) IFNULL
   (d) COUNT
54. COALESCE(NULL, NULL, 'third', 'fourth') returns:
   (a) NULL
   (b) 'third'
   (c) 'fourth'
   (d) An error
55. For x = 3, the condition x NOT IN (1, 2, NULL) is:
   (a) TRUE
   (b) FALSE
   (c) UNKNOWN
   (d) An error

## F. True or false: common misconceptions

56. NULL = NULL is TRUE.
   (True / False)
57. A NULL salary means the salary is zero.
   (True / False)
58. Every database treats an empty string the same as NULL.
   (True / False)
59. COUNT(*) skips rows that contain a NULL.
   (True / False)
60. AVG(salary) divides the total by the number of rows in the table.
   (True / False)
61. WHERE keeps the rows whose condition is UNKNOWN.
   (True / False)
62. NOT IN with a NULL in the list can return no rows at all.
   (True / False)
63. dept_id IN (10, NULL) still finds the students whose dept_id is 10.
   (True / False)
64. COALESCE can take more than two arguments.
   (True / False)
65. NVL works in every database, including SQLite.
   (True / False)
66. A CHECK constraint rejects a row whose check evaluates to UNKNOWN.
   (True / False)

