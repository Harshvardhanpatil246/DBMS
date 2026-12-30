/* Lesson 13: Joins: INNER, LEFT, RIGHT, FULL OUTER.
 * Sources for facts (all opened Dec 2026):
 *  - PostgreSQL 19 docs, 7.2.1.1 Joined Tables (postgresql.org/docs/current/queries-table-expressions.html): definitions of
 *    INNER ("For each row R1 of T1, the joined table has a row for each row in T2 that satisfies the join condition with R1"),
 *    LEFT ("the joined table always has at least one row for each row in T1"), RIGHT ("the converse of a left join") and FULL
 *    OUTER JOIN (inner join, then unmatched rows of T1 and of T2 added with nulls); "The words INNER and OUTER are optional in all
 *    forms. INNER is the default"; ON "takes a Boolean value expression of the same kind as is used in a WHERE clause"; cross join
 *    "N * M rows", "FROM T1 CROSS JOIN T2 is equivalent to FROM T1 INNER JOIN T2 ON TRUE ... also equivalent to FROM T1, T2";
 *    "a restriction placed in the ON clause is processed before the join, while a restriction placed in the WHERE clause is
 *    processed after the join. That does not matter with inner joins, but it matters a lot with outer joins."
 *  - MySQL 8.4 docs, JOIN Clause (dev.mysql.com/doc/refman/8.4/en/join.html): joined_table grammar lists [INNER | CROSS] JOIN,
 *    STRAIGHT_JOIN, {LEFT|RIGHT} [OUTER] JOIN and NATURAL joins, no FULL; "RIGHT JOIN works analogously to LEFT JOIN. To keep code
 *    portable across databases, it is recommended that you use LEFT JOIN instead of RIGHT JOIN"; the LEFT JOIN ... WHERE
 *    right_tbl.id IS NULL example for rows "with no corresponding row"; ON "serves for conditions that specify how to join tables,
 *    and the WHERE clause restricts which rows to include". MySQL 8.4 Set Operations: "By default, duplicate rows are removed from
 *    results of set operations ... With the optional ALL keyword, duplicate-row removal does not occur".
 *  - SQLite release 3.39.0 (2022-06-25): "Add (long overdue) support for RIGHT and FULL OUTER JOIN"; SQLite SELECT syntax
 *    (join-constraint: ON expr or USING). The Playground runs SQLite 3.54.1.
 *  - GeeksforGeeks "SQL Full Outer Join Using Left and Right Outer Join and Union Clause" (LEFT JOIN ... UNION ... RIGHT JOIN).
 *  - Wrong FULL JOIN wordings quoted from Guru99 SQL Q10 and GeeksforGeeks DBMS Q23 (both opened).
 *  - Final Round AI SQL Q43 (LEFT JOIN ... WHERE b.id IS NULL) and Q68 (date test in ON, then WHERE o.customer_id IS NULL).
 *  - PYQs from GATE Overflow (GATE CSE 2018 Q12 and Q41, 2015 Set 2 Q32, 2004 Q14, IT 2006 Q14, 2012 Q50, 2019 Q51; UGC NET
 *    Dec 2015 Paper 3 Q60, July 2018 Q61, Dec 2023 Q97; ISRO 2023 Q27, 2018 Q42; NIELIT 2017 Q56), Testbook (KVS PGT 2018),
 *    Adda247 (IBPS SO 2024 cycle Q44). See questions.js.
 * Every row count on this page was checked by running the SQL on the sample database (Node's SQLite 3.53.1). Try-it blocks that
 * add the Chemical department are wrapped in BEGIN ... ROLLBACK so the sample stays the same.
 */
(() => {
  const hideAll = (s, ids) => ids.forEach(i => s.hide(i));
  const S1 = ['aT', 'aW', 'aS', 'aD', 'aL', 'aR', 'aR2', 'aJ', 'aC'];
  const S2 = ['bT', 'bS', 'bD', 'bR', 'bN1', 'bN2', 'bN3', 'bK', 'bC', 'bC2', 'bN4', ...[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => 'bL' + i)];
  const S3 = ['cT', 'cR', 'c1', 'c2', 'c3', 'c4', 'cC', 'cN', 'cK'];
  const S4 = ['dT', 'dF', 'dCnt', 'd1', 'd2', 'd3', 'd4', 'd5', 'd6'];
  const S5 = ['eT', 'eS', 'eE', 'eC', 'eR', 'eV', 'eN', ...[0, 1, 2, 3, 4].flatMap(i => ['eL' + i, 'eM' + i])];
  const S6 = ['fT', 'fA', 'fW', 'fR', 'fH', 'fO1', 'fO2', 'fW1', 'fW2', 'fX', 'fP', 'fG', 'fN'];
  const S7 = ['gT', 'gS', 'gS2', ...[0, 1, 2, 3].flatMap(i => ['gB' + i, 'gM' + i])];
  // Student rows in roll_no order, and the Department row (0 = 10, 1 = 20, 2 = 30, 3 = 40) each one matches
  const STU = [['Aarav Sharma', 10], ['Diya Patel', 10], ['Rohan Iyer', 20], ['Sneha Kulkarni', 10], ['Kabir Singh', 30], ['Ananya Reddy', 20], ['Vihaan Gupta', 40],
    ['Meera Nair', 10], ['Arjun Das', 'NULL'], ['Ishita Joshi', 30]];
  const DEPT = ['Computer Science', 'Electronics', 'Mechanical', 'Civil'];
  const MATCH = [0, 0, 1, 0, 2, 1, 3, 0, -1, 2];
  const ry = (top, i, rh = 32) => top + rh * (i + 1) + rh / 2;   // y of the middle of row i of a grid

  DBMS.lesson({
    id: 'joins',
    summary: 'Why joins exist (normalized data lives in several tables, linked by keys), INNER JOIN, LEFT JOIN, RIGHT JOIN and FULL OUTER JOIN with NULL padding, inner vs outer joins, MySQL\'s missing FULL OUTER JOIN and its UNION workaround, joining three tables, finding rows with no match, the ON vs WHERE trap in outer joins, and the GATE-style "how many rows?" questions.',
    minutes: 16,
    askedAs: [
      { q: '"What is a join in SQL? Name and explain different types of joins."', src: 'GeeksforGeeks DBMS interview questions, Q23' },
      { q: '"What are the types of joins?"', src: 'Cognizant GenC technical interview questions, Q16 (PrepInsta)' },
      { q: '"SQL joins"', src: 'TCS Digital off-campus interview experience, Technical Round item 10 (GeeksforGeeks)' },
      { q: '"What is the difference between INNER JOIN and OUTER JOIN?"', src: 'GeeksforGeeks DBMS interview questions, Q34' },
      { q: '"Explain the difference between INNER JOIN and LEFT JOIN with examples."', src: 'Final Round AI SQL interview questions, Q2' },
      { q: '"Write a SQL query to find records that exist in one table but not in another."', src: 'Final Round AI SQL interview questions, Q43' },
      { q: '"In RDBMS, which type of Join returns all rows that satisfy the join condition?"', src: 'UGC NET CS July 2018, Paper 2, Q61 (GATE Overflow)' },
    ],
    goals: [
      { text: 'Why joins are needed: normalized data is split into tables linked by keys', step: 1 },
      { text: 'INNER JOIN: only matching rows, and why NULL never matches', step: 2 },
      { text: 'LEFT JOIN: every left row, with NULLs where there is no match', step: 3 },
      { text: 'RIGHT JOIN, FULL OUTER JOIN, inner vs outer, and the MySQL UNION workaround', step: 4 },
      { text: 'Joining three tables: Student, Enrollment, Course', step: 5 },
      { text: 'Finding rows with no match, and the ON vs WHERE trap', step: 6 },
      { text: 'A 30-second interview answer on the types of joins', step: 7 },
      { text: 'GATE and govt exam questions that count the rows of a join', step: 8 },
    ],
    build(s) {
      // ---- step 1: one wide table repeats data; two tables linked by dept_id do not
      s.tag('aT', 400, 22, 'One wide table repeats data, so the data is split into two tables', 'title');
      s.grid('aW', 205, 66, { title: 'One wide table (repeats)', cols: ['name', 'dept_name', 'building'], w: [130, 150, 84],
        rows: [['Aarav Sharma', 'Computer Science', 'A Block'], ['Diya Patel', 'Computer Science', 'A Block'], ['Rohan Iyer', 'Electronics', 'B Block'],
          ['Sneha Kulkarni', 'Computer Science', 'A Block'], ['Kabir Singh', 'Mechanical', 'C Block'], ['Meera Nair', 'Computer Science', 'A Block']] });
      s.grid('aS', 600, 66, { title: 'Student', cols: ['name', 'dept_id'], w: [130, 80], fk: [1],
        rows: [['Aarav Sharma', 10], ['Diya Patel', 10], ['Rohan Iyer', 20], ['Sneha Kulkarni', 10], ['Kabir Singh', 30], ['Meera Nair', 10]] });
      s.link('aL', [690, 290], [690, 332], { dashed: true });
      s.grid('aD', 600, 332, { title: 'Department', cols: ['dept_id', 'dept_name', 'building'], w: [70, 150, 84], key: [0],
        rows: [[10, 'Computer Science', 'A Block'], [20, 'Electronics', 'B Block'], [30, 'Mechanical', 'C Block']] });
      s.tag('aR', 205, 322, '"Computer Science, A Block" is stored 4 times', 'bad');
      s.tag('aR2', 205, 366, 'Move CS to D Block → 4 rows to change', 'note');
      s.tag('aJ', 400, 496, 'A join rebuilds the wide view when you query, by matching dept_id', 'good');
      s.tag('aC', 400, 538, 'Student.dept_id (foreign key)  →  Department.dept_id (primary key)', 'code');
      // ---- step 2: INNER JOIN, matched pairs, result
      s.tag('bT', 400, 22, 'INNER JOIN: keep only the pairs that match', 'title');
      s.grid('bS', 120, 64, { title: 'Student', cols: ['name', 'dept_id'], w: [136, 70], fk: [1], rows: STU });
      s.grid('bD', 372, 64, { title: 'Department', cols: ['dept_id', 'dept_name'], w: [64, 150], key: [0], rows: DEPT.map((d, j) => [(j + 1) * 10, d]) });
      let k = 0;
      MATCH.forEach((j, i) => { if (j >= 0) s.link('bL' + k++, [223, ry(64, i)], [265, ry(64, j)]); });
      s.grid('bR', 650, 64, { title: 'Result: 9 rows', cols: ['name', 'dept_name'], w: [130, 150], hide: [0, 1, 2, 3, 4, 5, 6, 7, 8],
        rows: STU.map((r, i) => [r[0], DEPT[MATCH[i]]]).filter((r, i) => MATCH[i] >= 0) });
      s.tag('bN1', 372, 262, 'Arjun: NULL matches nothing', 'bad');
      s.tag('bN2', 372, 304, 'NULL = 10 is not true', 'plain');
      s.tag('bN3', 372, 346, 'CS row used 4 times', 'note');
      s.tag('bK', 650, 420, '9 rows: everyone but Arjun', 'good');
      s.tag('bC', 400, 470, 'SELECT s.name, d.dept_name FROM Student s', 'code');
      s.tag('bC2', 400, 506, 'INNER JOIN Department d ON s.dept_id = d.dept_id;', 'code');
      s.tag('bN4', 400, 542, 'JOIN on its own means INNER JOIN', 'plain');
      // ---- step 3: LEFT JOIN
      s.tag('cT', 400, 22, 'LEFT JOIN: every left row stays; no match → NULL', 'title');
      s.grid('cR', 210, 64, { title: 'Student LEFT JOIN Department: 10 rows', cols: ['name', 'dept_id', 'dept_name'], w: [140, 76, 160], hide: [8],
        rows: STU.map((r, i) => [r[0], r[1], MATCH[i] >= 0 ? DEPT[MATCH[i]] : 'NULL']) });
      s.tag('c1', 600, 92, 'Student s LEFT JOIN Department d', 'code');
      s.tag('c2', 600, 132, 'left table = the one written before JOIN', 'plain');
      s.tag('c3', 600, 180, 'INNER: 9 rows  →  LEFT: 10 rows', 'good');
      s.tag('c4', 600, 228, 'Arjun is kept; dept_name is NULL', 'note');
      s.grid('cC', 600, 296, { title: 'Course LEFT JOIN Department (3 of 8 rows)', cols: ['course_id', 'dept_name'], w: [90, 170],
        rows: [['CS201', 'Computer Science'], ['CE201', 'Civil'], ['HS101', 'NULL']] });
      s.tag('cN', 400, 482, 'A left row with no partner appears once, with NULL in every right-table column', 'note');
      s.tag('cK', 400, 528, 'PostgreSQL manual: "at least one row for each row in T1"', 'plain');
      // ---- step 4: RIGHT and FULL OUTER JOIN (with a new department 50, Chemical)
      s.tag('dT', 400, 22, 'RIGHT and FULL OUTER JOIN (Chemical, dept 50, has no students)', 'title');
      s.grid('dF', 185, 60, { title: 'Student FULL OUTER JOIN Department', cols: ['name', 'dept_name'], w: [140, 160], rh: 30, hide: [9, 10],
        rows: [...STU.map((r, i) => [r[0], DEPT[MATCH[i]]]).filter((r, i) => MATCH[i] >= 0), ['Arjun Das', 'NULL'], ['NULL', 'Chemical']] });
      s.grid('dCnt', 600, 70, { title: 'Rows, with Chemical (50) added', cols: ['join', 'rows', 'what it keeps'], w: [80, 60, 180], hide: [0, 1, 2, 3],
        rows: [['INNER', 9, 'matches only'], ['LEFT', 10, '+ Arjun'], ['RIGHT', 10, '+ Chemical'], ['FULL', 11, '+ Arjun + Chemical']] });
      s.tag('d1', 600, 268, 'Chemical: a new department, no students yet', 'note');
      s.tag('d2', 600, 310, 'RIGHT JOIN = LEFT JOIN with the tables swapped', 'plain');
      s.tag('d3', 600, 354, 'MySQL 8.4 has no FULL OUTER JOIN', 'bad');
      s.tag('d4', 600, 398, 'LEFT JOIN … UNION … RIGHT JOIN', 'code');
      s.tag('d5', 400, 466, 'FROM Student s FULL OUTER JOIN Department d ON s.dept_id = d.dept_id', 'code');
      s.tag('d6', 400, 514, 'Outer join = inner join + the unmatched rows, padded with NULL', 'good');
      // ---- step 5: three tables
      s.tag('eT', 400, 22, 'Three tables: Student → Enrollment → Course', 'title');
      s.grid('eS', 95, 64, { title: 'Student', cols: ['roll_no', 'name'], w: [62, 120], key: [0], rows: [[101, 'Aarav Sharma'], [102, 'Diya Patel'], [107, 'Vihaan Gupta']] });
      s.grid('eE', 340, 64, { title: 'Enrollment', cols: ['roll_no', 'course_id', 'grade'], w: [62, 80, 56], fk: [0, 1],
        rows: [[101, 'CS201', 'A'], [101, 'CS202', 'B'], [101, 'HS101', 'A'], [102, 'CS201', 'O'], [102, 'CS203', 'A']] });
      s.grid('eC', 640, 64, { title: 'Course', cols: ['course_id', 'title'], w: [80, 220], key: [0],
        rows: [['CS201', 'Database Management Systems'], ['CS202', 'Operating Systems'], ['CS203', 'Computer Networks'], ['HS101', 'Professional Communication']] });
      [[0, 0], [0, 1], [0, 2], [1, 3], [1, 4]].forEach(([a, b], k) => s.link('eL' + k, [186, ry(64, a)], [241, ry(64, b)]));
      [[0, 0], [1, 1], [2, 3], [3, 0], [4, 2]].forEach(([a, b], k) => s.link('eM' + k, [439, ry(64, a)], [490, ry(64, b)]));
      s.tag('eV', 95, 226, 'Vihaan: no rows', 'bad');
      s.grid('eR', 400, 306, { title: 'Result (these rows only): 5 rows', cols: ['name', 'title', 'grade'], w: [130, 230, 60], hide: [0, 1, 2, 3, 4],
        rows: [['Aarav Sharma', 'Database Management Systems', 'A'], ['Aarav Sharma', 'Operating Systems', 'B'], ['Aarav Sharma', 'Professional Communication', 'A'],
          ['Diya Patel', 'Database Management Systems', 'O'], ['Diya Patel', 'Computer Networks', 'A']] });
      s.tag('eN', 400, 534, '3 tables → 2 join conditions · 16 rows on the full sample', 'good');
      // ---- step 6: anti-join and the ON vs WHERE trap
      s.tag('fT', 400, 22, 'Find rows with no match, and keep the right-table test in ON', 'title');
      s.grid('fA', 190, 64, { title: '6 of 18 rows: Student LEFT JOIN Enrollment', cols: ['name', 'e.roll_no', 'e.course_id'], w: [130, 84, 96],
        rows: [['Aarav Sharma', 101, 'CS201'], ['Aarav Sharma', 101, 'CS202'], ['Kabir Singh', 105, 'ME201'], ['Vihaan Gupta', 'NULL', 'NULL'], ['Arjun Das', 'NULL', 'NULL'], ['Ishita Joshi', 110, 'ME201']] });
      s.tag('fW', 190, 322, 'WHERE e.roll_no IS NULL', 'code');
      s.tag('fR', 190, 364, '→ Vihaan Gupta, Arjun Das', 'good');
      s.tag('fH', 590, 70, 'Every student, with the CS201 grade', 'title');
      s.tag('fO1', 590, 112, "LEFT JOIN … ON … AND e.course_id = 'CS201'", 'code');
      s.tag('fO2', 590, 152, '10 rows: 5 grades + 5 NULLs', 'good');
      s.tag('fW1', 590, 210, "LEFT JOIN … ON … WHERE e.course_id = 'CS201'", 'code');
      s.tag('fW2', 590, 250, '5 rows: the NULL rows fail WHERE', 'bad');
      s.tag('fX', 590, 300, 'It now behaves like an INNER JOIN', 'note');
      s.tag('fP', 400, 420, 'ON is applied before the join, WHERE after it (PostgreSQL manual)', 'plain');
      s.tag('fG', 400, 466, 'INNER JOIN: same rows either way · outer join: different rows', 'good');
      s.tag('fN', 400, 514, "Not taken CS201: … AND e.course_id = 'CS201' WHERE e.roll_no IS NULL", 'code');
      // ---- step 7: interview summary
      s.tag('gT', 400, 40, 'Four joins, one line each (Student and Department, with Chemical)', 'title');
      [['INNER JOIN', '#0f766e', 'only the pairs that match: 9 rows'], ['LEFT JOIN', '#1d4ed8', 'all left rows, NULLs if no match: 10 rows'],
        ['RIGHT JOIN', '#6d28d9', 'all right rows, NULLs if no match: 10 rows'], ['FULL OUTER JOIN', '#9a3412', 'all rows of both tables: 11 rows']].forEach(([b, c, m], i) => {
        s.bar('gB' + i, 140, 110 + i * 86, 200, 50, b, c); s.tag('gM' + i, 510, 110 + i * 86, m, ''); });
      s.tag('gS', 400, 466, 'Outer join = inner join + unmatched rows, padded with NULL', 'good');
      s.tag('gS2', 400, 514, 'Rows not in the other table: LEFT JOIN … WHERE right.key IS NULL', 'plain');
      // ---- step 8: UGC NET Dec 2015 Paper 3 Q60
      s.tag('hT', 400, 26, 'UGC NET Dec 2015: R FULL JOIN S ON R.B = S.B', 'title');
      s.grid('hR', 110, 76, { title: 'R', cols: ['A', 'B'], w: [56, 56], rows: [[1, 2], [1, 3], [3, 4]] });
      s.grid('hS', 320, 76, { title: 'S', cols: ['B', 'C'], w: [56, 56], rows: [[2, 5], [4, 6], [7, 8]] });
      s.link('hL0', [166, ry(76, 0)], [264, ry(76, 0)]);
      s.link('hL1', [166, ry(76, 2)], [264, ry(76, 1)]);
      s.grid('hF', 610, 76, { title: 'Full join result', cols: ['A', 'R.B', 'S.B', 'C'], w: [50, 56, 56, 50], hide: [0, 1, 2, 3],
        rows: [[1, 2, 2, 5], [3, 4, 4, 6], [1, 3, 'NULL', 'NULL'], ['NULL', 'NULL', 7, 8]] });
      s.tag('h1', 400, 280, 'INNER JOIN: 2 matching pairs → 2 rows', 'good');
      s.tag('h2', 400, 322, 'FULL: 2 matches + 1 unmatched R row + 1 unmatched S row = 4', 'note');
      s.tag('h3', 400, 364, 'Answer: 4 and 2 respectively', 'code');
      s.tag('h4', 400, 418, 'Max size: m × n rows; join column is a key of one side → at most the other side\'s rows', 'plain');
      s.tag('h5', 400, 462, 'GATE 2018: FULL OUTER JOIN is a superset of INNER, LEFT and RIGHT', 'plain');
      s.tag('h6', 400, 512, 'Next: Lesson 14, self, cross and natural joins, and set operations', 'good');
    },
    steps: [
      { short: 'Why joins', kind: 'why', title: 'Why joins: the facts you need are split across tables',
        body: ['Ask a simple question: which department is each student in? The Student table stores only a number, the dept_id. The department\'s name sits in another table, Department. Neither table can answer the question alone.',
          'This split is on purpose. If every student row also carried the department name and building, "Computer Science, A Block" would be typed again and again, and moving the department would mean changing many rows. Normalization, later in the course, splits such data into tables. The keys from Lessons 6 and 7 link them: Student.dept_id is a foreign key that points to the primary key of Department.',
          'A **join** puts the pieces back together when you query. Think of it like this: pair every student with every department, then keep only the pairs where the two dept_id values are equal. Ten students times four departments make forty pairs, and nine of them match. Real databases find those rows with quicker methods, but the result is the same.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT s.name, d.dept_name', 'FROM Student s', 'JOIN Department d ON s.dept_id = d.dept_id;   -- 9 rows'],
            caption: '`s` and `d` are short names (aliases) for the tables. `ON` gives the join condition: which pairs of rows belong together.' },
          { type: 'table', head: ['Part', 'What it means'], rows: [['`FROM Student s`', 'The first (left) table, called s in this query'], ['`JOIN Department d`', 'The second (right) table, called d'],
            ['`ON s.dept_id = d.dept_id`', 'The join condition: a foreign key compared with the primary key it points to'], ['`SELECT s.name, d.dept_name`', 'Columns can now come from both tables']] },
          { type: 'callout', tone: 'insight', title: 'A join = all pairs, then a filter', text: 'The PostgreSQL manual: pairing every row with every row (a cross join) gives "N * M rows" for tables of N and M rows. An inner join keeps only the pairs for which the ON condition is true. ON may hold any condition, not only `=`, because it "takes a Boolean value expression of the same kind as is used in a WHERE clause".' },
          { type: 'code', try: true, lines: ['SELECT COUNT(*) AS all_pairs FROM Student, Department;      -- 40: no join condition', 'SELECT COUNT(*) AS matching_pairs', 'FROM Student s, Department d', 'WHERE s.dept_id = d.dept_id;                                -- 9'],
            caption: 'A comma between tables with no condition pairs everything: a cross product. GATE CSE 2019 Q51 and ISRO 2023 Q27 test exactly this (step 8). Cross, self and natural joins are covered in Lesson 14.' }],
        async run(s, a) {
          s.show('aT'); s.show('aW');
          await s.wait(500, a);
          [0, 1, 3, 5].forEach(r => s.mark('aW.' + r, 'bad'));
          s.show('aR');
          await s.wait(600, a);
          s.show('aR2');
          await s.wait(600, a);
          s.show('aS'); s.col('aS', 1, 'hl');
          await s.wait(500, a);
          s.show('aL'); s.show('aD'); s.col('aD', 0, 'hl');
          await s.wait(600, a);
          s.show('aJ');
          await s.wait(400, a);
          s.show('aC');
        } },
      { short: 'INNER JOIN', kind: 'how', title: 'INNER JOIN: only the rows that match',
        body: ['An **INNER JOIN** keeps only the pairs of rows that satisfy the ON condition. Each student is matched with the department that has the same dept_id, and the department name comes along into the result.',
          'Nine students have a department, so nine rows come out. Arjun Das has NULL in dept_id. NULL is not equal to anything, not even to another NULL, so Arjun matches no department and is left out. One department can match many students: the Computer Science row is used four times.',
          'The word INNER is optional: JOIN on its own means INNER JOIN. Put the table alias in front of every column that both tables share, like dept_id, or the database cannot tell which one you mean.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT s.roll_no, s.name, d.dept_name', 'FROM Student s', 'INNER JOIN Department d', '  ON s.dept_id = d.dept_id;   -- 9 rows: Arjun (dept_id NULL) is missing'] },
          { type: 'table', head: ['s.dept_id', 'd.dept_id', 's.dept_id = d.dept_id', 'Pair kept by INNER JOIN?'], rows: [['10', '10', 'true', 'Yes'], ['10', '20', 'false', 'No'], ['NULL', '10', 'unknown', 'No'], ['NULL', 'NULL', 'unknown', 'No']],
            caption: 'From Lesson 10: any comparison with NULL is unknown, and a join keeps a pair only when the condition is true.' },
          { type: 'code', try: true, lines: ['SELECT name, dept_name', 'FROM Student JOIN Department ON dept_id = dept_id;   -- error: ambiguous column name: dept_id'],
            caption: 'Both tables have a dept_id, so SQLite refuses. Write `Student.dept_id = Department.dept_id`, or use aliases as above.' },
          { type: 'code', try: true, lines: ['-- the older comma style: the same 9 rows', 'SELECT s.name, d.dept_name', 'FROM Student s, Department d', 'WHERE s.dept_id = d.dept_id;'],
            caption: 'PostgreSQL: `FROM T1 CROSS JOIN T2` "is equivalent to FROM T1 INNER JOIN T2 ON TRUE" and "to FROM T1, T2". So a comma plus a WHERE condition gives the inner join. Leave the WHERE out and you get all 40 pairs. The JOIN ... ON form keeps the condition next to the table it belongs to.' },
          ],
        async run(s, a) {
          hideAll(s, S1);
          s.show('bT'); s.show('bS'); s.show('bD'); s.show('bR');
          await s.wait(500, a);
          for (let k = 0; k < 9; k++) {
            s.show('bL' + k); s.show('bR.' + k);
            await s.wait(260, a);
          }
          s.mark('bS.8', 'bad'); s.show('bN1');
          await s.wait(500, a);
          s.show('bN2');
          await s.wait(400, a);
          s.mark('bD.0', 'hl'); s.show('bN3');
          await s.wait(500, a);
          s.show('bK'); s.show('bC'); s.show('bC2');
          await s.wait(400, a);
          s.show('bN4');
        } },
      { short: 'LEFT JOIN', kind: 'how', title: 'LEFT JOIN: keep every row of the left table',
        body: ['Often you want *every* student in the list, even those without a department. A **LEFT JOIN**, also called LEFT OUTER JOIN, keeps every row of the left table, the one written before the word JOIN. Rows that find a match are joined as usual.',
          'A left row with no match is still kept, once, and every column from the right table is filled with NULL. So the result has ten rows: the nine matches, plus Arjun Das with NULL as his department name.',
          'The PostgreSQL manual says it simply: the joined table always has at least one row for each row of the left table. The same happens to the course HS101, Professional Communication, which belongs to no department: an inner join drops it, a left join keeps it.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT s.name, s.dept_id, d.dept_name', 'FROM Student s', 'LEFT JOIN Department d ON s.dept_id = d.dept_id;   -- 10 rows: Arjun has dept_name NULL'] },
          { type: 'code', try: true, lines: ['SELECT c.course_id, c.title, d.dept_name', 'FROM Course c', 'LEFT JOIN Department d ON c.dept_id = d.dept_id;   -- 8 rows: HS101 has NULL', '-- with INNER JOIN instead: 7 rows, HS101 is gone'] },
          { type: 'compare', left: { title: 'INNER JOIN', items: ['Only the pairs that match', 'Student with Department: 9 rows', 'Arjun (no department) is dropped', 'Use it when every row needs data from both tables'] },
            right: { title: 'LEFT JOIN', items: ['All left rows, plus their matches', 'Student with Department: 10 rows', 'Arjun is kept, with NULL as dept_name', 'Use it when every left row must appear'] } },
          { type: 'callout', tone: 'insight', title: 'Which NULL is which?', text: 'Arjun\'s dept_id is a NULL stored in the Student table. His dept_name is a NULL made by the join, because no Department row matched. To show a label instead, write `COALESCE(d.dept_name, \'No department\')` (Lesson 10).' },
          { type: 'callout', tone: 'tip', title: 'LEFT JOIN or LEFT OUTER JOIN?', text: 'The same thing. PostgreSQL: "The words INNER and OUTER are optional in all forms. INNER is the default; LEFT, RIGHT, and FULL imply an outer join." DataCamp\'s SQL list asks it as Q52, and its answer is "They are interchangeable."' }],
        async run(s, a) {
          hideAll(s, S2);
          s.show('cT'); s.show('cR'); s.show('c1');
          await s.wait(500, a);
          s.show('c2');
          await s.wait(500, a);
          s.show('cR.8'); s.mark('cR.8', 'new'); s.show('c3');
          await s.wait(700, a);
          s.show('c4');
          await s.wait(500, a);
          s.show('cC'); s.mark('cC.2', 'new');
          await s.wait(600, a);
          s.show('cN');
          await s.wait(300, a);
          s.show('cK');
        } },
      { short: 'RIGHT and FULL', kind: 'how', title: 'RIGHT JOIN and FULL OUTER JOIN, and inner vs outer',
        body: ['A **RIGHT JOIN** is the mirror image: it keeps every row of the right table. In the sample database every department already has students, so a right join adds nothing. So here we add a new department, Chemical, number 50, with no students yet. Now the right join gives ten rows: the nine matches, plus Chemical with NULL as the student name.',
          'A **FULL OUTER JOIN** keeps the unmatched rows of *both* tables: the nine matches, Arjun with no department, and Chemical with no student. That makes eleven. Inner nine, left ten, right ten, full eleven: an outer join is the inner join plus the rows that found no partner.',
          'MySQL has no FULL OUTER JOIN: its join syntax has inner, cross, left, right and natural joins, but no FULL. The usual workaround is a LEFT JOIN, then UNION, then the same query as a RIGHT JOIN; UNION removes the second copy of the matched rows. PostgreSQL has FULL JOIN, and SQLite added RIGHT and FULL joins in version 3.39, in 2022.'],
        blocks: [
          { type: 'code', try: true, lines: ['BEGIN;', "INSERT INTO Department (dept_id, dept_name, building, budget) VALUES (50, 'Chemical', 'D Block', 300000);",
            'SELECT s.name, d.dept_id, d.dept_name', 'FROM Student s RIGHT JOIN Department d ON s.dept_id = d.dept_id;        -- 10 rows: Chemical, name NULL',
            'SELECT s.name, d.dept_name', 'FROM Student s FULL OUTER JOIN Department d ON s.dept_id = d.dept_id;   -- 11 rows: + Arjun + Chemical', 'ROLLBACK;   -- Chemical is removed again'] },
          { type: 'table', head: ['Join', 'Keeps', 'Rows here'], rows: [['INNER JOIN', 'Only the pairs that match', '9'], ['LEFT JOIN', 'Matches + left rows with no match (Arjun)', '10'],
            ['RIGHT JOIN', 'Matches + right rows with no match (Chemical)', '10'], ['FULL OUTER JOIN', 'Matches + unmatched rows of both tables', '11']],
            caption: '`Student s ... JOIN Department d ON s.dept_id = d.dept_id`, with Chemical (50) added. Definitions from the PostgreSQL manual, 7.2.1.1.' },
          { type: 'code', try: true, lines: ['-- MySQL has no FULL OUTER JOIN: LEFT JOIN + UNION + RIGHT JOIN', 'BEGIN;', "INSERT INTO Department (dept_id, dept_name, building, budget) VALUES (50, 'Chemical', 'D Block', 300000);",
            'SELECT s.name, d.dept_name FROM Student s LEFT JOIN Department d ON s.dept_id = d.dept_id', 'UNION', 'SELECT s.name, d.dept_name FROM Student s RIGHT JOIN Department d ON s.dept_id = d.dept_id;   -- 11 rows', 'ROLLBACK;'],
            caption: 'MySQL 8.4: "By default, duplicate rows are removed from results of set operations", which removes the second copy of the 9 matches. If real duplicate rows must stay, use UNION ALL and add `WHERE s.roll_no IS NULL` to the second half, so it brings only the right rows with no match. UNION itself is Lesson 14.' },
          { type: 'compare', left: { title: 'Inner join', items: ['Returns only rows that satisfy the join condition', 'One kind: INNER JOIN (plain JOIN)', 'Rows with no partner are lost', 'Never adds NULL-filled rows'] },
            right: { title: 'Outer join', items: ['Returns the matches plus unmatched rows of one or both tables', 'Three kinds: LEFT, RIGHT, FULL', 'Rows with no partner are kept, padded with NULL', 'At least as many rows as the inner join on the same condition'] } },
          { type: 'callout', tone: 'warning', title: 'Spot the wrong answer: FULL JOIN', text: 'Guru99\'s SQL list (Q10) says "Full join return rows when there are matching rows in any one of the tables", and GeeksforGeeks DBMS Q23 says "Returns all rows when there is a match in either the left or the right table." Both read as if only matched rows come back. The PostgreSQL manual: first an inner join, then every unmatched row of T1 and of T2 is added with NULLs. Chemical matches nothing, and it is still in the result.' },
          { type: 'callout', tone: 'tip', title: 'Do you ever need RIGHT JOIN?', text: '`A RIGHT JOIN B` gives the same rows as `B LEFT JOIN A` (only the column order differs). MySQL 8.4: "To keep code portable across databases, it is recommended that you use LEFT JOIN instead of RIGHT JOIN." With INNER JOIN, the order of the tables does not change which rows come back.' }],
        async run(s, a) {
          hideAll(s, S3);
          s.show('dT'); s.show('dF'); s.show('dCnt');
          await s.wait(500, a);
          s.show('dCnt.0');
          await s.wait(500, a);
          s.show('dF.9'); s.mark('dF.9', 'new'); s.show('dCnt.1');
          await s.wait(600, a);
          s.show('d1');
          await s.wait(400, a);
          s.show('dF.10'); s.mark('dF.10', 'hl'); s.show('dCnt.2'); s.show('d2');
          await s.wait(600, a);
          s.show('dCnt.3'); s.mark('dCnt.3', 'good');
          await s.wait(500, a);
          s.show('d3'); s.show('d4');
          await s.wait(500, a);
          s.show('d5'); s.show('d6');
        } },
      { short: 'Three tables', kind: 'example', title: 'Joining three tables: Student, Enrollment, Course',
        body: ['Which courses has each student taken, and with what grade? Names are in Student, course titles are in Course, and Enrollment links them: each of its rows holds one roll number and one course ID. So we join three tables, one JOIN at a time.',
          'First, Student joins Enrollment on the roll number. Aarav has three enrollment rows, so he appears three times. Then each of those rows joins Course on the course ID, which brings in the title. Vihaan has no enrollment rows, so an inner join drops him.',
          'Rule of thumb: three tables need two join conditions, and n tables need n minus one. Leave one out, and every row gets paired with every row of that table. On the full sample, the three-table join gives sixteen rows, one for each enrollment.'],
        blocks: [
          { type: 'code', try: true, lines: ['SELECT s.name, c.title, e.grade', 'FROM Student s', 'JOIN Enrollment e ON s.roll_no = e.roll_no', 'JOIN Course c     ON e.course_id = c.course_id', 'ORDER BY s.roll_no;   -- 16 rows: one per enrollment'] },
          { type: 'code', try: true, lines: ['-- keep students with no enrollment too: LEFT JOIN both times', 'SELECT s.name, c.title, e.grade', 'FROM Student s', 'LEFT JOIN Enrollment e ON s.roll_no = e.roll_no', 'LEFT JOIN Course c     ON e.course_id = c.course_id', 'ORDER BY s.roll_no;   -- 18 rows: Vihaan and Arjun with NULLs'],
            caption: 'If the second join were an INNER JOIN, Vihaan\'s and Arjun\'s rows (course_id NULL) would match no course and be dropped again: 16 rows. Note also that a LEFT JOIN can return more rows than the left table has (18 > 10), because Aarav matches three enrollments.' },
          { type: 'code', try: true, lines: ['-- four tables: students who take at least one Computer Science course', 'SELECT DISTINCT s.name', 'FROM Student s', 'JOIN Enrollment e ON s.roll_no = e.roll_no', 'JOIN Course c     ON e.course_id = c.course_id',
            'JOIN Department d ON c.dept_id = d.dept_id', "WHERE d.dept_name = 'Computer Science';   -- 5 names"],
            caption: 'Without DISTINCT a student appears once per matching course (9 rows). ISRO 2018 Q42 is the same shape: names of students with grade A in courses taught by one instructor (step 8).' },
          { type: 'callout', tone: 'real', title: 'The same shape in real apps', text: 'In a food-delivery database, "every order with the customer\'s name and the restaurant\'s name" joins Customer, Order and Restaurant, with Order in the middle, just like Enrollment here. A table in the middle that links two others is usually how a many-to-many relationship is stored.' }],
        async run(s, a) {
          hideAll(s, S4);
          s.show('eT'); s.show('eS'); s.show('eE'); s.show('eC'); s.show('eR');
          await s.wait(500, a);
          for (let k = 0; k < 5; k++) { s.show('eL' + k); await s.wait(200, a); }
          s.mark('eS.2', 'bad'); s.show('eV');
          await s.wait(500, a);
          for (let k = 0; k < 5; k++) { s.show('eM' + k); s.show('eR.' + k); await s.wait(280, a); }
          s.show('eN');
        } },
      { short: 'No match, ON vs WHERE', kind: 'mistake', title: 'Find rows with no match, and the ON vs WHERE trap',
        body: ['A classic task: which students have not enrolled in any course? LEFT JOIN Student to Enrollment. A student with no enrollment still appears, but every Enrollment column in that row is NULL. So keep only the rows where the enrollment\'s roll number IS NULL. The answer is Vihaan Gupta and Arjun Das. This pattern is often called an anti-join.',
          'Now the trap. We want every student with their CS201 grade, and NULL for those who did not take it. If the CS201 test is written in WHERE, it runs after the join, and the NULL rows fail it, so only five students are left. The left join has quietly turned into an inner join.',
          'Put the test in ON instead. The PostgreSQL manual explains why: a condition in ON is applied before the join, and a condition in WHERE after it. With inner joins that makes no difference, but with outer joins it matters a lot. With the test in ON, all ten students stay.'],
        blocks: [
          { type: 'code', try: true, lines: ['-- students with no enrollments', 'SELECT s.roll_no, s.name', 'FROM Student s', 'LEFT JOIN Enrollment e ON s.roll_no = e.roll_no', 'WHERE e.roll_no IS NULL;   -- 107 Vihaan Gupta, 109 Arjun Das'],
            caption: 'MySQL 8.4 shows this exact pattern for finding rows "with no corresponding row" in another table. Final Round AI (Q43) asks "Write a SQL query to find records that exist in one table but not in another." NOT EXISTS and NOT IN do the same job (Lesson 15).' },
          { type: 'code', try: true, lines: ['-- courses nobody has enrolled in', 'SELECT c.course_id, c.title', 'FROM Course c', 'LEFT JOIN Enrollment e ON c.course_id = e.course_id', 'WHERE e.course_id IS NULL;   -- CE201 Structural Analysis'] },
          { type: 'code', try: true, lines: ['-- the trap: the right-table test in WHERE', 'SELECT s.name, e.grade', 'FROM Student s LEFT JOIN Enrollment e ON s.roll_no = e.roll_no', "WHERE e.course_id = 'CS201';                                -- 5 rows",
            '-- correct: the right-table test in ON', 'SELECT s.name, e.grade', "FROM Student s LEFT JOIN Enrollment e ON s.roll_no = e.roll_no AND e.course_id = 'CS201';   -- 10 rows"] },
          { type: 'code', try: true, lines: ['-- students who have NOT taken CS201', 'SELECT s.roll_no, s.name', 'FROM Student s', "LEFT JOIN Enrollment e ON s.roll_no = e.roll_no AND e.course_id = 'CS201'", 'WHERE e.roll_no IS NULL;   -- 5 students: 105, 106, 107, 109, 110'],
            caption: 'Move `AND e.course_id = \'CS201\'` into WHERE and the answer is 0 rows: no row can have course_id CS201 and roll_no NULL at the same time. Final Round AI Q68 ("customers who haven\'t placed orders in the last 6 months") puts its date test in ON for the same reason.' },
          { type: 'callout', tone: 'tip', title: 'Which column to test for IS NULL', text: 'Test a column that is never NULL in a real match: the join key or a primary-key column of the right table. Testing `e.grade IS NULL` would also return Sneha, because her CS202 grade really is NULL.' },
          ],
        async run(s, a) {
          hideAll(s, S5);
          s.show('fT'); s.show('fA');
          await s.wait(500, a);
          s.mark('fA.3', 'new'); s.mark('fA.4', 'new');
          await s.wait(500, a);
          s.show('fW');
          await s.wait(400, a);
          [0, 1, 2, 5].forEach(r => s.mark('fA.' + r, 'dim')); s.mark('fA.3', 'good'); s.mark('fA.4', 'good'); s.show('fR');
          await s.wait(700, a);
          s.show('fH'); s.show('fO1');
          await s.wait(400, a);
          s.show('fO2');
          await s.wait(500, a);
          s.show('fW1');
          await s.wait(400, a);
          s.show('fW2');
          await s.wait(400, a);
          s.show('fX');
          await s.wait(500, a);
          s.show('fP'); s.show('fG');
          await s.wait(400, a);
          s.show('fN');
        } },
      { short: 'Interview answer', kind: 'interview', title: 'How to answer "What are the types of joins?"',
        body: ['This question is on almost every interview list, and the follow-up is usually "inner versus outer" or "inner versus left". Define a join in one line, name the four types with one sentence each, and give one example from the same two tables. Mention the NULL padding, because that is what makes outer joins different.'],
        blocks: [
          { type: 'say', title: 'Definition', text: 'A join combines rows from two or more tables into one result by matching related columns, usually a foreign key with the primary key it refers to. The join condition, written in ON, decides which pairs of rows match.' },
          { type: 'say', title: '30-second answer', text: 'There are four main types. INNER JOIN returns only the rows that match in both tables. LEFT JOIN returns every row of the left table, with NULLs in the right table\'s columns where there is no match. RIGHT JOIN is the mirror: every row of the right table. FULL OUTER JOIN returns every row of both tables, with NULLs on whichever side is missing. For example, joining Student and Department on dept_id, an inner join drops Arjun, who has no department, while a left join keeps him with a NULL department name. Outer joins also find missing data: to list students with no enrollments, I LEFT JOIN Enrollment and keep the rows where the enrollment key IS NULL. MySQL has no FULL OUTER JOIN, so there I combine a LEFT JOIN and a RIGHT JOIN with UNION.' },
          { type: 'qa', items: [
            { q: 'What is the difference between INNER JOIN and OUTER JOIN?', a: 'An inner join returns only the matching rows. An outer join returns the matching rows plus the unmatched rows of one table (LEFT or RIGHT) or both (FULL), with NULLs filled in. So an outer join never returns fewer rows than the inner join with the same condition.' },
            { q: 'INNER JOIN vs LEFT JOIN, with an example?', a: 'Student INNER JOIN Department ON dept_id gives 9 rows: Arjun, whose dept_id is NULL, is dropped. Student LEFT JOIN Department gives 10: Arjun is kept, with dept_name NULL.' },
            { q: 'How do you find records in one table that are not in another?', a: 'LEFT JOIN the other table and keep the rows where its key IS NULL: `SELECT s.name FROM Student s LEFT JOIN Enrollment e ON s.roll_no = e.roll_no WHERE e.roll_no IS NULL;` (Vihaan, Arjun). NOT EXISTS also works.' },
            { q: 'Is LEFT JOIN the same as LEFT OUTER JOIN? Is JOIN the same as INNER JOIN?', a: 'Yes to both. OUTER and INNER are optional words; a plain JOIN is an inner join.' },
            { q: 'Does MySQL support FULL OUTER JOIN?', a: 'No. Its join syntax has no FULL. Emulate it with a LEFT JOIN, UNION, and the same query as a RIGHT JOIN. PostgreSQL and SQLite (3.39 and later) support FULL OUTER JOIN directly.' },
            { q: 'Can you join more than two tables? What if a condition is missing?', a: 'Yes: chain the JOINs, for example Student, Enrollment, Course. n tables need n minus 1 join conditions. A missing condition pairs every row with every row of that table (a cross product), so the row count explodes.' },
          ] },
          { type: 'callout', tone: 'interview', title: 'Where it was asked', text: '**Cognizant GenC** technical interview Q16: "What are the types of joins?" (PrepInsta), and the GenC Pro test topics list "Simple join". **TCS Digital** off-campus experience, Technical Round: "SQL joins" (GeeksforGeeks). A Capgemini prep guide that compiles 45+ candidate experiences (freshershunt.in, March 2026) says "Capgemini asks about joins more than most". On the general lists, joins appear on 17 of the 20 pages counted for this course.' }],
        async run(s, a) {
          hideAll(s, S6);
          s.show('gT');
          for (let i = 0; i < 4; i++) { await s.wait(350, a); s.show('gB' + i); s.show('gM' + i); }
          await s.wait(400, a);
          s.show('gS'); s.show('gS2');
        } },
      { short: 'Exam + recap', kind: 'recap', title: 'Exam corner and recap',
        body: ['Exams turn joins into counting. In UGC NET December 2015, R full join S has four rows: two matches, plus one R row and one S row that found no partner. The inner join has just the two matches. For the largest possible size, remember: with no keys known, a join of m rows and n rows can have m times n rows. If the join column is the key of one table, each row of the other table matches at most once. Next, in Lesson 14, we meet self, cross and natural joins, and set operations like UNION.'],
        blocks: [
          { type: 'table', head: ['Paper', 'What it tests', 'Answer'], rows: [
            ['GATE CSE 2018 Q12', 'Inner, left, right and full outer join of Book and Stock on isbn: which output is always a superset of the others?', 'Query 4, the FULL OUTER JOIN'],
            ['GATE CSE 2015 Set 2 Q32', 'Full natural outer join of R1 (1,5), (3,7) and R2 (1,7), (4,9)', '(C): (1,5,7), (3,7,null), (4,null,9)'],
            ['GATE CSE 2018 Q41', 'Where a selection may go around a left outer join', '(C) r LOJ σ(s) is not equivalent (step 6)'],
            ['GATE CSE 2004 Q14', 'Student (120 rows) natural join Enroll (8 rows); rollno is Student\'s key', '8 and 8 (needs Enroll.rollno to be a foreign key; disputed)'],
            ['GATE IT 2006 Q14', 'r1 (2000 rows) ⋈ r2 (2500 rows) on R, the key of r2: maximum size', '2000'],
            ['GATE CSE 2019 Q51 · ISRO 2023 Q27', 'No join condition: `FROM R, S` is a cross product', '5 rows · "select * from R cross join S"'],
            ['UGC NET Dec 2015 Paper 3 Q60', 'R FULL JOIN S and R INNER JOIN S on R.B = S.B', '4 and 2'],
            ['UGC NET July 2018 Q61 · KVS PGT 2018', 'Join returning only rows that satisfy the condition · operation that keeps tuples lost in a natural join', 'Inner join · outer join'],
            ['NIELIT 2017 Q56 · ISRO 2018 Q42', 'Maximum size of R (m) ⋈ S (n) · a three-table join with a condition', 'mn · "at least one" course']],
            caption: 'Answers are GATE Overflow\'s (Testbook for KVS), not official keys, and each count was re-checked by running the query in SQLite. Full questions are in section E of the question bank.' },
          { type: 'checklist', items: ['A **join** combines rows of several tables by a condition in ON, usually foreign key = primary key. Logically: all pairs, then keep the pairs where ON is true. No condition = a cross product (m × n rows).',
            '**INNER JOIN** (plain JOIN) keeps only matching pairs. NULL never matches anything, so Arjun is dropped: 9 rows.',
            '**LEFT JOIN** keeps every left row; with no match, the right columns are NULL (10 rows). **RIGHT JOIN** is the mirror. **FULL OUTER JOIN** keeps unmatched rows of both sides (11 rows with Chemical). MySQL has no FULL: LEFT JOIN UNION RIGHT JOIN.',
            'n tables need n − 1 join conditions. Rows with no match: `LEFT JOIN ... WHERE right.key IS NULL`.',
            'In an outer join, a test on the right table belongs in **ON**; in WHERE it removes the NULL rows and the join acts like an inner join.'] }],
        run(s, a) {
          hideAll(s, S7);
          s.show('hT'); s.show('hR'); s.show('hS'); s.show('hF');
          s.show('hL0'); s.show('hL1');
          ['hR.0', 'hR.2', 'hS.0', 'hS.1'].forEach(r => s.mark(r, 'hl'));
          s.show('hF.0'); s.show('hF.1'); s.mark('hF.0', 'good'); s.mark('hF.1', 'good');
          s.mark('hR.1', 'new'); s.mark('hS.2', 'new');
          s.show('hF.2'); s.show('hF.3'); s.mark('hF.2', 'new'); s.mark('hF.3', 'new');
          ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'].forEach(t => s.show(t));
        } },
    ],
  });
})();
