# Lesson 5 Practice: Relational Model: Tables, Tuples, Attributes, Domains

> Try every question first. Answers are **not** here: check them in the [question bank](https://harshvardhanpatil246.github.io/DBMS/#/exercises/relational-model), which opens the model answer after you write yours.

## A. Most asked: say these out loud

1. What is a relation in DBMS? _(Source: GD Q5 ("What is a relation in DBMS?"); TD Q12 ("Define a Relation Schema and a Relation."))_
2. What are tables, fields and records? _(Source: TS Q9 ("What are tables and fields in the database?"); G9S Q5; ES Q21 and Q44; DCS Q14; IS Q5 ("What are tables, fields and records in SQL?"); GD Q6)_
3. What are rows and columns in a DBMS? _(Source: GD Q7 ("What are rows and columns in a DBMS?"))_
4. What is a degree of relation? _(Source: TD Q13 and PI ("What is a degree of Relation?"); the same idea is a GATE 2023 and UGC NET 2025 question (section E))_
5. Define a relation schema and a relation. _(Source: TD Q12 ("Define a Relation Schema and a Relation."); PI ("Define a Relation Schema?"))_
6. What does the term NULL represent in the relational model? _(Source: TD Q76 ("What does the term NULL represent in the relational model?"))_
7. Are NULL values the same as zero or a blank space? _(Source: ED Q6 ("Do we consider NULL values the same as that of blank space or zero?"); TS Q50; ES Q76; DCS Q38)_
8. What is an attribute? _(Source: TD Q34 and PI ("What is an attribute?"))_
9. What do you mean by domain in the relational model? _(Source: TD Q81 ("What do you mean by domain in relational model?"))_
10. List the benefits of the relational model. _(Source: TD Q65 ("List the various benefits of relational model."); the list begins "Simple to understand" and "Structural Independence")_

## B. Concepts

11. What is a tuple?
12. What is the cardinality of a relation?
13. Who proposed the relational model, and when?
14. What is a relation instance (relation state)?
15. What does "atomic value" mean in a relation?
16. Can two attributes have the same domain?
17. Can two attributes in the same relation have the same name?
18. Why is a table called a "relation"?
19. What is an n-tuple?
20. Does the degree of a relation change when you insert rows?
21. What can a NULL in a cell mean?
22. What does the notation R(A1, A2, …, An) mean?
23. Why can a relation not contain two identical tuples?
24. Does the order of rows in a relation matter?

## C. SQL and scenarios

25. Write a query that finds the cardinality of the Student table.
26. Student has 6 columns and 10 rows. Three students join and one leaves. What are the degree and cardinality now?
27. The college adds an email column to Student (10 rows). What changes?
28. A table with no primary key gets the same row inserted twice. What does SQL do, and what would a pure relation hold?
29. SELECT city FROM Student shows Pune twice. Why, and how do you list each city once?
30. A student has two phone numbers. Can you store "98xxxxxx01, 97xxxxxx02" in one phone cell?
31. Someone enters cgpa = 11.5 for a student. Which rule is broken, and how does SQL stop it?
32. SELECT * FROM Student shows the rows in a different order today. Is the data wrong?
33. Interviewer: "Show me the schema and the instance of one table in your project."

## D. Differences

34. Degree vs cardinality of a relation.
35. Relation schema vs relation instance.
36. Relation (in the model) vs SQL table.
37. Degree of a relation vs degree of a relationship (ER model).
38. Name three meanings of "cardinality" in DBMS.
39. Tuple vs attribute.
40. NULL vs 0 vs empty string.

## E. PYQs and MCQs (GATE and govt exams)

41. Which one of the options given below refers to the degree (or arity) of a relation in relational database systems? _(Source: GATE CSE 2023 Q6, 1 mark (GATE Overflow; answer A, undisputed))_
   (a) Number of attributes of its relation schema.
   (b) Number of tuples stored in the relation.
   (c) Number of entries in the relation.
   (d) Number of distinct domains of its relation schema.
42. The degree of a relation in database is _(Source: UGC NET Paper 2 Computer Science, 6 Jan 2025 Shift 1 (Testbook); listed as UGC NET CSE January 2025 Part 2 Q34 on GATE Overflow (answer B). Spelling of "domain" fixed.)_
   (a) the number of tuples in the relation
   (b) the number of attribute in the relation
   (c) the number of values in domain
   (d) the number of keys in a relation
43. The number of 'rows' in a relation is called ______ _(Source: HTET PGT Computer Science 2016, official paper (Testbook))_
   (a) Domain
   (b) Cardinality
   (c) Range
   (d) Degree
44. What does each row in a relational table represent? _(Source: CIL 2026 (System) Q33 (GATE Overflow; answer D))_
   (a) Column
   (b) Attribute
   (c) Domain
   (d) Tuple
45. Indicate which representation is the logical design of the database, and which is a snapshot of the data in the database at a given instant in time. _(Source: NIELIT Scientist B, Dec 2021, Section B Q58 (GATE Overflow; answer D))_
   (a) Instance, Range
   (b) Relation, Schema
   (c) Relation, Domain
   (d) Schema, Instance
46. In a relational database, which term represents a missing, unknown, or unavailable attribute value? _(Source: IBPS SO IT Officer Mains, 2023 cycle (held 28 Jan 2024) Q47, memory-based (Adda247), answer (c) Null value. The paper had 5 options; "Derived value" is left out here because the bank shows 4.)_
   (a) Empty table
   (b) Null value
   (c) Default value
   (d) Zero value
47. Which of the following best describes the structure of a relational database? _(Source: UGC NET CSE August 2024 Part 2 Q27 (GATE Overflow; answer A))_
   (a) Data organized into tables with rows and columns
   (b) Data organized into files and folders
   (c) Data organized into a hierarchical tree structure
   (d) Data organized into a network of interconnected nodes
48. Consider 'supplies' relationship which associates supplier, project and product entities. If supplier, project and product have 10, 20, and 30 entities, then what is the degree of the 'supplies' relationship? _(Source: HPCL IS Officer 2022, Technical Q78 (GATE Overflow; answer B))_
   (a) 60
   (b) 3
   (c) 2
   (d) 6000
49. What is the name for a relation's rows? _(Source: Tech Mahindra Computer Science online test, sample Q9 (PrepInsta, Feb 2025). Options as recorded in the course research; answer from the textbook definition.)_
   (a) Tuple
   (b) Degree
   (c) Entity
   (d) None
50. A relation has 5 attributes and 8 tuples. Its degree and cardinality are:
   (a) Degree 8, cardinality 5
   (b) Degree 5, cardinality 8
   (c) Degree 40, cardinality 1
   (d) Degree 13, cardinality 13
51. Five rows are written for R(A, B, C, D), and one of them appears twice. In the pure relational model, what are the degree and cardinality of R?
   (a) Degree 4, cardinality 5
   (b) Degree 4, cardinality 4
   (c) Degree 5, cardinality 4
   (d) Degree 5, cardinality 5
52. Which of these is NOT a property of a relation?
   (a) The order of tuples does not matter
   (b) Each cell holds one atomic value
   (c) Duplicate tuples are allowed
   (d) Attribute names are unique within the relation
53. The set of permitted values for an attribute is called its:
   (a) Tuple
   (b) Domain
   (c) Degree
   (d) Schema
54. R has degree 3 and cardinality 4; S has degree 2 and cardinality 5. The Cartesian product R × S has:
   (a) Degree 5, cardinality 20
   (b) Degree 6, cardinality 9
   (c) Degree 5, cardinality 9
   (d) Degree 6, cardinality 20
55. Which SQL keyword removes duplicate rows from a query result?
   (a) UNIQUE
   (b) DISTINCT
   (c) DIFFERENT
   (d) SINGLE
56. A relation has degree 6 and cardinality 10. You run 4 INSERTs and 1 DELETE (each one row). Now it has:
   (a) Degree 9, cardinality 10
   (b) Degree 6, cardinality 13
   (c) Degree 6, cardinality 15
   (d) Degree 10, cardinality 6

## F. True or false: common misconceptions

57. The degree of a relation is also known as its cardinality.
   (True / False)
58. A relation can contain two identical tuples.
   (True / False)
59. An SQL table can contain two identical rows.
   (True / False)
60. The order of tuples in a relation matters.
   (True / False)
61. NULL means zero.
   (True / False)
62. Inserting a new row increases the degree of a relation.
   (True / False)
63. Two attributes of the same relation can have the same domain.
   (True / False)
64. Each cell of a relation holds one atomic value.
   (True / False)
65. The relation schema changes every time a row is inserted.
   (True / False)
66. SQL guarantees that SELECT * returns rows in the order they were inserted.
   (True / False)

