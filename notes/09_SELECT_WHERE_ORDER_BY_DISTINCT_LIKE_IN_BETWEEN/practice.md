# Lesson 9 Practice: SELECT, WHERE, ORDER BY, DISTINCT, LIKE, IN, BETWEEN

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/select-where), which opens the model answer after you write yours.

## A. Most asked: say these out loud

1. How do you perform pattern matching in SQL? _(Source: GS Q14; ED-SQL Q7; ST Q25; G9S Q50; DCS Q57; ES Q100; IQ Advanced ("Explain the concept of pattern matching."))_
2. Write a query to find the students whose names start with 'A'. Change it to names ending with 'a'. _(Source: TS Q46 ("How to write an SQL query to find students' names starting with 'A'?"); ES Q81; DCS Q85; GQ Q11–12 (names ending with 'a'))_
3. How do you select unique records from a table? _(Source: G9S Q48 ("How to select unique records from a table?"); ES Q71 + Q101; IQ Advanced; GQ Q2; DCS Q36; FR Q25; TS Q57)_
4. How do you fetch alternate (even or odd) records from a table? _(Source: G9S Q47 ("How to fetch alternate records from a table?"); ES Q99; ED-QRY Q2; ST Q24; DCS Q81; GQ Q18–19)_
5. What is the default ordering of data with ORDER BY? How can it be changed? _(Source: TS Q58 and ES Q70 ("What is the default ordering of data using the ORDER BY clause? How could it be changed?"); DCS Q55; GS Q41)_
6. What is the difference between the IN and BETWEEN operators? _(Source: TS Q44 ("What is the difference between IN and BETWEEN operators?"); ES Q86; IQ Basic ("How does a BETWEEN operator differ from an IN operator?"))_
7. What is a clause in SQL? Name the common clauses used with SELECT. _(Source: ES Q7 + Q90; ED-SQL Q5; ST Q23; G9S Q39; DCS Q27–28; IS Q7; IQ Basic + Common Q4; IBM technical interview Q4 ("What do you mean by CLAUSE in SQL?", PrepInsta))_
8. What is an alias in SQL? _(Source: ES Q97 and G9S Q42 ("What is an ALIAS command?"); DCS Q9; IQ Advanced)_
9. Can you sort a column using a column alias? _(Source: TS Q32 ("Is it possible to sort a column using a column alias?"); IQ Advanced ("Can we sort a column using a column alias?"))_
10. In which order does the database execute the clauses of a SELECT query? _(Source: DCS Q61 ("In which order does the interpreter execute the common statements in the SELECT query?"); DCS Q60 (typical written order))_
11. Write a query to fetch all records of a table, and one to fetch only two of its columns. _(Source: GV Q10 ("Write a query to fetch all customers from a table named customers."); IS Q2 (two field names); IQ Basic ("How would you select all the records from a table?"); FR Q5)_
12. Write a query to retrieve the top 3 highest-paid employees. _(Source: FR Q15 ("Write a SQL query to retrieve the top 3 highest-paid employees from a table named Employees."); GQ Q21 + Q43)_
13. Write a query to get the last record of a table, and the first. _(Source: ES Q117 ("Write a query to get the last record from a table."); GQ Q31–33; DCS Q86)_
14. What are the different types of operators in SQL? _(Source: GS Q30; TS Q23; ES Q75; DCS Q25–26; IQ Basic ("List the different types of operators used in SQL along with their functions."))_

## B. Concepts

15. What does `SELECT *` mean?
16. Does a SELECT query change the data in the table?
17. Why is 'Pune' written in quotes but 8 is not?
18. In which order are NOT, AND and OR applied? How do you change the order?
19. What do % and _ match in a LIKE pattern?
20. Is BETWEEN inclusive of its end values?
21. Is LIKE case-sensitive?
22. Does DISTINCT apply to the first column only, or to the whole row?
23. Why should LIMIT (or TOP) be used together with ORDER BY?
24. What is OFFSET used for? Show page 2 (3 per page) of students sorted by name.

## C. SQL tasks and scenarios

25. Find the students from Pune or Kochi whose CGPA is above 8.
26. A colleague writes `WHERE city = 'Pune' OR 'Kochi'` to find students from Pune or Kochi. What is wrong?
27. `SELECT name FROM Employee WHERE dept = 'Sales' OR dept = 'HR' AND salary > 55000;` How many rows come back, and what did the writer probably want?
28. Find the students whose name has i as the second letter.
29. List the courses whose course_id starts with 'CS'.
30. Find the instructors earning from 90,000 to 1,10,000, both included.
31. List the employees who do not work in IT or HR.
32. List the different buildings that departments are in.
33. List the 4-credit courses in alphabetical order of title.
34. `SELECT name, cgpa AS score FROM Student WHERE score > 9;` fails in MySQL. Why, and how do you fix it?

## D. Differences

35. LIKE vs = : what is the difference?
36. AND vs OR: with the sample data, compare `dept_id = 10 AND cgpa > 8` with `dept_id = 10 OR cgpa > 8`.
37. LIMIT vs TOP vs FETCH FIRST.
38. Written order vs logical order of a SELECT.
39. DISTINCT (in a query) vs UNIQUE (constraint): what is the difference?

## E. PYQs and MCQs (govt exams, GATE, company tests)

40. Table Student(rollNum, name, gender, marks), primary key rollNum, has the rows (1, Naman, M, 62), (2, Aliya, F, 70), (3, Aliya, F, 80), (4, James, M, 82), (5, Swati, F, 65). How many rows does `SELECT * FROM Student WHERE gender = 'F' AND marks > 65;` return? _(Source: GATE CSE 2023 Q51, 2 marks, numerical (GATE Overflow, gateoverflow.in/399260))_
41. A relation r(A, B) has 1200 tuples. A has integer values from 6 to 20 and B from 1 to 20; A and B are independently distributed. Estimate the number of tuples in the output of σ(A > 10) ∨ (B = 18) (r), that is, `SELECT * FROM r WHERE A > 10 OR B = 18`. _(Source: GATE CSE 2021 Set 1 Q23, 1 mark, numerical (GATE Overflow, gateoverflow.in/357428): "Official Answer: 205 OR 820")_
42. Which SQL operator is used to filter rows by checking whether a value matches any value in a specified list? _(Source: IBPS SO IT Officer Mains 2023 cycle (held 28 Jan 2024), Q24 (Adda247, memory-based))_
   (a) BETWEEN
   (b) IN
   (c) LIKE
   (d) EXISTS
   (e) DISTINCT
43. Which of the following SQL queries correctly selects records where the First_Name contains a specific pattern, the Last_Name also matches a pattern using LIKE, and the City does not match a given pattern using NOT LIKE? _(Source: IBPS SO IT Officer Mains 2024 cycle (held 14 Dec 2024), Q25 (Adda247, memory-based))_
   (a) SELECT * FROM Employee WHERE First_Name LIKE '%A%' AND Last_Name LIKE '%K%' AND City NOT LIKE '%Delhi%';
   (b) SELECT * FROM Employee WHERE First_Name = '%A%' AND Last_Name = '%K%' AND City != '%Delhi%';
   (c) SELECT * FROM Employee WHERE First_Name IN '%A%' AND Last_Name IN '%K%' AND City NOT IN '%Delhi%';
   (d) SELECT * FROM Employee WHERE First_Name LIKE '%A%' OR Last_Name LIKE '%K%' OR City NOT LIKE '%Delhi%';
   (e) SELECT * FROM Employee WHERE First_Name NOT LIKE '%A%' AND Last_Name LIKE '%K%' AND City LIKE '%Delhi%';
44. In MySQL, which query correctly returns the salary appearing in the nth row after sorting all salaries in descending order from the Employees table? _(Source: IBPS SO IT Officer Mains 2024 cycle (held 14 Dec 2024), Q51 (Adda247, memory-based))_
   (a) SELECT SALARY FROM Employees ORDER BY SALARY DESC LIMIT n, 1;
   (b) SELECT SALARY FROM Employees ORDER BY SALARY ASC LIMIT n-1, 1;
   (c) SELECT SALARY FROM Employees ORDER BY SALARY DESC LIMIT 1, n-1;
   (d) SELECT SALARY FROM Employees ORDER BY SALARY DESC LIMIT n-1, 1;
   (e) SELECT MAX(SALARY) FROM Employees WHERE SALARY < n;
45. PROJECTWORK(EMPID, PROJNO, PROJECTLOC) has primary key (EMPID, PROJNO). Which query retrieves the distinct employee IDs of all employees working on project numbers 20, 30 and 40? _(Source: UGC NET Computer Science 2020 Paper 2, official paper (Testbook copy); GATE Overflow lists it as UGC NET CSE October 2020 Part 2 Q96 (seen in a search snippet only))_
   (a) SELECT EMPID FROM PROJECTWORK WHERE PROJNO=(20, 30, 40);
   (b) SELECT EMPID FROM PROJECTWOREK WHERE PROJNO IN (20, 30, 40);
   (c) SELECT DISTINCT EMPID FROM PROJECTWORK WHERE PROJNO IN (20, 30, 40);
   (d) SELECT DISTINCT EMPID FROM PROJECTWORK WHERE PROJNO=20, 30, 40;
46. What SQL term should I choose to retrieve the unique values? _(Source: Tech Mahindra online test (computer science section), sample Q10 (PrepInsta))_
   (a) DISTINCTIVE
   (b) UNIQUE
   (c) DISTINCT
   (d) DIFFERENT
47. The ______ clause is used to list the attributes desired in the result of a query. _(Source: HCL DBMS questions, Q3 (PrepInsta; the page shows no answer key, the wording matches the Silberschatz slide "The select clause lists the attributes desired in the result of a query"))_
   (a) select
   (b) from
   (c) where
   (d) create
48. What happens when the query `SELECT TOP (100) FROM customers;` is run against a MySQL database? _(Source: Guru99 SQL interview questions, end-of-page quiz item 35)_
   (a) It generates an error
   (b) It returns 100 records sorted in descending order
   (c) It returns 100 records sorted in ascending order
   (d) It returns all the records in the table
49. The members table has an id column. What will `SELECT * FROM members ORDER BY id LIMIT 1, 2;` return? _(Source: Guru99 SQL interview questions, end-of-page quiz item 36)_
   (a) An error
   (b) Records 1 and 2
   (c) Records 2 and 3
   (d) Every record in the table
50. Which statement about wildcards in MySQL is true? _(Source: Guru99 SQL interview questions, end-of-page quiz item 24)_
   (a) MySQL does not support them
   (b) They are used for pattern matching
   (c) They use characters such as # to match patterns
   (d) The % character matches exactly one character
51. In a LIKE pattern, which character matches exactly one character?
   (a) %
   (b) _
   (c) *
   (d) #
52. On the sample Student table, how many rows does `WHERE city IN ('Pune', 'Delhi', 'Kochi')` return?
   (a) 3
   (b) 4
   (c) 5
   (d) 6
53. On the sample Student table, how many rows does `WHERE city = 'Pune' OR city = 'Kochi' AND cgpa > 9` return?
   (a) 1
   (b) 2
   (c) 3
   (d) 4
54. How many rows does `SELECT DISTINCT dept FROM Employee` return on the sample data (10 employees)?
   (a) 4
   (b) 5
   (c) 8
   (d) 10
55. How many sample students satisfy `cgpa NOT BETWEEN 7 AND 8`?
   (a) 4
   (b) 5
   (c) 6
   (d) 7
56. Which clause of a SELECT is processed first (logically)?
   (a) SELECT
   (b) WHERE
   (c) FROM
   (d) ORDER BY
57. In MySQL, `SELECT roll_no FROM Student ORDER BY roll_no LIMIT 2, 3;` returns:
   (a) the 2nd and 3rd rows
   (b) the 3rd, 4th and 5th rows
   (c) the 2nd to 5th rows
   (d) the 4th, 5th and 6th rows
58. Which is the SQL Server way to get the first 5 rows of a sorted result?
   (a) SELECT … LIMIT 5
   (b) SELECT TOP (5) … ORDER BY …
   (c) SELECT … WHERE ROWNUM 5
   (d) SELECT FIRST 5 …

## F. True or false: common misconceptions

59. BETWEEN 7 AND 8 leaves out the values 7 and 8.
   (True / False)
60. ORDER BY sorts in descending order unless you write ASC.
   (True / False)
61. The WHERE clause is mandatory in a SELECT statement. _(Source: Guru99 SQL interview questions, end-of-page quiz item 13 ("Is the WHERE clause mandatory in a SELECT statement?"))_
   (True / False)
62. ASC and DESC can be used in the same ORDER BY. _(Source: Guru99 SQL interview questions, end-of-page quiz item 22 ("Can the ASC and DESC keywords be used in the same statement?"))_
   (True / False)
63. LIKE is case-sensitive in every database.
   (True / False)
64. AND is applied before OR when both appear without brackets.
   (True / False)
65. A column alias defined in SELECT can be used in ORDER BY.
   (True / False)
66. Without ORDER BY, LIMIT 3 always returns the first three rows you inserted.
   (True / False)
67. `WHERE dept_id = NULL` finds the students who have no department.
   (True / False)

