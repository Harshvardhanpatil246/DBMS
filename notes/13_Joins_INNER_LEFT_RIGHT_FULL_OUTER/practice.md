# Lesson 13 Practice: Joins: INNER, LEFT, RIGHT, FULL OUTER

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/joins), which opens the model answer after you write yours.

## A. Most asked: say these out loud

1. What is a join in SQL? _(Source: GD Q23 ("What is a join in SQL? Name and explain different types of joins."), DCS Q7, TS Q35, G9S Q9; per R2 also TD 39, ED-SQL 9, G9D 29, GV 9, UN 7, ST 26, PI 26, ES 45, IQ Adv 6)_
2. What are the types of joins? Explain each. _(Source: Cognizant GenC technical interview Q16 ("What are the types of joins?", PrepInsta); TCS Digital off-campus experience, Technical Round item 10 ("SQL joins", GeeksforGeeks); GD Q23, GS Q8, DCS Q18, TS Q36, G9S Q10)_
3. What is the difference between INNER JOIN and OUTER JOIN? _(Source: GD Q34 ("What is the difference between INNER JOIN and OUTER JOIN?"); GS Q8)_
4. Explain the difference between INNER JOIN and LEFT JOIN with an example. _(Source: FR Q2 ("Explain the difference between INNER JOIN and LEFT JOIN with examples."); GS Q8; DCS Q18)_
5. What is an INNER JOIN? _(Source: TS Q37 ("What is INNER JOIN in SQL?"); GD Q23)_
6. What is a LEFT JOIN? _(Source: TS Q39 ("What is Left Join in SQL?"); GQ Task 20)_
7. What is a RIGHT JOIN? _(Source: TS Q38 ("What is the Right JOIN in SQL?"); GS Q8 ("the mirror image"))_
8. What is a FULL OUTER JOIN? _(Source: TS Q40 ("What is Full Join in SQL?"); GS Q8; DCS Q18)_
9. Write a query to find the records in one table that have no matching record in another table. _(Source: FR Q43 ("Write a SQL query to find records that exist in one table but not in another."); GS Q18 ("Explain anti-joins."); GQ Task 27 (NOT IN version); DCS Q66 (answer: "an anti-join"))_
10. What is the difference between LEFT JOIN and LEFT OUTER JOIN? _(Source: DCS Q52 ("What is the difference between LEFT JOIN and LEFT OUTER JOIN?"))_
11. List all students with their department name, including students who have no department. _(Source: GQ Task 20 ("List all students and their scholarship amounts if they have received any."))_
12. Show each student's roll number and name together with the name and building of their department. _(Source: GQ Task 17 ("Display the details of students who have received scholarships, including their names, scholarship amounts and scholarship dates."))_
13. Find the students who have not taken CS201. Where must the course test go, and why? _(Source: FR Q68 ("Write a SQL query to find customers who haven't placed orders in the last 6 months."; its answer puts the date test in ON))_
14. What is the difference between CROSS JOIN and INNER JOIN? _(Source: GS Q21 ("What is the difference between CROSS JOIN and INNER JOIN?"))_

## B. Concepts

15. Why do we need joins? Why not keep everything in one big table?
16. On which columns do you usually join two tables?
17. Does a NULL in the join column of one table match a NULL in the other table?
18. What does a plain JOIN mean? Are the words INNER and OUTER needed?
19. In a LEFT JOIN, which table is the "left" table?
20. Can a LEFT JOIN return more rows than the left table has?
21. Does the order of the tables matter in a join?
22. Must a join condition use the = operator?
23. How many join conditions do you need to join n tables?
24. Does it matter whether a condition is written in ON or in WHERE?

## C. SQL and scenarios

25. List every course with its instructor's name, including courses that have no instructor.
26. Which courses has nobody enrolled in?
27. Show the student name, course title and grade for every enrollment.
28. Count the courses each student has taken, showing 0 for students with none. Why does COUNT(*) give the wrong answer here?
29. Show how many students each department has, including a department with no students (add Chemical, 50, first).
30. Show the average CGPA of each department by its name, not its number.
31. List the names of students who got grade A in at least one course taught by Dr. Suresh Menon.
32. List every student with their CS201 grade, and NULL for those who did not take CS201.
33. Fix this query: SELECT name, dept_name FROM Student JOIN Department ON dept_id = dept_id;
34. This query was meant to return 16 rows but returns 128. Why? SELECT s.name, c.title FROM Student s JOIN Enrollment e ON s.roll_no = e.roll_no, Course c;
35. Write a FULL OUTER JOIN of Student and Department that would also work in MySQL.
36. T1(id) has 1, 1, 2, NULL and T2(id) has 1, 1, 1, 3, NULL. How many rows do INNER, LEFT, RIGHT and FULL OUTER JOIN ON T1.id = T2.id return?

## D. Differences

37. What is the difference between LEFT JOIN and RIGHT JOIN?
38. What is the difference between LEFT JOIN and FULL OUTER JOIN?
39. What is the difference between a JOIN and a UNION?
40. What is the difference between putting a condition in ON and in WHERE in a LEFT JOIN?
41. What is the difference between FROM A JOIN B ON ... and FROM A, B WHERE ...?
42. LEFT JOIN ... IS NULL, NOT EXISTS and NOT IN: which should you use to find rows with no match?

## E. Past exam questions (GATE, UGC NET, ISRO, NIELIT, KVS, IBPS) and MCQs

43. Book(isbn, bname) and Stock(isbn, copies). Query 1: SELECT B.isbn, S.copies FROM Book B INNER JOIN Stock S ON B.isbn = S.isbn; Query 2: the same with LEFT OUTER JOIN; Query 3: with RIGHT OUTER JOIN; Query 4: with FULL OUTER JOIN. Which query is certain to have an output that is a superset of the outputs of the other three? _(Source: GATE CSE 2018 Q12 (GATE Overflow, gateoverflow.in/204086))_
   (a) Query 1
   (b) Query 2
   (c) Query 3
   (d) Query 4
44. R1(A, B) has the tuples (1, 5), (3, 7) and R2(A, C) has (1, 7), (4, 9). R(A, B, C) is the full natural outer join of R1 and R2. Tuples: a = (1, 5, null), b = (1, null, 7), c = (3, null, 9), d = (4, 7, null), e = (1, 5, 7), f = (3, 7, null), g = (4, null, 9). Which statement is correct? _(Source: GATE CSE 2015 Set 2 Q32 (GATE Overflow, gateoverflow.in/8151; also examside))_
   (a) R contains a, b, e, f, g but not c, d
   (b) R contains all of a, b, c, d, e, f, g
   (c) R contains e, f, g but not a, b
   (d) R contains e but not f, g
45. r(A, B) and s(B, C), where s.B is a primary key and r.B is a foreign key referencing s.B. Q: r ⋈ (σ B<5 (s)). LOJ is the natural left outer join; r and s have no null values. Which is NOT equivalent to Q? _(Source: GATE CSE 2018 Q41 (GATE Overflow, gateoverflow.in/204115; also examside))_
   (a) σ B<5 (r ⋈ s)
   (b) σ B<5 (r LOJ s)
   (c) r LOJ (σ B<5 (s))
   (d) σ B<5 (r) LOJ s
46. R(A, B) has (1, 2), (1, 3), (3, 4) and S(B, C) has (2, 5), (4, 6), (7, 8). SQ1: Select * From R Full Join S On R.B = S.B; SQ2: Select * From R Inner Join S On R.B = S.B; The numbers of tuples in the results of SQ1 and SQ2 are: _(Source: UGC NET CS December 2015, Paper 3, Q60 (GATE Overflow, gateoverflow.in/62728))_
   (a) 2 and 6 respectively
   (b) 6 and 2 respectively
   (c) 2 and 4 respectively
   (d) 4 and 2 respectively
47. In RDBMS, which type of Join returns all rows that satisfy the join condition? _(Source: UGC NET CS July 2018, Paper 2, Q61 (GATE Overflow, gateoverflow.in/225825))_
   (a) Inner Join
   (b) Outer Join
   (c) Semi Join
   (d) Anti Join
48. X(S, Si, C) has (J, 1, M), (B, 2, N), (R, 3, H), (T, 4, G) and Y(S, P, D) has (J, S1, CA), (B, P1, AB), (R, D1, DC), (A, H1, MD). What is the result of joining X and Y on X.S = Y.S? (The join symbol is garbled on the page; a commenter says it must be a right outer join.) _(Source: UGC NET CS December 2023, Paper 2, Q97 (GATE Overflow, gateoverflow.in/485187))_
   (a) The three matches (J, B, R) + (T, 4, G, Null, Null)
   (b) The three matches + (A, NULL, NULL, H1, MD)
   (c) The three matches + (T, 4, G, Null, MD) and (A, Null, Null, H1, Null)
   (d) None of these
49. Students(rollno, name, address) and Enroll(rollno, courseno, coursename); the primary keys are underlined (rollno for Students). Students has 120 tuples and Enroll has 8. What are the maximum and minimum numbers of tuples in (Student * Enroll), where * is natural join? _(Source: GATE CSE 2004 Q14 (GATE Overflow, gateoverflow.in/1011))_
   (a) 8, 8
   (b) 120, 8
   (c) 960, 8
   (d) 960, 120
50. Relations r1(P, Q, R) and r2(R, S, T) have primary keys P and R respectively. r1 has 2000 tuples and r2 has 2500 tuples. The maximum size of the join r1 ⋈ r2 is: _(Source: GATE IT 2006 Q14 (GATE Overflow, gateoverflow.in/3553))_
   (a) 2000
   (b) 2500
   (c) 4500
   (d) 5000
51. Consider the join of a relation R with relation S. If R has m tuples and S has n tuples, then the maximum size of join is _(Source: NIELIT Scientist B (IT), July 2017, Section B, Q56 (GATE Overflow, gateoverflow.in/336379))_
   (a) mn
   (b) m + n
   (c) (m + n)/2
   (d) 2(m + n)
52. In SQL the statement select * from R, S is equivalent to _(Source: ISRO CSE 2023 Q27 (GATE Overflow, gateoverflow.in/435369))_
   (a) Select * from R natural join S
   (b) Select * from R cross join S
   (c) Select * from R outer join S
   (d) Select * from R inner join S
53. Student has 5 rows (Amit, Priya, Vinit, Rohan, Smita) and Performance has 6 rows, 5 of them with Marks > 84. How many rows does SELECT S.Student_name, SUM(P.Marks) FROM Student S, Performance P WHERE P.Marks > 84 GROUP BY S.Student_name; return? _(Source: GATE CSE 2019 Q51 (GATE Overflow, gateoverflow.in/302797))_
54. ______ operation preserves those tuples that would be lost in ____ _(Source: KVS PGT Computer Science 2018 (Testbook))_
   (a) Natural join, outer join
   (b) Outer join, natural join
   (c) Left outer join, right outer join
   (d) Left outer join, natural join
55. Students(Roll_number, Name, Date_of_birth), Courses(Course_number, Course_name, Instructor), Grades(Roll_number, Course_number, Grade). SELECT DISTINCT Name FROM Students, Courses, Grades WHERE Students.Roll_number = Grades.Roll_number AND Courses.Instructor = Sriram AND Courses.Course_number = Grades.Course_number AND Grades.Grade = A. Which set is computed? _(Source: ISRO CSE 2018 Q42 (GATE Overflow, gateoverflow.in/213546; see R3))_
   (a) Names of Students who have got an A grade in all courses taught by Sriram
   (b) Names of Students who have got an A grade in all courses
   (c) Names of Students who have got an A grade in at least one of the courses taught by Sriram
   (d) None of the above
56. A(Id, Name, Age) = (12, Arun, 60), (15, Shreya, 24), (99, Rohit, 11). B(Id, Name, Age) = (15, Shreya, 24), (25, Hari, 40), (98, Rohit, 20), (99, Rohit, 11). C(Id, Phone, Area) = (10, 2200, 02), (99, 2100, 01). How many tuples does (A ∪ B) ⋈ C with the condition A.Id > 40 ∨ C.Id < 15 contain? (The schema of A ∪ B is the same as that of A.) _(Source: GATE CSE 2012 Q50 (GATE Overflow, gateoverflow.in/2180))_
   (a) 7
   (b) 4
   (c) 5
   (d) 9
57. Which type of SQL JOIN automatically matches rows from two tables using columns that have the same name in both tables? _(Source: IBPS SO IT Officer Mains, 2024 cycle (held 14 Dec 2024), Q44 (Adda247, memory-based; see R3))_
   (a) Inner Join
   (b) Cross Join
   (c) Self Join
   (d) Natural Join
   (e) Left Join
58. T1(id) has 1, 1, 2, NULL and T2(id) has 1, 1, 1, 3, NULL. How many rows does T1 INNER JOIN T2 ON T1.id = T2.id return?
   (a) 2
   (b) 4
   (c) 6
   (d) 9
59. Student has 10 rows. What is the smallest number of rows that Student LEFT JOIN Department (any ON condition) can return?
   (a) 0
   (b) 4
   (c) 9
   (d) 10
60. Which query lists the students who have no enrollment?
   (a) SELECT s.name FROM Student s JOIN Enrollment e ON s.roll_no = e.roll_no WHERE e.roll_no IS NULL;
   (b) SELECT s.name FROM Student s LEFT JOIN Enrollment e ON s.roll_no = e.roll_no WHERE e.roll_no IS NULL;
   (c) SELECT s.name FROM Student s LEFT JOIN Enrollment e ON s.roll_no = e.roll_no WHERE e.roll_no = NULL;
   (d) SELECT s.name FROM Student s LEFT JOIN Enrollment e ON s.roll_no = e.roll_no AND e.roll_no IS NULL;

## F. True or false: common misconceptions

61. An INNER JOIN returns all rows from both tables.
   (True / False)
62. LEFT JOIN and LEFT OUTER JOIN give the same result.
   (True / False)
63. A LEFT JOIN never returns more rows than the left table has.
   (True / False)
64. A NULL in the join column of one table matches a NULL in the other table.
   (True / False)
65. A FULL OUTER JOIN returns only the rows that have a match in at least one of the tables.
   (True / False)
66. In an INNER JOIN, moving a condition from ON to WHERE changes the result.
   (True / False)
67. In a LEFT JOIN, a test on a right-table column written in WHERE can remove the rows that had no match.
   (True / False)
68. MySQL 8.4 supports FULL OUTER JOIN.
   (True / False)
69. A join condition must use the = operator.
   (True / False)
70. SELECT * FROM Student, Course; with no WHERE returns 10 × 8 = 80 rows.
   (True / False)

