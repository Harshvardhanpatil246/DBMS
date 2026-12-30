/* Lesson 16: Classic SQL interview queries (second / Nth highest salary, duplicates, distinct, alternate rows, first / last N,
 * highest per group, above the department average, rows in one table but not in another).
 * Sources for facts (all opened Dec 2026):
 *  - MySQL 8.4 Reference Manual: 15.2.15.12 Restrictions on Subqueries ("In general, you cannot modify a table and select from the same table in
 *    a subquery", with DELETE FROM t WHERE ... (SELECT ... FROM t ...) as an example; "Exception: The preceding prohibition does not apply if for
 *    the modified table you are using a derived table and that derived table is materialized rather than merged into the outer query"; "the
 *    result from the derived table is materialized as a temporary table, so the relevant rows in t have already been selected"). 15.2.15.11
 *    Subquery Errors: "Error 1093 (ER_UPDATE_TABLE_USED) ... Message = "You can't specify target table 'x' for update in FROM clause"" and "You can
 *    use a common table expression or derived table to work around this". 10.2.2.4 Derived tables: constructs that prevent merging include
 *    "Aggregate functions or window functions", "DISTINCT", "GROUP BY". 15.2.2 DELETE: "You cannot delete from a table and select from the same
 *    table in a subquery"; multiple-table DELETE example "DELETE t1 FROM t1 LEFT JOIN t2 ON t1.id=t2.id WHERE t2.id IS NULL;".
 *    Keywords (via notes/research/R2 5.6): RANK, DENSE_RANK and ROW_NUMBER are reserved (R) in MySQL 8.4.
 *  - SQLite docs: CREATE TABLE, "ROWIDs and the INTEGER PRIMARY KEY" ("all rows within SQLite tables have a 64-bit signed integer key that uniquely
 *    identifies the row"; it "can be accessed using one of the special case-independent names "rowid", "oid", or "_rowid_""; except WITHOUT ROWID
 *    tables). Math functions page: mod() and the other math functions "are only active if the amalgamation is compiled using the
 *    -DSQLITE_ENABLE_MATH_FUNCTIONS compile-time option", so this lesson uses the % operator.
 *  - PostgreSQL 19 docs, 7.5 Sorting Rows: "By default, null values sort as if larger than any non-null value; that is, NULLS FIRST is the default
 *    for DESC order" (hence WHERE salary IS NOT NULL in the LIMIT / OFFSET answers; Lesson 10 has the table for all databases).
 *  - Company pages: PrepInsta TCS NQT interview questions Q27 ("How do you retrieve the second highest salary from a table in SQL?"; its answer is
 *    the MAX < MAX subquery); PrepInsta Wipro technical Q13 ("How to remove duplicate rows in SQL?"; its answer only finds them with GROUP BY ...
 *    HAVING COUNT(*) > 1); PrepInsta Wipro interview experience 2025, Exp 1, Round 2 ("Write a query to find the maximum salary from EMPLOYEE table.").
 *  - Interview lists (R2 codes; opened again for this lesson): GeeksforGeeks SQL query questions (GQ 2, 18, 19, 21, 22, 23, 25, 27, 31, 32, 33, 34,
 *    36, 37, 43), GeeksforGeeks SQL (GS 18, 65, 86), DataCamp SQL (DCS 35, 36, 81, 82, 84, 86, 88, 90, 94), Final Round AI (FR 3, 15, 19, 25, 27,
 *    30, 43, 49, 62), Edureka SQL (ES 19, 38, 43, 82, 99, 101, 117), Guru99 SQL (G9S 46, 47, 48). Ranking: notes/research/R2 section 4.
 *  - PYQs: IBPS SO IT Mains 2024 cycle Q51 (Adda247, memory-based; via R3 and Lesson 9); GATE CSE 2005 / ISRO 2016 Q55 (examside / cracku; via
 *    Lesson 15). The book prices on step 8 are example data written for this lesson.
 * Every result on this page was checked by running the SQL on the sample database (Node's SQLite 3.53.1, and the Playground's sql.js).
 */
(() => {
  const hideAll = (s, ids) => ids.forEach(i => s.hide(i));
  const S1 = ['aT', 'aE', 'aC1', 'aC2', 'aC3', 'aI1', 'aI2', 'aR', 'aN', 'aK', 'aW'];
  const S2 = ['bT', 'bE', 'bQ1', 'bW', 'bQ2', 'bR', 'bC1', 'bC2', 'bD', 'bK', 'bN'];
  const S3 = ['cT', 'cG', 'cQ1', 'cQ2', 'cH', 'cD1', 'cD2', 'cR', 'cM', 'cW', 'cU'];
  const S4 = ['dT', 'dS', 'dQ1', 'dR1', 'dG', 'dR2', 'dR3', 'dF', 'dD', 'dK'];
  const S5 = ['eT', 'eE', 'eQ1', 'eQ2', 'eM', 'eC1', 'eC2', 'eR', 'eA'];
  const S6 = ['fT', 'fS', 'fQ1', 'fQ2', 'fR1', 'fL', 'fN1', 'fN2', 'fK', 'fE'];
  const S7 = ['hT', 'hS', 'hS2', ...[0, 1, 2, 3, 4, 5, 6].flatMap(i => ['hB' + i, 'hM' + i])];
  // Employee sorted by salary (NULL last, as SQLite and MySQL sort DESC): [name, dept, salary]
  const BYSAL = [['Priya Menon', 'Management', 150000], ['Rahul Verma', 'IT', 90000], ['Pooja Iyer', 'Sales', 82000], ['Sana Shaikh', 'IT', 75000],
    ['Vikram Rao', 'IT', 75000], ['Neha Joshi', 'HR', 60000], ['Karan Mehta', 'Sales', 55000], ['Lakshmi Nair', 'Sales', 55000],
    ['Amit Kumar', 'HR', 48000], ['Deepak Singh', 'IT', 'NULL']];
  const DENSE = [1, 2, 3, 4, 4, 5, 6, 6, 7, '–'];
  // Employee grouped by department (GROUP BY order: HR, IT, Management, Sales)
  const BYDEPT = [['Neha Joshi', 'HR', 60000], ['Amit Kumar', 'HR', 48000], ['Rahul Verma', 'IT', 90000], ['Sana Shaikh', 'IT', 75000],
    ['Vikram Rao', 'IT', 75000], ['Deepak Singh', 'IT', 'NULL'], ['Priya Menon', 'Management', 150000], ['Pooja Iyer', 'Sales', 82000],
    ['Karan Mehta', 'Sales', 55000], ['Lakshmi Nair', 'Sales', 55000]];
  const DMAX = { HR: 60000, IT: 90000, Management: 150000, Sales: 82000 };
  const REG = [[1, 'Aarav Sharma', 'TCS'], [2, 'Diya Patel', 'Infosys'], [3, 'Aarav Sharma', 'TCS'], [4, 'Rohan Iyer', 'Wipro'],
    [5, 'Diya Patel', 'Infosys'], [6, 'Aarav Sharma', 'TCS'], [7, 'Sneha Kulkarni', 'TCS']];
  const STU = [[101, 'Aarav Sharma', 'Pune'], [102, 'Diya Patel', 'Ahmedabad'], [103, 'Rohan Iyer', 'Chennai'], [104, 'Sneha Kulkarni', 'Pune'],
    [105, 'Kabir Singh', 'Lucknow'], [106, 'Ananya Reddy', 'Hyderabad'], [107, 'Vihaan Gupta', 'Delhi'], [108, 'Meera Nair', 'Kochi'],
    [109, 'Arjun Das', 'Kolkata'], [110, 'Ishita Joshi', 'Nagpur']];
  const COURSES = [3, 2, 2, 2, 1, 2, 0, 3, 0, 1];                       // Enrollment rows per student, roll_no 101..110
  const BOOK = [['DBMS', 950], ['OS', 820], ['CN', 760], ['DSA', 700], ['TOC', 640], ['COA', 560], ['C', 450]];
  const SETUP = ['BEGIN;', 'CREATE TABLE Registration (reg_id INTEGER PRIMARY KEY, name VARCHAR(40), company VARCHAR(20));',
    "INSERT INTO Registration VALUES (1, 'Aarav Sharma', 'TCS'), (2, 'Diya Patel', 'Infosys'), (3, 'Aarav Sharma', 'TCS'),",
    "  (4, 'Rohan Iyer', 'Wipro'), (5, 'Diya Patel', 'Infosys'), (6, 'Aarav Sharma', 'TCS'), (7, 'Sneha Kulkarni', 'TCS');"];

  DBMS.lesson({
    id: 'classic-sql-queries',
    summary: 'The SQL tasks interviewers ask most, each with one recommended answer and at most one alternative, run on the sample database: second and Nth highest salary (and why LIMIT without DISTINCT is wrong when salaries tie), finding and deleting duplicate rows (keep MIN(id); MySQL error 1093 and the derived-table fix), distinct records, alternate rows, first and last N rows, the highest salary per department, employees above their department average, and rows in one table but not in another.',
    minutes: 18,
    askedAs: [
      { q: '"How do you retrieve the second highest salary from a table in SQL?"', src: 'PrepInsta TCS NQT interview questions, Q27 (also Final Round AI Q3, DataCamp Q84, GUVI Q20, PrepInsta DBMS Q25, GeeksforGeeks SQL query Q25 and Q36)' },
      { q: '"How to find the nth highest salary in SQL?"', src: 'Edureka SQL interview questions, Q43 (also Final Round AI Q27, GeeksforGeeks SQL query Q22 and Q23, Tpoint Tech SQL Q47)' },
      { q: '"How to remove duplicate rows in SQL?"', src: 'PrepInsta Wipro technical interview questions, Q13 (also Edureka SQL Q38, Edureka DBMS query Q3, DataCamp Q88, GeeksforGeeks SQL Q86)' },
      { q: '"How to select unique records from a table?"', src: 'Guru99 SQL interview questions, Q48 (also Edureka SQL Q101, DataCamp Q36, Final Round AI Q25, GeeksforGeeks SQL query Q2)' },
      { q: '"How to fetch alternate records from a table?"', src: 'Guru99 SQL interview questions, Q47 (also Edureka SQL Q99, DataCamp Q81, GeeksforGeeks SQL query Q18 and Q19)' },
      { q: '"Write a query to get the last record from a table."', src: 'Edureka SQL interview questions, Q117 (also GeeksforGeeks SQL query Q31 to Q33, DataCamp Q86)' },
      { q: '"How do you find employees who earn more than the average salary in their department?"', src: 'DataCamp SQL interview questions, Q90' },
      { q: '"Write a SQL query to find records that exist in one table but not in another."', src: 'Final Round AI, Q43 (also Final Round AI Q19, GeeksforGeeks SQL query Q27; GeeksforGeeks SQL Q18 "Explain anti-joins.")' },
    ],
    goals: [
      { text: 'Second highest salary: the largest salary below the maximum', step: 1 },
      { text: 'Nth highest: count distinct salaries, not rows (and spot the LIMIT answer that is wrong with ties)', step: 2 },
      { text: 'Find duplicate rows, and delete them while keeping one', step: 3 },
      { text: 'Unique records, alternate rows, first and last N rows', step: 4 },
      { text: 'Highest salary per department, and employees above their department average', step: 5 },
      { text: 'Rows in one table but not in another: NOT EXISTS and LEFT JOIN … IS NULL', step: 6 },
      { text: 'A 30-second interview answer for the salary question', step: 7 },
      { text: 'Exam questions: the nth row with LIMIT, and the top five with a correlated COUNT', step: 8 },
    ],
    build(s) {
      // ---- step 1: second highest = MAX below MAX
      s.tag('aT', 400, 22, 'Second highest: the largest salary below the maximum', 'title');
      s.grid('aE', 195, 64, { title: 'Employee, by salary', cols: ['name', 'dept', 'salary'], w: [118, 100, 76], rh: 32, rows: BYSAL });
      s.tag('aC1', 605, 76, 'SELECT MAX(salary) FROM Employee', 'code');
      s.tag('aC2', 605, 110, 'WHERE salary < (', 'code');
      s.tag('aC3', 605, 144, '  SELECT MAX(salary) FROM Employee );', 'code');
      s.tag('aI1', 605, 200, 'Inner query: MAX = 150000 (Priya)', 'note');
      s.tag('aI2', 605, 246, 'Outer query: largest below it = 90000', 'good');
      s.tag('aR', 605, 292, 'Second highest: 90000 (Rahul Verma)', 'good');
      s.tag('aN', 605, 350, 'Ties and the NULL do no harm: MAX compares values', 'plain');
      s.tag('aK', 400, 466, 'Recommended: MAX(salary) WHERE salary < (SELECT MAX(salary) FROM Employee)', 'good');
      s.tag('aW', 400, 514, 'Alternative: SELECT DISTINCT salary … ORDER BY salary DESC LIMIT 1 OFFSET 1', 'plain');
      // ---- step 2: Nth highest, rows vs distinct values
      s.tag('bT', 400, 22, 'Nth highest: count distinct salaries, not rows', 'title');
      s.grid('bE', 215, 64, { title: 'Employee, by salary (N = 5)', cols: ['name', 'salary', 'row', 'dense rank'], w: [118, 76, 50, 90], rh: 32,
        rows: BYSAL.map(r => [r[0], r[2], '', '']) });
      s.tag('bQ1', 608, 76, 'ORDER BY salary DESC LIMIT 1 OFFSET 4', 'code');
      s.tag('bW', 608, 112, 'Row 5: 75000 again (the tie counts twice)', 'bad');
      s.tag('bQ2', 608, 170, 'SELECT DISTINCT salary … OFFSET 4', 'code');
      s.tag('bR', 608, 206, '5th highest salary: 60000 (Neha)', 'good');
      s.tag('bC1', 608, 264, 'WHERE 5 = (SELECT COUNT(DISTINCT e2.salary)', 'code');
      s.tag('bC2', 608, 298, '  … WHERE e2.salary >= e1.salary)', 'code');
      s.tag('bD', 608, 346, 'That count is the dense rank', 'note');
      s.tag('bK', 400, 466, 'The Nth row is not the Nth highest salary when values tie', 'good');
      s.tag('bN', 400, 514, "Deepak's NULL gets no rank: add WHERE salary IS NOT NULL to the LIMIT forms", 'plain');
      // ---- step 3: duplicates, find and delete
      s.tag('cT', 400, 22, 'Duplicates: find them with GROUP BY, delete all but one', 'title');
      s.grid('cG', 190, 66, { title: 'Registration (a form sent twice)', cols: ['reg_id', 'name', 'company'], w: [64, 128, 84], rh: 34, key: [0], rows: REG });
      s.tag('cQ1', 600, 70, 'GROUP BY name, company', 'code');
      s.tag('cQ2', 600, 104, 'HAVING COUNT(*) > 1', 'code');
      s.grid('cH', 600, 152, { title: 'Duplicates found', cols: ['name', 'company', 'copies'], w: [120, 80, 64], rh: 30, rows: [['Aarav Sharma', 'TCS', 3], ['Diya Patel', 'Infosys', 2]] });
      s.tag('cD1', 600, 270, 'DELETE … WHERE reg_id NOT IN', 'code');
      s.tag('cD2', 600, 304, '(SELECT MIN(reg_id) … GROUP BY …)', 'code');
      s.tag('cR', 600, 350, 'Keeps 1 and 2; deletes 3, 5, 6', 'good');
      s.tag('cM', 400, 424, 'MySQL: ERROR 1093 "You can\'t specify target table … for update in FROM clause"', 'bad');
      s.tag('cW', 400, 472, 'MySQL fix: wrap the subquery in a derived table, so it is read first', 'plain');
      s.tag('cU', 400, 520, 'Then add UNIQUE (name, company), so it cannot happen again', 'good');
      // ---- step 4: distinct, alternate, first / last N
      s.tag('dT', 400, 22, 'Unique, alternate, first and last rows', 'title');
      s.grid('dS', 180, 64, { title: 'Student', cols: ['roll_no', 'name', 'city'], w: [64, 124, 96], rh: 30, key: [0], rows: STU });
      s.tag('dQ1', 600, 70, 'WHERE roll_no % 2 = 0', 'code');
      s.tag('dR1', 600, 106, 'Even keys: 102, 104, 106, 108, 110', 'good');
      s.grid('dG', 600, 168, { title: 'Only dept 10: the keys have gaps', cols: ['roll_no', 'name', 'rn'], w: [64, 124, 44], rh: 30, key: [0],
        rows: [[101, 'Aarav Sharma', 1], [102, 'Diya Patel', 2], [104, 'Sneha Kulkarni', 3], [108, 'Meera Nair', 4]] });
      s.tag('dR2', 600, 342, '% 2 on roll_no keeps 102, 104, 108', 'bad');
      s.tag('dR3', 600, 382, 'ROW_NUMBER → rn 2 and 4: Diya, Meera', 'good');
      s.tag('dF', 400, 436, 'First 3: ORDER BY roll_no LIMIT 3 · Last 3: ORDER BY roll_no DESC LIMIT 3', '');
      s.tag('dD', 400, 482, 'DISTINCT city → 9 rows: Pune appears once', '');
      s.tag('dK', 400, 528, 'A table has no order of its own: sort or number the rows first', 'good');
      // ---- step 5: highest per group
      s.tag('eT', 400, 22, 'Highest salary in each department', 'title');
      s.grid('eE', 215, 64, { title: 'Employee, grouped by dept', cols: ['name', 'dept', 'salary', 'dept max'], w: [118, 100, 70, 80], rh: 32,
        rows: BYDEPT.map(r => [r[0], r[1], r[2], '']) });
      s.tag('eQ1', 622, 70, 'SELECT dept, MAX(salary)', 'code');
      s.tag('eQ2', 622, 104, 'FROM Employee GROUP BY dept;', 'code');
      s.grid('eM', 622, 150, { title: 'GROUP BY: values, but no names', cols: ['dept', 'MAX(salary)'], w: [110, 100], rh: 30,
        rows: [['HR', 60000], ['IT', 90000], ['Management', 150000], ['Sales', 82000]] });
      s.tag('eC1', 622, 334, 'WHERE e.salary = (SELECT MAX(x.salary)', 'code');
      s.tag('eC2', 622, 368, ' FROM Employee x WHERE x.dept = e.dept)', 'code');
      s.tag('eR', 400, 462, 'Correlated: 4 names, Neha, Rahul, Priya, Pooja (a tie at the top gives both)', 'good');
      s.tag('eA', 400, 512, 'Same shape with AVG and >: above their department average → Rahul, Neha, Pooja', 'plain');
      // ---- step 6: anti-join
      s.tag('fT', 400, 22, 'In one table but not in the other: an anti-join', 'title');
      s.grid('fS', 190, 64, { title: 'Student', cols: ['roll_no', 'name', 'courses'], w: [64, 130, 72], rh: 30, key: [0], rows: STU.map((r, i) => [r[0], r[1], COURSES[i]]) });
      s.tag('fQ1', 600, 70, 'NOT EXISTS (SELECT 1 FROM Enrollment e', 'code');
      s.tag('fQ2', 600, 104, ' WHERE e.roll_no = s.roll_no)', 'code');
      s.tag('fR1', 600, 148, 'No enrollment row → Vihaan, Arjun', 'good');
      s.grid('fL', 600, 210, { title: 'LEFT JOIN … WHERE e.roll_no IS NULL', cols: ['s.name', 'e.roll_no'], w: [130, 90], rh: 30, rows: [['Vihaan Gupta', 'NULL'], ['Arjun Das', 'NULL']] });
      s.tag('fN1', 600, 328, 'NOT IN (SELECT manager_id FROM Employee)', 'code');
      s.tag('fN2', 600, 366, '0 rows: the list holds a NULL', 'bad');
      s.tag('fK', 400, 466, 'Use NOT EXISTS or LEFT JOIN … IS NULL; NOT IN breaks on a NULL', 'good');
      s.tag('fE', 400, 514, 'Courses nobody took: Course EXCEPT Enrollment → CE201 (Lesson 14)', 'plain');
      // ---- step 7: interview summary
      s.tag('hT', 400, 32, 'Seven tasks, one recipe each', 'title');
      [['2nd highest', '#0f766e', 'MAX(salary) WHERE salary < (SELECT MAX …)'], ['Nth highest', '#1d4ed8', 'DISTINCT … LIMIT 1 OFFSET N-1, or DENSE_RANK'],
        ['Find duplicates', '#6d28d9', 'GROUP BY the columns HAVING COUNT(*) > 1'], ['Delete duplicates', '#9a3412', 'keep MIN(id) per group, delete the rest'],
        ['Alternate / first N', '#be185d', 'number or sort the rows first, then filter'], ['Top per group', '#0e7490', 'salary = MAX of the own dept (correlated)'],
        ['Not in other table', '#4d7c0f', 'NOT EXISTS, or LEFT JOIN … IS NULL']].forEach(([b, c, m], i) => {
        s.bar('hB' + i, 140, 82 + i * 56, 210, 42, b, c); s.tag('hM' + i, 528, 82 + i * 56, m, ''); });
      s.tag('hS', 400, 486, 'Count distinct values, not rows · sort before LIMIT · NOT EXISTS over NOT IN', 'good');
      s.tag('hS2', 400, 530, 'Say the recommended answer first, then offer one alternative', 'plain');
      // ---- step 8: GATE 2005 / ISRO 2016 (example prices)
      s.tag('kT', 400, 22, 'GATE 2005 (and ISRO 2016): the top five with a correlated COUNT', 'title');
      s.grid('kG', 170, 70, { title: 'book (example prices)', cols: ['title', 'price', 'dearer'], w: [80, 70, 70], rh: 32, rows: BOOK.map(r => [r[0], r[1], '']) });
      s.tag('kQ1', 572, 72, 'SELECT title FROM book AS B WHERE', 'code');
      s.tag('kQ2', 572, 106, ' (SELECT COUNT(*) FROM book AS T', 'code');
      s.tag('kQ3', 572, 140, '  WHERE T.price > B.price) < 5;', 'code');
      s.tag('kA', 572, 190, 'Answer (D): the five most expensive books', 'good');
      s.tag('kW', 572, 236, 'With ties or NULL prices: more than 5 rows', 'bad');
      s.tag('kI', 572, 290, 'IBPS SO 2024 Q51: the nth ROW → LIMIT n-1, 1', 'note');
      s.tag('kS', 400, 410, 'The dearer-count is the rank minus 1: "< 5" keeps ranks 1 to 5', 'plain');
      s.tag('kN', 400, 520, 'Next: Lesson 17, views (a saved query that looks like a table)', 'good');
    },
    steps: [
      { short: 'Second highest', kind: 'how', title: 'Second highest salary: the most asked SQL task',
        body: ['The most asked SQL task is the second highest salary. TCS asks it in the technical round, and seven of the twenty interview lists counted for this course have it.',
          'The recommended answer is a subquery from Lesson 15. The inner query finds the highest salary, 150,000. The outer query takes the largest salary below it: 90,000, which is Rahul\'s. Ties and Deepak\'s NULL cause no trouble, because MAX compares values, not rows, and skips NULLs.',
          'The alternative sorts the distinct salaries from the top, skips one and takes one. Keep the word DISTINCT: step 2 shows why.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT MAX(salary) AS second_highest', 'FROM Employee', 'WHERE salary < (SELECT MAX(salary) FROM Employee);   -- 90000', '',
            '-- alternative: distinct salaries, skip 1, take 1', 'SELECT DISTINCT salary FROM Employee', 'WHERE salary IS NOT NULL', 'ORDER BY salary DESC', 'LIMIT 1 OFFSET 1;   -- 90000'],
            caption: 'The TCS NQT page (PrepInsta Q27) gives the first query and mentions LIMIT / OFFSET in MySQL. Wipro\'s simpler version, "find the maximum salary", is just `SELECT MAX(salary) FROM Employee;` (150000).' },
          { type: 'code', try: true, lines: ['-- the usual follow-up: WHO earns it?', 'SELECT name, salary FROM Employee', 'WHERE salary = (SELECT MAX(salary) FROM Employee', '                WHERE salary < (SELECT MAX(salary) FROM Employee));   -- Rahul Verma'] },
          { type: 'callout', tone: 'note', title: 'Two edge cases interviewers like', text: '**No second salary.** In the Management department there is only Priya. `MAX(...) WHERE salary < MAX` then returns one row holding NULL, while the LIMIT version returns no row at all (the Playground then shows no table). Try both with `AND dept = \'Management\'` added. **NULL first.** PostgreSQL sorts NULLs first in descending order ("NULLS FIRST is the default for DESC order"), so without `WHERE salary IS NOT NULL` its LIMIT version would skip a NULL instead of the top salary (Lesson 10).' },
          { type: 'callout', tone: 'interview', title: 'Where it was asked', text: 'TCS: PrepInsta TCS NQT interview questions, Q27. Lists: Final Round AI Q3, DataCamp Q84, GUVI Q20, PrepInsta DBMS Q25, GeeksforGeeks SQL query Q25 and Q36, Edureka SQL Q19 and Q43, Tpoint Tech SQL Q47: **7 of the 20 lists**, the most asked query task. GeeksforGeeks Q25 writes `WHERE GPA NOT IN (SELECT MAX(GPA) ...)` instead of `<`: the same answer.' }],
        async run(s, a) {
          s.show('aT'); s.show('aE');
          await s.wait(400, a);
          s.show('aC1'); s.show('aC2'); s.show('aC3');
          await s.wait(500, a);
          s.col('aE', 2, 'hl'); s.mark('aE.0', 'dim'); s.show('aI1');
          await s.wait(600, a);
          s.mark('aE.1', 'good'); s.show('aI2');
          await s.wait(500, a);
          s.show('aR');
          await s.wait(400, a);
          s.mark('aE.3', 'hl'); s.mark('aE.4', 'hl'); s.mark('aE.9', 'dim'); s.show('aN');
          await s.wait(500, a);
          s.show('aK');
          await s.wait(300, a);
          s.show('aW');
        } },
      { short: 'Nth highest', kind: 'mistake', title: 'Nth highest salary, and the LIMIT answer that is wrong',
        body: ['Now the Nth highest, say the fifth. From the top, the salaries are 150,000, 90,000, 82,000, then 75,000 twice. Some sites sort and skip four rows. That returns the fifth **row**: 75,000 again. But the fifth highest **salary** is 60,000, because a tie counts once. So add DISTINCT before you skip.',
          'The alternative works even without LIMIT. For each salary, count the distinct salaries greater than or equal to it. The top salary gets 1, the two 75,000s both get 4, and 60,000 gets 5. That count is the **dense rank**. Keep the salary whose count is N.'],
        blocks: [
          { type: 'code', try: true, lines: ['-- WRONG when salaries tie: the 5th ROW', 'SELECT salary FROM Employee ORDER BY salary DESC LIMIT 1 OFFSET 4;   -- 75000', '',
            '-- recommended: distinct salaries, skip N-1, take 1', 'SELECT DISTINCT salary FROM Employee', 'WHERE salary IS NOT NULL', 'ORDER BY salary DESC', 'LIMIT 1 OFFSET 4;   -- 60000'] },
          { type: 'code', try: true, lines: ['-- alternative, no LIMIT needed: N distinct salaries are >= it', 'SELECT DISTINCT e1.salary FROM Employee e1', 'WHERE 5 = (SELECT COUNT(DISTINCT e2.salary) FROM Employee e2', '           WHERE e2.salary >= e1.salary);   -- 60000', '',
            '-- the same with a window function (Lesson 18), in one line', 'SELECT DISTINCT salary FROM (SELECT salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk FROM Employee WHERE salary IS NOT NULL) AS t WHERE rnk = 5;   -- 60000'],
            caption: 'GeeksforGeeks SQL query Q23 ("5th highest GPA without using LIMIT") uses the COUNT(DISTINCT) form; DataCamp Q84 and Edureka Q43 use DENSE_RANK. With `>=` the NULL row counts 0 and is never picked. The `N-1 = COUNT(... >)` version is not safe: for N = 1 it returns 150000 **and** NULL.' },
          { type: 'callout', tone: 'mistake', title: 'Spot the wrong answer', text: 'Tpoint Tech SQL Q47 ("LIMIT 1 OFFSET 2") and GeeksforGeeks SQL query Q22 ("ORDER BY GPA DESC LIMIT 4, 1") skip **rows** with no DISTINCT: wrong as soon as two values tie. Final Round AI Q27 names its column `rank`; in MySQL 8.4, RANK, DENSE_RANK and ROW_NUMBER are reserved words, so call it `rnk`. Not a mistake: IBPS SO 2024 asked for "the salary appearing in the nth row", and there `LIMIT n-1, 1` is right (step 8, Lesson 9).' }],
        async run(s, a) {
          hideAll(s, S1);
          s.show('bT'); s.show('bE');
          await s.wait(400, a);
          s.show('bQ1');
          for (let i = 0; i < 10; i++) { s.cell('bE', i, 2, i + 1); await s.wait(80, a); }
          s.mark('bE.4', 'bad'); s.show('bW');
          await s.wait(600, a);
          s.show('bQ2');
          for (let i = 0; i < 10; i++) { s.cell('bE', i, 3, DENSE[i]); await s.wait(120, a); }
          s.col('bE', 3, 'hl'); s.mark('bE.5', 'good'); s.mark('bE.9', 'dim'); s.show('bR');
          await s.wait(600, a);
          s.show('bC1'); s.show('bC2');
          await s.wait(400, a);
          s.show('bD');
          await s.wait(400, a);
          s.show('bK');
          await s.wait(300, a);
          s.show('bN');
        } },
      { short: 'Duplicates', kind: 'how', title: 'Find duplicate rows, then delete all but one',
        body: ['Duplicates often come from a sign-up form that was sent twice, into a table with no rule to stop them.',
          'To **find** them, group by the columns that should be unique and keep the groups with more than one row, as in Lesson 11. Aarav signed up for TCS three times, and Diya for Infosys twice.',
          'To **delete** the extra copies but keep one, keep the smallest reg_id of each group and delete every other row. MySQL refuses this direct form with error 1093, because the statement reads the table it is changing. Wrap the subquery in a derived table, and it works. Afterwards, add a UNIQUE constraint so that it cannot happen again.'],
        blocks: [
          { type: 'code', try: true, lines: [...SETUP, '-- 1. find the duplicates', 'SELECT name, company, COUNT(*) AS copies', 'FROM Registration', 'GROUP BY name, company', 'HAVING COUNT(*) > 1;   -- Aarav/TCS 3, Diya/Infosys 2',
            '-- 2. delete the extra copies, keep the smallest reg_id of each group (SQLite, PostgreSQL)', 'DELETE FROM Registration', 'WHERE reg_id NOT IN (SELECT MIN(reg_id) FROM Registration GROUP BY name, company);',
            'SELECT * FROM Registration;   -- 4 rows left: 1, 2, 4, 7', 'ROLLBACK;   -- the practice table disappears again'],
            caption: 'BEGIN … ROLLBACK keeps the Playground clean, as in Lesson 12. MIN(reg_id) is never NULL here (reg_id is the key), so NOT IN is safe in this query.' },
          { type: 'code', lines: ['-- MySQL: the DELETE above fails with', "-- ERROR 1093: You can't specify target table 'Registration' for update in FROM clause", '-- fix: put the subquery inside a derived table, which MySQL reads first',
            'DELETE FROM Registration', 'WHERE reg_id NOT IN (SELECT keep_id FROM', '         (SELECT MIN(reg_id) AS keep_id FROM Registration GROUP BY name, company) AS k);'],
            caption: 'MySQL 8.4: "you cannot modify a table and select from the same table in a subquery", except through a derived table that "is materialized rather than merged", so "the relevant rows in t have already been selected". GROUP BY and aggregates prevent merging. This version also runs in SQLite and PostgreSQL. Other answers (ROW_NUMBER, MySQL\'s self-join DELETE) are in the question bank.' },
          { type: 'callout', tone: 'mistake', title: 'Finding is not deleting', text: 'The Wipro page (PrepInsta Q13, "How to remove duplicate rows in SQL?") answers with `GROUP BY Name, Age, Gender HAVING COUNT(*) > 1`: that only **finds** them. Edureka SQL Q38 deletes with `WHERE ID IN (SELECT ID, COUNT(ID) ... GROUP BY ID ...)`, which is broken (Lesson 11): IN needs one column, it would delete every copy, and a key never repeats. **No id column?** SQLite gives every ordinary table a hidden `rowid`, so `MIN(rowid)` works the same way.' }],
        async run(s, a) {
          hideAll(s, S2);
          s.show('cT'); s.show('cG');
          await s.wait(400, a);
          s.show('cQ1'); s.show('cQ2');
          for (const r of [0, 2, 5]) { s.mark('cG.' + r, 'hl'); await s.wait(200, a); }
          for (const r of [1, 4]) { s.mark('cG.' + r, 'new'); await s.wait(200, a); }
          s.show('cH');
          await s.wait(600, a);
          s.show('cD1'); s.show('cD2');
          await s.wait(400, a);
          s.mark('cG.0', 'good'); s.mark('cG.1', 'good');
          for (const r of [2, 4, 5]) { s.mark('cG.' + r, 'bad'); await s.wait(220, a); }
          s.show('cR');
          await s.wait(500, a);
          s.show('cM');
          await s.wait(400, a);
          s.show('cW');
          await s.wait(300, a);
          s.show('cU');
        } },
      { short: 'Distinct, alternate', kind: 'how', title: 'Unique records, alternate rows, first and last N rows',
        body: ['Three quick tasks on the Student table. **Unique records**: DISTINCT removes repeated result rows, so ten students give nine cities, and Pune appears once.',
          '**Alternate rows**: the sites divide the key by 2 and keep remainder 0 for even rows. That works here only because the roll numbers have no gaps. Take only department 10: the keys are 101, 102, 104 and 108, and the even test keeps three of four. To be safe, number the rows first with ROW NUMBER, then keep the even numbers.',
          '**First or last N**: a table has no order of its own, so sort first, then LIMIT.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT DISTINCT city FROM Student;   -- 9 rows: Pune once', '',
            'SELECT roll_no, name FROM Student WHERE roll_no % 2 = 0;   -- even: 102, 104, 106, 108, 110', 'SELECT roll_no, name FROM Student WHERE roll_no % 2 = 1;   -- odd: 101, 103, 105, 107, 109'],
            caption: 'DataCamp Q81 gives both `MOD(ID_column, 2) = 0` and `ID_column % 2 = 0`. SQLite has mod() only when its math functions are compiled in (the Playground\'s build has them); `%` works in SQLite, MySQL and PostgreSQL.' },
          { type: 'code', try: true, lines: ['-- alternate rows when the keys have gaps: number the rows first (Lesson 18)', 'SELECT roll_no, name FROM (', '  SELECT roll_no, name, ROW_NUMBER() OVER (ORDER BY roll_no) AS rn', '  FROM Student WHERE dept_id = 10', ') AS t', 'WHERE rn % 2 = 0;   -- 102 Diya, 108 Meera'] },
          { type: 'code', try: true, lines: ['SELECT * FROM Student ORDER BY roll_no LIMIT 3;   -- first 3: 101, 102, 103', '',
            '-- last 3, shown in normal order (GeeksforGeeks SQL query Q33)', 'SELECT * FROM (SELECT * FROM Student ORDER BY roll_no DESC LIMIT 3) AS t', 'ORDER BY roll_no;   -- 108, 109, 110', '',
            'SELECT * FROM Student WHERE roll_no = (SELECT MAX(roll_no) FROM Student);   -- the last record: 110'] },
          { type: 'callout', tone: 'note', title: 'What the lists say', text: 'Unique records: **6 lists** (Guru99 Q48, Edureka Q101, DataCamp Q36, Final Round AI Q25, GeeksforGeeks query Q2 and Q5). Alternate rows: **6 pages** (Guru99 Q47, Edureka Q99, DataCamp Q81, GeeksforGeeks query Q18 and Q19, Edureka DBMS, SoftwareTestingHelp). Guru99 uses Oracle\'s ROWNUM and itself says to use ROW_NUMBER() elsewhere; DataCamp and GeeksforGeeks use `id % 2` on the key. First / last N: 4 lists (Edureka Q117, GeeksforGeeks Q31 to Q33, DataCamp Q86). "Last" only means something after ORDER BY (Lessons 5 and 9).' }],
        async run(s, a) {
          hideAll(s, S3);
          s.show('dT'); s.show('dS');
          await s.wait(400, a);
          s.show('dQ1');
          for (const r of [1, 3, 5, 7, 9]) { s.mark('dS.' + r, 'good'); await s.wait(180, a); }
          s.show('dR1');
          await s.wait(500, a);
          s.show('dG');
          await s.wait(400, a);
          s.mark('dG.2', 'bad'); s.show('dR2');
          await s.wait(500, a);
          s.mark('dG.1', 'good'); s.mark('dG.3', 'good'); s.col('dG', 2, 'hl'); s.show('dR3');
          await s.wait(500, a);
          s.show('dF');
          await s.wait(400, a);
          s.col('dS', 2, 'hl'); s.show('dD');
          await s.wait(300, a);
          s.show('dK');
        } },
      { short: 'Top per group', kind: 'how', title: 'Highest salary in each department, and above the department average',
        body: ['Who earns the most in each department? GROUP BY dept with MAX gives the four top salaries, but not who earns them: Lesson 11 showed that a plain column next to an aggregate is not allowed.',
          'To get the names, compare each employee with the maximum of their own department. That is a correlated subquery from Lesson 15. Neha, Rahul, Priya and Pooja come back. If two people shared a department\'s top salary, both would appear. The alternative joins Employee with the grouped result.',
          'The cousin task, employees who earn more than their department average, has the same shape with AVG: Rahul, Neha and Pooja.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT dept, MAX(salary) AS top_salary FROM Employee GROUP BY dept;   -- values only', '',
            '-- recommended: correlated subquery, one row per top earner', 'SELECT e.name, e.dept, e.salary', 'FROM Employee e', 'WHERE e.salary = (SELECT MAX(x.salary) FROM Employee x', '                  WHERE x.dept = e.dept);   -- Priya, Rahul, Neha, Pooja'] },
          { type: 'code', try: true, lines: ['-- alternative: join with the grouped result (a derived table)', 'SELECT e.name, e.dept, e.salary', 'FROM Employee e', 'JOIN (SELECT dept, MAX(salary) AS top FROM Employee GROUP BY dept) AS m',
            '  ON e.dept = m.dept AND e.salary = m.top;   -- the same 4 rows', '',
            '-- DataCamp Q90: more than the average of their own department', 'SELECT e.name, e.dept, e.salary FROM Employee e', 'WHERE e.salary > (SELECT AVG(x.salary) FROM Employee x WHERE x.dept = e.dept);   -- Rahul, Neha, Pooja'],
            caption: 'Lesson 15, step 4 walked through the average version row by row.' },
          { type: 'callout', tone: 'tip', title: 'Top N per group', text: 'GeeksforGeeks query Q37 asks only for "the max GPA in each" major, so `GROUP BY` is enough there. When the task says "top 3 per category" (DataCamp Q94, Final Round AI Q62), number the rows inside each group with DENSE_RANK or ROW_NUMBER `OVER (PARTITION BY dept ORDER BY salary DESC)` and keep rank <= 3: that is Lesson 18. The correlated form also works: keep rows with fewer than 3 distinct higher salaries in the same department (question bank).' }],
        async run(s, a) {
          hideAll(s, S4);
          s.show('eT'); s.show('eE');
          await s.wait(400, a);
          s.show('eQ1'); s.show('eQ2'); s.show('eM');
          await s.wait(600, a);
          s.show('eC1'); s.show('eC2'); s.col('eE', 3, 'hl');
          for (let i = 0; i < 10; i++) {
            s.cell('eE', i, 3, DMAX[BYDEPT[i][1]]);
            if (BYDEPT[i][2] === DMAX[BYDEPT[i][1]]) s.mark('eE.' + i, 'good');
            else if (BYDEPT[i][2] === 'NULL') s.mark('eE.' + i, 'dim');
            await s.wait(160, a);
          }
          s.show('eR');
          await s.wait(500, a);
          s.show('eA');
        } },
      { short: 'Not in other', kind: 'how', title: 'Rows in one table but not in another: the anti-join',
        body: ['Which students have not enrolled in any course? This is an **anti-join**: the rows of one table with no match in another.',
          'The recommended answer is NOT EXISTS from Lesson 15: keep each student for whom no enrollment row has their roll number. Vihaan and Arjun come back. The alternative is a LEFT JOIN from Lesson 13. Every student is kept, the ones with no match get NULLs, and WHERE e.roll_no IS NULL keeps only them.',
          'Many sites answer with NOT IN. It gives the same two names here, but if the inner column ever holds a NULL, NOT IN returns nothing at all.'],
        blocks: [
          { type: 'code', try: true, lines: ['-- recommended', 'SELECT s.name FROM Student s', 'WHERE NOT EXISTS (SELECT 1 FROM Enrollment e WHERE e.roll_no = s.roll_no);   -- Vihaan Gupta, Arjun Das', '',
            '-- alternative', 'SELECT s.name FROM Student s', 'LEFT JOIN Enrollment e ON e.roll_no = s.roll_no', 'WHERE e.roll_no IS NULL;   -- the same 2'] },
          { type: 'code', try: true, lines: ['-- the trap: who manages nobody?', 'SELECT COUNT(*) AS found FROM Employee', 'WHERE emp_id NOT IN (SELECT manager_id FROM Employee);   -- 0!', '',
            'SELECT m.name FROM Employee m', 'WHERE NOT EXISTS (SELECT 1 FROM Employee e WHERE e.manager_id = m.emp_id);   -- 6 rows'],
            caption: 'Priya\'s manager_id is NULL, so `emp_id NOT IN (…, NULL)` is never TRUE (Lesson 10). NOT EXISTS ignores the NULL.' },
          { type: 'callout', tone: 'mistake', title: 'Spot the risky answer', text: 'GeeksforGeeks query Q27 (students with no scholarship) and Final Round AI Q19 (products never sold) both use `NOT IN (SELECT ... FROM other_table)`. Correct only while that column has no NULLs. Final Round AI Q43 gives the safe pair, `LEFT JOIN ... WHERE b.id IS NULL` and `NOT EXISTS`; GeeksforGeeks SQL Q18 ("Explain anti-joins") uses NOT EXISTS. **Common** records of two tables (4 lists) are the opposite task: INTERSECT or an inner join (Lesson 14).' }],
        async run(s, a) {
          hideAll(s, S5);
          s.show('fT'); s.show('fS');
          await s.wait(400, a);
          s.col('fS', 2, 'hl'); s.show('fQ1'); s.show('fQ2');
          await s.wait(500, a);
          s.mark('fS.6', 'good'); s.mark('fS.8', 'good'); s.show('fR1');
          await s.wait(500, a);
          s.show('fL');
          await s.wait(500, a);
          s.show('fN1'); s.show('fN2');
          await s.wait(500, a);
          s.show('fK');
          await s.wait(300, a);
          s.show('fE');
        } },
      { short: 'Interview answer', kind: 'interview', title: 'How to answer "Find the second highest salary"',
        body: ['In the interview, write the recommended query first and say in one sentence why it is correct. Then show you know the traps: ties, NULLs and the empty case. Offer one alternative, and stop there. If they ask for the Nth highest, move to DISTINCT with LIMIT and OFFSET, or to the dense rank. The same habit works for every task in this lesson: say what the query keeps, then run it on a tiny example in your head.'],
        blocks: [
          { type: 'say', title: 'The key idea', text: 'The second highest salary is the largest salary that is smaller than the maximum: SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee). For the Nth highest, count distinct values, not rows: SELECT DISTINCT salary ... ORDER BY salary DESC LIMIT 1 OFFSET N-1, or keep the salary whose DENSE_RANK is N.' },
          { type: 'say', title: '30-second answer', text: 'I use a subquery. The inner query finds the maximum salary, and the outer query takes the maximum of the salaries below it. On our table that gives 90,000. It is safe with ties, because it compares values, and with NULLs, because MAX skips them; if there is no second salary, it returns NULL. For the Nth highest I sort the distinct salaries in descending order and use LIMIT 1 OFFSET N minus 1. Without DISTINCT that would count rows, and two equal salaries would push the answer up. In MySQL 8 or PostgreSQL I can also use DENSE_RANK in a derived table and keep rank N.' },
          { type: 'qa', items: [
            { q: 'Second highest salary?', a: '`SELECT MAX(salary) FROM Employee WHERE salary < (SELECT MAX(salary) FROM Employee);` → 90000. Alternative: `SELECT DISTINCT salary ... ORDER BY salary DESC LIMIT 1 OFFSET 1`.' },
            { q: 'Nth highest salary?', a: '`SELECT DISTINCT salary FROM Employee WHERE salary IS NOT NULL ORDER BY salary DESC LIMIT 1 OFFSET N-1;` or `WHERE N = (SELECT COUNT(DISTINCT e2.salary) FROM Employee e2 WHERE e2.salary >= e1.salary)`. 5th highest → 60000.' },
            { q: 'Find duplicate rows?', a: '`SELECT name, company, COUNT(*) FROM Registration GROUP BY name, company HAVING COUNT(*) > 1;`' },
            { q: 'Delete duplicates but keep one?', a: '`DELETE FROM Registration WHERE reg_id NOT IN (SELECT MIN(reg_id) FROM Registration GROUP BY name, company);` In MySQL wrap the subquery in a derived table (error 1093). Then add a UNIQUE constraint.' },
            { q: 'Highest-paid employee in each department?', a: '`SELECT e.name, e.dept, e.salary FROM Employee e WHERE e.salary = (SELECT MAX(x.salary) FROM Employee x WHERE x.dept = e.dept);`' },
            { q: 'Rows in A that are not in B?', a: '`WHERE NOT EXISTS (SELECT 1 FROM B WHERE B.id = A.id)` or `LEFT JOIN B ... WHERE B.id IS NULL`. Avoid NOT IN if B.id can be NULL.' },
          ] },
          { type: 'callout', tone: 'interview', title: 'How often each task was asked', text: 'From the 20 general lists counted for this course (notes/research R2, section 4): second / Nth highest **7 lists** (and TCS NQT Q27), unique records **6**, alternate rows **6 pages**, find or delete duplicates **5 pages** (and Wipro Q13), common records 4 (Lesson 14), first / last records 4, highest or top N per group 3, top N overall 2, in one table but not another 2, above the department average 1 (DataCamp Q90). Duplicates come second in this lesson because a company page (Wipro) asks it.' }],
        async run(s, a) {
          hideAll(s, S6);
          s.show('hT');
          for (let i = 0; i < 7; i++) { await s.wait(280, a); s.show('hB' + i); s.show('hM' + i); }
          await s.wait(400, a);
          s.show('hS'); s.show('hS2');
        } },
      { short: 'Exam + recap', kind: 'recap', title: 'Exam corner and recap',
        body: ['Exams test the same ideas as small output questions. GATE 2005, repeated by ISRO in 2016, counts for each book how many books are dearer, and keeps the books with fewer than five. The dearest book has zero, the fifth has four, so the answer is the five most expensive books. With tied or missing prices it can return more.',
          'IBPS SO 2024 asked for the salary in the nth row in MySQL: skip n minus 1 rows, take one.',
          'Next, Lesson 17: views.'],
        blocks: [
          { type: 'table', head: ['Paper', 'What it tests', 'Answer'], rows: [
            ['GATE CSE 2005 (repeated as ISRO 2016 Q55)', 'SELECT title FROM book AS B WHERE (SELECT COUNT(*) FROM book AS T WHERE T.price > B.price) < 5; no two prices equal', 'D: titles of the five most expensive books'],
            ['IBPS SO IT Mains 2024 cycle, Q51', 'MySQL: the salary in the nth row after sorting in descending order', 'ORDER BY SALARY DESC LIMIT n-1, 1']],
            caption: 'Answers are examside\'s, cracku\'s and Adda247\'s (memory-based), not official keys; full questions are in section E of the question bank. No GATE, UGC NET or IBPS question on duplicates or alternate rows was found.' },
          { type: 'code', try: true, lines: ['-- the GATE idea on our table: the top 3 salaries (count distinct higher salaries)', 'SELECT e.name, e.salary FROM Employee e', 'WHERE e.salary IS NOT NULL',
            '  AND (SELECT COUNT(DISTINCT x.salary) FROM Employee x WHERE x.salary > e.salary) < 3;   -- Priya, Rahul, Pooja'],
            caption: 'Remove `e.salary IS NOT NULL` and Deepak appears too: for a NULL salary no salary is "higher", the count is 0, and 0 < 3 is TRUE.' },
          { type: 'checklist', items: ['**Second highest**: `MAX(salary) WHERE salary < (SELECT MAX(salary) …)`; it returns NULL when there is no second salary.',
            '**Nth highest**: count **distinct** values: `DISTINCT … ORDER BY … DESC LIMIT 1 OFFSET N-1`, a correlated `COUNT(DISTINCT …) >=`, or DENSE_RANK. Without DISTINCT, ties give the wrong answer.',
            '**Duplicates**: find with `GROUP BY cols HAVING COUNT(*) > 1`; delete with "keep MIN(id) per group". MySQL needs a derived table (error 1093). Then add UNIQUE.',
            '**Alternate rows** need a row number (ROW_NUMBER) unless the key has no gaps; **first / last N** need ORDER BY before LIMIT.',
            '**Top per group**: `salary = (SELECT MAX … WHERE x.dept = e.dept)`. **Not in another table**: NOT EXISTS or LEFT JOIN … IS NULL, not NOT IN.'] }],
        async run(s, a) {
          hideAll(s, S7);
          ['kT', 'kG', 'kQ1', 'kQ2', 'kQ3', 'kA', 'kW', 'kI', 'kS', 'kN'].forEach(t => s.show(t));
          BOOK.forEach((b, i) => { s.cell('kG', i, 2, i); s.mark('kG.' + i, i < 5 ? 'good' : 'dim'); });
          s.col('kG', 2, 'hl');
        } },
    ],
  });
})();
