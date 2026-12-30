/* Lesson 14: Self, cross and natural joins, and set operations.
 * Sources for facts (all opened Dec 2026):
 *  - PostgreSQL 19 docs, 7.2.1.1 Joined Tables (postgresql.org/docs/current/queries-table-expressions.html): CROSS JOIN = "a Cartesian
 *    product ... If the tables have N and M rows respectively, the joined table will have N * M rows", equivalent to "INNER JOIN T2 ON TRUE"
 *    and to "FROM T1, T2"; USING "suppresses redundant columns"; "NATURAL is a shorthand form of USING: it forms a USING list consisting of
 *    all column names that appear in both input tables"; "If there are no common column names, NATURAL JOIN behaves like CROSS JOIN";
 *    "NATURAL is considerably more risky since any schema changes ... that cause a new matching column name to be present will cause the
 *    join to combine that new column as well". 7.2.1.2: table aliases are "necessary ... when joining a table to itself".
 *  - PostgreSQL 19 docs, 7.4 Combining Queries (queries-union.html): UNION "eliminates duplicate rows from its result, in the same way as
 *    DISTINCT, unless UNION ALL is used"; INTERSECT "returns all rows that are both in the result of query1 and in the result of query2";
 *    EXCEPT "returns all rows that are in the result of query1 but not in the result of query2"; "union compatible" = "the same number of
 *    columns and the corresponding columns have compatible data types". SELECT reference (sql-select.html): "UNION ALL is usually
 *    significantly quicker than UNION"; INTERSECT ALL gives min(m,n) copies, EXCEPT ALL max(m-n,0).
 *  - SQLite SELECT docs (sqlite.org/lang_select.html): "all the constituent SELECTs must return the same number of result columns";
 *    ORDER BY "may only occur at the end of the entire compound SELECT"; for duplicate removal "NULL values are considered equal to other
 *    NULL values"; NATURAL adds an implicit USING clause with "each of the column names that appear in both"; "Best practice is to avoid
 *    the use of NATURAL joins in any SQL database engine"; "If a SELECT statement ... does not have an ORDER BY clause, the order in which
 *    the rows are returned is undefined"; compound SELECTs "group from left to right".
 *  - MySQL 8.4 docs: Set Operations ("MySQL supports UNION, INTERSECT, and EXCEPT"; result column names "are taken from the column names of
 *    the first query block"; "INTERSECT is evaluated before UNION or EXCEPT"; MINUS "is not supported in MySQL"); JOIN Clause (NATURAL join
 *    = INNER or LEFT JOIN "with a USING clause that names all columns that exist in both tables"; "JOIN, CROSS JOIN, and INNER JOIN are
 *    syntactic equivalents" in MySQL). MySQL 8.0 docs: "INTERSECT was added in MySQL 8.0.31", "EXCEPT was added in MySQL 8.0.31".
 *  - Oracle Database 23 SQL Reference, The UNION [ALL], INTERSECT, MINUS Operators: "The EXCEPT operator is a synonym for MINUS"; columns
 *    "must match in number and must be in the same data type group"; "All set operators have equal precedence".
 *  - GeeksforGeeks "SQL | EQUI Join and NON EQUI JOIN" (updated 15 Jul 2025): equi join on "equality or matching column(s) values"; non-equi
 *    join uses "comparison operator other than equal(=)".
 *  - Interview lists (R2 codes; opened again for this lesson): GS Q12, Q21, Q23, Q31, Q61; DCS Q18, Q34, Q35, Q56, Q69; G9S Q31, Q32, Q41,
 *    Q46; TS Q42, Q43; ES Q5, Q8, Q77, Q94, Q96; GD Q23, Q31; FR Q10; Indeed SQL query list (Advanced bullets 12 and 14).
 *  - PYQs: GATE Overflow (GATE IT 2004 Q74, GATE CSE 2019 Q51, 2014 Set 2 Q54, 2006 Q67, 2010 Q43, 1999 Q1.18, 1994 Q3.8; UGC NET Dec 2014
 *    P2 Q17, Dec 2015 P3 Q61, June 2019 Q33, Dec 2019 Q21; ISRO 2017 Q7), Adda247 (IBPS SO Mains 2024 cycle Q44). See questions.js.
 * Every row count on this page was checked by running the SQL on the sample database (Node's SQLite 3.53.1).
 */
(() => {
  const hideAll = (s, ids) => ids.forEach(i => s.hide(i));
  const S1 = ['aT', 'aE', 'aM', 'aR', 'aN1', 'aN2', 'aN3', 'aC1', 'aC2', 'aK', ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => 'aL' + i)];
  const S2 = ['bT', 'bE', 'bC1', 'bR1', 'bC2', 'bR2', 'bC3', 'bR3', 'bG', 'bQ1', 'bQ2', 'bQ3'];
  const S3 = ['cT', 'cS', 'cX', 'cC', 'cR', 'cN1', 'cN2', 'cN3', 'cN4', 'cN5', 'cN6', ...[0, 1, 2, 3, 4, 5].map(i => 'cL' + i)];
  const S4 = ['dT', 'dH1', 'dS1', 'dD1', 'dR1', 'dH2', 'dS2', 'dI2', 'dR2', 'dU1', 'dU2', 'dW', 'dK'];
  const S5 = ['eT', 'fJ', 'fU', 'fUA', 'fN'];
  const VENN = ['eA', 'eB', 'eL', 'eM', 'eR', 'eQA', 'eQB'];
  const S6 = ['gT', 'gM', 'gI', 'gE', 'gE2', ...VENN];
  const S7 = ['hT', 'hS', 'hS2', ...[0, 1, 2, 3, 4].flatMap(i => ['hB' + i, 'hM' + i])];
  const ry = (top, i, rh = 32) => top + rh * (i + 1) + rh / 2;   // y of the middle of row i of a grid
  // Employee rows in emp_id order: [emp_id, name, manager_id, salary]
  const EMP = [[1, 'Priya Menon', 'NULL', 150000], [2, 'Rahul Verma', 1, 90000], [3, 'Sana Shaikh', 2, 75000], [4, 'Vikram Rao', 2, 75000],
    [5, 'Neha Joshi', 1, 60000], [6, 'Amit Kumar', 5, 48000], [7, 'Pooja Iyer', 1, 82000], [8, 'Karan Mehta', 7, 55000],
    [9, 'Lakshmi Nair', 7, 55000], [10, 'Deepak Singh', 2, 'NULL']];
  const STU3 = [[101, 'Aarav Sharma'], [102, 'Diya Patel'], [103, 'Rohan Iyer']];
  const markVenn = (s, l, m, r) => { [0, 1].forEach(i => s.mark('eL.' + i, l)); [0, 1, 2].forEach(i => s.mark('eM.' + i, m)); [0, 1].forEach(i => s.mark('eR.' + i, r)); };

  DBMS.lesson({
    id: 'self-cross-set-ops',
    summary: 'SELF JOIN (a table joined to itself with two aliases: employee and manager), equi vs non-equi joins, CROSS JOIN and the Cartesian product (N × M rows, and the missing join condition), NATURAL JOIN and USING (and why NATURAL is risky), and the set operations UNION, UNION ALL, INTERSECT and EXCEPT / MINUS with their rules, plus "common records of two tables" and the GATE set-vs-bag questions.',
    minutes: 15,
    askedAs: [
      { q: '"What is the difference between UNION and UNION ALL in SQL?"', src: 'GeeksforGeeks DBMS interview questions, Q31 (also GeeksforGeeks SQL Q12, DataCamp Q34, Final Round AI Q10)' },
      { q: '"What is a SELF JOIN and when is it used?"', src: 'GeeksforGeeks SQL interview questions, Q31 (also Guru99 SQL Q31, Tpoint Tech SQL Q42, DataCamp Q69)' },
      { q: '"What are UNION, MINUS and INTERSECT commands?"', src: 'Edureka SQL interview questions, Q8 (also Guru99 SQL Q41, Tpoint Tech SQL Q43)' },
      { q: '"How to fetch common records from two tables?"', src: 'Guru99 SQL interview questions, Q46 (also DataCamp Q35, Edureka SQL Q94)' },
      { q: '"What is the difference between CROSS JOIN and INNER JOIN?"', src: 'GeeksforGeeks SQL interview questions, Q21' },
      { q: '"What is the difference between cross join and natural join?"', src: 'Edureka SQL interview questions, Q77' },
      { q: '"Which type of SQL JOIN automatically matches rows from two tables using columns that have the same name in both tables?"', src: 'IBPS SO IT Officer Mains, 2024 cycle, Q44 (Adda247 memory-based paper)' },
    ],
    goals: [
      { text: 'SELF JOIN: one table, two aliases, employee and manager', step: 1 },
      { text: 'Comparing rows of one table, and equi vs non-equi joins', step: 2 },
      { text: 'CROSS JOIN: the Cartesian product, N × M rows, and the missing join condition', step: 3 },
      { text: 'NATURAL JOIN and USING, and why NATURAL is risky', step: 4 },
      { text: 'UNION vs UNION ALL, and the rules for set operations', step: 5 },
      { text: 'INTERSECT, EXCEPT / MINUS, and common records of two tables', step: 6 },
      { text: 'A 30-second interview answer', step: 7 },
      { text: 'GATE and govt exam questions: row counts and set vs bag semantics', step: 8 },
    ],
    build(s) {
      // ---- step 1: self join, employee e and manager m
      s.tag('aT', 400, 22, 'One table, two roles: e is the employee, m is the manager', 'title');
      s.grid('aE', 140, 64, { title: 'Employee e (the employee)', cols: ['emp_id', 'name', 'manager_id'], w: [50, 116, 86], rh: 28, fk: [2], rows: EMP.map(r => [r[0], r[1], r[2]]) });
      s.grid('aM', 402, 64, { title: 'Employee m (the manager)', cols: ['emp_id', 'name'], w: [50, 116], rh: 28, key: [0], rows: EMP.map(r => [r[0], r[1]]) });
      let k = 0;
      EMP.forEach((r, i) => { if (r[2] !== 'NULL') s.link('aL' + k++, [266, ry(64, i, 28)], [319, ry(64, r[2] - 1, 28)]); });
      const RES = EMP.filter(r => r[2] !== 'NULL').map(r => [r[1], EMP[r[2] - 1][1]]);
      s.grid('aR', 660, 64, { title: 'Result: 9 rows (LEFT JOIN: 10)', cols: ['employee', 'manager'], w: [116, 116], rh: 28, hide: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
        rows: [...RES, ['Priya Menon', 'NULL']] });
      s.tag('aN1', 150, 402, 'Priya: manager_id NULL → no match', 'bad');
      s.tag('aN2', 402, 402, 'Rahul matched 3 times', 'plain');
      s.tag('aN3', 660, 402, 'LEFT JOIN keeps Priya, with NULL', 'note');
      s.tag('aC1', 400, 450, 'SELECT e.name AS employee, m.name AS manager', 'code');
      s.tag('aC2', 400, 486, 'FROM Employee e JOIN Employee m ON e.manager_id = m.emp_id;', 'code');
      s.tag('aK', 400, 532, 'The same table written twice: the aliases e and m tell the copies apart', 'good');
      // ---- step 2: compare rows of one table (same salary), equi vs non-equi
      s.tag('bT', 400, 22, 'Compare rows of one table: who earns the same salary?', 'title');
      s.grid('bE', 160, 60, { title: 'Employee (a and b are copies)', cols: ['emp_id', 'name', 'salary'], w: [52, 120, 76], rh: 30, key: [0], rows: EMP.map(r => [r[0], r[1], r[3]]) });
      s.tag('bC1', 580, 72, 'ON a.salary = b.salary', 'code');
      s.tag('bR1', 580, 110, '13 rows: every row also matches itself', 'bad');
      s.tag('bC2', 580, 160, '... AND a.emp_id <> b.emp_id', 'code');
      s.tag('bR2', 580, 198, '4 rows: each pair comes twice', 'note');
      s.tag('bC3', 580, 248, '... AND a.emp_id < b.emp_id', 'code');
      s.tag('bR3', 580, 286, '2 rows: each pair once', 'good');
      s.grid('bG', 580, 332, { title: 'Result', cols: ['emp1', 'emp2', 'salary'], w: [110, 110, 70], rh: 30, hide: [0, 1],
        rows: [['Sana Shaikh', 'Vikram Rao', 75000], ['Karan Mehta', 'Lakshmi Nair', 55000]] });
      s.tag('bQ1', 400, 456, 'Equi join: the condition uses =   (a.salary = b.salary)', '');
      s.tag('bQ2', 400, 496, 'Non-equi join: <, >, <>, BETWEEN ...   (a.emp_id < b.emp_id)', '');
      s.tag('bQ3', 400, 538, "Deepak's salary is NULL: NULL = NULL is not true, so he pairs with no one", 'plain');
      // ---- step 3: cross join 3 x 2
      s.tag('cT', 400, 22, 'CROSS JOIN: every row with every row (the Cartesian product)', 'title');
      s.grid('cS', 140, 70, { title: 'Student (3 rows)', cols: ['roll_no', 'name'], w: [60, 120], rows: STU3 });
      s.tag('cX', 140, 234, '×', 'big');
      s.grid('cC', 140, 282, { title: 'Course (2 rows)', cols: ['course_id', 'credits'], w: [76, 64], rows: [['CS201', 4], ['CS202', 4]] });
      s.grid('cR', 570, 70, { title: 'Student CROSS JOIN Course: 3 × 2 = 6 rows', cols: ['roll_no', 'name', 'course_id', 'credits'], w: [60, 118, 76, 60], hide: [0, 1, 2, 3, 4, 5],
        rows: STU3.flatMap(r => [[...r, 'CS201', 4], [...r, 'CS202', 4]]) });
      [0, 1, 2, 3, 4, 5].forEach(i => s.link('cL' + i, [230, ry(70, Math.floor(i / 2))], [413, ry(70, i)]));
      s.tag('cN1', 570, 328, 'Rows multiply: 3 × 2 = 6 · columns add: 2 + 2 = 4', 'good');
      s.tag('cN2', 570, 368, 'Whole sample: Student × Course = 10 × 8 = 80 rows', 'note');
      s.tag('cN3', 400, 420, 'FROM Student, Course with no join condition = this same cross product', 'bad');
      s.tag('cN4', 400, 460, 'SELECT * FROM Student CROSS JOIN Course;', 'code');
      s.tag('cN5', 400, 500, 'GATE IT 2004 Q74: a 3-row and a 2-row table → 6 rows and 5 columns', 'plain');
      s.tag('cN6', 400, 538, 'Add a matching condition (ON or WHERE) and it becomes an inner join', 'good');
      // ---- step 4: natural join and USING
      s.tag('dT', 400, 22, 'NATURAL JOIN matches every column that has the same name', 'title');
      s.tag('dH1', 400, 52, 'Student NATURAL JOIN Department', 'code');
      s.grid('dS1', 230, 94, { title: 'Student', cols: ['roll_no', 'name', 'dept_id', 'city', 'cgpa', 'year'], w: [62, 54, 64, 50, 50, 46], rows: [] });
      s.grid('dD1', 610, 94, { title: 'Department', cols: ['dept_id', 'dept_name', 'building', 'budget'], w: [64, 90, 70, 60], rows: [] });
      s.tag('dR1', 400, 166, 'Only shared name: dept_id → 9 rows, dept_id shown once', 'good');
      s.tag('dH2', 400, 222, 'Student NATURAL JOIN Instructor', 'code');
      s.grid('dS2', 230, 264, { title: 'Student', cols: ['roll_no', 'name', 'dept_id', 'city', 'cgpa', 'year'], w: [62, 54, 64, 50, 50, 46], rows: [] });
      s.grid('dI2', 610, 264, { title: 'Instructor', cols: ['inst_id', 'name', 'dept_id', 'salary'], w: [64, 60, 64, 64], rows: [] });
      s.tag('dR2', 400, 344, 'Shares name AND dept_id → a student must have an instructor\'s name → 0 rows', 'bad');
      s.tag('dU1', 400, 398, 'Student JOIN Instructor USING (dept_id)', 'code');
      s.tag('dU2', 400, 436, 'USING: you choose the column → 15 rows', 'good');
      s.tag('dW', 400, 484, 'No shared name at all? NATURAL JOIN acts as a CROSS JOIN (Student, Account: 30 rows)', 'note');
      s.tag('dK', 400, 528, 'SQLite and PostgreSQL docs: a new or renamed column can silently change a NATURAL join', 'plain');
      // ---- steps 5 and 6: one Venn picture, A = cgpa >= 8, B = took CS201
      s.tag('eT', 400, 22, 'Set operations combine the rows of two queries', 'title');
      s.tag('fJ', 400, 56, 'Joins put columns side by side · set operations stack rows', 'plain');
      s.ring('eA', 310, 235, 150, 'A: cgpa ≥ 8', '#3b82f6');
      s.ring('eB', 490, 235, 150, 'B: took CS201', '#a855f7');
      s.grid('eL', 228, 190, { cols: ['A only'], w: [112], rh: 28, rows: [['106 Ananya'], ['110 Ishita']] });
      s.grid('eM', 400, 176, { cols: ['A and B'], w: [92], rh: 28, rows: [['101 Aarav'], ['102 Diya'], ['108 Meera']] });
      s.grid('eR', 572, 190, { cols: ['B only'], w: [112], rh: 28, rows: [['103 Rohan'], ['104 Sneha']] });
      s.tag('eQA', 400, 410, 'A: SELECT roll_no FROM Student WHERE cgpa >= 8', 'code');
      s.tag('eQB', 400, 446, "B: SELECT roll_no FROM Enrollment WHERE course_id = 'CS201'", 'code');
      s.tag('fU', 210, 494, 'A UNION B → 7 rows, each once', 'good');
      s.tag('fUA', 590, 494, 'A UNION ALL B → 10 rows: 3 twice', 'note');
      s.tag('fN', 400, 538, 'Same number of columns · compatible types · names from the first query', 'plain');
      s.tag('gT', 400, 22, 'INTERSECT: in both · EXCEPT: in the first, not in the second', 'title');
      s.tag('gM', 400, 56, 'Oracle calls EXCEPT "MINUS" · MySQL has INTERSECT and EXCEPT from 8.0.31', 'plain');
      s.tag('gI', 200, 494, 'A INTERSECT B → 101, 102, 108', 'good');
      s.tag('gE', 600, 494, 'A EXCEPT B → 106, 110', 'note');
      s.tag('gE2', 400, 538, 'B EXCEPT A → 103, 104: the order matters', 'plain');
      // ---- step 7: interview summary
      s.tag('hT', 400, 40, 'Five tools, one line each', 'title');
      [['SELF JOIN', '#0f766e', 'one table, two aliases: employee → manager'], ['CROSS JOIN', '#9a3412', 'every pair, no condition: 10 × 8 = 80 rows'],
        ['NATURAL JOIN', '#6d28d9', 'joins on all same-named columns (risky)'], ['UNION / UNION ALL', '#1d4ed8', 'UNION drops duplicates, UNION ALL keeps them'],
        ['INTERSECT / EXCEPT', '#be185d', 'rows in both · rows only in the first (MINUS)']].forEach(([b, c, m], i) => {
        s.bar('hB' + i, 150, 100 + i * 78, 220, 48, b, c); s.tag('hM' + i, 530, 100 + i * 78, m, ''); });
      s.tag('hS', 400, 480, 'Joins put columns side by side · set operations stack rows', 'good');
      s.tag('hS2', 400, 524, 'Set operations need the same number of columns, with compatible types', 'plain');
      // ---- step 8: GATE CSE 2014 Set 2 Q54 (set vs bag semantics)
      s.tag('kT', 400, 26, 'GATE 2014 (Set 2) Q54: duplicates change the answer', 'title');
      s.grid('kR', 110, 84, { title: 'R', cols: ['a'], w: [60], rows: [[1], [1], [2]] });
      s.grid('kS', 230, 84, { title: 'S', cols: ['a'], w: [60], rows: [[1], [1], [3]] });
      s.tag('k8', 170, 262, 'SQL tables are bags: rows may repeat', 'note');
      s.tag('k1', 560, 80, 'R WHERE a IN (SELECT S.a FROM S)', 'code');
      s.tag('k1r', 560, 114, '2 rows: 1, 1 (the target)', 'good');
      s.tag('k2', 560, 162, '(A) R, S WHERE R.a = S.a', 'code');
      s.tag('k2r', 560, 196, '4 rows: each 1 meets two 1s', 'bad');
      s.tag('k3', 560, 244, '(B) SELECT DISTINCT R.* ...', 'code');
      s.tag('k3r', 560, 278, "1 row: R's own duplicate is lost", 'bad');
      s.tag('k4', 560, 326, '(C) R join (SELECT DISTINCT a FROM S)', 'code');
      s.tag('k4r', 560, 360, '2 rows: always the same ✓', 'good');
      s.tag('k5', 400, 420, 'Set semantics: UNION, INTERSECT and EXCEPT remove duplicates', 'plain');
      s.tag('k6', 400, 458, 'Bag semantics: UNION ALL keeps them (m + n copies)', 'plain');
      s.tag('k7', 400, 510, 'Next: Lesson 15, subqueries (IN, EXISTS, correlated)', 'good');
    },
    steps: [
      { short: 'Self join', kind: 'concept', title: 'SELF JOIN: a table joined to itself',
        body: ['Who is each employee\'s manager? In the Employee table, manager_id holds the emp_id of another employee. Lesson 7 called this a self-referencing foreign key. So the manager\'s name is in the same table, just in a different row.',
          'A **self join** joins a table to itself. Write the table twice with two aliases: e for the employee and m for the manager. Then match e\'s manager_id with m\'s emp_id. The database treats e and m as two copies of one table.',
          'Nine rows come back. Priya has no manager, so the inner join drops her. A LEFT JOIN keeps her, with NULL as the manager.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT e.name AS employee, m.name AS manager', 'FROM Employee e', 'JOIN Employee m ON e.manager_id = m.emp_id;   -- 9 rows'],
            caption: 'There is no SELF JOIN keyword. It is an ordinary JOIN (inner or outer) in which both sides are the same table.' },
          { type: 'code', try: true, lines: ['SELECT e.name AS employee, COALESCE(m.name, \'No manager\') AS manager', 'FROM Employee e', 'LEFT JOIN Employee m ON e.manager_id = m.emp_id;   -- 10 rows: Priya, No manager'] },
          { type: 'callout', tone: 'tip', title: 'The aliases are not optional', text: 'The PostgreSQL manual: table aliases are "necessary to use ... when joining a table to itself". Without them, `SELECT name FROM Employee JOIN Employee ON manager_id = emp_id;` fails in SQLite with "ambiguous column name: name". UGC NET (December 2014) asked this: "Implementation of self-join is possible in SQL with table alias" is the true statement.' }],
        async run(s, a) {
          s.show('aT'); s.show('aE'); s.show('aM'); s.show('aR');
          s.col('aE', 2, 'hl'); s.col('aM', 0, 'hl');
          await s.wait(500, a);
          for (let i = 0; i < 9; i++) { s.show('aL' + i); s.show('aR.' + i); await s.wait(220, a); }
          s.mark('aE.0', 'bad'); s.show('aN1');
          await s.wait(500, a);
          s.mark('aM.1', 'hl'); s.show('aN2');
          await s.wait(500, a);
          s.show('aR.9'); s.mark('aR.9', 'new'); s.show('aN3');
          await s.wait(500, a);
          s.show('aC1'); s.show('aC2');
          await s.wait(400, a);
          s.show('aK');
        } },
      { short: 'Compare rows', kind: 'example', title: 'Comparing rows of one table, and equi vs non-equi joins',
        body: ['Self joins also compare rows with each other. Which employees earn the same salary? Join Employee a with Employee b on equal salary. But every row also matches itself, so thirteen rows come back.',
          'Add "a\'s emp_id is not equal to b\'s" and the self-pairs go, but each pair still comes twice: Sana with Vikram, and Vikram with Sana. Use less-than instead, and each pair comes once: two rows.',
          'A join whose condition uses only equals is an **equi join**. A condition with less-than, greater-than or not-equal makes it a **non-equi join**.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT a.name AS emp1, b.name AS emp2, a.salary', 'FROM Employee a', 'JOIN Employee b ON a.salary = b.salary AND a.emp_id < b.emp_id;   -- 2 rows'],
            caption: 'Sana and Vikram (75000), Karan and Lakshmi (55000). Deepak\'s salary is NULL, and NULL = NULL is not true (Lesson 10), so he never pairs.' },
          { type: 'code', try: true, lines: ['-- how many people report to each manager?', 'SELECT m.name AS manager, COUNT(*) AS reports', 'FROM Employee e', 'JOIN Employee m ON e.manager_id = m.emp_id', 'GROUP BY m.emp_id, m.name;   -- Priya 3, Rahul 3, Neha 1, Pooja 2'] },
          { type: 'code', try: true, lines: ['-- who earns more than their manager? (0 rows in the sample)', 'SELECT e.name, e.salary, m.name AS manager, m.salary AS manager_salary', 'FROM Employee e', 'JOIN Employee m ON e.manager_id = m.emp_id', 'WHERE e.salary > m.salary;',
            'BEGIN; UPDATE Employee SET salary = 95000 WHERE emp_id = 3;   -- give Sana a raise', 'SELECT e.name, e.salary, m.name AS manager, m.salary AS manager_salary', 'FROM Employee e JOIN Employee m ON e.manager_id = m.emp_id', 'WHERE e.salary > m.salary;   -- 1 row: Sana 95000 > Rahul 90000', 'ROLLBACK;'],
            caption: 'A classic practice task. The comparison `e.salary > m.salary` is a non-equi condition on top of the equi join `e.manager_id = m.emp_id`.' },
          { type: 'compare', left: { title: 'Equi join', items: ['The join condition uses = only', 'e.manager_id = m.emp_id', 'Most joins: foreign key = primary key', 'NATURAL JOIN and USING are equi joins'] },
            right: { title: 'Non-equi join', items: ['The condition uses <, >, <=, >=, <> or BETWEEN', 'a.emp_id < b.emp_id', 'Used for pairs, ranges and rankings', 'GeeksforGeeks: "comparison operator other than equal(=)"'] } }],
        run(s, a) {
          hideAll(s, S1);
          ['bT', 'bE', 'bC1', 'bR1', 'bC2', 'bR2', 'bC3', 'bR3', 'bG', 'bQ1', 'bQ2', 'bQ3'].forEach(t => s.show(t));
          [2, 3].forEach(r => s.mark('bE.' + r, 'hl')); [7, 8].forEach(r => s.mark('bE.' + r, 'new')); s.mark('bE.9', 'dim');
          s.show('bG.0'); s.show('bG.1'); s.mark('bG.0', 'hl'); s.mark('bG.1', 'new');
        } },
      { short: 'CROSS JOIN', kind: 'how', title: 'CROSS JOIN: every row with every row',
        body: ['A **CROSS JOIN** pairs every row of one table with every row of the other, with no condition at all. This is the Cartesian product. Three students and two courses give six rows. The rows multiply, and the columns add up.',
          'It is useful when you really want every combination, like a blank marks sheet with one row per student per course: ten students times eight courses is eighty rows.',
          'More often it happens by mistake. Write two tables with a comma and forget the join condition, and you get the cross product. Add the condition, and it becomes an inner join.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT s.name, c.course_id', 'FROM Student s CROSS JOIN Course c', "WHERE s.roll_no IN (101, 102, 103) AND c.course_id IN ('CS201', 'CS202');   -- 3 × 2 = 6 rows"] },
          { type: 'code', try: true, lines: ['SELECT COUNT(*) FROM Student CROSS JOIN Course;      -- 80 = 10 × 8', 'SELECT COUNT(*) FROM Student, Department;           -- 40: comma, no condition',
            'SELECT COUNT(*) FROM Student s, Department d', 'WHERE s.dept_id = d.dept_id;                         -- 9: now it is an inner join'] },
          { type: 'compare', left: { title: 'CROSS JOIN', items: ['Cartesian product: N × M rows', 'No join condition', 'Every row meets every row', 'Rare on purpose: all combinations'] },
            right: { title: 'INNER JOIN', items: ['Only the pairs that satisfy the condition', 'Needs ON (or a WHERE condition)', 'Student with Department: 9 rows', 'The everyday join'] } },
          { type: 'callout', tone: 'exam', title: 'Exams: count the rows, add the columns', text: '**GATE IT 2004 Q74**: student has 3 rows and 3 columns, department 2 rows and 2 columns; `Select * from student, department` gives **6 rows and 5 columns**. **GATE CSE 2019 Q51**: a query with `FROM Student S, Performance P` and no join condition pairs every student with every high mark, so all 5 students come back. GeeksforGeeks SQL Q21 and Guru99 SQL Q32 ask "cross join vs inner join"; Guru99 adds that a cross join plus a WHERE condition "will work like an INNER JOIN".' }],
        async run(s, a) {
          hideAll(s, S2);
          s.show('cT'); s.show('cS'); s.show('cX'); s.show('cC'); s.show('cR');
          await s.wait(500, a);
          for (let i = 0; i < 6; i++) { s.show('cL' + i); s.show('cR.' + i); s.mark('cR.' + i, i % 2 ? 'new' : 'hl'); await s.wait(260, a); }
          s.show('cN1');
          await s.wait(500, a);
          s.show('cN2');
          await s.wait(500, a);
          s.show('cN3'); s.show('cN4');
          await s.wait(500, a);
          s.show('cN5'); s.show('cN6');
        } },
      { short: 'NATURAL, USING', kind: 'how', title: 'NATURAL JOIN and USING',
        body: ['A **NATURAL JOIN** writes the condition for you. It joins on every column name the two tables share, and shows each shared column only once. Student and Department share just dept_id, so this gives the same nine rows as the inner join.',
          'The danger is a shared name that means something else. Student and Instructor share dept_id, but they also share name. So a natural join wants the same department and the same name, and zero rows come back.',
          '**USING** is the safer middle way: you list the shared column yourself. Joining Student and Instructor using dept_id gives fifteen rows.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT * FROM Student NATURAL JOIN Department;         -- 9 rows, 9 columns (dept_id once)',
            'SELECT * FROM Student JOIN Department USING (dept_id);  -- the same',
            'SELECT * FROM Student s JOIN Department d ON s.dept_id = d.dept_id;   -- 9 rows, 10 columns (dept_id twice)'] },
          { type: 'code', try: true, lines: ['SELECT COUNT(*) FROM Student NATURAL JOIN Instructor;          -- 0: name AND dept_id must match',
            'SELECT COUNT(*) FROM Student JOIN Instructor USING (dept_id);  -- 15: dept_id only',
            'SELECT COUNT(*) FROM Student NATURAL JOIN Account;             -- 30: no shared name, so 10 × 3'] },
          { type: 'callout', tone: 'warning', title: 'Why the manuals say avoid NATURAL', text: 'The SQLite manual: "Best practice is to avoid the use of NATURAL joins in any SQL database engine", because the reader cannot see the join columns and "Any ALTER TABLE that adds or renames a column can change the meaning of a NATURAL join". The PostgreSQL manual calls NATURAL "considerably more risky" than USING, and adds: "If there are no common column names, NATURAL JOIN behaves like CROSS JOIN."' },
          { type: 'callout', tone: 'exam', title: 'Asked in IBPS SO', text: 'IBPS SO IT Officer Mains (2024 cycle, Q44): "Which type of SQL JOIN automatically matches rows from two tables using columns that have the same name in both tables?" Answer: **Natural Join**. Edureka SQL Q77 asks "cross join vs natural join": a cross join pairs every row with every row; a natural join matches on the same-named columns.' }],
        async run(s, a) {
          hideAll(s, S3);
          s.show('dT'); s.show('dH1'); s.show('dS1'); s.show('dD1');
          await s.wait(400, a);
          s.col('dS1', 2, 'hl'); s.col('dD1', 0, 'hl');
          await s.wait(500, a);
          s.show('dR1');
          await s.wait(600, a);
          s.show('dH2'); s.show('dS2'); s.show('dI2');
          await s.wait(400, a);
          s.col('dS2', 1, 'hl'); s.col('dS2', 2, 'hl'); s.col('dI2', 1, 'hl'); s.col('dI2', 2, 'hl');
          await s.wait(500, a);
          s.show('dR2');
          await s.wait(600, a);
          s.show('dU1'); s.show('dU2');
          await s.wait(500, a);
          s.show('dW');
          await s.wait(400, a);
          s.show('dK');
        } },
      { short: 'UNION', kind: 'how', title: 'UNION and UNION ALL',
        body: ['Joins put columns side by side. **Set operations** stack the rows of two queries into one result. Take two lists of roll numbers. A: students with a CGPA of 8 or more. B: students who took CS201.',
          '**UNION** returns every roll number that is in A or in B, once. That is seven rows. **UNION ALL** just appends B to A and keeps the duplicates, so the three students in both lists appear twice: ten rows. With no duplicate check, UNION ALL is usually faster.',
          'Both queries must return the same number of columns, with compatible types. The column names come from the first query.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT roll_no FROM Student WHERE cgpa >= 8', 'UNION', "SELECT roll_no FROM Enrollment WHERE course_id = 'CS201';   -- 7 rows",
            '', 'SELECT roll_no FROM Student WHERE cgpa >= 8', 'UNION ALL', "SELECT roll_no FROM Enrollment WHERE course_id = 'CS201';   -- 10 rows: 101, 102, 108 twice"] },
          { type: 'table', head: ['Rule', 'Source'], rows: [
            ['Same number of columns in every query; corresponding columns of compatible types ("union compatible")', 'PostgreSQL 7.4; Oracle: "same data type group"'],
            ['The result\'s column names come from the first query', 'MySQL 8.4 Set Operations'],
            ['One ORDER BY, at the very end; it sorts the whole result', 'SQLite SELECT; MySQL 8.4'],
            ['Duplicates are removed by default; ALL keeps them', 'PostgreSQL, MySQL, SQLite'],
            ['For removing duplicates, two NULLs count as equal', 'SQLite SELECT']],
            caption: 'Without ORDER BY, the order of the rows is not defined (SQLite manual), so never rely on UNION to sort.' },
          { type: 'code', try: true, lines: ['SELECT name AS person FROM Student', 'UNION', 'SELECT holder FROM Account', 'ORDER BY person;   -- 10 rows: the 3 account holders are also students'],
            caption: 'The column is called person, from the first query. Now try `SELECT roll_no, name FROM Student UNION SELECT holder FROM Account;` and SQLite refuses: "SELECTs to the left and right of UNION do not have the same number of result columns".' },
          { type: 'callout', tone: 'interview', title: 'The most asked question of this lesson', text: '"What is the difference between UNION and UNION ALL?" is on 8 of the 20 interview lists counted for this course (GeeksforGeeks DBMS Q31 and SQL Q12, DataCamp Q34, Final Round AI Q10, and others). Say: UNION combines the results and removes duplicate rows; UNION ALL keeps every row, so it is faster; both need the same number of columns with compatible types.' }],
        async run(s, a) {
          hideAll(s, S4); hideAll(s, ['gT', 'gM', 'gI', 'gE', 'gE2']);
          s.show('eT'); s.show('fJ'); s.show('eA'); s.show('eB'); s.show('eQA'); s.show('eQB');
          markVenn(s, null, null, null);
          await s.wait(400, a);
          s.show('eL'); s.show('eM'); s.show('eR');
          await s.wait(600, a);
          markVenn(s, 'good', 'good', 'good'); s.show('fU');
          await s.wait(700, a);
          markVenn(s, 'good', 'new', 'good'); s.show('fUA');
          await s.wait(500, a);
          s.show('fN');
        } },
      { short: 'INTERSECT, EXCEPT', kind: 'compare', title: 'INTERSECT, EXCEPT (MINUS) and common records',
        body: ['**INTERSECT** returns the rows that are in both results: 101, 102 and 108, the toppers who took CS201. **EXCEPT** returns the rows of the first result that are not in the second: 106 and 110. Swap the two queries and EXCEPT gives 103 and 104, so the order matters.',
          'Oracle calls EXCEPT **MINUS**. MySQL added INTERSECT and EXCEPT only in version 8.0.31.',
          'A common task is to fetch the records common to two tables. Student names INTERSECT Account holders gives Aarav, Diya and Rohan.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT roll_no FROM Student WHERE cgpa >= 8', 'INTERSECT', "SELECT roll_no FROM Enrollment WHERE course_id = 'CS201';   -- 101, 102, 108", '',
            'SELECT roll_no FROM Student WHERE cgpa >= 8', 'EXCEPT', "SELECT roll_no FROM Enrollment WHERE course_id = 'CS201';   -- 106, 110"] },
          { type: 'code', try: true, lines: ['-- common records of two tables', 'SELECT name FROM Student INTERSECT SELECT holder FROM Account;   -- 3 names', '-- the same with a join', 'SELECT DISTINCT s.name FROM Student s JOIN Account a ON s.name = a.holder;', '',
            '-- students with no enrollment (Lesson 13 used LEFT JOIN ... IS NULL)', 'SELECT roll_no FROM Student EXCEPT SELECT roll_no FROM Enrollment;   -- 107, 109'],
            caption: 'Guru99 SQL Q46 and Edureka SQL Q94 answer "fetch common records" with `INTERSECT` (on student IDs). INTERSECT compares whole rows: list only the columns that should match.' },
          { type: 'table', head: ['Operator', 'Returns', 'Here', 'Other names'], rows: [
            ['UNION', 'rows in A or B, once', '7', ''], ['UNION ALL', 'all rows of A, then all of B', '10', ''],
            ['INTERSECT', 'rows in both A and B', '3', 'MySQL: from 8.0.31'], ['EXCEPT', 'rows of A that are not in B', '2', 'Oracle: MINUS; MySQL: from 8.0.31']],
            caption: 'MySQL 8.4: MINUS "is not supported in MySQL". Oracle 23: "The EXCEPT operator is a synonym for MINUS". In relational algebra (Lesson 31) these are ∪, ∩ and −, and a cross join is ×.' },
          { type: 'compare', left: { title: 'Join', items: ['Combines columns: rows side by side', 'Tables can have different columns', 'Matches rows by a condition', 'NULL never matches NULL'] },
            right: { title: 'Set operation', items: ['Combines rows: one result under the other', 'Queries need the same number of columns', 'Compares whole rows', 'Two NULLs count as the same row'] } }],
        run(s, a) {
          hideAll(s, S5);
          s.show('gT'); s.show('gM');
          VENN.forEach(t => s.show(t));
          markVenn(s, 'new', 'good', 'dim');
          ['gI', 'gE', 'gE2'].forEach(t => s.show(t));
        } },
      { short: 'Interview answer', kind: 'interview', title: 'How to answer "UNION vs UNION ALL" and "What is a self join?"',
        body: ['Interviewers ask these as short follow-ups after "types of joins". Give a one-line definition, one example from the same sample tables, and the one fact that separates the pair: duplicates for UNION, aliases for the self join, and the missing condition for the cross join.'],
        blocks: [
          { type: 'say', title: 'Definitions', text: 'A self join joins a table to itself, using two aliases. A cross join returns every combination of rows of two tables, the Cartesian product. A natural join joins on all columns with the same name. Set operations combine the rows of two queries: UNION, UNION ALL, INTERSECT and EXCEPT, which Oracle calls MINUS.' },
          { type: 'say', title: '30-second answer', text: 'UNION combines the results of two queries and removes duplicate rows; UNION ALL keeps every row, so it is faster. Both need the same number of columns with compatible types. For example, students with a CGPA of 8 or more, combined with students who took CS201, give seven rows with UNION and ten with UNION ALL. A self join is used when rows of one table relate to each other, like employees and their managers in one Employee table: I join Employee e to Employee m on e.manager_id equals m.emp_id. With a LEFT JOIN, the top manager also appears, with NULL.' },
          { type: 'qa', items: [
            { q: 'What is the difference between UNION and UNION ALL?', a: 'UNION removes duplicate rows from the combined result; UNION ALL keeps all of them and skips the duplicate check, so it is usually faster. Here: 7 rows vs 10.' },
            { q: 'What is a self join, and when is it used?', a: 'A table joined to itself with two aliases, for rows that relate to rows of the same table: employee and manager, pairs with the same salary, students from the same city.' },
            { q: 'How do you fetch the common records of two tables?', a: '`SELECT name FROM Student INTERSECT SELECT holder FROM Account;` (Aarav, Diya, Rohan). An inner join on the matching columns, with DISTINCT, gives the same names.' },
            { q: 'What is the difference between CROSS JOIN and INNER JOIN?', a: 'A cross join has no condition and returns N × M rows; an inner join returns only the pairs that satisfy its ON condition. A cross join with a matching WHERE condition acts as an inner join.' },
            { q: 'What are UNION, MINUS and INTERSECT?', a: 'Set operators. UNION: rows from either query, without duplicates. INTERSECT: rows returned by both. MINUS (EXCEPT in standard SQL, PostgreSQL, SQLite and MySQL 8.0.31+): rows of the first query that are not in the second.' },
            { q: 'What is a natural join, and why is it risky?', a: 'A join on every column with the same name in both tables, each shown once. If two tables share a name that means something else (Student.name and Instructor.name), or a column is added later, the join silently changes.' },
          ] },
          { type: 'callout', tone: 'interview', title: 'Where it was asked', text: 'On the general lists counted for this course: UNION vs UNION ALL on **8** of 20 pages (and UNION or set operators as a topic on 11), self join on **6** (GeeksforGeeks SQL Q31, Guru99 Q31, DataCamp Q69, Tpoint Tech Q42, Edureka Q5, Indeed), "UNION, MINUS and INTERSECT" on **5**, common records of two tables on **4** (Guru99 Q46, DataCamp Q35, Edureka Q94, Indeed). No company page opened for the course names these topics, so no question here is tied to a company.' }],
        async run(s, a) {
          hideAll(s, S6);
          s.show('hT');
          for (let i = 0; i < 5; i++) { await s.wait(320, a); s.show('hB' + i); s.show('hM' + i); }
          await s.wait(400, a);
          s.show('hS'); s.show('hS2');
        } },
      { short: 'Exam + recap', kind: 'recap', title: 'Exam corner and recap',
        body: ['GATE tests these topics with counting. A cross join of m rows and n rows has m times n rows. A natural join can have anything from zero up to m times n rows. If the shared column is a key of one table, each row of the other table matches at most once.',
          'GATE also tests duplicates. SQL tables are bags: the same row may appear twice. In GATE 2014, a join with a table that has repeated values multiplied the rows, while the IN query did not. UNION, INTERSECT and EXCEPT use set semantics and remove duplicates. UNION ALL uses bag semantics. Next, Lesson 15: subqueries.'],
        blocks: [
          { type: 'table', head: ['Paper', 'What it tests', 'Answer'], rows: [
            ['GATE IT 2004 Q74', 'Select * from student (3 rows, 3 cols), department (2 rows, 2 cols)', '6 rows and 5 columns'],
            ['GATE CSE 2019 Q51', 'FROM Student S, Performance P with no join condition, GROUP BY name', '5 rows (all with sum 452)'],
            ['GATE CSE 1999 Q1.18 · ISRO 2016 Q53', 'Maximum and minimum size of R (m tuples) join S (n tuples)', 'mn and 0'],
            ['UGC NET Dec 2019 Q21', 'Maximum size of R1(x, y) natural join R2(y, z), 50 and 30 tuples', '1500'],
            ['GATE CSE 2010 Q43', 'R(A, B, C) with B → A, A → C (200 tuples) natural join S(B, D, E) (100 tuples): maximum', '100 (B is a key of R)'],
            ['ISRO 2017 Q7', 'Natural join of two projections of one 4-row table on Department', '4'],
            ['UGC NET Dec 2014 P2 Q17', 'Self join with table alias · outer join basic? · natural = outer?', 'Only I is true'],
            ['UGC NET Dec 2015 P3 Q61', 'Query a gives 10 rows, b gives 7; c = a OR b', '10 (anything from 10 to 17)'],
            ['GATE CSE 2014 Set 2 Q54', 'Which query always equals R WHERE a IN (SELECT S.a FROM S)?', '(C) R joined with SELECT DISTINCT a FROM S'],
            ['GATE CSE 1994 Q3.8', 'R ∩ S with the fewest operators from ∪ and −', 'R − (R − S)']],
            caption: 'Answers are GATE Overflow\'s (Adda247 for IBPS), not official keys; each count was re-checked by running the query in SQLite. Full questions, and GATE 2006 Q67 (a self-join ranking query), are in section E of the question bank.' },
          { type: 'callout', tone: 'exam', title: 'Set vs bag: the copies rule', text: 'If a row appears m times in A and n times in B: `A UNION ALL B` has it m + n times. PostgreSQL also has INTERSECT ALL, which keeps it min(m, n) times, and EXCEPT ALL, which keeps it max(m − n, 0) times. Plain UNION, INTERSECT and EXCEPT keep it at most once. SQLite (the Playground) has UNION ALL but not INTERSECT ALL or EXCEPT ALL.' },
          { type: 'checklist', items: ['**Self join**: the same table twice, with two aliases (e, m). No special keyword. LEFT JOIN keeps the employee with no manager.',
            '**Equi join** uses =; a **non-equi join** uses <, >, <> or BETWEEN (a.emp_id < b.emp_id lists each pair once).',
            '**Cross join** = Cartesian product: rows multiply (N × M), columns add. A missing join condition gives one by mistake.',
            '**Natural join** joins on every same-named column, shown once; none shared = cross join. Prefer USING or ON.',
            '**UNION** removes duplicates, **UNION ALL** keeps them; **INTERSECT** = in both; **EXCEPT** (Oracle **MINUS**) = in the first only. Same number of columns, compatible types.'] }],
        run(s, a) {
          hideAll(s, S7);
          ['kT', 'kR', 'kS', 'k8', 'k1', 'k1r', 'k2', 'k2r', 'k3', 'k3r', 'k4', 'k4r', 'k5', 'k6', 'k7'].forEach(t => s.show(t));
          s.mark('kR.0', 'good'); s.mark('kR.1', 'good'); s.mark('kS.0', 'hl'); s.mark('kS.1', 'hl');
        } },
    ],
  });
})();
