# Lesson 7 Practice: Foreign Keys and Integrity Constraints

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/integrity-constraints), which opens the model answer after you write yours.

## A. Most asked: say these out loud

1. What is a foreign key? Explain with an example. _(Source: TCS NQT technical/managerial round Q21 ("What is a foreign key in SQL?", PrepInsta); HCL technical Q4 ("What is a foreign key?", PrepInsta); GD Q10 ("What is a foreign key? Explain with an example."), GS Q22, G9D Q16, DCS Q21, FR Q4; per R2 also GV Q6, ST Q7, PI Q35, G9S Q8, TS Q11, ES Q51, IS Q6, IQ Basic)_
2. Explain the difference between a primary key and a foreign key. _(Source: Wipro NTH technical Q19 ("Explain the difference between primary key and foreign key.", PrepInsta); FR Q4 ("What are primary keys and foreign keys? Provide examples."))_
3. What are the different types of constraints in SQL? Give examples. _(Source: GD Q17 ("What are constraints in DBMS?") + Q18 ("What are the different types of constraints in DBMS? Give examples."), GS Q37, DCS Q17, IQ Common Q5, FR Q34 + Q76; per R2 also GV Q18, DCD Q18, G9S Q26, TS Q45, ES Q48, IS Q4)_
4. What is a constraint, and why do we use constraints? _(Source: Capgemini technical Q10 ("What is a constraint?", PrepInsta); DCS Q16 ("What is a constraint, and why use constraints?"); IQ Basic bullet ("What is a constraint?"))_
5. What are the two integrity rules in a DBMS? _(Source: TCS Prime technical round Q16 ("What are the two integrity rules in a DBMS?", PrepInsta); TD Q35, G9D Q37, UN Q9; per R2 also ED Q30, ST Q16, PI Q18)_
6. What is referential integrity? _(Source: GD Q43 ("What is referential integrity in DBMS?"); TD Q54 + Q73 ("What is Referential Integrity?"); GS Q22 ("Explain foreign keys and how they enforce referential integrity"))_
7. Write queries to declare the primary key and foreign key for the same table. _(Source: TCS Digital interview Q21 ("Write queries to declare the primary key and foreign key for the same table.", PrepInsta))_
8. What do ON DELETE CASCADE and ON UPDATE CASCADE do? _(Source: GD Q45 ("What are the advantages of using foreign keys in DBMS?": cascading updates and deletions "if configured with ON UPDATE CASCADE or ON DELETE CASCADE"); GS Q47; UN Q27 ("What is meant by the phrase 'cascading update'?"))_
9. What is an entity integrity constraint? _(Source: UN Q18 ("What are entity integrity constraints?"); TCS Prime Q16 answer ("Entity Integrity Rule", PrepInsta))_
10. Can a table have more than one foreign key? _(Source: IQ Basic bullet ("What is a foreign key? Can we have more than one foreign key?"); Wipro NTH Q19 answer table ("A table can have several foreign keys", PrepInsta))_
11. What is the purpose of the DEFAULT constraint? _(Source: GS Q28 ("What is the purpose of the DEFAULT constraint?"))_
12. What are domain constraints? _(Source: UN Q31 ("Please describe the domain constraints."); IBPS SO 2025 cycle Q47 (section E))_

## B. Concepts

13. What are the referencing (child) and referenced (parent) tables?
14. Can a foreign key column hold NULL? When would you forbid it?
15. Can a foreign key have duplicate values?
16. Must a foreign key refer to a primary key?
17. Which operations can violate a foreign key constraint?
18. What happens by default when you delete a parent row that still has children?
19. What does ON DELETE SET NULL need in order to work?
20. Does a CHECK constraint stop NULL values?
21. What is a self-referencing (recursive) foreign key? Give an example.
22. What is a semantic (user-defined) integrity constraint?

## C. SQL and scenarios

23. On the sample DB you run: INSERT INTO Student VALUES (111, 'Test Student', 99, 'Mumbai', 8.0, 1); What happens and why?
24. You run DELETE FROM Department WHERE dept_id = 30; on the sample DB. What happens to Kabir (105) and Ishita (110), who are in department 30?
25. Enrollment.roll_no is declared ON DELETE CASCADE. You run DELETE FROM Student WHERE roll_no = 101; How many Enrollment rows are deleted?
26. You run UPDATE Department SET dept_id = 11 WHERE dept_id = 10; on the sample DB. What happens?
27. Write CREATE TABLE Enrollment so that a student's enrollments are deleted with the student, but a course cannot be deleted while students are enrolled in it.
28. Write a CREATE TABLE for a UPI wallet: user_id is the key, the phone number must be given and unique, and the balance starts at 0 and can never go negative.
29. A food-delivery app has Customer, Orders (customer_id refers to Customer) and OrderItem (order_id refers to Orders). Which ON DELETE action would you choose for each foreign key?
30. On the sample DB, what happens with: INSERT INTO Employee VALUES (11, 'Rina Das', 'IT', 70000, 99); and with: DELETE FROM Employee WHERE emp_id = 7;
31. A Person table has mother and father columns that refer to Person itself. How can you insert a new person and their parents without breaking the constraint?

## D. Differences

32. Give five differences between a primary key and a foreign key.
33. ON DELETE CASCADE vs SET NULL vs RESTRICT / NO ACTION?
34. What is the difference between RESTRICT and NO ACTION?
35. Entity integrity vs referential integrity?
36. NOT NULL vs CHECK vs DEFAULT?
37. ON DELETE vs ON UPDATE?

## E. Past exam questions (GATE, UGC NET, ISRO, NIELIT, IBPS) and MCQs

38. Table R has attributes A and C; A is the primary key and C is a foreign key referencing A with on-delete cascade. Rows (A, C): (2,4), (3,4), (4,3), (5,2), (7,2), (9,5), (6,4). Which tuples must be additionally deleted to preserve referential integrity when (2,4) is deleted? _(Source: GATE CSE 2005 Q76 (GATE Overflow, gateoverflow.in/1399))_
   (a) (3,4) and (6,4)
   (b) (5,2) and (7,2)
   (c) (5,2), (7,2) and (9,5)
   (d) (3,4), (4,3) and (6,4)
39. T1(P, Q): P is the primary key, Q references T2.R with on-delete cascade and on-update cascade. T2(R, S): R is the primary key, S references T1.P with on-delete set NULL and on-update cascade. T1 = (2,2), (3,8), (7,3), (5,8), (6,9), (8,5), (9,8); T2 = (2,2), (8,3), (3,2), (9,7), (5,7), (7,2). The record (3,8) is deleted from T1. How many additional records must be deleted from T1? _(Source: GATE CSE 2017 Set 2 Q19, numerical (GATE Overflow, gateoverflow.in/118236))_
40. Employee_id is the primary key and Manager_id is a foreign key referencing Employee_id with on-delete cascade. Rows (Employee_id, Manager_id): (20,40), (25,40), (30,35), (35,20), (40,45), (45,25). Which other tuples must be deleted when (20,40) is deleted? _(Source: UGC NET CSE June 2019 Part 2 Q39 (GATE Overflow, gateoverflow.in/316240; community answer))_
   (a) (30,35) only
   (b) (30,35) and (35,20) only
   (c) (35,20) only
   (d) (40,45) and (25,40) only
41. The same table as GATE 2005 (X primary key, Y references X with on-delete cascade; rows (2,4), (3,4), (4,3), (5,2), (7,2), (9,5), (6,4)). Which tuples must be additionally deleted when (3,4) is deleted? Options: (1) (4,3) and (6,4); (2) (2,4) and (7,2); (3) (3,2) and (9,5); (4) (3,4), (4,5) and (6,4). _(Source: NIELIT 2018 Q49 (GATE Overflow, gateoverflow.in/275515; no key shown, commenters say the official key was option 1))_
42. Let R(a, b, c) and S(d, e, f) be two relations in which d is the foreign key of S that refers to the primary key of R. Consider: I. insert into R, II. insert into S, III. delete from R, IV. delete from S. Which can cause violation of the referential integrity constraint? _(Source: GATE CSE 1997 Q6.10, also ISRO 2016 Q54 (GATE Overflow, gateoverflow.in/2266))_
   (a) Both I and IV
   (b) Both II and III
   (c) All of these
   (d) None of these
43. R(A, B) and S(E, C): A is the primary key of R and E is a foreign key of S referencing A. Which operations will NEVER violate the foreign key constraint? (A) inserting records into r, (B) deleting records from s, (C) deleting records from r, (D) inserting records into s. _(Source: GATE DA 2026 Q16, multiple-select (GATE Overflow, gateoverflow.in/523199))_
44. R1(A, B) and R2(C, D): B is a foreign key referencing C in R2, and the instances r1, r2 satisfy referential integrity. Which is ALWAYS TRUE? _(Source: GATE CSE 2012 Q43 (GATE Overflow, gateoverflow.in/2151))_
   (a) π_B(r1) − π_C(r2) = ∅
   (b) π_C(r2) − π_B(r1) = ∅
   (c) π_B(r1) = π_C(r2)
   (d) π_B(r1) − π_C(r2) ≠ ∅
45. S1: A relation scheme can have at most one foreign key. S2: A foreign key in a relation scheme R cannot be used to refer to tuples of R. Which is correct? _(Source: GATE CSE 2021 Set 2 Q6 (GATE Overflow, gateoverflow.in/357534))_
   (a) Both S1 and S2 are true
   (b) S1 is true and S2 is false
   (c) S1 is false and S2 is true
   (d) Both S1 and S2 are false
46. Match: (a) Entity integrity, (b) Domain integrity, (c) Referential integrity, (d) User-defined integrity with (i) enforces some specific business rule that do not fall into entity or domain, (ii) rows can't be deleted which are used by other records, (iii) enforces valid entries for a column, (iv) no duplicate rows in a table. _(Source: UGC NET CSE November 2017 Part 2 Q18 (GATE Overflow, gateoverflow.in/166252; community answer))_
   (a) a-iii, b-iv, c-i, d-ii
   (b) a-iv, b-iii, c-ii, d-i
   (c) a-iv, b-ii, c-iii, d-i
   (d) a-ii, b-iii, c-iv, d-i
47. EMP(eid, ename, did) has primary key eid; DEPT(did, dname) has primary key did. Identify all possible foreign key(s) based only on the two relations. _(Source: UGC NET CSE December 2022 Q15 (GATE Overflow, gateoverflow.in/404125; "Answer Given by Candidate", not official))_
   (a) eid
   (b) did
   (c) eid, did
   (d) eid, did, ename
48. ____ constraints ensure that a value that appears in one relation for a given set of attributes also appears for a certain set of attributes in another relation. _(Source: UGC NET CSE September 2013 Part 3 Q24 (GATE Overflow, gateoverflow.in/59696; community answer))_
   (a) Logical Integrity
   (b) Referential Integrity
   (c) Domain Integrity
   (d) Data Integrity
49. Referential integrity is directly related to: _(Source: UGC NET CSE December 2012 Part 3 Q70 (GATE Overflow, gateoverflow.in/57829; community answer))_
   (a) Relation key
   (b) Foreign key
   (c) Primary key
   (d) Candidate key
50. Purpose of 'Foreign Key' in a table is to ensure: _(Source: ISRO CSE 2009 Q72 (GATE Overflow, gateoverflow.in/47321))_
   (a) Null Integrity
   (b) Referential Integrity
   (c) Domain Integrity
   (d) Null and Domain Integrity
51. Assume a one-to-many relationship from table named "authors" to the table named "books". Where should the foreign key reside in an optimal design for this relationship? _(Source: ISRO CSE 2025 Q30 on GATE Overflow (gateoverflow.in/496470); Q44 in the official ISRO question paper PDF (see R3))_
   (a) In the "books" table
   (b) In the "authors" table
   (c) In both the tables
   (d) In a separate linking table
52. Domain constraints, functional dependency and referential integrity are special forms of ______. _(Source: NIELIT Scientific Assistant A, November 2020, Q97 (GATE Overflow, gateoverflow.in/351363))_
   (a) Foreign key
   (b) Primary key
   (c) Assertion
   (d) Referential constraint
53. Which of the following is a special type of integrity constraint that relates two relations and maintains consistency across the relations? _(Source: NIELIT 2021 December Scientist B, Section B Q10 (GATE Overflow, gateoverflow.in/378753))_
   (a) Entity Integrity Constraints
   (b) Referential Integrity Constraints
   (c) Domain Integrity Constraints
   (d) Domain Constraints
54. Which constraint ensures that a foreign key value in one table either matches a primary key in another table or is NULL (if allowed) in DBMS? _(Source: CIL 2026 (System) Q62 (GATE Overflow, gateoverflow.in/548737))_
   (a) Domain constraint
   (b) Key constraint
   (c) Entity integrity
   (d) Referential integrity
55. Which of the following statements is true regarding a Foreign Key in a relational database? _(Source: IBPS SO IT Officer Mains, 2023 cycle (held 28 Jan 2024), Q15, memory-based (Adda247))_
   (a) A foreign key uniquely identifies every record in a table.
   (b) A foreign key is primarily used to sort records in ascending order.
   (c) A foreign key establishes a relationship between two tables using referenced values.
   (d) A foreign key must always contain only unique values.
   (e) A foreign key cannot contain duplicate or NULL values.
56. When a foreign key constraint is enforced in a relational database, which condition must normally be satisfied while inserting a non-NULL value into the foreign key column? _(Source: IBPS SO IT Officer Mains, 2024 cycle (held 14 Dec 2024), Q36, memory-based (Adda247))_
   (a) The value can be inserted without checking the referenced table.
   (b) The value must match an existing value in the referenced primary key or unique key column.
   (c) A new primary key value is automatically generated in the parent table.
   (d) The foreign key checks only uniqueness of the inserted value.
   (e) The foreign key column must always contain NULL values.
57. In DBMS, which referential integrity action of a foreign key constraint automatically deletes related child records when the corresponding parent record is deleted? _(Source: IBPS SO IT Officer Mains, 2024 cycle (held 14 Dec 2024), Q59, memory-based (Adda247))_
   (a) Restrict
   (b) Commit
   (c) Rollback
   (d) Cascade
   (e) Savepoint
58. What is the primary purpose of domain constraints in a relational database? _(Source: IBPS SO IT Officer Mains, 2025 cycle (held 9 Nov 2025), Q47, memory-based (Adda247))_
   (a) It assigns rules about which values are allowed to be entered in a column.
   (b) It makes sure that no NULL values are allowed in any row.
   (c) It ensures that every row has a unique primary key.
   (d) It links two tables using common columns.
   (e) It automatically fills a default value when none is provided.
59. Suppose the sample Employee table declared manager_id ON DELETE CASCADE. How many OTHER rows would DELETE FROM Employee WHERE emp_id = 2; (Rahul) remove?
   (a) 0
   (b) 2
   (c) 3
   (d) 9
60. Same table, but manager_id is ON DELETE SET NULL. After DELETE FROM Employee WHERE emp_id = 2; how many rows have manager_id NULL?
   (a) 1
   (b) 3
   (c) 4
   (d) 9
61. Which constraint supplies a value for a column that is left out of an INSERT?
   (a) CHECK
   (b) NOT NULL
   (c) DEFAULT
   (d) UNIQUE

## F. True or false: common misconceptions

62. A foreign key column must contain unique values.
   (True / False)
63. A foreign key column can contain NULL.
   (True / False)
64. A table can have only one foreign key.
   (True / False)
65. A foreign key can refer to the primary key of its own table.
   (True / False)
66. Deleting a row from the child (referencing) table can break referential integrity.
   (True / False)
67. If no ON DELETE action is written, the DBMS deletes the child rows automatically.
   (True / False)
68. CHECK (cgpa BETWEEN 0 AND 10) also stops a NULL CGPA.
   (True / False)
69. If you write NULL yourself in an INSERT for a column with DEFAULT 0, the DBMS stores 0.
   (True / False)
70. A foreign key column must have the same name as the column it refers to.
   (True / False)

