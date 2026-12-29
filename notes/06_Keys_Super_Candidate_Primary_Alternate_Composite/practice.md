# Lesson 6 Practice: Keys: Super, Candidate, Primary, Alternate, Composite

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/keys), which opens the model answer after you write yours.

## A. Most asked: say these out loud

1. What is the difference between a primary key and a unique key? _(Source: Wipro technical Q2 ("What is the difference between primary key constraint and unique key constraint?"); Accenture technical Q2 ("What is the difference between a Primary Key and Unique Key in SQL?"); GD Q42, TD Q66, ED Q20, GS Q9, DCS Q58, FR Q45; per R2 also ST Q8, IDB, TS Q13, IQ Common 3)_
2. What are the different types of keys in a DBMS? _(Source: Accenture technical Q11 ("What are the different types of Keys in Database Management Systems?"); TD Q51, ED Q15, UN Q6, HK Q15, DCD Q4)_
3. What is a primary key? Explain with an example. _(Source: GD Q9 ("What is a primary key? Explain with an example."), DCS Q19; per R2 also G9D Q15, GV Q5, ST Q7, G9S Q6, TS Q10, ES Q47, IQ Basic 1, FR Q4)_
4. What is a unique key? _(Source: Capgemini technical interview Q18 ("What is a unique key?", PrepInsta); DCS Q20)_
5. What is a candidate key? _(Source: GD Q12 ("What is a candidate key in DBMS?"))_
6. What is the difference between a super key and a candidate key? _(Source: GD Q41 ("What is the difference between a superkey and a candidate key?"))_
7. What is a composite (primary) key? _(Source: GS Q6 ("What is a composite primary key?"), PI Q31 ("What is a composite key?"), DCS Q59; per R2 also IQ Adv 21, IDB)_
8. Explain the difference between a primary key and a foreign key. _(Source: Wipro NTH technical Q19 ("Explain the difference between primary key and foreign key.", PrepInsta))_

## B. Concepts

9. What is a key, and why does a table need one?
10. What is an alternate key?
11. Is every candidate key a super key? Is every super key a candidate key?
12. How many primary keys, candidate keys and unique keys can one table have?
13. Can a primary key column contain NULL? Why not?
14. Can a unique key column hold NULL values? How many?
15. What is a prime attribute? A non-prime attribute?
16. What is the difference between a natural key and a surrogate key?
17. How do you choose the primary key from several candidate keys?
18. Can you decide that a column is a key by looking at the data in the table today?
19. What does the DBMS create automatically when you declare a primary key or a unique key?
20. Can a foreign key refer to a unique key instead of a primary key?

## C. SQL and scenarios

21. Write queries to declare the primary key and a foreign key for the same table. _(Source: TCS Digital interview Q21 ("Write queries to declare the primary key and foreign key for the same table.", PrepInsta))_
22. Write a CREATE TABLE for Department with dept_id as the primary key and dept_name as an alternate key.
23. Write the CREATE TABLE for Enrollment with a composite primary key on roll_no, course_id and semester.
24. On the sample database you run: INSERT INTO Department VALUES (50, 'Civil', 'D Block', 300000); What happens and why?
25. You run: INSERT INTO Enrollment VALUES (101, 'CS201', '2026-ODD', 'B'); What happens? What about (101, 'CS201', '2027-EVEN', NULL)?
26. A bank table Account(acc_no, holder_name, pan, phone, branch): one person may hold several accounts, and joint holders may share a phone. Which columns are candidate keys?
27. A food-delivery app stores orders as Orders(customer_id, restaurant_id, placed_at, amount). What primary key would you choose?
28. A library has many copies of the same book. Is ISBN a good primary key for the Copy table?
29. Write a query that checks whether city could be a key of Student in the current data.

## D. Differences

30. Give five differences between a primary key and a unique key.
31. Candidate key vs primary key?
32. Primary key vs alternate key?
33. Super key, candidate key, primary key: say each in one line.
34. Natural key vs surrogate key: give one advantage of each.
35. Composite key vs composite attribute: are they the same?

## E. Past exam questions (GATE, UGC NET, ISRO, NIELIT, IBPS) and MCQs

36. The maximum number of superkeys for the relation schema R(E, F, G, H) with E as the key is ____. _(Source: GATE CSE 2014 Set 2 Q21 (GATE Overflow, gateoverflow.in/1978))_
37. Maximum number of superkeys for the relation schema R(X, Y, Z, W) with X as the key is: _(Source: NIELIT 2018 Q55 (GATE Overflow, gateoverflow.in/275509))_
   (a) 6
   (b) 8
   (c) 9
   (d) 12
38. Consider a relation R(A, B, C, D). If {A, B} and {A, C} are the only two candidate keys of R, then the number of superkeys of R is ____. _(Source: GATE CSE 2026 Set 1 Q55 (GATE Overflow, gateoverflow.in/523025))_
39. Consider a relation R(A, B, C, D, E) with the functional dependencies AB → C, BC → D, C → E. The number of superkeys of R is ____. (Method in Lesson 26.) _(Source: GATE CSE 2022 Q21 (GATE Overflow, gateoverflow.in/371915))_
40. An instance of STUDENTS(StudentID, StudentName, StudentEmail, StudentAge, CPI) has the rows (2345, Shankar, shankar@math, X, 9.4), (1287, Swati, swati@ee, 19, 9.5), (7853, Shankar, shankar@cse, 19, 9.4), (9876, Swati, swati@mech, 18, 9.3), (8765, Ganesh, ganesh@civil, 19, 8.7). For (StudentName, StudentAge) to be a key for this instance, the value X should NOT be equal to ____. _(Source: GATE CSE 2014 Set 2 Q22 (GATE Overflow, gateoverflow.in/1980))_
41. A student table has Registration_Num (unique for each registered student), UID (unique identity number at the national level), BankAccount_Num (a student can have multiple accounts or joint accounts; this stores the primary account number), Name and Hostel_Room. Which option is INCORRECT? _(Source: GATE CSE 2011 Q12 (GATE Overflow, gateoverflow.in/2114))_
   (a) BankAccount_Num is a candidate key
   (b) Registration_Num can be a primary key
   (c) UID is a candidate key if all students are from the same country
   (d) If S is a super key such that S ∩ UID is NULL then S ∪ UID is also a superkey
42. A prime attribute of a relation scheme R is an attribute that appears: _(Source: GATE CSE 2014 Set 3 Q22 (GATE Overflow, gateoverflow.in/2056))_
   (a) in all candidate keys of R
   (b) in some candidate key of R
   (c) in a foreign key of R
   (d) only in the primary key of R
43. An instance of a relational scheme R(A, B, C) has distinct values for attribute A. Can you conclude that A is a candidate key for R? _(Source: GATE CSE 1994 Q3.7 (GATE Overflow, gateoverflow.in/2493))_
44. Which statements about a relation R in first normal form (1NF) are TRUE? (A) R can have a multi-attribute key. (B) R cannot have a foreign key. (C) R cannot have a composite attribute. (D) R cannot have more than one candidate key. _(Source: GATE CSE 2024 Set 1 Q12, multiple-select (GATE Overflow, gateoverflow.in/422830))_
45. R has attributes ABCDEFGH (atomic values) and F = {CH → G, A → BC, B → CFH, E → A, F → EG} is exactly the set of FDs that hold. How many candidate keys does R have? (Method in Lesson 26.) _(Source: GATE CSE 2013 Q54 (GATE Overflow, gateoverflow.in/1558))_
   (a) 3
   (b) 4
   (c) 5
   (d) 6
46. Let x, y, z, a, b, c be the attributes of an entity set E. If {x}, {x, y}, {a, b}, {a, b, c}, {x, y, z} are superkeys, which of the following are the candidate keys? _(Source: ISRO CSE 2014 Q42 (GATE Overflow, gateoverflow.in/17425))_
   (a) {x, y} and {a, b}
   (b) {x} and {a, b}
   (c) {x, y, z} and {a, b, c}
   (d) {z} and {c}
47. Which of the following are true? I. A database may have only one primary key. II. Every key is a candidate key. III. There can be multiple candidate keys. IV. There can be more than one super keys. V. Every candidate key is a primary key. _(Source: UGC NET CSE June 2026 Part 2 Q76 (GATE Overflow, gateoverflow.in/544404))_
   (a) I, III, IV only
   (b) I, IV, V only
   (c) II, III, IV only
   (d) II, IV, V only
48. An alternate key in a database table is also called: _(Source: UGC NET CSE January 2025 Part 2 Q33 (GATE Overflow, gateoverflow.in/485956))_
   (a) Primary key
   (b) Candidate key
   (c) Super key
   (d) Foreign key
49. Identify the incorrect statement: _(Source: UGC NET CSE December 2022 Q14 (GATE Overflow, gateoverflow.in/404126; no official answer shown, community answer))_
   (a) A candidate key is a minimal set of one or more attributes that, taken collectively, allows us to uniquely identify any entity in the entity set.
   (b) A candidate key for which no proper subset is also a candidate key is called a super key.
   (c) A super key is a set of one or more attributes that, taken collectively, allows us to uniquely identify any entity in the entity set.
   (d) A super key for which no proper subset is also a super key is called a candidate key.
50. A superkey for an entity consists of: _(Source: UGC NET CSE June 2008 Part 2 Q16 (GATE Overflow, gateoverflow.in/418321))_
   (a) one attribute only
   (b) at least two attributes
   (c) at most two attributes
   (d) one or more attributes
51. A table with attributes A, B, C, D has the rows (a1, b1, c1, d1), (a2, b3, c3, d1), (a1, b2, c1, d2); different symbols are different values. Of the possible candidate keys I {B}, II {B, C}, III {A, D}, IV {C, D}, which could NOT be a candidate key? _(Source: UGC NET CSE July 2016 Part 2 Q20 (GATE Overflow, gateoverflow.in/63426))_
   (a) I and III only
   (b) III and IV only
   (c) II only
   (d) I only
52. A minimal super key (one of the super keys for which no proper subset is a superkey) is called: _(Source: NIELIT Scientific Assistant A, November 2020, Q86 (GATE Overflow, gateoverflow.in/351374))_
   (a) Super Key
   (b) Candidate Key
   (c) Primary Key
   (d) Both Candidate and Primary Key
53. Which of the following statements regarding Super Key and Primary Key is incorrect? (a) Every primary key is a super key. (b) A super key may contain additional attributes not required for unique identification. (c) A table can have multiple super keys. (d) Every super key is selected as the primary key of a table. (e) A primary key uniquely identifies each record in a table. _(Source: IBPS SO IT Officer Mains, 2023 cycle (held 28 Jan 2024), Q30, memory-based (Adda247))_
54. R = (U, V, W, X, Y, Z) with FDs U → V, VW → X, Y → W, X → U. The candidate keys of R are: (Method in Lesson 26.) _(Source: UGC NET CSE August 2024 Part 2 Q29 (GATE Overflow, gateoverflow.in/485422))_
   (a) UY, VY
   (b) UY, VY, XY
   (c) UYZ, VYZ, VWZ
   (d) UYZ, VYZ, XYZ
55. For r(M, Y, P, MP, C) with F = {M → MP, {M, Y} → P, MP → C}, which of the following is the key? (MP is one attribute; method in Lesson 26.) _(Source: UGC NET CSE June 2026 Part 2 Q73 (GATE Overflow, gateoverflow.in/544407))_
   (a) M
   (b) {M, Y}
   (c) {M, C}
   (d) MP
56. R(A, B, C) has A as its only candidate key. How many super keys does R have?
   (a) 3
   (b) 4
   (c) 7
   (d) 8
57. R(A, B, C, D) has exactly two candidate keys, {A} and {B}. How many super keys does it have?
   (a) 8
   (b) 10
   (c) 12
   (d) 16
58. R(A, B, C, D) has exactly two candidate keys, {A} and {B, C}. How many super keys does it have?
   (a) 8
   (b) 10
   (c) 12
   (d) 14
59. In the sample Department table (dept_id PRIMARY KEY, dept_name NOT NULL UNIQUE), dept_name is:
   (a) the primary key
   (b) an alternate key
   (c) a foreign key
   (d) not a key
60. Which constraint lets a column hold NULL while still forbidding duplicate values?
   (a) PRIMARY KEY
   (b) UNIQUE
   (c) Both
   (d) Neither

## F. True or false: common misconceptions

61. A table can have more than one primary key.
   (True / False)
62. Every super key is a candidate key.
   (True / False)
63. Every candidate key is a super key.
   (True / False)
64. A primary key column may contain one NULL, as long as no other row has NULL.
   (True / False)
65. A unique key column can hold NULL values.
   (True / False)
66. A primary key must always be a single column.
   (True / False)
67. If a column has a different value in every row today, it is a candidate key.
   (True / False)
68. Adding a column to a super key always gives another super key.
   (True / False)
69. A table can have many unique keys.
   (True / False)

