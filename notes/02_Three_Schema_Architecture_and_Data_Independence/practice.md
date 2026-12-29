# Lesson 2 Practice: Three-Schema Architecture and Data Independence

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/three-schema-architecture), which opens the model answer after you write yours.

## A. Most asked: say these out loud

1. What is data abstraction in DBMS? _(Source: TD Q16, PI ("What is data abstraction in DBMS?"), HK Q6; TCS technical interview Q19 ("Define the data abstraction. Mention the different levels of data abstraction."))_
2. What are the three levels of data abstraction? _(Source: TD Q17, ED Q8, ST Q15, HK Q6, PI ("What are the different levels of abstraction in the DBMS?"); Capgemini technical interview Q14; TCS technical interview Q19)_
3. Explain the three-schema architecture in DBMS. _(Source: GD Q1 ("Explain the Three-Schema Architecture in DBMS ?"))_
4. What is data independence? How many types are there? _(Source: TD Q38, ED Q29, G9D Q39, UN Q14, IDB design Q4 ("What do you understand by data independence? How many types of data independence are there?"))_
5. Explain physical and logical data independence with an example of each. _(Source: TD Q38 (physical: "Modification in physical level should not affect the logical level"; logical: "Modification in logical level should not affect the view level"); IDB design Q4)_
6. What do you understand by intension and extension? _(Source: ED Q26 ("What do you understand by intension and extension?"), TD Q36 + Q60, UN Q34, HK Q9, PI ("Explain the difference between intension and extension in a database."))_
7. What is a database schema, and what are its types? _(Source: TCS Prime interview, technical round Q2 ("What is Database schema and its type ?"); GD Q16 ("Explain the concept of a schema in DBMS."))_

## B. Concepts

8. What is the difference between a schema and an instance?
9. What does the physical level describe?
10. What does the logical (conceptual) level describe?
11. What does the view (external) level describe?
12. How many external, conceptual and internal schemas can one database have?
13. What is a mapping in the three-schema architecture? Name the two mappings.
14. What is a subschema?
15. What is a database state (snapshot)? What is a valid state?
16. What are the goals of the three-schema architecture?
17. Do real DBMS products follow the three-schema architecture exactly?
18. How do views help security?
19. Why is logical data independence harder to achieve than physical data independence?
20. In a DBMS with full data independence, what must change when the schema at a lower level is changed?
21. Give three reasons why a DBMS describes data at different levels.
22. Use a programming analogy to explain schema and instance.

## C. Scenarios

23. The DBA adds an index on Student(city) so that searches by city run faster. Which level changes, and must the application's queries change?
24. The college moves its database files from an old hard disk to a new SSD server. Which kind of data independence lets the apps keep working unchanged?
25. A new column email is added to Student. The hostel office's view shows only name and city. Is the view affected? Which kind of independence is this?
26. The column city is dropped from Student. What happens to the hostel view (name, city), and what does this show?
27. Student is split into Student(roll_no, name, dept_id, cgpa, year) and StudentContact(roll_no, city). How can programs that use the old hostel view keep working?
28. In a bank database, a customer can see only their own balance, not other customers' accounts. Which level of abstraction is this?
29. At 9:00 am the Student table has 10 rows. At 9:05 am one new student is admitted and a row is inserted. Did the schema or the instance change?
30. The college adds a new column email to the Student table. Did the schema or the instance change?
31. The placement cell runs SELECT * FROM PlacementView. Describe what the DBMS does at each level.
32. Run the "Try it" code of step 4 (CREATE VIEW PlacementView ... WHERE year = 4, then SELECT * FROM PlacementView). How many rows come back, and who are they?
33. Classify each change as physical or logical: (a) change the file organization of Student, (b) add a new table Hostel, (c) add an index on cgpa, (d) add a new constraint on the cgpa column.
34. A food-delivery app has customers, restaurants and delivery partners using one Orders database. Give an example of what each one's view might show.
35. Interviewer: "Do indexes belong to the logical level or the physical level?"

## D. Differences

36. Schema vs instance: give three differences.
37. Compare physical and logical data independence.
38. Three-schema architecture vs 3-tier architecture.
39. Logical schema vs physical schema.
40. External schema vs conceptual schema.
41. Data abstraction vs data independence.

## E. Past exam questions and MCQ practice

42. In the context of DBMS, consider the two sets T and S given below. T: I. Logical schema, II. Physical schema, III. External schema. S: L. Views, M. File organization and indexes, N. Relations. Which one of the following is the correct match from T to S? _(Source: GATE CSE 2026 Set 2 Q5, 1 mark (GATE Overflow https://gateoverflow.in/523141; answer C as posted there))_
   (a) I–L, II–M, III–N
   (b) I–M, II–L, III–N
   (c) I–N, II–M, III–L
   (d) I–N, II–L, III–M
43. State True or False with reason: Logical data independence is easier to achieve than physical data independence. _(Source: GATE CSE 1994 Q3.11 (GATE Overflow https://gateoverflow.in/2497; the top-voted answers say False; no official key shown))_
   (True / False)
44. Manager's salary details are hidden from the employee. This is called as _(Source: UGC NET CSE June 2014 Paper 2 Q46 (GATE Overflow https://gateoverflow.in/55196; answer C, community))_
   (a) Conceptual level data hiding
   (b) Physical level data hiding
   (c) External level data hiding
   (d) Local level data hiding
45. Immunity of the external schemas (or application programs) to changes in the conceptual schema is referred to as: _(Source: ISRO Scientist CS 2018 (Testbook, labelled "ISRO Scientist CS 2018 Official Paper"; option 3 is printed there as "Both 1) and (b)"))_
   (a) Physical Data Independence
   (b) Logical Data Independence
   (c) Both (1) and (2)
   (d) None of the above
46. A view of database that appears to an application program is known as _(Source: ISRO 2007 (btechcsonline.blogspot.com, "ISRO questions: database management"; the blog's answer, not an official key))_
   (a) Schema
   (b) Subschema
   (c) Virtual table
   (d) None of these
47. Which level of data abstraction describes how the data is actually stored?
   (a) View level
   (b) Logical level
   (c) Physical level
   (d) External level
48. Which is the highest level of data abstraction?
   (a) Physical level
   (b) Internal level
   (c) Conceptual level
   (d) View level
49. The overall design of a database is called its:
   (a) Instance
   (b) Schema
   (c) Snapshot
   (d) Extension
50. The data stored in a database at a particular moment is called:
   (a) Schema
   (b) Intension
   (c) Instance
   (d) Mapping
51. Creating a new index, with no change to the tables or the queries, is an example of:
   (a) Logical data independence
   (b) Physical data independence
   (c) Data redundancy
   (d) Data integrity
52. Adding a new column to a table without affecting the existing views is an example of:
   (a) Physical data independence
   (b) Logical data independence
   (c) Normalization
   (d) Concurrency control
53. In the three-schema architecture, how many conceptual schemas does a database have?
   (a) Exactly one
   (b) Exactly two
   (c) One per user
   (d) One per table
54. The ability to change the schema at one level without changing the schema at the next higher level is called:
   (a) Data abstraction
   (b) Data independence
   (c) Data integrity
   (d) Data redundancy
55. Which mapping gives physical data independence?
   (a) External/conceptual mapping
   (b) Conceptual/internal mapping
   (c) External/internal mapping
   (d) View-to-view mapping
56. The schema of a database is also called its:
   (a) Extension
   (b) Intension
   (c) Snapshot
   (d) State
57. The three-level (three-schema) architecture is associated with:
   (a) ANSI-SPARC
   (b) IEEE 802
   (c) The OSI model
   (d) W3C
58. The placement cell sees only the names and CGPA of final-year students. This is the:
   (a) Physical level
   (b) Internal level
   (c) Conceptual level
   (d) External level

## F. True or false: common misconceptions

59. The three-schema architecture is the same thing as 3-tier client-server architecture.
   (True / False)
60. A database can have many external schemas but only one conceptual schema.
   (True / False)
61. The schema of a database changes every time a new row is inserted.
   (True / False)
62. Adding an index forces you to rewrite the SQL queries that use the table.
   (True / False)
63. The logical level and the conceptual level are two names for the same level.
   (True / False)
64. The "extension" of a database means only the number of rows in its tables.
   (True / False)
65. Physical data independence means the conceptual schema need not change when the storage structures change.
   (True / False)
66. With logical data independence, no change to the tables can ever affect a program, even dropping a column that a view uses.
   (True / False)
67. The view level is the lowest level of abstraction.
   (True / False)

