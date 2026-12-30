/* Lesson 11: Aggregates, GROUP BY and HAVING.
 * Sources for facts (all opened Dec 2026):
 *  - Silberschatz, Korth & Sudarshan, Database System Concepts 7e, slides ch. 3 (db-book.com): the five aggregate functions
 *    avg, min, max, sum, count; "Attributes in select clause outside of aggregate functions must appear in group by list";
 *    "predicates in the having clause are applied after the formation of groups whereas predicates in the where clause are
 *    applied before forming groups".
 *  - PostgreSQL 19 docs: tutorial 2.7 (aggregates; WHERE must not contain aggregates; WHERE vs HAVING; a plain condition is
 *    cheaper in WHERE); 7.2.3 GROUP BY and HAVING (one group row per set of equal values; ungrouped columns only inside
 *    aggregates; grouping by a primary key; aggregates or HAVING without GROUP BY give a single group); 9.21 aggregate functions
 *    (count(*) vs count(x); avg/sum/min/max use non-null inputs; except count, NULL when no rows; "sum of no rows returns null,
 *    not zero"); SELECT reference (processing order WITH, FROM, WHERE, GROUP BY/HAVING, SELECT, DISTINCT, set ops, ORDER BY,
 *    LIMIT; output-column names usable in ORDER BY and GROUP BY but not in WHERE or HAVING; HAVING alone makes a grouped query;
 *    functional dependency on the primary key).
 *  - MySQL 8.4 docs: "MySQL Handling of GROUP BY" (SQL-92 vs SQL:1999 T301; ONLY_FULL_GROUP_BY enabled by default; error 1140
 *    for an aggregate query without GROUP BY; a column fixed by WHERE a = 'abc' is allowed; aliases in HAVING are a MySQL
 *    extension; ANY_VALUE()); "Problems with Column Aliases" (standard SQL disallows aliases in WHERE).
 *  - SQLite docs: aggregate functions (count(X) vs count(*), avg always floating point, sum vs total, DISTINCT); SELECT 2.4–2.5
 *    (NULLs equal for grouping; one result row per group; aggregate query without GROUP BY returns exactly one row; "bare
 *    columns" take values from an arbitrary row, an SQLite-specific extension); release notes 3.39.0 (2022-06-25): HAVING allowed
 *    on any aggregate query without GROUP BY. The Playground runs SQLite 3.54.1 (checked).
 *  - Microsoft SQL Server docs, SELECT: logical processing order (FROM, ON, JOIN, WHERE, GROUP BY, HAVING, SELECT, DISTINCT,
 *    ORDER BY, TOP); the actual physical order may vary. SQLBolt lesson 12: same order with LIMIT/OFFSET last.
 *  - GATE PYQs from GATE Overflow (2012 Q15, 2015 S1 Q27, 2016 S2 Q52, 2017 S1 Q23, 2019 Q51, 2021 S2 Q31, ISRO Dec 2017 Q11),
 *    GATE 2004 Q53 (examside), KVS PGT 2018 (Testbook). See questions.js.
 * Every number on this page was checked by running the SQL on the sample database (Node's SQLite) and in the Playground.
 */
DBMS.lesson({
  id: 'group-by-having',
  summary: 'Aggregate functions (COUNT, SUM, AVG, MIN, MAX) and NULLs, how GROUP BY splits rows into groups, WHERE vs HAVING, the logical order SQL runs a query in, and the classic GROUP BY tasks asked in interviews and GATE.',
  minutes: 15,
  askedAs: [
    { q: '"Difference between Having and Where Clause."', src: 'TCS Digital interview questions, Q22 (PrepInsta)' },
    { q: '"Name some aggregate functions."', src: 'HCL technical interview questions, Q20 (PrepInsta)' },
    { q: '"What is the purpose of the GROUP BY clause?"', src: 'GeeksforGeeks SQL interview questions, Q32' },
    { q: '"Write a SQL query to find duplicate records in a table."', src: 'Final Round AI SQL query questions, Q30' },
    { q: '"What is the primary purpose of the GROUP BY clause in SQL?"', src: 'IBPS SO IT Officer Mains 2024, Q39 (Adda247, memory-based)' },
    { q: '"An SQL query can contain a HAVING clause even if it does not have a GROUP BY clause" (true or false?)', src: 'GATE CSE 2012 Q15, statement P (GATE Overflow)' },
  ],
  goals: [
    { text: 'What aggregate functions do, and how they treat NULL', step: 1 },
    { text: 'How GROUP BY splits rows into groups and returns one row per group', step: 2 },
    { text: 'Which columns you may SELECT when you use GROUP BY', step: 2 },
    { text: 'WHERE vs HAVING, the most asked question on this topic', step: 3 },
    { text: 'The logical order in which SQL runs a query', step: 4 },
    { text: 'Classic tasks: count per group, groups above a number, duplicates', step: 5 },
    { text: 'GATE questions that count the rows of a GROUP BY query', step: 7 },
  ],
  build(s) {
    // step 1: aggregates on Employee (one salary is NULL)
    s.grid('emp1', 200, 62, { title: 'Employee (10 rows)', cols: ['name', 'dept', 'salary'], w: [130, 110, 90],
      rows: [['Priya Menon', 'Management', 150000], ['Rahul Verma', 'IT', 90000], ['Sana Shaikh', 'IT', 75000], ['Vikram Rao', 'IT', 75000], ['Neha Joshi', 'HR', 60000],
        ['Amit Kumar', 'HR', 48000], ['Pooja Iyer', 'Sales', 82000], ['Karan Mehta', 'Sales', 55000], ['Lakshmi Nair', 'Sales', 55000], ['Deepak Singh', 'IT', 'NULL']] });
    s.tag('h1', 590, 46, 'Many rows in, one value out', 'title');
    s.tag('a1', 590, 96, 'COUNT(*)  →  10  (every row)', 'code');
    s.tag('a2', 590, 146, 'COUNT(salary)  →  9  (NULL skipped)', 'code');
    s.tag('a3', 590, 196, 'COUNT(DISTINCT dept)  →  4', 'code');
    s.tag('a4', 590, 246, 'SUM(salary)  →  690000', 'code');
    s.tag('a5', 590, 296, 'AVG(salary)  →  76666.67 = 690000 ÷ 9', 'code');
    s.tag('a6', 590, 346, 'MIN  →  48000   ·   MAX  →  150000', 'code');
    s.tag('n1', 590, 408, 'Every aggregate skips NULL, except COUNT(*)', 'note');
    s.tag('t1', 400, 470, 'No GROUP BY: the whole table is one group, so you get one row', 'plain');
    // step 2: GROUP BY dept_id on Student (rows sorted so each group sits together)
    s.tag('h2', 400, 16, 'GROUP BY dept_id: split into groups, then one row per group', 'title');
    s.grid('stu2', 180, 60, { title: 'Student, rows placed by group', cols: ['name', 'dept_id', 'cgpa'], w: [150, 80, 64],
      rows: [['Arjun Das', 'NULL', '7.1'], ['Aarav Sharma', 10, '8.7'], ['Diya Patel', 10, '9.1'], ['Sneha Kulkarni', 10, '6.9'], ['Meera Nair', 10, '9.4'],
        ['Rohan Iyer', 20, '7.4'], ['Ananya Reddy', 20, '8.2'], ['Kabir Singh', 30, '7.8'], ['Ishita Joshi', 30, '8.0'], ['Vihaan Gupta', 40, '6.5']] });
    s.grid('res2', 615, 140, { title: 'Result: one row per group', cols: ['dept_id', 'students', 'avg_cgpa'], w: [80, 86, 96], hide: [0, 1, 2, 3, 4],
      rows: [['NULL', 1, '7.1'], [10, 4, '8.53'], [20, 2, '7.8'], [30, 2, '7.9'], [40, 1, '6.5']] });
    [[108, 188], [188, 220], [284, 252], [348, 284], [396, 316]].forEach(([gy, ry], i) => s.link('k2' + i, [331, gy], [480, ry]));
    s.tag('nl2', 615, 364, 'All NULLs fall into one group', 'note');
    s.tag('nm2', 400, 456, 'SELECT name?  Group 10 has 4 names: which one?  Standard SQL: error', 'bad');
    s.tag('cd2', 400, 510, 'SELECT dept_id, COUNT(*), AVG(cgpa) FROM Student GROUP BY dept_id;', 'code');
    // step 3: WHERE filters rows, HAVING filters groups
    s.tag('h3', 400, 16, 'Departments with at least 2 students in 3rd or 4th year', 'title');
    s.grid('stu3', 180, 60, { title: 'Student', cols: ['name', 'dept_id', 'year'], w: [150, 80, 60],
      rows: [['Arjun Das', 'NULL', 1], ['Aarav Sharma', 10, 4], ['Diya Patel', 10, 4], ['Sneha Kulkarni', 10, 3], ['Meera Nair', 10, 2],
        ['Rohan Iyer', 20, 3], ['Ananya Reddy', 20, 4], ['Kabir Singh', 30, 2], ['Ishita Joshi', 30, 3], ['Vihaan Gupta', 40, 1]] });
    s.tag('w3', 590, 78, '1  WHERE year >= 3', 'code');
    s.tag('w3b', 590, 110, 'filters ROWS: 4 younger students go', 'plain');
    s.tag('g3', 590, 162, '2  GROUP BY dept_id', 'code');
    s.tag('g3b', 590, 194, '3 groups: dept 10 (3), 20 (2), 30 (1)', 'plain');
    s.tag('v3', 590, 246, '3  HAVING COUNT(*) >= 2', 'code');
    s.tag('v3b', 590, 278, 'filters GROUPS: dept 30 has only 1', 'plain');
    s.grid('res3', 590, 336, { title: 'Result', cols: ['dept_id', 'students'], w: [90, 100], rows: [[10, 3], [20, 2]] });
    s.tag('n3', 400, 494, 'WHERE runs before the groups exist, so WHERE cannot use COUNT(*)', 'note');
    // step 4 (+ recap): the logical order of a SELECT query
    s.tag('h4', 400, 18, 'The logical order of a SELECT query', 'title');
    const P = [['1  FROM', '#334f8a', 'FROM Student  →  10 rows'], ['2  WHERE', '#0f766e', 'WHERE year >= 3  →  6 rows'], ['3  GROUP BY', '#1d4ed8', 'GROUP BY dept_id  →  3 groups'],
      ['4  HAVING', '#6d28d9', 'HAVING COUNT(*) >= 2  →  2 groups'], ['5  SELECT', '#9a3412', 'SELECT dept_id, COUNT(*) AS students'], ['6  ORDER BY', '#a16207', 'ORDER BY students DESC  (alias works)'],
      ['7  LIMIT', '#475569', 'LIMIT n  →  keep the first n rows']];
    P.forEach(([name, col, txt], i) => { s.bar('pb' + i, 160, 62 + i * 64, 210, 44, name, col); s.tag('pt' + i, 530, 62 + i * 64, txt, 'code'); });
    for (let i = 0; i < 6; i++) s.link('pl' + i, [160, 86 + i * 64], [160, 102 + i * 64]);
    s.tag('wr4', 400, 514, 'You write:  SELECT … FROM … WHERE … GROUP BY … HAVING … ORDER BY … LIMIT', 'plain');
    s.tag('nx8', 400, 514, 'Next: INSERT, UPDATE and DELETE (Lesson 12)', 'good');
    // step 5: classic tasks on Employee (rows placed by dept)
    s.grid('emp5', 200, 56, { title: 'Employee, rows placed by dept', cols: ['name', 'dept', 'salary'], w: [130, 110, 90],
      rows: [['Neha Joshi', 'HR', 60000], ['Amit Kumar', 'HR', 48000], ['Rahul Verma', 'IT', 90000], ['Sana Shaikh', 'IT', 75000], ['Vikram Rao', 'IT', 75000],
        ['Deepak Singh', 'IT', 'NULL'], ['Priya Menon', 'Management', 150000], ['Pooja Iyer', 'Sales', 82000], ['Karan Mehta', 'Sales', 55000], ['Lakshmi Nair', 'Sales', 55000]] });
    s.grid('resA', 600, 86, { title: 'GROUP BY dept HAVING COUNT(*) > 2', cols: ['dept', 'employees'], w: [110, 100], rows: [['IT', 4], ['Sales', 3]] });
    s.grid('resB', 600, 252, { title: 'GROUP BY salary HAVING COUNT(*) > 1', cols: ['salary', 'how_many'], w: [110, 100], rows: [[55000, 2], [75000, 2]] });
    s.tag('two5', 400, 454, 'Two columns: GROUP BY dept, salary  →  (IT, 75000) and (Sales, 55000)', 'code');
    s.tag('dup5', 400, 506, 'Duplicates = GROUP BY the columns that should be unique + HAVING COUNT(*) > 1', 'good');
    // step 6: interview picture, WHERE vs HAVING
    s.tag('h6a', 210, 56, 'WHERE', 'title'); s.tag('h6b', 590, 56, 'HAVING', 'title');
    const R6 = [['Filters individual rows', 'Filters groups', ''], ['Runs before GROUP BY', 'Runs after GROUP BY', ''], ['Cannot use COUNT, SUM, AVG…', 'Usually tests COUNT, SUM, AVG…', 'note'],
      ['Works in SELECT, UPDATE, DELETE', 'Works in SELECT only', ''], ['WHERE year >= 3', 'HAVING COUNT(*) >= 2', 'code']];
    R6.forEach(([l, r, c], i) => { s.tag('l6' + i, 210, 110 + i * 66, l, c); s.tag('r6' + i, 590, 110 + i * 66, r, c); });
    s.tag('o6', 400, 450, 'FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT', 'code');
    s.tag('f6', 400, 504, 'One line: WHERE filters rows, HAVING filters groups', 'good');
    // step 7: GATE CSE 2015 Set 1 Q27
    s.tag('h7', 400, 22, 'GATE CSE 2015 Set 1 Q27:  GROUP BY S.Student_Name', 'title');
    s.grid('gs7', 130, 74, { title: 'Student', cols: ['Roll_No', 'Student_Name'], w: [80, 120], key: [0], rows: [[1, 'Raj'], [2, 'Rohit'], [3, 'Raj']] });
    s.grid('gp7', 395, 74, { title: 'Performance', cols: ['Roll_No', 'Course', 'Marks'], w: [80, 90, 70],
      rows: [[1, 'Math', 80], [1, 'English', 70], [2, 'Math', 75], [3, 'English', 80], [2, 'Physics', 65], [3, 'Math', 80]] });
    s.grid('gr7', 665, 106, { title: 'Result', cols: ['Student_Name', 'SUM(Marks)'], w: [120, 100], hide: [0, 1], rows: [['Raj', 310], ['Rohit', 140]] });
    s.tag('r7a', 400, 352, 'Roll 1 and roll 3 are different students, but both are named Raj → one group', 'bad');
    s.tag('r7b', 400, 402, 'Raj = 80 + 70 + 80 + 80 = 310   ·   Rohit = 75 + 65 = 140', 'code');
    s.tag('r7c', 400, 452, 'Answer: 2 rows. Grouping by Roll_No would give 3.', 'good');
    s.tag('r7d', 400, 506, 'GATE 2019 Q51: no join condition → cross product → 5 names → 5 rows', 'plain');
  },
  steps: [
    { short: 'Aggregates', kind: 'concept', title: 'Aggregate functions: many rows in, one value out',
      body: ['Questions like "how many employees do we have?" or "what is the average salary?" are not about one row. They are about many rows at once. SQL answers them with **aggregate functions**: each one takes a whole column of values and returns a single value.',
        'There are five you must know: COUNT, SUM, AVG, MIN and MAX. Here, ten employee rows go in, and one number comes out of each function.',
        'Watch the NULL. Deepak\'s salary is unknown, so SUM, AVG, MIN and MAX simply skip it. `COUNT(*)` counts every row, so it gives ten, but `COUNT(salary)` counts only the nine known salaries. That is why the average is the total divided by nine, not by ten.'],
      blocks: [
        { type: 'table', head: ['Function', 'Returns', 'NULLs', 'On Employee'], rows: [['COUNT(*)', 'Number of rows', 'Counted like any row', '10'], ['COUNT(col)', 'Number of non-NULL values', 'Skipped', 'COUNT(salary) = 9'],
          ['COUNT(DISTINCT col)', 'Number of different non-NULL values', 'Skipped', 'COUNT(DISTINCT dept) = 4'], ['SUM(col)', 'Total', 'Skipped', '690000'], ['AVG(col)', 'Average = SUM ÷ COUNT(col)', 'Skipped', '76666.67'],
          ['MIN(col) / MAX(col)', 'Smallest / largest value', 'Skipped', '48000 / 150000']], caption: 'From the PostgreSQL and SQLite documentation. MIN and MAX also work on text and dates; SUM and AVG are meant for numbers.' },
        { type: 'code', lines: ['SELECT COUNT(*)             AS all_rows,', '       COUNT(salary)        AS with_salary,', '       COUNT(DISTINCT dept) AS departments,', '       SUM(salary)          AS total,', '       ROUND(AVG(salary), 2) AS average,', '       MIN(salary)          AS lowest,', '       MAX(salary)          AS highest', 'FROM Employee;'], try: true, caption: 'Returns one row: 10, 9, 4, 690000, 76666.67, 48000, 150000.' },
        { type: 'callout', tone: 'warning', title: 'No matching rows? COUNT gives 0, the others give NULL', text: 'If no row matches, `COUNT` returns 0, but `SUM`, `AVG`, `MIN` and `MAX` return NULL. The PostgreSQL manual says "sum of no rows returns null, not zero". Wrap it as `COALESCE(SUM(salary), 0)` when you need a zero (Lesson 10).' },
        { type: 'code', lines: ['SELECT COUNT(*) AS how_many, SUM(salary) AS total', 'FROM Employee', 'WHERE dept = \'Finance\';   -- no such dept: 0 and NULL'], try: true },
        { type: 'callout', tone: 'note', title: 'Aggregate vs scalar functions', text: 'An aggregate function gives one value for many rows (`COUNT`, `SUM`). A scalar function gives one value for each row (`UPPER(name)`, `ROUND(cgpa)`). DataCamp\'s SQL list asks this as "What types of SQL functions do you know?"' },
      ],
      async run(s, a) {
        s.show('emp1'); s.show('h1');
        await s.wait(500, a);
        s.show('a1');
        await s.wait(500, a);
        s.col('emp1', 2, 'hl'); s.mark('emp1.9', 'bad'); s.show('a2');
        await s.wait(600, a);
        s.col('emp1', 2, null); s.col('emp1', 1, 'hl'); s.show('a3');
        await s.wait(600, a);
        s.col('emp1', 1, null); s.col('emp1', 2, 'hl');
        for (const t of ['a4', 'a5', 'a6']) { s.show(t); await s.wait(450, a); }
        s.show('n1'); s.show('t1');
      } },
    { short: 'GROUP BY', kind: 'how', title: 'GROUP BY: split the rows, then one row per group',
      body: ['Now ask a sharper question: how many students are there **in each department**? One number for the whole table is not enough. `GROUP BY dept_id` first splits the rows into groups, one group for each different dept_id. Every aggregate is then worked out **inside each group**, and each group collapses into a single result row.',
        'The sample has five different dept_id values, counting NULL, so the result has five rows. Department 10 has four students with an average CGPA of 8.53. Arjun has no department: GROUP BY puts all the NULL values together into one group of their own.',
        'Because each group becomes one row, the SELECT list may only hold the grouped columns and aggregates. Department 10 has four different names, so which name should its one row show? Standard SQL treats that as an error.'],
      blocks: [
        { type: 'code', lines: ['SELECT dept_id, COUNT(*) AS students,', '       ROUND(AVG(cgpa), 2) AS avg_cgpa', 'FROM Student', 'GROUP BY dept_id;'], try: true, caption: 'Five rows: NULL 1 7.1 · 10 4 8.53 · 20 2 7.8 · 30 2 7.9 · 40 1 6.5. Without ORDER BY the order of groups is not guaranteed.' },
        { type: 'callout', tone: 'insight', title: 'The rule (Silberschatz, Korth and Sudarshan)', text: '"Attributes in select clause outside of aggregate functions must appear in group by list." So with `GROUP BY dept_id` you may select `dept_id`, `COUNT(*)`, `AVG(cgpa)`, but not plain `name`.' },
        { type: 'table', head: ['', 'Standard SQL / PostgreSQL', 'MySQL 8.4 (default)', 'SQLite (the Playground)'], rows: [['SELECT dept_id, name, COUNT(*) … GROUP BY dept_id', 'Error: name is not grouped', 'Error: ONLY_FULL_GROUP_BY is on by default', 'Runs: name comes from an arbitrary row of the group'],
          ['GROUP BY a primary key, then SELECT other columns of that table', 'Allowed: they depend on the key (SQL:1999 feature T301)', 'Allowed: MySQL detects the dependency', 'Allowed']], caption: 'From the PostgreSQL 19, MySQL 8.4 and SQLite documentation. SQLite calls such a column a "bare column" and says other engines usually raise an error. In interviews, follow the strict rule.' },
        { type: 'code', lines: ['-- SQLite accepts this; PostgreSQL and MySQL (default mode) reject it', 'SELECT dept_id, name, COUNT(*)', 'FROM Student', 'GROUP BY dept_id;   -- which name? SQLite just picks one'], try: true },
        { type: 'callout', tone: 'tip', title: 'GROUP BY vs DISTINCT, and window functions', text: '`SELECT dept_id FROM Student GROUP BY dept_id` returns the same values as `SELECT DISTINCT dept_id FROM Student`; use GROUP BY when you also need a count or an average per value. GROUP BY collapses each group into one row, while a window function (Lesson 18) keeps every row and adds the group\'s value beside it.' },
      ],
      async run(s, a) {
        ['emp1', 'h1', 'a1', 'a2', 'a3', 'a4', 'a5', 'a6', 'n1', 't1'].forEach(i => s.hide(i));
        s.show('h2'); s.show('stu2');
        await s.wait(500, a);
        s.col('stu2', 1, 'hl');
        await s.wait(500, a);
        s.col('stu2', 1, null); s.show('res2');
        const groups = [[0], [1, 2, 3, 4], [5, 6], [7, 8], [9]];
        for (let g = 0; g < groups.length; g++) {
          groups[g].forEach(r => s.mark('stu2.' + r, g % 2 ? 'hl' : 'new'));
          s.show('k2' + g); s.show('res2.' + g);
          await s.wait(550, a);
        }
        s.show('nl2');
        await s.wait(500, a);
        s.show('nm2');
        await s.wait(400, a);
        s.show('cd2');
      } },
    { short: 'WHERE vs HAVING', kind: 'compare', title: 'WHERE filters rows, HAVING filters groups',
      body: ['This is the most asked question on this topic. Both clauses filter, but at different moments. **WHERE** filters single rows *before* they are grouped. **HAVING** filters whole groups *after* they are made, so it can test the COUNT, SUM or AVG of a group.',
        'In the picture we want departments with at least two students in third or fourth year. WHERE removes the four younger students, one row at a time. GROUP BY makes three groups from what is left. Then HAVING removes department 30, because only one student is left in it.',
        'WHERE cannot use COUNT, because when WHERE runs the groups do not exist yet. And a condition on a plain column, like year, belongs in WHERE: dropping rows before grouping saves work.'],
      blocks: [
        { type: 'code', lines: ['SELECT dept_id, COUNT(*) AS students', 'FROM Student', 'WHERE year >= 3            -- filters rows', 'GROUP BY dept_id', 'HAVING COUNT(*) >= 2       -- filters groups', 'ORDER BY students DESC;'], try: true, caption: 'Two rows: department 10 with 3 students, department 20 with 2.' },
        { type: 'table', head: ['', 'WHERE', 'HAVING'], rows: [['Filters', 'Individual rows', 'Groups made by GROUP BY'], ['Runs', 'Before GROUP BY', 'After GROUP BY'], ['Aggregates such as COUNT(*)', 'Not allowed', 'Allowed: its main use'],
          ['Used in', 'SELECT, UPDATE, DELETE', 'SELECT only'], ['Without GROUP BY', 'The usual case', 'Allowed in standard SQL: the whole table is one group (step 4)']],
          caption: 'PostgreSQL manual: "WHERE selects input rows before groups and aggregates are computed ..., whereas HAVING selects group rows after groups and aggregates are computed."' },
        { type: 'code', lines: ['-- Wrong: an aggregate inside WHERE', 'SELECT dept_id, COUNT(*)', 'FROM Student', 'WHERE COUNT(*) >= 2', 'GROUP BY dept_id;   -- SQLite: "misuse of aggregate: COUNT()"'], try: true, caption: 'Tpoint Tech\'s SQL list asks exactly this: a query with `WHERE AVG(marks) > 70` does not run. Move the condition to HAVING.' },
        { type: 'callout', tone: 'tip', text: 'A query can have both: WHERE filters the rows first, then HAVING filters the groups. HAVING may also use an aggregate that is not in the SELECT list, for example `HAVING MAX(cgpa) > 9`.' },
      ],
      async run(s, a) {
        ['h2', 'stu2', 'res2', 'k20', 'k21', 'k22', 'k23', 'k24', 'nl2', 'nm2', 'cd2'].forEach(i => s.hide(i));
        s.show('h3'); s.show('stu3');
        await s.wait(500, a);
        s.show('w3'); s.col('stu3', 2, 'hl');
        await s.wait(500, a);
        [0, 4, 7, 9].forEach(r => s.mark('stu3.' + r, 'dim')); s.show('w3b');
        await s.wait(700, a);
        s.col('stu3', 2, null); s.show('g3');
        [1, 2, 3].forEach(r => s.mark('stu3.' + r, 'hl')); [5, 6].forEach(r => s.mark('stu3.' + r, 'new')); s.mark('stu3.8', 'hl'); s.show('g3b');
        await s.wait(800, a);
        s.show('v3'); s.mark('stu3.8', 'bad'); s.show('v3b');
        await s.wait(700, a);
        s.show('res3'); s.mark('res3.0', 'good'); s.mark('res3.1', 'good');
        await s.wait(400, a);
        s.show('n3');
      } },
    { short: 'Order of execution', kind: 'how', title: 'The order SQL works in: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY',
      body: ['We write a query starting with SELECT. But the database works through it in a different, logical order: first FROM, then WHERE, then GROUP BY, then HAVING, then SELECT, then ORDER BY, and LIMIT last.',
        'This one order explains the rules of this lesson. WHERE runs before GROUP BY, so it cannot use aggregates. SELECT runs after WHERE and HAVING, so in standard SQL a column alias made in SELECT cannot be used in WHERE. ORDER BY comes after SELECT, so it can use the alias.',
        'It is a *logical* order. The database may run things differently inside, for speed, but the result must be the same as if it had followed these steps.'],
      blocks: [
        { type: 'steps', items: ['**FROM** (and joins): pick the table, 10 students.', '**WHERE**: keep rows with year >= 3, 6 rows left.', '**GROUP BY**: make one group per dept_id, 3 groups.', '**HAVING**: keep groups with COUNT(*) >= 2, 2 groups left.', '**SELECT**: work out dept_id and COUNT(*) AS students (DISTINCT is applied right after).', '**ORDER BY**: sort; it may use the alias students.', '**LIMIT** / OFFSET: keep only the first n rows.'] },
        { type: 'table', head: ['Use a SELECT alias in…', 'Standard SQL / PostgreSQL', 'MySQL 8.4', 'SQLite'], rows: [['ORDER BY', 'Yes', 'Yes', 'Yes'], ['HAVING', 'No: repeat the expression', 'Yes (a MySQL extension)', 'Yes'], ['WHERE', 'No', 'No', 'Accepted (an SQLite quirk)']],
          caption: 'From the PostgreSQL SELECT page, MySQL 8.4 "Problems with Column Aliases" and "MySQL Handling of GROUP BY", and a test in SQLite. Write the expression again in WHERE and HAVING, and your query runs everywhere.' },
        { type: 'callout', tone: 'warning', title: 'Can HAVING be used without GROUP BY? Sources disagree', text: 'The PostgreSQL manual says yes: HAVING alone turns the query into a grouped query and the whole table is one group, so you get one row or none. SQLite allows it since version 3.39.0 (2022). Testbook\'s key for a KVS PGT 2018 question says the same. But the GATE CSE 2012 key (Q15) treats "HAVING only with GROUP BY" as true, following SQL-92, and LearnSQL\'s interview list says HAVING "cannot be used without GROUP BY". Safe answer: "Most databases allow it; the whole table is then one group."' },
        { type: 'code', lines: ['-- HAVING without GROUP BY: the whole table is one group', 'SELECT COUNT(*) AS students', 'FROM Student', 'HAVING COUNT(*) > 5;   -- one row: 10. Try > 50: no rows'], try: true },
      ],
      async run(s, a) {
        ['h3', 'stu3', 'res3', 'w3', 'w3b', 'g3', 'g3b', 'v3', 'v3b', 'n3'].forEach(i => s.hide(i));
        s.show('h4');
        for (let i = 0; i < 7; i++) {
          s.show('pb' + i); if (i) s.show('pl' + (i - 1));
          await s.wait(250, a);
          s.show('pt' + i);
          await s.wait(250, a);
        }
        s.hl('pb1'); s.hl('pb3');
        s.show('wr4');
      } },
    { short: 'Classic tasks', kind: 'example', title: 'Classic tasks: count per group, groups above a number, duplicates',
      body: ['Three GROUP BY tasks come up again and again in interviews and online tests. First, count per group: how many employees in each department. Second, groups that pass a test, like departments with more than two employees: that needs HAVING.',
        'Third, find duplicates. Group by the column that should not repeat, and keep the groups whose COUNT is more than one. Here two salaries appear twice: 55000 and 75000.',
        'To find rows that repeat in several columns, group by all of them. GROUP BY dept, salary makes one group for each different pair, and it finds IT with 75000 and Sales with 55000.'],
      blocks: [
        { type: 'code', lines: ['-- 1. Count per group', 'SELECT dept, COUNT(*) AS employees', 'FROM Employee', 'GROUP BY dept', 'ORDER BY employees DESC;'], try: true, caption: 'IT 4, Sales 3, HR 2, Management 1.' },
        { type: 'code', lines: ['-- 2. Groups above a number', 'SELECT dept, COUNT(*) AS employees', 'FROM Employee', 'GROUP BY dept', 'HAVING COUNT(*) > 2;'], try: true, caption: 'IT 4 and Sales 3.' },
        { type: 'code', lines: ['-- 3. Find duplicate values', 'SELECT salary, COUNT(*) AS how_many', 'FROM Employee', 'GROUP BY salary', 'HAVING COUNT(*) > 1;'], try: true, caption: '55000 twice and 75000 twice. Change it to GROUP BY dept, salary to find repeats of the pair.' },
        { type: 'code', lines: ['-- NULLs inside groups: IT has 4 staff but only 3 known salaries', 'SELECT dept, COUNT(*) AS staff, COUNT(salary) AS paid,', '       AVG(salary) AS avg_salary', 'FROM Employee', 'GROUP BY dept;'], try: true, caption: 'IT: staff 4, paid 3, average 80000 (240000 ÷ 3).' },
        { type: 'callout', tone: 'warning', title: 'Finding duplicates is not deleting them', text: 'Wipro asks "How to remove duplicate rows in SQL?" (PrepInsta Q13), and that page\'s answer finds them with GROUP BY … HAVING count > 1. To delete the extra copies and keep one, you need more: ROW_NUMBER() (Lessons 16 and 18). A query copied on some sites, `DELETE … WHERE ID IN (SELECT ID, COUNT(ID) … GROUP BY ID HAVING COUNT(ID) > 1)`, is broken: IN needs one column, it would delete every copy, and an ID that is a key never repeats.' },
      ],
      async run(s, a) {
        ['h4', 'wr4', 'pb0', 'pb1', 'pb2', 'pb3', 'pb4', 'pb5', 'pb6', 'pt0', 'pt1', 'pt2', 'pt3', 'pt4', 'pt5', 'pt6', 'pl0', 'pl1', 'pl2', 'pl3', 'pl4', 'pl5'].forEach(i => s.hide(i));
        s.hl('pb1', false); s.hl('pb3', false);
        s.show('emp5');
        await s.wait(500, a);
        [[0, 1], [2, 3, 4, 5], [6], [7, 8, 9]].forEach((g, k) => g.forEach(r => s.mark('emp5.' + r, k % 2 ? 'hl' : 'new')));
        await s.wait(700, a);
        [0, 1, 6].forEach(r => s.mark('emp5.' + r, 'dim'));
        s.show('resA');
        await s.wait(900, a);
        for (let r = 0; r < 10; r++) s.mark('emp5.' + r, null);
        s.col('emp5', 2, 'hl');
        await s.wait(400, a);
        s.col('emp5', 2, null);
        [3, 4].forEach(r => s.mark('emp5.' + r, 'new')); [8, 9].forEach(r => s.mark('emp5.' + r, 'hl'));
        s.show('resB');
        await s.wait(700, a);
        s.show('two5');
        await s.wait(400, a);
        s.show('dup5');
      } },
    { short: 'Interview answer', kind: 'interview', title: 'How to answer GROUP BY and HAVING questions',
      body: ['Interviewers usually ask "what is GROUP BY?" and then "WHERE versus HAVING". Define it, give one example from the same table, then mention the order of execution: that shows you know why the rule exists, not just the rule.'],
      blocks: [
        { type: 'say', title: 'Definition', text: 'GROUP BY puts rows that have the same values in the given columns into groups, so that aggregate functions like COUNT, SUM and AVG return one result row per group. HAVING then filters those groups, while WHERE filters individual rows before grouping.' },
        { type: 'say', title: '30-second answer: WHERE vs HAVING', text: 'WHERE filters individual rows before grouping, so it cannot use aggregate functions. HAVING filters groups after GROUP BY, so it can use COUNT, SUM or AVG. For example, to find departments with at least two third- or fourth-year students, I write WHERE year >= 3 to keep only those rows, GROUP BY dept_id to make one group per department, and HAVING COUNT(*) >= 2 to keep the bigger groups. Logically SQL runs FROM, WHERE, GROUP BY, HAVING, SELECT and then ORDER BY, which is why WHERE cannot see the groups.' },
        { type: 'qa', items: [
          { q: 'What are aggregate functions? Name some.', a: 'Functions that return one value from many rows: COUNT, SUM, AVG, MIN and MAX. All of them except COUNT(*) ignore NULLs.' },
          { q: 'COUNT(*) vs COUNT(column) vs COUNT(DISTINCT column)?', a: 'COUNT(*) counts rows, NULLs included. COUNT(column) counts the non-NULL values of that column. COUNT(DISTINCT column) counts the different non-NULL values. On Employee: 10, 9 and (for dept) 4.' },
          { q: 'Can we use an aggregate function in WHERE?', a: 'No. WHERE runs before the groups exist. Put the condition in HAVING, or compare with a subquery (Lesson 15).' },
          { q: 'Can HAVING be used without GROUP BY?', a: 'In standard SQL, PostgreSQL and SQLite, yes: the whole table is one group, so you get one row or none. Some sources, and the GATE 2012 key, say no, so say that it depends on the database.' },
          { q: 'Write a query to find duplicate values.', a: 'SELECT salary, COUNT(*) FROM Employee GROUP BY salary HAVING COUNT(*) > 1; For duplicate rows, group by every column that should be unique.' },
          { q: 'Can a query have both WHERE and HAVING?', a: 'Yes. WHERE filters the rows first, then GROUP BY makes groups, then HAVING filters the groups.' },
        ] },
      ],
      async run(s, a) {
        s.hide('emp5'); s.hide('resA'); s.hide('resB'); s.hide('two5'); s.hide('dup5');
        s.show('h6a'); s.show('h6b');
        for (let i = 0; i < 5; i++) { await s.wait(330, a); s.show('l6' + i); s.show('r6' + i); }
        await s.wait(400, a);
        s.show('o6'); s.show('f6');
      } },
    { short: 'GATE corner', kind: 'exam', title: 'GATE and govt exam corner: count the rows of a GROUP BY query',
      body: ['GATE likes to give two small tables, a GROUP BY query, and ask how many rows come out. The trick is usually in what the query groups by.',
        'In GATE 2015, two different students are both named Raj. The query groups by the name, not by the roll number, so both Rajs fall into one group. The answer is two rows, not three. When names can repeat, group by the key.',
        'In GATE 2019, the FROM clause lists two tables with no join condition, so every student is paired with every marks row, and five names give five rows. Bank exams such as IBPS SO ask simpler questions: which function is an aggregate, and what GROUP BY is for.'],
      blocks: [
        { type: 'steps', items: ['GATE CSE 2015 Set 1 Q27. Join Student and Performance on Roll_No: 6 rows.', 'Group by Student_Name: roll 1 and roll 3 are both "Raj", so there are only two groups, Raj and Rohit.', 'Raj = 80 + 70 + 80 + 80 = 310. Rohit = 75 + 65 = 140.', 'Answer: **2** rows (GATE Overflow\'s answer). Grouping by Roll_No would give 3 rows: 150, 140 and 160.'] },
        { type: 'callout', tone: 'exam', title: 'Method for "how many rows?"', text: '(1) Build the rows that survive FROM and WHERE (a comma between tables with no join condition is a cross product). (2) Count the different values of the GROUP BY columns among those rows; NULL counts as one value. (3) Remove the groups that fail HAVING. With no GROUP BY but an aggregate, the answer is one row.' },
        { type: 'table', head: ['Paper', 'What it tests', 'Answer'], rows: [['GATE CSE 2015 Set 1 Q27', 'GROUP BY a non-unique name merges two students', '2 rows'], ['GATE CSE 2019 Q51', 'No join condition: cross product, then GROUP BY name', '5 rows'],
          ['GATE CSE 2004 Q53', 'WHERE sex = \'M\' runs before GROUP BY; HAVING compares with the whole company', '(D) male average above company average'], ['GATE CSE 2021 Set 2 Q31', 'WHERE runs before GROUP BY; the subquery averages all employees', '(B) employees in the company'],
          ['GATE CSE 2016 Set 2 Q52', 'SUM per district, then compare with the average of the sums', '2'], ['GATE CSE 2017 Set 1 Q23', 'Average of per-department counts', '2.6 (query syntax disputed)'],
          ['ISRO Dec 2017 Q11', 'WHERE age >= 18, GROUP BY rating, HAVING on a count', '3 rows'], ['GATE CSE 2012 Q15', 'HAVING without GROUP BY; GROUP BY columns in SELECT', 'Key (C), disputed: see step 4'],
          ['IBPS SO 2023 Q29, 2024 Q39; ISRO 2007', 'Which is an aggregate; purpose of GROUP BY', 'AVG; groups rows for aggregates']],
          caption: 'Answers are GATE Overflow\'s (examside for 2004, Adda247 for IBPS), not official keys, and each was re-checked by running the query. Full questions with tables are in section E of the question bank.' },
      ],
      async run(s, a) {
        ['h6a', 'h6b', 'o6', 'f6', 'l60', 'l61', 'l62', 'l63', 'l64', 'r60', 'r61', 'r62', 'r63', 'r64'].forEach(i => s.hide(i));
        s.show('h7'); s.show('gs7'); s.show('gp7');
        await s.wait(600, a);
        ['gs7.0', 'gs7.2', 'gp7.0', 'gp7.1', 'gp7.3', 'gp7.5'].forEach(r => s.mark(r, 'hl'));
        ['gs7.1', 'gp7.2', 'gp7.4'].forEach(r => s.mark(r, 'new'));
        await s.wait(700, a);
        s.show('r7a');
        await s.wait(600, a);
        s.show('gr7'); s.show('gr7.0'); s.mark('gr7.0', 'hl'); s.show('gr7.1'); s.mark('gr7.1', 'new'); s.show('r7b');
        await s.wait(600, a);
        s.show('r7c');
        await s.wait(400, a);
        s.show('r7d');
      } },
    { short: 'Recap', kind: 'recap', title: 'Recap',
      body: ['Aggregates turn many rows into one value and skip NULL values. GROUP BY splits rows into groups and gives one row per group. WHERE filters rows before grouping, and HAVING filters groups after it. Next, in Lesson 12, we change data with INSERT, UPDATE and DELETE.'],
      blocks: [{ type: 'checklist', items: ['**Aggregates**: COUNT, SUM, AVG, MIN, MAX turn many rows into one value; all except `COUNT(*)` skip NULLs, and on no rows only COUNT gives 0 (the rest give NULL).',
        '`COUNT(*)` counts rows, `COUNT(col)` counts non-NULL values, `COUNT(DISTINCT col)` counts different values.',
        '**GROUP BY** gives one row per group (all NULLs form one group). Every other SELECT column must be inside an aggregate: PostgreSQL and MySQL enforce it, SQLite does not.',
        '**WHERE** filters rows before grouping and cannot use aggregates; **HAVING** filters groups after grouping. Duplicates: `GROUP BY col HAVING COUNT(*) > 1`.',
        'Logical order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT.'] }],
      run(s) {
        ['h7', 'gs7', 'gp7', 'gr7', 'r7a', 'r7b', 'r7c', 'r7d'].forEach(i => s.hide(i));
        s.show('h4');
        for (let i = 0; i < 7; i++) { s.show('pb' + i); s.show('pt' + i); if (i < 6) s.show('pl' + i); }
        s.hl('pb1', false); s.hl('pb3', false); s.hide('wr4'); s.show('nx8');
      } },
  ],
});
