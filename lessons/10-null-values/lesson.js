/* Lesson 10: NULL Values and Three-Valued Logic.
 * Sources for facts (all opened Dec 2026):
 *  - Silberschatz, Korth & Sudarshan, Database System Concepts 7e, slides ch. 3, 3.27–3.28 "Null Values" (db-book.com):
 *    null = "an unknown value or that a value does not exist"; "5 + null returns null"; is null / is not null; "SQL treats as
 *    unknown the result of any comparison involving a null value"; and/or truth values with unknown; "Result of where clause
 *    predicate is treated as false if it evaluates to unknown".
 *  - Oracle Database 19c SQL Language Reference: "Nulls" (null when "not known or when a value would not be meaningful"; not
 *    zero; a zero-length character value is treated as null; arithmetic with null is null; test only with IS NULL / IS NOT
 *    NULL; "NOT FALSE evaluates to TRUE, but NOT UNKNOWN evaluates to UNKNOWN"); NVL; NVL2; COALESCE ("a generalization of the
 *    NVL function"); SELECT, order_by_clause ("NULLS LAST is the default for ascending order, and NULLS FIRST is the default for
 *    descending order").
 *  - PostgreSQL 19 docs: 9.2 Comparison ("Do not write expression = NULL"; 7 = NULL yields null; IS DISTINCT FROM); 7.5 Sorting
 *    ("null values sort as if larger than any non-null value"); 9.25 Subquery expressions (NOT IN with a null and no match "will
 *    be null, not true"; ALL is true when the subquery returns no rows); 9.19 COALESCE / NULLIF; 5.5 Constraints (a CHECK is
 *    satisfied when it evaluates to true or null; UNIQUE: two nulls are not equal by default; PRIMARY KEY forces NOT NULL).
 *  - MySQL 8.4 docs: "Working with NULL Values" (comparison with NULL gives NULL; 0 and '' are values; NULL first with ASC, last
 *    with DESC; NULLs equal in GROUP BY); "Problems with NULL Values" (= NULL never true; aggregates ignore NULL except COUNT(*));
 *    comparison operators (COALESCE; ISNULL(expr) returns 1 or 0; <=>; IN gives NULL when no match and a NULL in the list);
 *    flow-control functions (IFNULL, NULLIF).
 *  - SQLite docs: SELECT (NULLs "smaller than any other values for sorting"; NULLS FIRST / NULLS LAST; DISTINCT treats two NULLs
 *    as equal); aggregate functions (avg/sum skip NULL; sum of no non-NULL rows is NULL; count(*) counts rows); core functions
 *    (coalesce, ifnull; no nvl); "NULL Handling in SQLite Versus Other Database Engines" (NULLs distinct in UNIQUE in SQLite,
 *    PostgreSQL, Oracle, MySQL; not in MS-SQL).
 *  - Microsoft SQL Server docs: ISNULL (replaces NULL); ORDER BY ("NULL values are treated as the lowest possible values").
 *  - PYQs: GATE CSE 2000 Q2.26, GATE IT 2004 Q76, GATE CSE 2017 Set 2 Q46, UGC NET July 2016 Paper 2 Q18 (GATE Overflow);
 *    IBPS SO IT Mains 2023 cycle Q47 (Adda247 memory-based paper). See questions.js.
 * Every result shown was computed by running the query on the course sample DB (assets/js/sampledb.js) with SQLite 3.53.
 */
(() => {
  const T = 'TRUE', F = 'FALSE', U = 'UNKNOWN';
  const G1 = ['stu1', 'm1', 'v0', 'v1', 'v2', 'q1a', 'r1a', 'q1b', 'r1b', 'q1c', 'r1c', 'n1'];
  const G2 = ['and2', 'or2', 'not2', 't2', 'ev2', 'k2', 'c2a', 'c2b', 'c2c', 'c2d', 'n2'];
  const G3 = ['emp3', 'ar3', 'agg3', 'a3', 's3t', 's3a', 's3b', 's3c', 's3d', 'n3'];
  const G4 = ['q4', 'l4', 'b4n', 'b41', 'b42', 'b45', 'b47', 'b4x', 'e4t', 'e4a', 'e4b', 'e4c', 'f4t', 'f4a', 'f4b', 'f4c'];
  const G5 = ['enr5', 'c5a', 'emp5', 'c5b', 'fn5', 'w5'];
  const BARS = ['w6a', 'w6b', 'w6c', 'w6d', 'w6e'], DESC = ['d6a', 'd6b', 'd6c', 'd6d', 'd6e'];
  const G7 = ['t7a', 'ar7', 'u7', 't7b', 'avg7', 'why7', 'g7t', 'g7a', 'g7b', 'g7c', 'g7d'];
  const hide = (s, ids) => ids.forEach(i => s.hide(i));
  const show = (s, ids) => ids.forEach(i => s.show(i));

  DBMS.lesson({
    id: 'null-values',
    summary: 'What NULL means (not zero, not blank), why "= NULL" finds nothing, the TRUE / FALSE / UNKNOWN logic behind WHERE, how NULL behaves in arithmetic, COUNT, SUM, AVG and ORDER BY, the NOT IN trap, and COALESCE / IFNULL / NVL.',
    minutes: 14,
    askedAs: [
      { q: '"Do we consider NULL values the same as that of blank space or zero?"', src: 'Edureka DBMS interview questions, Q6' },
      { q: '"How would you handle NULL values in SQL?"', src: 'PrepInsta DBMS interview questions (Q32 in page order)' },
      { q: '"What happens if you use COUNT() on NULLs?"', src: 'GeeksforGeeks SQL interview questions, Q53' },
      { q: '"What is the usage of the NVL() function?"', src: 'Tpoint Tech SQL interview questions, Q54; Edureka SQL, Q17' },
      { q: '"What are the syntax and use of the COALESCE function?"', src: 'Edureka SQL interview questions, Q72; Tpoint Tech SQL, Q56' },
      { q: '"What will the query SELECT CASE WHEN NULL = NULL THEN \'YES\' ELSE \'NO\' END; return?"', src: 'Guru99 SQL interview MCQs, Q29' },
    ],
    goals: [
      { text: 'What NULL means, and why it is not zero or a blank', step: 1 },
      { text: 'Why "= NULL" finds nothing, and how IS NULL / IS NOT NULL work', step: 1 },
      { text: 'Three-valued logic: TRUE, FALSE, UNKNOWN, and which rows WHERE keeps', step: 2 },
      { text: 'NULL in arithmetic, COUNT(*) vs COUNT(column), SUM, AVG and ORDER BY', step: 3 },
      { text: 'The NOT IN trap and how to avoid it', step: 4 },
      { text: 'Replacing NULL with COALESCE, IFNULL, NVL and ISNULL', step: 5 },
      { text: 'The interview answer, and the GATE / govt questions on NULL', step: 6 },
    ],
    build(s) {
      // step 1: Arjun's missing department, and how to find it
      s.grid('stu1', 215, 62, { title: 'Student', cols: ['roll_no', 'name', 'dept_id'], w: [80, 140, 80], rh: 30, key: [0], fk: [2],
        rows: [[101, 'Aarav Sharma', 10], [102, 'Diya Patel', 10], [103, 'Rohan Iyer', 20], [104, 'Sneha Kulkarni', 10], [105, 'Kabir Singh', 30],
          [106, 'Ananya Reddy', 20], [107, 'Vihaan Gupta', 40], [108, 'Meera Nair', 10], [109, 'Arjun Das', 'NULL'], [110, 'Ishita Joshi', 30]] });
      s.tag('m1', 215, 430, 'Arjun Das: no department yet, so dept_id is NULL', 'note');
      s.tag('v0', 595, 78, '0    = a real number (zero)', 'code');
      s.tag('v1', 595, 116, "''   = a real text that is empty", 'code');
      s.tag('v2', 595, 154, 'NULL = no value at all', 'note');
      s.tag('q1a', 595, 218, 'WHERE dept_id = NULL', 'code');
      s.tag('r1a', 595, 254, '0 rows: not even Arjun', 'bad');
      s.tag('q1b', 595, 312, 'WHERE dept_id IS NULL', 'code');
      s.tag('r1b', 595, 348, '1 row: Arjun Das', 'good');
      s.tag('q1c', 595, 406, 'WHERE dept_id IS NOT NULL', 'code');
      s.tag('r1c', 595, 442, '9 rows: everyone else', 'good');
      s.tag('n1', 400, 508, 'Any comparison with NULL, even NULL = NULL, is UNKNOWN (never TRUE)', 'note');
      // step 2: truth tables + what WHERE keeps
      s.grid('and2', 200, 74, { title: 'AND', cols: ['AND', T, F, U], w: [86, 84, 84, 86], rh: 28, rows: [[T, T, F, U], [F, F, F, F], [U, U, F, U]] });
      s.grid('or2', 200, 226, { title: 'OR', cols: ['OR', T, F, U], w: [86, 84, 84, 86], rh: 28, rows: [[T, T, T, T], [F, T, F, U], [U, T, U, U]] });
      s.grid('not2', 200, 378, { title: 'NOT', cols: ['x', 'NOT x'], w: [110, 110], rh: 28, rows: [[T, F], [F, T], [U, U]] });
      s.tag('t2', 590, 70, 'WHERE dept_id <> 10', 'title');
      s.grid('ev2', 590, 104, { cols: ['name', 'dept_id', 'dept_id <> 10'], w: [130, 76, 120], rh: 30, rows: [['Aarav Sharma', 10, F], ['Rohan Iyer', 20, T], ['Arjun Das', 'NULL', U]] });
      s.tag('k2', 590, 256, 'Kept only when TRUE: Rohan stays, Arjun goes', 'good');
      s.tag('c2a', 590, 312, 'dept_id = 10  →  4 students', '');
      s.tag('c2b', 590, 350, 'dept_id <> 10  →  5 students', '');
      s.tag('c2c', 590, 394, '4 + 5 = 9, not 10: Arjun is in neither', 'bad');
      s.tag('c2d', 590, 448, 'dept_id <> 10 OR dept_id IS NULL  →  6', '');
      s.tag('n2', 590, 502, 'WHERE drops FALSE and UNKNOWN rows', 'note');
      // step 3: arithmetic, aggregates, sorting
      s.grid('emp3', 222, 62, { title: 'Employee', cols: ['name', 'salary', 'salary * 12'], w: [130, 86, 104], rh: 30,
        rows: [['Priya Menon', 150000, 1800000], ['Rahul Verma', 90000, 1080000], ['Sana Shaikh', 75000, 900000], ['Vikram Rao', 75000, 900000], ['Neha Joshi', 60000, 720000],
          ['Amit Kumar', 48000, 576000], ['Pooja Iyer', 82000, 984000], ['Karan Mehta', 55000, 660000], ['Lakshmi Nair', 55000, 660000], ['Deepak Singh', 'NULL', 'NULL']] });
      s.tag('ar3', 222, 430, "NULL × 12 = NULL: Deepak's yearly pay is unknown", 'bad');
      s.grid('agg3', 600, 84, { title: 'Aggregates over Employee', cols: ['aggregate', 'result'], w: [160, 100], rh: 30,
        rows: [['COUNT(*)', 10], ['COUNT(salary)', 9], ['SUM(salary)', 690000], ['AVG(salary)', '76666.67']] });
      s.tag('a3', 600, 266, 'AVG = 690000 ÷ 9 (NULL skipped), not ÷ 10', 'note');
      s.tag('s3t', 600, 320, 'ORDER BY salary (ascending)', 'title');
      s.tag('s3a', 600, 356, 'SQLite, MySQL, SQL Server: NULL first', '');
      s.tag('s3b', 600, 394, 'PostgreSQL, Oracle: NULL last', '');
      s.tag('s3c', 600, 434, 'ORDER BY salary NULLS LAST', 'code');
      s.tag('s3d', 600, 466, 'lets you choose (SQLite, PostgreSQL, Oracle)', 'plain');
      s.tag('n3', 400, 516, 'Aggregates skip NULLs. Only COUNT(*) counts every row.', 'note');
      // step 4: NOT IN trap
      s.tag('q4', 400, 58, 'SELECT name FROM Employee WHERE emp_id NOT IN (SELECT manager_id FROM Employee)', 'code');
      s.tag('l4', 400, 102, 'The values in the list (repeats removed):', 'plain');
      s.tag('b4n', 250, 142, 'NULL', 'bad'); s.tag('b41', 330, 142, '1', 'code'); s.tag('b42', 400, 142, '2', 'code');
      s.tag('b45', 470, 142, '5', 'code'); s.tag('b47', 540, 142, '7', 'code');
      s.tag('b4x', 250, 176, 'Priya Menon has no manager', 'plain');
      s.tag('e4t', 400, 222, 'Sana (emp_id 3): is 3 NOT IN (1, 2, 5, 7, NULL)?', 'title');
      s.tag('e4a', 400, 262, '3 <> 1   AND   3 <> 2   AND   3 <> 5   AND   3 <> 7   AND   3 <> NULL', '');
      s.tag('e4b', 400, 300, 'TRUE   AND   TRUE   AND   TRUE   AND   TRUE   AND   UNKNOWN', '');
      s.tag('e4c', 400, 340, '= UNKNOWN → dropped. Every row is dropped: 0 rows', 'bad');
      s.tag('f4t', 400, 396, 'Fix: keep NULL out of the list', 'title');
      s.tag('f4a', 400, 434, '… NOT IN (SELECT manager_id FROM Employee WHERE manager_id IS NOT NULL)', 'code');
      s.tag('f4b', 400, 474, '6 rows: Sana, Vikram, Amit, Karan, Lakshmi, Deepak', 'good');
      s.tag('f4c', 400, 520, 'Or use NOT EXISTS (Lesson 15). Plain IN is safe: only NOT IN is fooled.', 'plain');
      // step 5: COALESCE
      s.grid('enr5', 205, 76, { title: 'Enrollment, roll_no 104', cols: ['course_id', 'grade', 'shown'], w: [96, 76, 100], rh: 30,
        rows: [['CS201', 'B', 'B'], ['CS202', 'NULL', 'Pending']] });
      s.tag('c5a', 205, 200, "COALESCE(grade, 'Pending')", 'code');
      s.grid('emp5', 590, 76, { title: 'Employee, IT department', cols: ['name', 'salary', 'shown'], w: [124, 80, 80], rh: 30,
        rows: [['Rahul Verma', 90000, 90000], ['Sana Shaikh', 75000, 75000], ['Vikram Rao', 75000, 75000], ['Deepak Singh', 'NULL', 0]] });
      s.tag('c5b', 590, 258, 'COALESCE(salary, 0)', 'code');
      s.grid('fn5', 400, 316, { title: 'Same idea, different names', cols: ['function', 'works in'], w: [200, 360], rh: 30,
        rows: [['COALESCE(a, b, c, …)', 'SQL standard: all major databases'], ['IFNULL(a, b)', 'MySQL, SQLite'], ['NVL(a, b)', 'Oracle'], ['ISNULL(a, b)', 'SQL Server']] });
      s.tag('w5', 400, 508, 'Careful: AVG(COALESCE(salary, 0)) is 69000, but AVG(salary) is 76666.67', 'note');
      // step 6 + 8: summary bars
      s.bar('w6a', 170, 100, 220, 50, 'NULL', '#475569');
      s.bar('w6b', 170, 180, 220, 50, 'IS NULL', '#1d4ed8');
      s.bar('w6c', 170, 260, 220, 50, 'UNKNOWN', '#0f766e');
      s.bar('w6d', 170, 340, 220, 50, 'COUNT(*) vs COUNT(col)', '#6d28d9');
      s.bar('w6e', 170, 420, 220, 50, 'COALESCE', '#b45309');
      s.tag('d6a', 545, 100, 'No value: unknown, missing or not applicable', '');
      s.tag('d6b', 545, 180, 'The only test that finds NULL (never = NULL)', '');
      s.tag('d6c', 545, 260, 'Any comparison with NULL; WHERE keeps only TRUE', '');
      s.tag('d6d', 545, 340, 'COUNT(*) counts rows; COUNT(col), SUM, AVG skip NULL', '');
      s.tag('d6e', 545, 420, 'Shows a value instead of NULL (IFNULL, NVL, ISNULL)', '');
      s.tag('sum6', 400, 505, 'Answer: define → not 0 or blank → IS NULL → one trap (NOT IN)', 'good');
      s.tag('next8', 400, 505, 'Next: Lesson 11, aggregates with GROUP BY and HAVING', 'good');
      // step 7: GATE IT 2004 Q76 + GATE 2000 Q2.26
      s.grid('t7a', 160, 92, { title: 'T1 before', cols: ['Roll no.', 'Marks'], w: [90, 80], rh: 30, rows: [[1, 10], [2, 20], [3, 30], [4, 'NULL']] });
      s.link('ar7', [258, 167], [345, 167]);
      s.tag('u7', 302, 135, '+ 5', 'code');
      s.grid('t7b', 440, 92, { title: 'T1 after the UPDATE', cols: ['Roll no.', 'Marks'], w: [90, 80], rh: 30, rows: [[1, 15], [2, 25], [3, 35], [4, 'NULL']] });
      s.tag('avg7', 660, 167, 'AVG(marks) = 25', 'big');
      s.tag('why7', 400, 280, '(15 + 25 + 35) ÷ 3 = 25. Not 18.75: that would treat NULL as 0.', 'plain');
      s.tag('g7t', 400, 336, 'GATE 2000: suppose comparisons with NULL were simply FALSE', 'title');
      s.tag('g7a', 400, 376, 'x ≠ 5  →  FALSE', 'code');
      s.tag('g7b', 400, 414, 'NOT (x = 5)  →  NOT FALSE  →  TRUE', 'code');
      s.tag('g7c', 400, 454, 'Different results → not equivalent: option (C)', 'bad');
      s.tag('g7d', 400, 512, 'Real SQL gives UNKNOWN for both. The question changed the rule on purpose.', 'note');
    },
    steps: [
      { short: 'NULL & IS NULL', kind: 'concept', title: 'NULL means "no value here"',
        body: ['You met NULL in Lesson 5. It is a marker that says **there is no value here**: the value is unknown, not entered yet, or does not apply. Arjun Das has not been given a department yet, so his `dept_id` is NULL.',
          'NULL is **not zero** and **not an empty string**. Zero and an empty string are real values. NULL is the absence of a value.',
          'Because NULL is unknown, comparing anything with it gives **UNKNOWN**, never TRUE. So the test "dept_id equals NULL" finds nobody, not even Arjun. To find missing values, SQL has two special tests: `IS NULL` and `IS NOT NULL`.'],
        blocks: [
          { type: 'table', head: ['Value', 'What it means', 'Example'], rows: [['`0`', 'A known number: zero', 'An account with balance ₹0'], ["`''` (empty string)", 'A known text that is empty', 'A student with no middle name'], ['`NULL`', 'No value at all: unknown, missing or not applicable', "Deepak Singh's salary, not entered yet"]],
            caption: 'MySQL 8.4 docs: 0 and the empty string "are in fact values, whereas NULL means not having a value". 🟢 Oracle is the exception: it treats an empty string as NULL.' },
          { type: 'code', lines: ['-- Wrong: = NULL is never TRUE, so nothing is found', 'SELECT COUNT(*) AS found FROM Student WHERE dept_id = NULL;   -- 0', '', '-- Right: IS NULL', 'SELECT roll_no, name FROM Student WHERE dept_id IS NULL;      -- 109, Arjun Das'], try: true,
            caption: 'IS NOT NULL does the opposite: it returns the other 9 students.' },
          { type: 'code', lines: ['SELECT NULL = NULL, NULL <> 5, 5 + NULL, NULL IS NULL;', '-- SQLite shows: NULL, NULL, NULL, 1   (NULL here means UNKNOWN; 1 means TRUE)'], try: true,
            caption: 'PostgreSQL docs: "Do not write expression = NULL because NULL is not “equal to” NULL." 🟢 MySQL\'s `<=>` and the standard `IS NOT DISTINCT FROM` are special operators that do treat two NULLs as equal.' },
          { type: 'callout', tone: 'tip', title: 'Where NULL is (and is not) allowed', text: 'A **PRIMARY KEY** column can never be NULL, and a **NOT NULL** column rejects it (Lessons 6 and 7). A **UNIQUE** column usually allows NULLs, because two NULLs are not "equal": SQLite, PostgreSQL, MySQL and Oracle allow many, SQL Server allows only one. You store NULL by writing `NULL` in an INSERT, or by leaving a column with no DEFAULT out of the column list (Lesson 12).' },
        ],
        async run(s, a) {
          s.show('stu1');
          await s.wait(400, a);
          s.mark('stu1.8', 'new'); s.show('m1');
          await s.wait(500, a);
          for (const t of ['v0', 'v1', 'v2']) { s.show(t); await s.wait(300, a); }
          s.show('q1a'); await s.wait(400, a); s.show('r1a');
          await s.wait(500, a);
          s.show('q1b'); await s.wait(400, a); s.show('r1b');
          await s.wait(500, a);
          s.show('q1c'); await s.wait(400, a); s.show('r1c');
          await s.wait(400, a);
          s.show('n1');
        } },
      { short: 'Three-valued logic', kind: 'concept', title: 'TRUE, FALSE and a third answer: UNKNOWN',
        body: ['Normal logic has two answers, true and false. SQL adds a third, **UNKNOWN**, for any comparison with NULL. Is Arjun outside department 10? We do not know his department, so the answer is unknown.',
          'AND, OR and NOT follow the tables on the left. An easy way to remember them: FALSE AND anything is FALSE, TRUE OR anything is TRUE, and NOT UNKNOWN is still UNKNOWN.',
          'Now the key rule: **WHERE keeps a row only when the condition is TRUE**. FALSE rows and UNKNOWN rows are both dropped. That is why four students are in department 10, five are outside it, and Arjun is in neither list.'],
        blocks: [
          { type: 'table', head: ['A', 'B', 'A AND B', 'A OR B'], rows: [[T, U, U, T], [F, U, F, U], [U, U, U, U]],
            caption: 'And NOT UNKNOWN is UNKNOWN. Sources: Silberschatz, Korth and Sudarshan, ch. 3 slides ("Result of where clause predicate is treated as false if it evaluates to unknown"); Oracle docs ("NOT FALSE evaluates to TRUE, but NOT UNKNOWN evaluates to UNKNOWN").' },
          { type: 'code', lines: ['SELECT COUNT(*) AS in_10 FROM Student WHERE dept_id = 10;     -- 4', 'SELECT COUNT(*) AS not_10 FROM Student WHERE dept_id <> 10;   -- 5, not 6', 'SELECT COUNT(*) AS not_10_or_null FROM Student', 'WHERE dept_id <> 10 OR dept_id IS NULL;                       -- 6'], try: true,
            caption: 'Ten students, but 4 + 5 = 9. Add OR … IS NULL when you want the NULL rows too.' },
          { type: 'code', lines: ['SELECT NULL AND 0, NULL AND 1, NULL OR 1, NULL OR 0, NOT NULL;', '-- SQLite: 0, NULL, 1, NULL, NULL   (1 = TRUE, 0 = FALSE, NULL = UNKNOWN)'], try: true },
          { type: 'callout', tone: 'note', title: '🟢 CHECK works the other way round', text: 'A CHECK constraint rejects a row only when the check is FALSE. So `CHECK (cgpa BETWEEN 0 AND 10)` still accepts a NULL cgpa. Add NOT NULL if the value is required (PostgreSQL docs, 5.5).' },
        ],
        async run(s, a) {
          hide(s, G1);
          for (const g of ['and2', 'or2', 'not2']) { s.show(g); await s.wait(450, a); }
          s.show('t2'); s.show('ev2');
          await s.wait(400, a);
          s.mark('ev2.0', 'bad'); await s.wait(300, a);
          s.mark('ev2.1', 'good'); await s.wait(300, a);
          s.mark('ev2.2', 'bad'); s.show('k2');
          await s.wait(500, a);
          for (const t of ['c2a', 'c2b', 'c2c', 'c2d']) { s.show(t); await s.wait(400, a); }
          s.show('n2');
        } },
      { short: 'Maths & aggregates', kind: 'how', title: 'NULL in arithmetic, aggregates and ORDER BY',
        body: ["Arithmetic with NULL gives NULL. Deepak Singh's salary is unknown, so his salary times twelve is unknown too. Five plus NULL is NULL, not five.",
          'Aggregate functions **skip NULL values**. COUNT(*) counts rows, so it gives 10. COUNT(salary) counts only the filled-in salaries, so it gives 9. SUM and AVG skip the NULL too, so the average is 690000 divided by 9, about 76,667, and not 69,000.',
          'When you sort, all NULL values go to one end, and which end depends on the database. SQLite, MySQL and SQL Server put them first in ascending order. PostgreSQL and Oracle put them last.'],
        blocks: [
          { type: 'code', lines: ['SELECT COUNT(*), COUNT(salary), SUM(salary), ROUND(AVG(salary), 2)', 'FROM Employee;   -- 10, 9, 690000, 76666.67'], try: true,
            caption: 'MySQL docs: aggregate functions "ignore NULL values. The exception to this is COUNT(*), which counts rows".' },
          { type: 'code', lines: ['SELECT name, salary, salary * 12 AS yearly', "FROM Employee WHERE dept = 'IT';   -- Deepak Singh: NULL, NULL"], try: true },
          { type: 'table', head: ['Database', 'Ascending (default)', 'Descending'], rows: [['SQLite', 'NULLs first', 'NULLs last'], ['MySQL', 'NULLs first', 'NULLs last'], ['SQL Server', 'NULLs first (lowest value)', 'NULLs last'], ['PostgreSQL', 'NULLs last', 'NULLs first'], ['Oracle', 'NULLs last', 'NULLs first']],
            caption: "From each product's documentation. SQLite, PostgreSQL and Oracle also let you choose with NULLS FIRST or NULLS LAST." },
          { type: 'code', lines: ['SELECT name, salary FROM Employee ORDER BY salary;             -- Deepak (NULL) first', 'SELECT name, salary FROM Employee ORDER BY salary NULLS LAST;  -- Deepak last'], try: true },
          { type: 'callout', tone: 'tip', title: 'Two more NULL facts', text: 'If a column has **no** non-NULL values, SUM, AVG, MIN and MAX return NULL, while COUNT returns 0 (SQLite docs). And `COUNT(DISTINCT dept_id)` on Student is 4, but `SELECT DISTINCT dept_id` shows 5 rows: DISTINCT and GROUP BY (Lesson 11) put all NULLs together in one group.' },
        ],
        async run(s, a) {
          hide(s, G2);
          s.show('emp3');
          await s.wait(500, a);
          s.mark('emp3.9', 'new'); s.col('emp3', 2, 'hl'); s.show('ar3');
          await s.wait(600, a);
          s.show('agg3');
          for (let r = 0; r < 4; r++) { await s.wait(300, a); s.mark('agg3.' + r, r === 1 ? 'new' : 'hl'); }
          s.show('a3');
          await s.wait(500, a);
          for (const t of ['s3t', 's3a', 's3b', 's3c', 's3d']) { s.show(t); await s.wait(300, a); }
          s.show('n3');
        } },
      { short: 'NOT IN trap', kind: 'mistake', title: 'The NOT IN trap: one NULL, zero rows',
        body: ['Task: list the employees who manage nobody. A natural query keeps each employee whose ID is NOT IN the list of manager IDs. It returns **no rows at all**, although six employees manage nobody.',
          'The cause is one NULL in the list: Priya Menon has no manager. NOT IN means "not equal to every value in the list". For Sana, three is not one, two, five or seven, which is TRUE, but three compared with NULL is UNKNOWN. TRUE AND UNKNOWN is UNKNOWN, so WHERE drops Sana, and every other row too.',
          'The fix: keep NULL values out of the list with IS NOT NULL, or use NOT EXISTS, which Lesson 15 covers. Plain IN is safe, because one TRUE match is enough.'],
        blocks: [
          { type: 'code', lines: ['-- Trap: the Playground says "No rows returned"', 'SELECT name FROM Employee', 'WHERE emp_id NOT IN (SELECT manager_id FROM Employee);'], try: true },
          { type: 'code', lines: ['-- Fix: 6 rows (Sana, Vikram, Amit, Karan, Lakshmi, Deepak)', 'SELECT name FROM Employee', 'WHERE emp_id NOT IN (SELECT manager_id FROM Employee', '                     WHERE manager_id IS NOT NULL);'], try: true },
          { type: 'code', lines: ['SELECT name FROM Student WHERE dept_id NOT IN (10, 20);                     -- Kabir, Vihaan, Ishita', 'SELECT COUNT(*) AS found FROM Student WHERE dept_id NOT IN (10, 20, NULL);  -- 0'], try: true,
            caption: 'A NULL written into the list breaks NOT IN in the same way.' },
          { type: 'callout', tone: 'insight', text: 'PostgreSQL docs: if there is no match and "at least one right-hand row yields null, the result of the NOT IN construct will be null, not true." MySQL documents the same rule for IN.' },
        ],
        async run(s, a) {
          hide(s, G3);
          s.show('q4'); s.show('l4');
          await s.wait(400, a);
          for (const b of ['b4n', 'b41', 'b42', 'b45', 'b47']) { s.show(b); await s.wait(200, a); }
          s.show('b4x');
          await s.wait(500, a);
          for (const t of ['e4t', 'e4a', 'e4b', 'e4c']) { s.show(t); await s.wait(450, a); }
          await s.wait(300, a);
          for (const t of ['f4t', 'f4a', 'f4b', 'f4c']) { s.show(t); await s.wait(400, a); }
        } },
      { short: 'COALESCE', kind: 'how', title: 'Show a value instead of NULL: COALESCE and friends',
        body: ['Often you want to show something in place of NULL: "Pending" for a missing grade, or zero for a missing amount. **COALESCE** takes a list of values and returns the first one that is not NULL.',
          'COALESCE is standard SQL, so it works in every major database. Many databases also have an older two-value version with its own name: IFNULL in MySQL and SQLite, NVL in Oracle, and ISNULL in SQL Server.',
          'Be careful inside calculations. Turning the unknown salary into zero changes the average from about 76,667 to 69,000. Unknown is not zero, so replace NULL values for display, and in maths only when zero is really the right meaning.'],
        say: 'Often you want to show something in place of null: pending for a missing grade, or zero for a missing amount. Coalesce takes a list of values and returns the first one that is not null. Coalesce is standard S Q L, so it works in every major database. Many databases also have an older two-value version with its own name: if null in My S Q L and S Q L lite, N V L in Oracle, and is null in S Q L Server. Be careful inside calculations. Turning the unknown salary into zero changes the average from about 76,667 to 69,000. Unknown is not zero, so replace null values for display, and in maths only when zero is really the right meaning.',
        blocks: [
          { type: 'code', lines: ["SELECT course_id, COALESCE(grade, 'Pending') AS grade", 'FROM Enrollment WHERE roll_no = 104;   -- CS201: B, CS202: Pending'], try: true },
          { type: 'code', lines: ['SELECT ROUND(AVG(salary), 2) AS skip_null,', '       AVG(COALESCE(salary, 0)) AS null_as_zero', 'FROM Employee;   -- 76666.67 and 69000'], try: true },
          { type: 'table', head: ['Function', 'Arguments', 'Works in'], rows: [['`COALESCE(a, b, c, …)`', 'Two or more; the first non-NULL wins', 'SQL standard: MySQL, PostgreSQL, Oracle, SQL Server, SQLite'], ['`IFNULL(a, b)`', 'Exactly two', 'MySQL, SQLite'], ['`NVL(a, b)`', 'Exactly two', 'Oracle'], ['`ISNULL(a, b)`', 'Exactly two', 'SQL Server']],
            caption: 'From the SQLite, MySQL, PostgreSQL, Oracle and SQL Server docs. Oracle: COALESCE "is a generalization of the NVL function". NVL does not exist in SQLite, so it fails in the Playground.' },
          { type: 'callout', tone: 'warning', title: 'Same name, different job', text: "In MySQL, `ISNULL(x)` takes one value and returns 1 if it is NULL, otherwise 0: it does not replace anything. In SQL Server, `ISNULL(x, y)` does replace. 🟢 Oracle's `NVL2(x, a, b)` returns a when x is not NULL, otherwise b. `NULLIF(a, b)` works the other way: it returns NULL when a equals b." },
        ],
        async run(s, a) {
          hide(s, G4);
          s.show('enr5');
          await s.wait(400, a);
          s.mark('enr5.1', 'new'); s.col('enr5', 2, 'hl'); s.show('c5a');
          await s.wait(600, a);
          s.show('emp5');
          await s.wait(400, a);
          s.mark('emp5.3', 'new'); s.col('emp5', 2, 'hl'); s.show('c5b');
          await s.wait(600, a);
          s.show('fn5');
          await s.wait(500, a);
          s.show('w5');
        } },
      { short: 'Interview answer', kind: 'interview', title: 'How to answer "What is NULL?"',
        body: ['Keep it short: say what NULL means, say that it is not zero or blank, say how you test for it, and give one trap. Then stop and let the interviewer ask the next question.'],
        blocks: [
          { type: 'say', title: 'Definition', text: 'NULL is a marker for a missing value: the value is unknown, not available yet, or not applicable. It is not zero and not an empty string, and it is not equal to anything, not even another NULL.' },
          { type: 'say', title: '30-second answer', text: 'In SQL, NULL means "no value". For example, a new employee whose salary is not entered yet has salary NULL. Because NULL is unknown, any comparison with it, even = NULL, gives UNKNOWN, and WHERE keeps only TRUE rows, so we test with IS NULL or IS NOT NULL. Arithmetic with NULL gives NULL. SUM, AVG and COUNT of a column skip NULLs, but COUNT(*) counts every row. To show a default, I use COALESCE, or NVL in Oracle and IFNULL in MySQL. One trap: NOT IN with a NULL in the list returns no rows.' },
          { type: 'qa', items: [
            { q: 'Is NULL the same as zero or a blank space?', a: 'No. Zero and an empty string are real values. NULL means there is no value: unknown, missing or not applicable.' },
            { q: 'How do you handle NULL values in SQL?', a: 'Test with IS NULL / IS NOT NULL (never = NULL), replace them with COALESCE (or IFNULL, NVL, ISNULL) when showing data, remember that aggregates skip them, and declare NOT NULL where a value is required.' },
            { q: 'COUNT(*) vs COUNT(column)?', a: 'COUNT(*) counts all rows. COUNT(column) counts only rows where that column is not NULL. In Employee: 10 and 9.' },
            { q: 'Why does WHERE salary = NULL return nothing?', a: 'A comparison with NULL gives UNKNOWN, never TRUE, and WHERE keeps only TRUE rows. Write WHERE salary IS NULL.' },
            { q: 'What do NVL and COALESCE do?', a: 'Both replace NULL. NVL(a, b) is Oracle\'s and takes exactly two values. COALESCE(a, b, c, …) is standard SQL and returns the first non-NULL of any number of values.' },
            { q: 'Can a primary key or a unique key be NULL?', a: 'A primary key, never. A unique key usually allows NULLs, since NULLs are not equal to each other (SQL Server allows only one).' },
          ] },
        ],
        async run(s, a) {
          hide(s, G5); s.hide('next8');
          for (let i = 0; i < 5; i++) { s.show(BARS[i]); s.show(DESC[i]); await s.wait(350, a); }
          s.hl('w6b');
          s.show('sum6');
        } },
      { short: 'Exam corner', kind: 'exam', title: 'GATE and govt exams: the NULL questions',
        body: ['GATE asks about NULL in two ways: a short SQL output question where you must remember that aggregates skip NULL values, and logic questions about UNKNOWN. Bank and other government papers ask what NULL means and which COUNT skips it.',
          'In GATE IT 2004, the marks 10, 20, 30 and NULL each get plus five. NULL plus five is still NULL, and AVG skips it. So the answer is 15 plus 25 plus 35, divided by 3, which is 25.'],
        blocks: [
          { type: 'table', head: ['Exam', 'Question (short)', 'Answer'], rows: [
            ['GATE IT 2004 Q76', 'Marks 10, 20, 30, NULL. Run UPDATE marks = marks + 5, then SELECT AVG(marks).', '25: the NULL stays NULL and AVG skips it'],
            ['GATE CSE 2000 Q2.26', 'If every comparison with NULL were treated as FALSE, which pair is NOT equivalent?', '(C) x ≠ 5 and NOT (x = 5)'],
            ['UGC NET July 2016, Paper 2 Q18', 'NULL values can be used for all but which one?', 'Filling primary-key columns with NULL (never allowed)'],
            ['IBPS SO IT Mains, 2023 cycle Q47', 'Which term represents a missing, unknown or unavailable attribute value?', 'Null value'],
            ['GATE CSE 2017 Set 2 Q46', 'goals > ALL (Spain\'s goals), but the table has no Spain rows', '> ALL over an empty list is TRUE: 7 rows']],
            caption: 'Sources: GATE Overflow (GATE, UGC NET) and the Adda247 memory-based paper (IBPS). The SQL answers were checked by running them in SQLite. All five are in the question bank.' },
          { type: 'code', lines: ['DROP TABLE IF EXISTS T1;', 'CREATE TABLE T1 (roll_no INTEGER, marks INTEGER);', 'INSERT INTO T1 VALUES (1, 10), (2, 20), (3, 30), (4, NULL);', 'UPDATE T1 SET marks = marks + 5;', 'SELECT AVG(marks) FROM T1;   -- 25 (GATE IT 2004 Q76)'], try: true },
          { type: 'callout', tone: 'exam', title: 'GATE 2000 Q2.26 in one line', text: 'Real SQL gives UNKNOWN for both x ≠ 5 and NOT (x = 5) when x is NULL, so they agree. The question treats NULL comparisons as FALSE on purpose: then x ≠ 5 is FALSE, but NOT (x = 5) is NOT FALSE, which is TRUE. The other two pairs still match.' },
          { type: 'callout', tone: 'warning', title: 'An empty list is not a NULL', text: 'GATE 2017 tested an empty subquery: x > ALL (no rows) is TRUE, and x > ANY (no rows) is FALSE. A NULL inside the list is different: if no comparison is FALSE but one is UNKNOWN, ALL gives UNKNOWN and the row is dropped (PostgreSQL docs 9.25). ANY and ALL come in Lesson 15.' },
        ],
        async run(s, a) {
          hide(s, BARS); hide(s, DESC); s.hide('sum6'); s.hide('next8'); s.hl('w6b', false);
          s.show('t7a');
          await s.wait(400, a);
          s.show('ar7'); s.show('u7'); s.show('t7b');
          s.mark('t7b.3', 'new');
          await s.wait(500, a);
          s.show('avg7'); s.show('why7');
          await s.wait(600, a);
          for (const t of ['g7t', 'g7a', 'g7b', 'g7c', 'g7d']) { s.show(t); await s.wait(400, a); }
        } },
      { short: 'Recap', kind: 'recap', title: 'Recap',
        body: ['NULL means no value. Any comparison with it is UNKNOWN, and WHERE keeps only TRUE rows, so test with IS NULL. Arithmetic with NULL gives NULL, aggregates skip it except COUNT star, NOT IN breaks on a NULL, and COALESCE replaces it. Next, Lesson 11 groups rows with GROUP BY and HAVING.'],
        blocks: [{ type: 'checklist', items: ['**NULL** = no value (unknown, missing or not applicable). It is not 0 and not an empty string.', 'Find it with **IS NULL / IS NOT NULL**; `= NULL` is never TRUE.', '**Three-valued logic**: TRUE, FALSE, UNKNOWN. WHERE keeps only TRUE rows.', '`NULL + 5` is NULL. **COUNT(*)** counts rows; COUNT(col), SUM and AVG skip NULLs.', '**NOT IN** with a NULL in the list returns no rows. Show defaults with **COALESCE** (IFNULL, NVL, ISNULL).'] }],
        run(s) {
          hide(s, G7);
          show(s, BARS); show(s, DESC);
          s.hl('w6b', false); s.hide('sum6'); s.show('next8');
        } },
    ],
  });
})();
