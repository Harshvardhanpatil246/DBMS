/* Lesson 15: Subqueries: nested, correlated, EXISTS, ANY, ALL (and the WITH clause).
 * Sources for facts (all opened Dec 2026):
 *  - PostgreSQL 19 docs, 9.25 Subquery Expressions (functions-subquery.html): EXISTS is "true" if the subquery returns at least one row; "The
 *    subquery can refer to variables from the surrounding query"; it "will generally only be executed long enough to determine whether at least
 *    one row is returned"; EXISTS(SELECT 1 ...) and EXISTS(SELECT * ...) "are actually equivalent"; IN / NOT IN with a null and no match "will be
 *    null, not false / not true"; "SOME is a synonym for ANY. IN is equivalent to = ANY"; ANY is "false" when the subquery returns no rows; "The
 *    result of ALL is "true" if all rows yield true (including the case where the subquery returns no rows)"; "NOT IN is equivalent to <> ALL".
 *  - PostgreSQL 19 docs, 4.2.11 Scalar Subqueries: "returns exactly one row with one column"; "It is an error to use a query that returns more than
 *    one row or more than one column as a scalar subquery"; no rows gives null. 7.2.1.3: a derived table "must be enclosed in parentheses";
 *    "According to the SQL standard, a table alias name must be supplied for a subquery. PostgreSQL allows AS and the alias to be omitted".
 *    7.8 WITH Queries: CTEs "can be thought of as defining temporary tables that exist just for one query"; the example "could have been written
 *    without WITH, but we'd have needed two levels of nested sub-SELECTs".
 *  - MySQL 8.4 Reference Manual: 15.2.15.3 (ANY "return TRUE if the comparison is TRUE for ANY of the values"; "IN is an alias for = ANY";
 *    "SOME is an alias for ANY"; "a is not equal to any b" warning), 15.2.15.4 (ALL; "the expression is TRUE if table t2 is empty"; with a
 *    scalar subquery or MAX the expression is NULL when t2 is empty; "NOT IN is an alias for <> ALL"), 15.2.15.7 Correlated Subqueries ("a
 *    subquery that contains a reference to a table that also appears in the outer query"), 15.2.15.8 Derived Tables ("The [AS] tbl_name clause is
 *    mandatory because every table in a FROM clause must have a name"; AVG(SUM(...)) needs a derived table), 15.2.15.11 Subquery Errors
 *    (ERROR 1242 "Subquery returns more than 1 row", rewrite with = ANY).
 *  - SQLite docs, SQL Language Expressions (lang_expr.html): "The value of a subquery expression is the first row of the result"; NULL if no rows;
 *    "A correlated subquery is reevaluated each time its result is required. An uncorrelated subquery is evaluated only once"; EXISTS is 0 or 1
 *    and the returned values "have no effect". The expression grammar has IN, NOT IN and EXISTS but no ANY / SOME / ALL (checked: SQLite 3.53.1
 *    gives a syntax error for > ANY and > ALL).
 *  - GeeksforGeeks "Join Operation vs Nested Query in DBMS" (updated 18 Apr 2026): "Some optimizers can convert subqueries to joins internally".
 *  - Interview lists (R2 codes; opened again for this lesson): GD Q24, GS Q5, Q10, Q16, Q17; DCS Q6, Q15, Q41, Q66, Q70, Q90; G9S Q20, Q21;
 *    G9D Q22 (= Q56); ES Q78, Q79; FR Q8, Q29, Q41; TD Q59; roadmap.sh SQL questions.
 *  - PYQs: GATE Overflow (GATE CSE 2017 Set 2 Q46, 2016 Set 2 Q52, 2022 Q46, 2007 Q61, 2014 Set 3 Q54), examside (GATE 2012 Q51, 2010, 2005,
 *    2004 Q53), Testbook (UGC NET 2020 Paper 2), GeeksforGeeks (UGC NET June 2015 P3 Q8), cracku (ISRO 2016 Q55). See questions.js.
 * Every row count on this page was checked by running the SQL on the sample database (Node's SQLite 3.53.1); ANY / ALL counts were checked with
 * their MIN / MAX and NOT EXISTS rewrites.
 */
(() => {
  const hideAll = (s, ids) => ids.forEach(i => s.hide(i));
  const S1 = ['aT', 'aE', 'aO', 'aI', 'aC1', 'aC2', 'aC3', 'aL', 'aV', 'aN', 'aR', 'aK', 'aW'];
  const S2 = ['bT', 'bS1', 'bS2', 'bG', 'bQ', 'bL', 'bR1', 'bR2', 'bR3', 'bC', 'bE', ...[0, 1, 2, 3, 4].map(i => 'bA' + i)];
  const S3 = ['cT', 'cE', 'cQ1', 'cQ2', 'cD', 'cL', 'cW', 'cS', 'cH1', 'cH2', 'cK'];
  const S4 = ['dT', 'dE', 'dC1', 'dC2', 'dC3', 'dC4', 'dN1', 'dN2', 'dN3', 'dR', 'dP', 'dK', 'dD'];
  const S5 = ['eT', 'eE', 'eC1', 'eC2', 'eR1', 'eR2', 'eN1', 'eN2', 'eS', 'eK', 'eJ'];
  const S6 = ['fT', 'fE', 'fL1', 'fL2', 'fS', 'fA', 'fY', 'fE1', 'fE2', 'fK', 'fM'];
  const S7 = ['hT', 'hS', 'hS2', ...[0, 1, 2, 3, 4].flatMap(i => ['hB' + i, 'hM' + i])];
  // Employee rows in emp_id order: [name, dept, salary]
  const EMP = [['Priya Menon', 'Management', 150000], ['Rahul Verma', 'IT', 90000], ['Sana Shaikh', 'IT', 75000], ['Vikram Rao', 'IT', 75000],
    ['Neha Joshi', 'HR', 60000], ['Amit Kumar', 'HR', 48000], ['Pooja Iyer', 'Sales', 82000], ['Karan Mehta', 'Sales', 55000],
    ['Lakshmi Nair', 'Sales', 55000], ['Deepak Singh', 'IT', 'NULL']];
  const MGR = ['NULL', 1, 2, 2, 1, 5, 1, 7, 7, 2];
  const AVG = { Management: 150000, IT: 80000, HR: 54000, Sales: 64000 };
  const CORR = ['bad', 'good', null, null, 'good', null, 'good', null, null, 'dim'];   // salary > own dept average?
  const BYSAL = [0, 1, 6, 2, 3, 4, 7, 8, 5, 9].map(i => EMP[i]);                         // sorted by salary, NULL last
  const fmt = v => v;
  const STU = [[101, 'Aarav Sharma'], [102, 'Diya Patel'], [103, 'Rohan Iyer'], [104, 'Sneha Kulkarni'], [105, 'Kabir Singh'],
    [106, 'Ananya Reddy'], [107, 'Vihaan Gupta'], [108, 'Meera Nair'], [109, 'Arjun Das'], [110, 'Ishita Joshi']];
  const IN201 = [0, 1, 2, 3, 7];                                                         // Student rows that took CS201
  const TOP = [['Klose', 'Germany', 16], ['Ronaldo', 'Brazil', 15], ['G Muller', 'Germany', 14], ['Fontaine', 'France', 13], ['Pele', 'Brazil', 12],
    ['Klinsmann', 'Germany', 11], ['Kocsis', 'Hungary', 11], ['Batistuta', 'Argentina', 10], ['Cubillas', 'Peru', 10], ['Lato', 'Poland', 10],
    ['Lineker', 'England', 10], ['T Muller', 'Germany', 10], ['Rahn', 'Germany', 10]];

  DBMS.lesson({
    id: 'subqueries',
    summary: 'What a subquery is and where it goes (WHERE, FROM as a derived table, SELECT as a scalar subquery), single-row vs multi-row subqueries with =, IN and NOT IN, correlated subqueries (once per outer row: employees above their own department\'s average), EXISTS and NOT EXISTS, ANY / SOME and ALL (and > ALL over an empty list), subquery vs join, the WITH clause (CTE), and the GATE row-count drills.',
    minutes: 16,
    askedAs: [
      { q: '"What is a subquery in SQL? Provide an example."', src: 'GeeksforGeeks DBMS interview questions, Q24 (also GeeksforGeeks SQL Q5, Guru99 SQL Q20, DataCamp Q6, Edureka SQL Q78, Final Round AI Q8)' },
      { q: '"What is Correlated Subquery in DBMS?"', src: 'Guru99 DBMS interview questions, Q22 (also GeeksforGeeks SQL Q16, roadmap.sh SQL questions)' },
      { q: '"What is the difference between nested and correlated subqueries?"', src: 'DataCamp SQL interview questions, Q70 (Final Round AI Q41: "correlated and non-correlated")' },
      { q: '"What types of SQL subqueries do you know?"', src: 'DataCamp SQL interview questions, Q15 (also Guru99 SQL Q21, Edureka SQL Q79)' },
      { q: '"What are EXISTS and NOT EXISTS and how do they differ from IN?"', src: 'GeeksforGeeks SQL interview questions, Q17 (DataCamp Q66: "What is the difference between EXISTS and IN?")' },
      { q: '"What is a CTE (Common Table Expression) and when would you use it?"', src: 'GeeksforGeeks SQL interview questions, Q10 (also DataCamp Q41, Final Round AI Q29)' },
      { q: '"How do you find employees who earn more than the average salary in their department?"', src: 'DataCamp SQL interview questions, Q90' },
    ],
    goals: [
      { text: 'What a subquery is: the inner query runs first, the outer query uses its result', step: 1 },
      { text: 'Single-row vs multi-row subqueries: =, IN and NOT IN', step: 2 },
      { text: 'Subqueries in FROM (derived tables) and SELECT, and the WITH clause (CTE)', step: 3 },
      { text: 'Correlated subqueries: once per outer row', step: 4 },
      { text: 'EXISTS and NOT EXISTS, and subquery vs join', step: 5 },
      { text: 'ANY, SOME and ALL, and ALL over an empty list', step: 6 },
      { text: 'A 30-second interview answer', step: 7 },
      { text: 'GATE and govt exam questions: row counts with ALL, ANY, NOT EXISTS and WITH', step: 8 },
    ],
    build(s) {
      // ---- step 1: inner query first, outer query uses its value
      s.tag('aT', 400, 22, 'A subquery: a SELECT inside another SELECT', 'title');
      s.grid('aE', 165, 64, { title: 'Employee', cols: ['name', 'dept', 'salary'], w: [112, 96, 70], rh: 30, rows: EMP.map(r => [r[0], r[1], fmt(r[2])]) });
      s.area('aO', 565, 170, 420, 212, 'Outer query', '');
      s.tag('aC1', 565, 112, 'SELECT name, salary FROM Employee', 'code');
      s.tag('aC2', 565, 146, 'WHERE salary > ( inner query )', 'code');
      s.area('aI', 565, 224, 370, 76, 'Inner query: runs first', '');
      s.tag('aC3', 565, 238, '(SELECT AVG(salary) FROM Employee)', 'code');
      s.link('aL', [565, 264], [565, 302]);
      s.tag('aV', 565, 318, 'One value: 76666.67 (9 salaries)', 'good');
      s.tag('aN', 565, 366, 'Outer query keeps salary > 76666.67 → 3 rows', 'note');
      s.tag('aR', 165, 420, "Deepak's NULL: skipped by AVG, fails >", 'plain');
      s.tag('aK', 400, 472, 'The inner query runs first; the outer query uses its result', 'good');
      s.tag('aW', 400, 522, 'A subquery can sit in WHERE, in FROM (a derived table) or in SELECT', 'plain');
      // ---- step 2: single-row vs multi-row, IN and NOT IN
      s.tag('bT', 400, 22, 'The operator must fit what the subquery returns', 'title');
      s.tag('bS1', 200, 60, 'Single-row: one value → use = < >', '');
      s.tag('bS2', 580, 60, 'Multi-row: a list → use IN, NOT IN, ANY, ALL, EXISTS', '');
      s.grid('bG', 150, 108, { title: 'Student', cols: ['roll_no', 'name'], w: [64, 130], rh: 30, key: [0], rows: STU });
      s.tag('bQ', 540, 112, "SELECT roll_no FROM Enrollment WHERE course_id = 'CS201'", 'code');
      s.grid('bL', 470, 160, { title: 'Inner query result', cols: ['roll_no'], w: [80], rh: 30, rows: [[101], [102], [103], [104], [108]] });
      IN201.forEach((r, i) => s.link('bA' + i, [430, 160 + 30 * (i + 1) + 15], [247, 108 + 30 * (r + 1) + 15]));
      s.tag('bR1', 655, 210, 'IN → 5 students took CS201', 'good');
      s.tag('bR2', 655, 260, 'NOT IN (all enrolled) → 107, 109', 'note');
      s.tag('bR3', 560, 380, 'A NULL in the list: NOT IN finds nothing (Lesson 10)', 'bad');
      s.tag('bC', 400, 470, "WHERE roll_no IN (SELECT roll_no FROM Enrollment WHERE course_id = 'CS201')", 'code');
      s.tag('bE', 400, 522, '= with a many-row subquery: MySQL error 1242; SQLite quietly uses the first row', 'plain');
      // ---- step 3: derived table and WITH
      s.tag('cT', 400, 22, 'A subquery in FROM is a derived table', 'title');
      s.grid('cE', 140, 64, { title: 'Employee', cols: ['name', 'dept', 'salary'], w: [104, 92, 64], rh: 28, rows: EMP.map(r => [r[0], r[1], fmt(r[2])]) });
      s.tag('cQ1', 565, 64, '(SELECT dept, AVG(salary) AS avg_sal', 'code');
      s.tag('cQ2', 565, 98, ' FROM Employee GROUP BY dept) AS d', 'code');
      s.grid('cD', 565, 148, { title: 'd: one row per department', cols: ['dept', 'avg_sal'], w: [120, 100], rh: 30, rows: [['HR', 54000], ['IT', 80000], ['Management', 150000], ['Sales', 64000]] });
      s.link('cL', [276, 210], [450, 210]);
      s.tag('cW', 565, 332, 'WHERE avg_sal > 60000 → 3 departments', 'good');
      s.tag('cS', 400, 404, 'In SELECT: a scalar subquery gives one value per row', 'plain');
      s.tag('cH1', 400, 448, 'WITH d AS (SELECT dept, AVG(salary) AS avg_sal FROM Employee GROUP BY dept)', 'code');
      s.tag('cH2', 400, 484, 'SELECT dept, avg_sal FROM d WHERE avg_sal > 60000;', 'code');
      s.tag('cK', 400, 530, 'WITH (a CTE) names the derived table first: the same 3 rows, easier to read', 'good');
      // ---- step 4: correlated subquery, row by row
      s.tag('dT', 400, 22, 'Correlated: the inner query runs again for each outer row', 'title');
      s.grid('dE', 228, 60, { title: 'Employee e', cols: ['name', 'dept', 'salary', 'dept average'], w: [112, 94, 70, 100], rh: 32, rows: EMP.map(r => [r[0], r[1], fmt(r[2]), '']) });
      s.tag('dC1', 610, 74, 'SELECT e.name FROM Employee e', 'code');
      s.tag('dC2', 610, 108, 'WHERE e.salary > (', 'code');
      s.tag('dC3', 610, 142, '  SELECT AVG(x.salary) FROM Employee x', 'code');
      s.tag('dC4', 610, 176, '  WHERE x.dept = e.dept );', 'code');
      s.tag('dN1', 610, 222, 'e.dept comes from the outer row', 'note');
      s.tag('dN2', 610, 266, 'IT → 80000 · HR → 54000', 'plain');
      s.tag('dN3', 610, 300, 'Sales → 64000 · Management → 150000', 'plain');
      s.tag('dR', 610, 348, '3 rows: Rahul, Neha, Pooja', 'good');
      s.tag('dP', 610, 392, 'Priya: 150000 is not > 150000', 'bad');
      s.tag('dK', 400, 466, 'Non-correlated: runs once, alone · Correlated: needs the outer row, runs per row', 'good');
      s.tag('dD', 400, 512, "Deepak's salary is NULL: NULL > 80000 is unknown, so he is left out", 'plain');
      // ---- step 5: EXISTS / NOT EXISTS (manager or not)
      s.tag('eT', 400, 22, 'EXISTS: is there at least one matching row?', 'title');
      s.grid('eE', 190, 60, { title: 'Employee m', cols: ['emp_id', 'name', 'manager_id'], w: [56, 120, 90], rh: 32, key: [0], fk: [2], rows: EMP.map((r, i) => [i + 1, r[0], MGR[i]]) });
      s.tag('eC1', 595, 72, 'WHERE EXISTS (SELECT 1 FROM Employee e', 'code');
      s.tag('eC2', 595, 106, '  WHERE e.manager_id = m.emp_id)', 'code');
      s.tag('eR1', 595, 152, 'EXISTS → 4 managers', 'good');
      s.tag('eR2', 595, 196, 'NOT EXISTS → 6 who manage nobody', 'note');
      s.tag('eN1', 595, 250, 'emp_id NOT IN (SELECT manager_id …)', 'code');
      s.tag('eN2', 595, 286, "0 rows: the list holds Priya's NULL", 'bad');
      s.tag('eS', 595, 340, 'EXISTS ignores the values: SELECT 1 = SELECT *', 'plain');
      s.tag('eK', 400, 470, 'NOT EXISTS is not fooled by NULLs; NOT IN is', 'good');
      s.tag('eJ', 400, 516, 'Usually correlated · the search can stop at the first match', 'plain');
      // ---- step 6: ANY / ALL as two lines on a sorted list
      s.tag('fT', 400, 22, '> ANY: above the smallest · > ALL: above the largest', 'title');
      s.grid('fE', 200, 60, { title: 'Employee, by salary', cols: ['name', 'dept', 'salary'], w: [118, 96, 76], rh: 32, rows: BYSAL.map(r => [r[0], r[1], fmt(r[2])]) });
      s.link('fL1', [44, 156], [372, 156], { dashed: true });
      s.link('fL2', [44, 284], [372, 284], { dashed: true });
      s.tag('fS', 595, 90, 'Sales salaries: 82000 · 55000 · 55000', 'plain');
      s.tag('fA', 595, 156, '> ALL (Sales): above 82000 → 2 rows', 'good');
      s.tag('fY', 595, 284, '> ANY (Sales): above 55000 → 6 rows', 'note');
      s.tag('fE1', 595, 346, '= ANY is IN · <> ALL is NOT IN', '');
      s.tag('fE2', 595, 386, 'SOME is another name for ANY', '');
      s.tag('fK', 400, 470, '> ALL over an empty list is TRUE: every row passes (GATE)', 'bad');
      s.tag('fM', 400, 516, 'SQLite has no ANY / ALL: use > (SELECT MIN …) or > (SELECT MAX …)', 'plain');
      // ---- step 7: interview summary
      s.tag('hT', 400, 40, 'Five kinds of subquery, one line each', 'title');
      [['Single-row', '#0f766e', 'one value: = < >   (the company average)'], ['Multi-row', '#1d4ed8', 'a list: IN, NOT IN, ANY, ALL'],
        ['Derived table / WITH', '#6d28d9', 'a subquery in FROM, or named first with WITH'], ['Scalar in SELECT', '#9a3412', 'one value next to every row'],
        ['Correlated / EXISTS', '#be185d', 'uses the outer row; runs once per row']].forEach(([b, c, m], i) => {
        s.bar('hB' + i, 150, 100 + i * 76, 230, 46, b, c); s.tag('hM' + i, 540, 100 + i * 76, m, ''); });
      s.tag('hS', 400, 480, 'A plain subquery runs once; a correlated one runs for each outer row', 'good');
      s.tag('hS2', 400, 524, 'NOT EXISTS is safe with NULLs; NOT IN is not', 'plain');
      // ---- step 8: GATE CSE 2017 Set 2 Q46
      s.tag('kT', 400, 22, 'GATE 2017 (Set 2) Q46: > ALL over no rows, and > ANY', 'title');
      s.grid('kG', 190, 70, { title: 'top_scorer (13 rows)', cols: ['player', 'country', 'goals'], w: [104, 96, 56], rh: 25, rows: TOP });
      s.tag('kQ1', 595, 70, "goals > ALL (Spain's goals)", 'code');
      s.tag('kA1', 595, 104, 'Spain has no rows → TRUE for every row', 'good');
      s.tag('kQ2', 595, 152, "AND goals > ANY (Germany's goals)", 'code');
      s.tag('kA2', 595, 186, 'Germany: 16, 14, 11, 10, 10 → above 10', 'note');
      s.tag('kR', 595, 238, 'Answer: 7 players (goals 16 to 11)', 'good');
      s.tag('kW', 595, 290, 'Trap: > (SELECT MAX …) of no rows → 0 rows', 'bad');
      s.tag('kS1', 400, 450, 'GATE 2012 Q51: > ALL, but B has no Arun → all 3 rows of A', 'plain');
      s.tag('kS2', 400, 490, 'GATE 2022 Q46: NOT EXISTS (D01 courses EXCEPT taken) → took them all', 'plain');
      s.tag('kN', 400, 534, 'Next: Lesson 16, classic interview queries (second highest salary)', 'good');
    },
    steps: [
      { short: 'Subquery', kind: 'concept', title: 'A subquery is a query inside a query',
        body: ['Who earns more than the average salary? WHERE cannot use AVG directly: Lesson 11 showed that aggregates are not allowed in WHERE. You need the average first, and then the comparison.',
          'A **subquery** does both in one statement. It is a SELECT in brackets, inside another query. The **inner query** runs first and returns one value: about 76,667, the average of nine salaries, because Deepak\'s NULL is skipped. The **outer query** then keeps the rows above it: Priya, Rahul and Pooja.',
          'A subquery can sit in WHERE, in FROM, or in SELECT. This lesson uses all three.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT AVG(salary) FROM Employee;   -- 76666.67 (nine salaries, the NULL is skipped)', '',
            'SELECT name, salary', 'FROM Employee', 'WHERE salary > (SELECT AVG(salary) FROM Employee);   -- Priya, Rahul, Pooja'],
            caption: 'Now try `SELECT name FROM Employee WHERE salary > AVG(salary);` and SQLite refuses: "misuse of aggregate function AVG()".' },
          { type: 'table', head: ['Where it goes', 'What it must return', 'Example'], rows: [
            ['WHERE (or HAVING)', 'a value, or a list, to compare with', 'salary > (SELECT AVG(salary) FROM Employee)'],
            ['FROM', 'a whole table: a derived table (step 3)', 'FROM (SELECT dept, AVG(salary) ... GROUP BY dept) AS d'],
            ['SELECT', 'one value for each output row: a scalar subquery', '(SELECT AVG(salary) FROM Employee) AS company_avg']],
            caption: 'DataCamp SQL Q6: a subquery "can appear in the SELECT, FROM, WHERE, and HAVING clauses". GeeksforGeeks DBMS Q24 adds INSERT, UPDATE and DELETE statements (Lesson 12 used `DELETE FROM Enrollment WHERE course_id IN (SELECT course_id FROM Course WHERE dept_id = 20)`).' },
          { type: 'callout', tone: 'interview', title: 'The most asked question of this lesson', text: '"What is a subquery in SQL? Provide an example." is on **12 of the 20** interview lists counted for this course (GeeksforGeeks DBMS Q24 and SQL Q5, Guru99 SQL Q20, DataCamp Q6, Edureka SQL Q78, Final Round AI Q8, Tpoint Tech DBMS Q59 and others). Answer: a query nested inside another query, also called an inner query; its result is used by the outer query. Example: employees who earn more than the average salary. GeeksforGeeks uses the same idea: students older than the average age.' }],
        async run(s, a) {
          s.show('aT'); s.show('aE');
          await s.wait(400, a);
          s.show('aO'); s.show('aC1'); s.show('aC2');
          await s.wait(500, a);
          s.show('aI'); s.show('aC3');
          await s.wait(600, a);
          s.show('aL'); s.show('aV');
          await s.wait(600, a);
          s.col('aE', 2, 'hl'); s.show('aN');
          for (const r of [0, 1, 6]) { s.mark('aE.' + r, 'good'); await s.wait(260, a); }
          s.mark('aE.9', 'dim'); s.show('aR');
          await s.wait(500, a);
          s.show('aK');
          await s.wait(300, a);
          s.show('aW');
        } },
      { short: 'Single vs multi-row', kind: 'how', title: 'Single-row and multi-row subqueries: =, IN and NOT IN',
        body: ['The operator must fit what the subquery returns. A **single-row** subquery returns one value, so you compare with equals, less-than or greater-than. A **multi-row** subquery returns a list, so you need **IN**, NOT IN, ANY, ALL or EXISTS.',
          'Which students took CS201? The inner query lists five roll numbers from Enrollment. IN keeps each student whose roll number is in that list. NOT IN, used on the list of all enrolled roll numbers, gives the two students with no course: Vihaan and Arjun.',
          'Remember Lesson 10: if the list contains a NULL, NOT IN returns nothing.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT name FROM Student', "WHERE roll_no IN (SELECT roll_no FROM Enrollment WHERE course_id = 'CS201');   -- 5 students", '',
            'SELECT name FROM Student', 'WHERE roll_no NOT IN (SELECT roll_no FROM Enrollment);   -- Vihaan Gupta, Arjun Das', '',
            'SELECT name FROM Employee', 'WHERE salary = (SELECT MAX(salary) FROM Employee);   -- single-row: Priya Menon'] },
          { type: 'table', head: ['Kind', 'Returns', 'Use it with'], rows: [
            ['Single-row (scalar)', 'one value', '= < > <= >= <>'],
            ['Multi-row', 'one column, many rows', 'IN, NOT IN, ANY, ALL, EXISTS'],
            ['Multi-column (row)', 'several columns', 'a row comparison: (dept, salary) IN (SELECT dept, MAX(salary) ... GROUP BY dept)']],
            caption: 'DataCamp SQL Q15 lists five types: single-row, multi-row, multi-column, correlated, and nested (non-correlated). Guru99 SQL Q21 and Edureka SQL Q79 list two: correlated and non-correlated. GeeksforGeeks DBMS Q24: single-row and multiple-row.' },
          { type: 'callout', tone: 'warning', title: 'A single-row operator with many rows', text: '`WHERE salary = (SELECT salary FROM Employee WHERE dept = \'IT\')` compares with four IT salaries. MySQL stops with **ERROR 1242 "Subquery returns more than 1 row"**, and its manual suggests `= ANY` instead. PostgreSQL: "It is an error to use a query that returns more than one row ... as a scalar subquery". SQLite does not complain: it uses "the first row of the result", here 90000, so only Rahul comes back. If the subquery can return several rows, use IN.' },
          { type: 'callout', tone: 'mistake', title: 'The NOT IN trap, in one line', text: '`SELECT name FROM Employee WHERE emp_id NOT IN (SELECT manager_id FROM Employee);` returns **0 rows**, because Priya\'s manager_id is NULL (Lesson 10, step 4). Add `WHERE manager_id IS NOT NULL` inside, or use NOT EXISTS (step 5).' }],
        async run(s, a) {
          hideAll(s, S1);
          s.show('bT'); s.show('bS1'); s.show('bS2');
          await s.wait(500, a);
          s.show('bG'); s.show('bQ'); s.show('bL');
          await s.wait(500, a);
          for (let i = 0; i < 5; i++) { s.show('bA' + i); s.mark('bG.' + IN201[i], 'good'); await s.wait(220, a); }
          s.show('bR1');
          await s.wait(500, a);
          s.mark('bG.6', 'new'); s.mark('bG.8', 'new'); s.show('bR2');
          await s.wait(500, a);
          s.show('bR3');
          await s.wait(400, a);
          s.show('bC');
          await s.wait(400, a);
          s.show('bE');
        } },
      { short: 'FROM, SELECT, WITH', kind: 'how', title: 'Subqueries in FROM and SELECT, and the WITH clause',
        body: ['A subquery in FROM is a **derived table**: its result is used as a table. Here it finds the average salary of each department, and the outer query keeps those above 60,000: IT, Management and Sales. MySQL insists that a derived table has an alias.',
          'A subquery in SELECT must return one value for each row: a **scalar subquery**. It can show the company average next to every salary.',
          'The **WITH** clause, a common table expression, gives the derived table a name first, so the query reads from top to bottom. GATE 2016 used one.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT dept, avg_sal', 'FROM (SELECT dept, AVG(salary) AS avg_sal', '      FROM Employee GROUP BY dept) AS d', 'WHERE avg_sal > 60000;   -- IT 80000, Management 150000, Sales 64000'] },
          { type: 'code', try: true, lines: ['SELECT name, salary,', '       ROUND((SELECT AVG(salary) FROM Employee), 0) AS company_avg', "FROM Employee WHERE dept = 'Sales';   -- 76667 on every row"] },
          { type: 'code', try: true, lines: ['WITH d AS (', '  SELECT dept, AVG(salary) AS avg_sal FROM Employee GROUP BY dept', ')', 'SELECT dept, avg_sal FROM d WHERE avg_sal > 60000;   -- the same 3 rows'],
            caption: 'GeeksforGeeks SQL Q10: a CTE is a "temporary named result set created using the WITH clause". PostgreSQL: CTEs are like "temporary tables that exist just for one query". A view (Lesson 17) is the version that is saved in the database.' },
          { type: 'callout', tone: 'tip', title: 'Rules for derived tables', text: 'MySQL 8.4: "The [AS] tbl_name clause is mandatory because every table in a FROM clause must have a name". The SQL standard also requires the alias; PostgreSQL and SQLite let you leave it out, but write it anyway. A derived table also solves "an aggregate of an aggregate": `AVG(COUNT(*))` is refused ("misuse of aggregate function"), but `SELECT AVG(n) FROM (SELECT COUNT(*) AS n FROM Enrollment GROUP BY roll_no) AS t;` gives 2, the average number of courses per enrolled student.' }],
        async run(s, a) {
          hideAll(s, S2);
          s.show('cT'); s.show('cE');
          s.col('cE', 1, 'hl'); s.col('cE', 2, 'hl');
          await s.wait(500, a);
          s.show('cQ1'); s.show('cQ2'); s.show('cL'); s.show('cD');
          await s.wait(600, a);
          s.mark('cD.0', 'bad'); [1, 2, 3].forEach(r => s.mark('cD.' + r, 'good')); s.show('cW');
          await s.wait(600, a);
          s.show('cS');
          await s.wait(500, a);
          s.show('cH1'); s.show('cH2');
          await s.wait(400, a);
          s.show('cK');
        } },
      { short: 'Correlated', kind: 'concept', title: 'A correlated subquery runs once for each outer row',
        body: ['Now: who earns more than the average of their own department? The inner query must know which department to average, so it uses the outer row\'s department: x.dept equals e.dept. A subquery that refers to the outer query is **correlated**.',
          'It cannot run on its own. For each employee, the inner query runs again with that employee\'s department. Rahul is compared with the IT average, 80,000; Neha with HR, 54,000; Pooja with Sales, 64,000. These three pass. Priya only equals her average.',
          'A plain, or non-correlated, subquery runs once. A correlated one runs again for each outer row.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT e.name, e.dept, e.salary', 'FROM Employee e', 'WHERE e.salary > (SELECT AVG(x.salary) FROM Employee x', '                  WHERE x.dept = e.dept);   -- Rahul, Neha, Pooja'],
            caption: 'DataCamp Q90 and GeeksforGeeks SQL Q16 use exactly this task. The aliases e and x keep the two copies of Employee apart, as in a self join (Lesson 14).' },
          { type: 'code', try: true, lines: ['-- a correlated subquery in SELECT: courses taken by each student', 'SELECT s.name,', '       (SELECT COUNT(*) FROM Enrollment e WHERE e.roll_no = s.roll_no) AS courses', 'FROM Student s;   -- Aarav 3 ... Vihaan 0, Arjun 0'] },
          { type: 'compare', left: { title: 'Non-correlated (simple, nested)', items: ['Does not use the outer query', 'Can run on its own', 'Runs once; the result is reused', 'Example: salary > (SELECT AVG(salary) FROM Employee)'] },
            right: { title: 'Correlated', items: ['Uses a column of the outer row (e.dept)', 'Cannot run on its own', 'Runs again for each outer row', 'Example: x.dept = e.dept inside the subquery'] } },
          { type: 'callout', tone: 'note', title: 'Words and speed', text: 'Sources use "nested" in two ways: DataCamp Q70 calls a non-correlated subquery "nested", while Guru99 DBMS Q22 says correlated subqueries "are also called nested queries". Say "non-correlated" and "correlated" to be clear. Guru99 SQL Q20 says the subquery "is always executed first": true only for a non-correlated one. SQLite: "A correlated subquery is reevaluated each time its result is required. An uncorrelated subquery is evaluated only once." Final Round AI Q41: correlated ones are often slower; real optimizers may rewrite them as joins.' }],
        async run(s, a) {
          hideAll(s, S3);
          s.show('dT'); s.show('dE'); s.show('dC1'); s.show('dC2'); s.show('dC3'); s.show('dC4');
          await s.wait(500, a);
          s.show('dN1'); s.col('dE', 1, 'hl');
          await s.wait(500, a);
          for (let i = 0; i < 10; i++) {
            s.cell('dE', i, 3, AVG[EMP[i][1]]); s.mark('dE.' + i, CORR[i]);
            await s.wait(300, a);
          }
          s.show('dN2'); s.show('dN3');
          await s.wait(500, a);
          s.show('dR'); s.show('dP');
          await s.wait(500, a);
          s.show('dK');
          await s.wait(300, a);
          s.show('dD');
        } },
      { short: 'EXISTS', kind: 'how', title: 'EXISTS and NOT EXISTS, and subquery vs join',
        body: ['**EXISTS** asks a yes-or-no question: does the subquery return at least one row? It ignores what the rows contain, and it is almost always correlated. Which employees are managers? Keep each employee m for whom someone has m\'s emp_id as their manager_id: Priya, Rahul, Neha and Pooja.',
          '**NOT EXISTS** keeps the rows with no match. Who manages nobody? Six employees. With NOT IN, Lesson 10 got zero rows here, because manager_id holds a NULL. NOT EXISTS is not fooled by the NULL.',
          'A join can often give the same rows. Use it when you also need columns from the other table.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT m.name FROM Employee m', 'WHERE EXISTS (SELECT 1 FROM Employee e WHERE e.manager_id = m.emp_id);       -- 4 managers', '',
            'SELECT m.name FROM Employee m', 'WHERE NOT EXISTS (SELECT 1 FROM Employee e WHERE e.manager_id = m.emp_id);   -- 6 rows', '',
            'SELECT name FROM Employee', 'WHERE emp_id NOT IN (SELECT manager_id FROM Employee);   -- 0 rows: the NULL trap'] },
          { type: 'code', try: true, lines: ['-- one question, three ways: students who took CS201 (5 rows each)', "SELECT name FROM Student WHERE roll_no IN (SELECT roll_no FROM Enrollment WHERE course_id = 'CS201');",
            "SELECT s.name FROM Student s WHERE EXISTS (SELECT 1 FROM Enrollment e WHERE e.roll_no = s.roll_no AND e.course_id = 'CS201');",
            "SELECT s.name, e.grade FROM Student s JOIN Enrollment e ON e.roll_no = s.roll_no WHERE e.course_id = 'CS201';", '',
            "-- but a join repeats a student once per match: 9 rows for LIKE 'CS%', against 5 with IN",
            "SELECT s.name FROM Student s JOIN Enrollment e ON e.roll_no = s.roll_no WHERE e.course_id LIKE 'CS%';"] },
          { type: 'table', head: ['', 'IN (subquery)', 'EXISTS (subquery)', 'JOIN'], rows: [
            ['Checks', 'is the value in the list?', 'is there at least one matching row?', 'combines matching rows'],
            ['Columns of the other table in the result?', 'no', 'no', 'yes'],
            ['A student with 2 matches appears', 'once', 'once', 'twice (add DISTINCT)'],
            ['A NULL in the inner list', 'NOT IN: 0 rows', 'NOT EXISTS: still correct', 'LEFT JOIN ... IS NULL: still correct']],
            caption: 'PostgreSQL: the EXISTS subquery "will generally only be executed long enough to determine whether at least one row is returned". Which form is fastest depends on the database: GeeksforGeeks notes "Some optimizers can convert subqueries to joins internally". Check the query plan with EXPLAIN (Lesson 36) rather than guessing.' },
          { type: 'callout', tone: 'interview', title: 'EXISTS vs IN, in two lines', text: 'GeeksforGeeks SQL Q17 and DataCamp Q66 ask it. Say: IN compares a value with the list the subquery returns; EXISTS only checks whether the subquery returns any row, and stops at the first match. NOT EXISTS is safe when the inner column has NULLs; NOT IN is not. SQLite: the values EXISTS returns "have no effect", so `SELECT 1` and `SELECT *` mean the same.' }],
        async run(s, a) {
          hideAll(s, S4);
          s.show('eT'); s.show('eE'); s.show('eC1'); s.show('eC2');
          await s.wait(500, a);
          for (const r of [0, 1, 4, 6]) { s.mark('eE.' + r, 'good'); await s.wait(260, a); }
          s.show('eR1');
          await s.wait(500, a);
          [2, 3, 5, 7, 8, 9].forEach(r => s.mark('eE.' + r, 'new')); s.show('eR2');
          await s.wait(600, a);
          s.col('eE', 2, 'hl'); s.show('eN1'); s.show('eN2');
          await s.wait(500, a);
          s.show('eS');
          await s.wait(400, a);
          s.show('eK'); s.show('eJ');
        } },
      { short: 'ANY, ALL', kind: 'how', title: 'ANY, SOME and ALL: compare with a whole list',
        body: ['**ANY** and **ALL** put a comparison in front of a list. Greater than ANY means greater than at least one value, so greater than the smallest. Greater than ALL means greater than every value, so greater than the largest. SOME is another name for ANY.',
          'Sales salaries are 82,000, 55,000 and 55,000. Greater than ANY of them keeps six employees. Greater than ALL keeps two: Priya and Rahul.',
          'Equals ANY means the same as IN, and not-equal-to ALL means NOT IN. The Playground\'s SQLite has no ANY or ALL, so run the MIN and MAX versions.'],
        blocks: [
          { type: 'code', lines: ['-- MySQL, PostgreSQL, Oracle, SQL Server (not SQLite)', 'SELECT name, salary FROM Employee', "WHERE salary > ANY (SELECT salary FROM Employee WHERE dept = 'Sales');   -- 6 rows", '',
            'SELECT name, salary FROM Employee', "WHERE salary > ALL (SELECT salary FROM Employee WHERE dept = 'Sales');   -- 2 rows: Priya, Rahul"],
            caption: 'SQLite gives "syntax error" for both: its expression grammar has IN, NOT IN and EXISTS, but no ANY, SOME or ALL.' },
          { type: 'code', try: true, lines: ['-- the same answers in SQLite', "SELECT name, salary FROM Employee WHERE salary > (SELECT MIN(salary) FROM Employee WHERE dept = 'Sales');   -- 6 rows",
            "SELECT name, salary FROM Employee WHERE salary > (SELECT MAX(salary) FROM Employee WHERE dept = 'Sales');   -- 2 rows"] },
          { type: 'table', head: ['With a subquery', 'Means', 'Same as (non-empty list, no NULLs)'], rows: [
            ['x > ANY (...)', 'x is greater than at least one value', 'x > (SELECT MIN ...)'], ['x > ALL (...)', 'x is greater than every value', 'x > (SELECT MAX ...)'],
            ['x < ANY (...)', 'x is less than at least one value', 'x < (SELECT MAX ...)'], ['x < ALL (...)', 'x is less than every value', 'x < (SELECT MIN ...)'],
            ['x = ANY (...)', 'x equals some value', 'x IN (...)'], ['x <> ALL (...)', 'x differs from every value', 'x NOT IN (...)']],
            caption: 'MySQL 8.4: "IN is an alias for = ANY", "SOME is an alias for ANY", "NOT IN is an alias for <> ALL". Careful: `x <> ANY (...)` means "x differs from at least one value", not "x is in none of them" (MySQL manual).' },
          { type: 'callout', tone: 'exam', title: 'The empty list: ALL is TRUE, ANY is FALSE', text: 'PostgreSQL: ALL is "true" if all rows yield true, "including the case where the subquery returns no rows"; ANY is "false" when there are no rows. MySQL: the `> ALL` expression "is TRUE if table t2 is empty", but `> (SELECT MAX(...))` of an empty table is NULL. Try it: there is no Finance department, so `SELECT COUNT(*) FROM Employee WHERE salary > (SELECT MAX(salary) FROM Employee WHERE dept = \'Finance\');` gives **0**, while `> ALL` would return every row. The exact SQLite rewrite of `> ALL` is NOT EXISTS: `WHERE NOT EXISTS (SELECT 1 FROM Employee x WHERE x.dept = \'Finance\' AND x.salary >= e.salary)` keeps all 10. GATE 2012 Q51 and GATE 2017 Q46 test exactly this (step 8).' }],
        async run(s, a) {
          hideAll(s, S5);
          s.show('fT'); s.show('fE'); s.show('fS');
          [2, 6, 7].forEach(r => s.mark('fE.' + r, 'hl'));
          await s.wait(600, a);
          s.show('fL1'); [0, 1].forEach(r => s.mark('fE.' + r, 'good')); s.show('fA');
          await s.wait(700, a);
          s.show('fL2'); [2, 3, 4, 5].forEach(r => s.mark('fE.' + r, 'new')); [6, 7, 8, 9].forEach(r => s.mark('fE.' + r, 'dim')); s.show('fY');
          await s.wait(700, a);
          s.show('fE1'); s.show('fE2');
          await s.wait(400, a);
          s.show('fK');
          await s.wait(400, a);
          s.show('fM');
        } },
      { short: 'Interview answer', kind: 'interview', title: 'How to answer "What is a subquery?" and "What is a correlated subquery?"',
        body: ['Interviewers ask "What is a subquery?", want an example, and then ask how a correlated subquery is different. Give a one-line definition and the average salary example. Then the contrast: a plain subquery runs once, on its own; a correlated one uses the outer row and runs once for each row. Keep EXISTS, and the NOT IN trap with NULL, ready as follow-ups.'],
        blocks: [
          { type: 'say', title: 'Definitions', text: 'A subquery is a query nested inside another query, also called an inner query; the outer query uses its result. It can appear in WHERE, HAVING, FROM or SELECT. A correlated subquery refers to a column of the outer query, so it cannot run on its own and is evaluated once for each row of the outer query. A non-correlated subquery is independent and runs once.' },
          { type: 'say', title: '30-second answer', text: 'A subquery is a SELECT inside another statement. For example, to find employees who earn more than the average salary, I write WHERE salary is greater than, in brackets, SELECT AVG of salary FROM Employee. The inner query runs once and returns one value, and the outer query compares every row with it. If I want employees who earn more than their own department\'s average, the inner query must use the outer row\'s department, x.dept equals e.dept. That makes it a correlated subquery: it runs again for each employee. For "not in another table", I prefer NOT EXISTS, because NOT IN returns nothing if the list contains a NULL.' },
          { type: 'qa', items: [
            { q: 'What is a subquery? Give an example.', a: 'A query nested inside another query, whose result the outer query uses. `SELECT name FROM Employee WHERE salary > (SELECT AVG(salary) FROM Employee);` returns Priya, Rahul and Pooja.' },
            { q: 'What is a correlated subquery?', a: 'A subquery that uses a column of the outer query, such as `x.dept = e.dept`. It cannot run alone and is evaluated for each outer row. Employees above their own department\'s average: Rahul, Neha, Pooja.' },
            { q: 'Difference between a nested (non-correlated) and a correlated subquery?', a: 'Non-correlated: independent, runs once, the result is reused. Correlated: depends on the outer row, runs once per outer row, often slower, more flexible.' },
            { q: 'What are the types of subqueries?', a: 'By result: single-row (scalar), multi-row, multi-column. By dependence: non-correlated and correlated. By place: in WHERE / HAVING, in FROM (derived table), in SELECT (scalar).' },
            { q: 'EXISTS vs IN?', a: 'IN checks whether a value is in the list the subquery returns. EXISTS checks only whether any row comes back, and can stop at the first match. NOT EXISTS stays correct with NULLs; NOT IN does not.' },
            { q: 'What is a CTE?', a: 'A common table expression: a temporary named result set defined with WITH, used by one statement. `WITH d AS (SELECT dept, AVG(salary) AS avg_sal FROM Employee GROUP BY dept) SELECT * FROM d WHERE avg_sal > 60000;`' },
          ] },
          { type: 'callout', tone: 'interview', title: 'Where it was asked', text: 'On the general lists counted for this course: "What is a subquery?" on **12** of 20 pages, the correlated subquery on **11** (Guru99 DBMS Q22, GeeksforGeeks SQL Q16, DataCamp Q70, Final Round AI Q41 and others), the types of subquery on 3 (DataCamp Q15, Guru99 Q21, Edureka Q79), CTEs on 3 (GeeksforGeeks Q10, DataCamp Q41, Final Round AI Q29), EXISTS vs IN on 2 (GeeksforGeeks Q17, DataCamp Q66). ANY and ALL were on none of the lists opened: they are exam topics. No company page opened for the course names subqueries in a verified question, so none is tied to a company here.' }],
        async run(s, a) {
          hideAll(s, S6);
          s.show('hT');
          for (let i = 0; i < 5; i++) { await s.wait(320, a); s.show('hB' + i); s.show('hM' + i); }
          await s.wait(400, a);
          s.show('hS'); s.show('hS2');
        } },
      { short: 'Exam + recap', kind: 'recap', title: 'Exam corner and recap',
        body: ['GATE asks subqueries as row counts on small tables. Three rules cover most of them. Greater than ALL over an empty list is true, so every row passes, while greater than ANY over an empty list is false.',
          'NOT EXISTS with EXCEPT finds the students who took every course of a department: nothing is left after removing the courses they took. And WITH names a temporary result that later parts of the query can use.',
          'Next, Lesson 16: classic interview queries, like the second highest salary and deleting duplicates.'],
        blocks: [
          { type: 'table', head: ['Paper', 'What it tests', 'Answer'], rows: [
            ['GATE CSE 2017 Set 2 Q46', 'goals > ALL (Spain: no rows) AND goals > ANY (Germany: 16, 14, 11, 10, 10) on 13 rows', '7'],
            ['GATE CSE 2012 Q51', 'A.Age > ALL (SELECT B.Age FROM B WHERE B.Name = \'Arun\'); B has no Arun', '3 (all rows of A)'],
            ['GATE CSE 2007 Q61', 'NOT EXISTS (s.salary >= e.salary) vs > ANY, for "higher than everyone in department 5"', 'NOT EXISTS (Q1) is correct'],
            ['GATE CSE 2016 Set 2 Q52', 'WITH total (sum per district), total_avg (average of the totals); totals 20, 40, 30, 10', '2 (Bikaner, Churu)'],
            ['GATE CSE 2022 Q46', 'NOT EXISTS (D01 courses EXCEPT the courses student S registered for)', '2 (took both D01 courses)'],
            ['GATE CSE 2014 Set 3 Q54', 'NOT EXISTS (a customer of E with rating <> \'GOOD\')', 'employees whose customers are all GOOD'],
            ['GATE CSE 2010', "class = 'AC' AND EXISTS (passenger with the same pid and age > 65)", 'pids 1, 3'],
            ['GATE CSE 2004 Q53 · UGC NET June 2015', 'WHERE sex = \'M\' GROUP BY dept HAVING AVG(salary) > (SELECT AVG(salary) FROM Employee)', 'male average above the company average']],
            caption: 'Answers are GATE Overflow\'s or examside\'s, not official keys; the counts were re-checked by running the queries in SQLite (ANY / ALL through their rewrites). Full questions, and the GATE 2005 / ISRO 2016 "five most expensive books" query, are in section E of the question bank.' },
          { type: 'code', try: true, lines: ['-- "every" (division): students who took every Electronics course (dept 20: EC201, EC202)', 'SELECT s.name FROM Student s', 'WHERE NOT EXISTS (', '  SELECT course_id FROM Course WHERE dept_id = 20',
            '  EXCEPT', '  SELECT course_id FROM Enrollment e WHERE e.roll_no = s.roll_no', ');   -- Ananya Reddy'],
            caption: 'The pattern of GATE 2022 Q46: required courses EXCEPT taken courses is empty, so NOT EXISTS is true. Relational algebra calls this division (Lesson 31).' },
          { type: 'checklist', items: ['A **subquery** is a SELECT inside another statement; the **inner query** feeds the **outer query**. It can go in WHERE / HAVING, FROM (a **derived table**, with an alias) or SELECT (a **scalar** subquery).',
            '**Single-row** subqueries use = < >; **multi-row** ones need IN, NOT IN, ANY, ALL or EXISTS. A NULL in the list makes NOT IN return nothing.',
            '**Correlated** = uses the outer row (x.dept = e.dept) and runs once per outer row; **non-correlated** runs once.',
            '**EXISTS** checks for at least one row; **NOT EXISTS** is the NULL-safe "not in". A join gives the same rows but repeats on many matches.',
            '**> ANY** = above the smallest, **> ALL** = above the largest; = ANY is IN, <> ALL is NOT IN; ALL over no rows is TRUE. **WITH** (a CTE) names a temporary result.'] }],
        run(s, a) {
          hideAll(s, S7);
          ['kT', 'kG', 'kQ1', 'kA1', 'kQ2', 'kA2', 'kR', 'kW', 'kS1', 'kS2', 'kN'].forEach(t => s.show(t));
          [0, 1, 2, 3, 4, 5, 6].forEach(r => s.mark('kG.' + r, 'good')); [7, 8, 9, 10, 11, 12].forEach(r => s.mark('kG.' + r, 'dim'));
        } },
    ],
  });
})();
