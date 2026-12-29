/* Lesson 9: SELECT, WHERE, ORDER BY, DISTINCT, LIKE, IN, BETWEEN.
 * Sources for facts (all opened Dec 2026):
 *  - Silberschatz, Korth & Sudarshan, Database System Concepts 7e, slides ch. 3 (db-book.com), 3.13–3.25: "The select clause
 *    lists the attributes desired in the result of a query"; "SQL names are case insensitive"; "SQL allows duplicates in
 *    relations as well as in query results" + distinct / all; * = all attributes; where uses and, or, not and <, <=, >, >=, =, <>;
 *    "Keyword as is optional"; like with % ("any substring") and _ ("any character"), escape; "Patterns are case sensitive";
 *    order by: "ascending order is the default", sort on multiple attributes; between (salary between 90000 and 100000 = ≥ and ≤).
 *  - MySQL 8.4 docs, SELECT: LIMIT row_count / LIMIT offset, row_count, "The offset of the initial row is 0 (not 1)",
 *    LIMIT row_count OFFSET offset; "It is not permissible to refer to a column alias in a WHERE clause"; ASC is the default;
 *    ALL is the default, DISTINCT removes duplicate rows. MySQL 8.4, Case Sensitivity in String Searches: default collation
 *    utf8mb4_0900_ai_ci, so "col_name LIKE 'a%'" finds values starting with A or a.
 *  - PostgreSQL docs: 7.6 LIMIT and OFFSET (without ORDER BY "an unpredictable subset"); 7.5 Sorting (ASC default; later sort
 *    keys break ties; output column label usable in ORDER BY); 7.3 Select lists (AS usually optional; DISTINCT: rows distinct if
 *    they differ in at least one column); 9.2 Comparison (BETWEEN "treats the endpoint values as included"); 9.7.1 LIKE (% and _,
 *    covers the entire string, ILIKE = case-insensitive, a PostgreSQL extension); 4.1.6 operator precedence (NOT > AND > OR).
 *  - SQLite docs, SQL Language Expressions: LIKE is case-insensitive for ASCII ("'a' LIKE 'A' is TRUE"); BETWEEN = x>=y AND x<=z;
 *    precedence NOT, AND, OR. Checked here: SQLite also accepts an alias in WHERE (MySQL / SQL Server do not), LIMIT 1, 2 works.
 *  - Microsoft SQL Server docs: SELECT, "Logical processing order of the SELECT statement" (FROM, ON, JOIN, WHERE, GROUP BY,
 *    WITH CUBE/ROLLUP, HAVING, SELECT, DISTINCT, ORDER BY, TOP; aliases can't be used by earlier clauses, can in ORDER BY);
 *    TOP: without ORDER BY "the first n number of rows in an undefined order"; use OFFSET / FETCH for paging.
 *  - Oracle Database 19c SQL Language Reference, SELECT: DISTINCT and UNIQUE "are synonymous"; row_limiting_clause
 *    (OFFSET … ROWS FETCH FIRST|NEXT … ROWS ONLY|WITH TIES), "For consistent results, specify the order_by_clause"; ASC default.
 *  - PYQs: GATE CSE 2023 Q51 (GATE Overflow); IBPS SO IT Mains 2023 Q24, 2024 Q25 and Q51 (Adda247 memory-based PDFs);
 *    UGC NET CS 2020 Paper 2 (Testbook). See questions.js.
 * Every result row in the pictures and code comments was checked by running the query on the course's sample DB (SQLite).
 * Interview wordings: see questions.js (each with its source). Sample rows: assets/js/sampledb.js.
 */
DBMS.lesson({
  id: 'select-where',
  summary: 'Your first real queries: pick columns with SELECT, filter rows with WHERE (AND, OR, NOT, LIKE, IN, BETWEEN), remove duplicates with DISTINCT, sort with ORDER BY and take the top rows with LIMIT, plus the order in which the database works through a query.',
  minutes: 16,
  askedAs: [
    { q: '"How do you perform pattern matching in SQL ?"', src: 'GeeksforGeeks SQL interview questions, Q14' },
    { q: '"How to write an SQL query to find students\' names starting with \'A\'?"', src: 'Tpoint Tech SQL interview questions, Q46' },
    { q: '"How to select unique records from a table?"', src: 'Guru99 SQL interview questions, Q48' },
    { q: '"How to fetch alternate records from a table?"', src: 'Guru99 SQL interview questions, Q47' },
    { q: '"What is the default ordering of data using the ORDER BY clause? How could it be changed?"', src: 'Tpoint Tech SQL Q58; Edureka SQL Q70' },
    { q: '"What SQL term should I choose to retrieve the unique values?"', src: 'Tech Mahindra online test, sample Q10 (PrepInsta)' },
    { q: '"Which SQL operator is used to filter rows by checking whether a value matches any value in a specified list?"', src: 'IBPS SO IT Officer Mains 2023 cycle, Q24 (Adda247, memory-based)' },
  ],
  goals: [
    { text: 'How SELECT and FROM pick columns, and what * and AS do', step: 1 },
    { text: 'How WHERE filters rows with comparisons, AND, OR, NOT, and why AND is applied before OR', step: 2 },
    { text: 'Pattern matching with LIKE, lists with IN, ranges with BETWEEN', step: 3 },
    { text: 'Removing duplicate rows with DISTINCT', step: 4 },
    { text: 'Sorting with ORDER BY and taking the top rows with LIMIT / OFFSET (TOP, FETCH FIRST)', step: 5 },
    { text: 'The logical order FROM → WHERE → SELECT → ORDER BY, and the interview answers', step: 6 },
    { text: 'How GATE and IBPS SO ask this topic', step: 7 },
  ],
  build(s) {
    // steps 1–2: the Student table
    s.grid('stu', 400, 78, { title: 'Student (10 rows)', cols: ['roll_no', 'name', 'dept_id', 'city', 'cgpa', 'year'], w: [76, 140, 74, 104, 62, 56], rh: 29, key: [0], fk: [2],
      rows: [[101, 'Aarav Sharma', 10, 'Pune', '8.7', 4], [102, 'Diya Patel', 10, 'Ahmedabad', '9.1', 4], [103, 'Rohan Iyer', 20, 'Chennai', '7.4', 3],
        [104, 'Sneha Kulkarni', 10, 'Pune', '6.9', 3], [105, 'Kabir Singh', 30, 'Lucknow', '7.8', 2], [106, 'Ananya Reddy', 20, 'Hyderabad', '8.2', 4],
        [107, 'Vihaan Gupta', 40, 'Delhi', '6.5', 1], [108, 'Meera Nair', 10, 'Kochi', '9.4', 2], [109, 'Arjun Das', 'NULL', 'Kolkata', '7.1', 1],
        [110, 'Ishita Joshi', 30, 'Nagpur', '8.0', 3]] });
    s.tag('c1', 400, 440, 'SELECT name, cgpa FROM Student;', 'code');
    s.tag('r1', 400, 488, 'Result: all 10 rows, but only the name and cgpa columns', 'good');
    s.tag('n1', 400, 528, 'SELECT * would keep every column', 'plain');
    s.tag('c2', 400, 440, 'SELECT * FROM Student WHERE dept_id = 10 AND cgpa > 8;', 'code');
    s.tag('r2', 400, 486, '3 rows pass both tests: Aarav, Diya, Meera', 'good');
    s.tag('n2', 400, 526, 'Sneha is in dept 10 but has CGPA 6.9, so AND rejects her', 'bad');
    // step 3: LIKE, IN, BETWEEN
    s.tag('t3a', 140, 82, "name LIKE 'A%'", 'code');
    s.tag('t3b', 400, 82, "city IN ('Pune', 'Delhi', 'Kochi')", 'code');
    s.tag('t3c', 660, 82, 'cgpa BETWEEN 7 AND 8', 'code');
    s.grid('g3a', 140, 140, { title: 'LIKE: a pattern', cols: ['name', 'city'], w: [134, 100], rows: [['Aarav Sharma', 'Pune'], ['Ananya Reddy', 'Hyderabad'], ['Arjun Das', 'Kolkata']] });
    s.grid('g3b', 400, 140, { title: 'IN: one of a list', cols: ['name', 'city'], w: [134, 100], rows: [['Aarav Sharma', 'Pune'], ['Sneha Kulkarni', 'Pune'], ['Vihaan Gupta', 'Delhi'], ['Meera Nair', 'Kochi']] });
    s.grid('g3c', 660, 140, { title: 'BETWEEN: a range', cols: ['name', 'cgpa'], w: [140, 80], rows: [['Rohan Iyer', '7.4'], ['Kabir Singh', '7.8'], ['Arjun Das', '7.1'], ['Ishita Joshi', '8.0']] });
    s.tag('u3a', 140, 336, '% = any run of characters', 'plain');
    s.tag('u3b', 400, 336, "same as city = 'Pune' OR …", 'plain');
    s.tag('u3c', 660, 336, '8.0 is included (ends count)', 'note');
    s.tag('p3', 400, 410, "'A%' starts with A  ·  '%a' ends with a  ·  '_i%' 2nd letter is i", 'code');
    s.tag('k3', 400, 462, 'Case: SQLite and MySQL ignore case in LIKE by default; PostgreSQL does not (it has ILIKE)', 'plain');
    // step 4: DISTINCT
    s.grid('emp4', 210, 84, { title: 'Employee: SELECT dept', cols: ['name', 'dept'], w: [140, 120], rh: 29,
      rows: [['Priya Menon', 'Management'], ['Rahul Verma', 'IT'], ['Sana Shaikh', 'IT'], ['Vikram Rao', 'IT'], ['Neha Joshi', 'HR'], ['Amit Kumar', 'HR'],
        ['Pooja Iyer', 'Sales'], ['Karan Mehta', 'Sales'], ['Lakshmi Nair', 'Sales'], ['Deepak Singh', 'IT']] });
    s.link('k4', [354, 240], [500, 240]);
    s.tag('c4', 610, 84, 'SELECT DISTINCT dept FROM Employee;', 'code');
    s.grid('d4', 610, 150, { title: 'Result: 4 rows', cols: ['dept'], w: [160], rows: [['Management'], ['IT'], ['HR'], ['Sales']] });
    s.tag('r4', 610, 350, '10 rows → 4 different values', 'good');
    s.tag('n4', 400, 450, 'DISTINCT looks at the whole row: DISTINCT dept, salary gives 8 rows', 'note');
    s.tag('n4b', 400, 500, 'The default is ALL (keep duplicates). Oracle also accepts UNIQUE as a synonym.', 'plain');
    // step 5: ORDER BY + LIMIT
    s.grid('o5a', 130, 84, { title: 'Stored order', cols: ['name', 'cgpa'], w: [140, 66], rh: 29,
      rows: [['Aarav Sharma', '8.7'], ['Diya Patel', '9.1'], ['Rohan Iyer', '7.4'], ['Sneha Kulkarni', '6.9'], ['Kabir Singh', '7.8'], ['Ananya Reddy', '8.2'],
        ['Vihaan Gupta', '6.5'], ['Meera Nair', '9.4'], ['Arjun Das', '7.1'], ['Ishita Joshi', '8.0']] });
    s.grid('o5b', 470, 84, { title: 'ORDER BY cgpa DESC', cols: ['name', 'cgpa'], w: [140, 66], rh: 29, hide: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      rows: [['Meera Nair', '9.4'], ['Diya Patel', '9.1'], ['Aarav Sharma', '8.7'], ['Ananya Reddy', '8.2'], ['Ishita Joshi', '8.0'], ['Kabir Singh', '7.8'],
        ['Rohan Iyer', '7.4'], ['Arjun Das', '7.1'], ['Sneha Kulkarni', '6.9'], ['Vihaan Gupta', '6.5']] });
    s.link('l5', [246, 240], [354, 240]);
    s.tag('lim5', 690, 156, 'LIMIT 3 → top 3', 'good');
    s.tag('off5', 690, 244, 'OFFSET 3 → next 3', 'note');
    s.tag('c5', 400, 448, 'SELECT name, cgpa FROM Student ORDER BY cgpa DESC LIMIT 3;', 'code');
    s.tag('n5', 400, 494, 'No ORDER BY means no promised order, so LIMIT could return any 3 rows', 'plain');
    s.tag('e5', 400, 528, 'SQL Server: TOP (3)  ·  Oracle: FETCH FIRST 3 ROWS ONLY', 'plain');
    // step 6: logical order of evaluation
    s.tag('h6', 400, 40, 'The order the database works in (logical order)', 'title');
    [['b61', 'FROM Student'], ['b62', 'WHERE year >= 3'], ['b63', 'SELECT name, cgpa AS score'], ['b64', 'ORDER BY score DESC'], ['b65', 'LIMIT 3']]
      .forEach(([id, t], i) => s.bar(id, 210, 100 + i * 75, 320, 46, t, i === 4 ? '#0f766e' : '#334f8a'));
    for (let i = 0; i < 4; i++) s.link('k6' + i, [210, 123 + i * 75], [210, 152 + i * 75]);
    s.tag('m61', 585, 100, '10 rows', '');
    s.tag('m62', 585, 175, '6 rows left (years 3 and 4)', '');
    s.tag('m63', 585, 250, 'keep 2 columns; cgpa is renamed score', '');
    s.tag('m64', 585, 325, 'highest score first', '');
    s.tag('m65', 585, 400, '3 rows: Diya, Aarav, Ananya', 'good');
    s.tag('w6', 400, 468, 'You write SELECT first, but FROM and WHERE run before it', 'note');
    s.tag('a6', 400, 514, 'So an alias works in ORDER BY, but not in WHERE (MySQL, SQL Server)', 'plain');
    // step 7: exam corner
    s.tag('h7', 400, 40, 'GATE CSE 2023, Q51 (2 marks, numerical answer)', 'title');
    s.grid('gt7', 400, 84, { title: 'Student', cols: ['rollNum', 'name', 'gender', 'marks'], w: [90, 110, 90, 80], key: [0],
      rows: [[1, 'Naman', 'M', 62], [2, 'Aliya', 'F', 70], [3, 'Aliya', 'F', 80], [4, 'James', 'M', 82], [5, 'Swati', 'F', 65]] });
    s.tag('x7', 690, 260, '65 > 65 is false', 'bad');
    s.tag('c7', 400, 318, "SELECT * FROM Student WHERE gender = 'F' AND marks > 65;", 'code');
    s.tag('r7', 400, 366, 'Answer: 2 rows (the two Aliyas, with 70 and 80)', 'good');
    s.tag('i7a', 400, 430, 'IBPS SO 2024: nth row after sorting DESC → LIMIT n-1, 1 (offset starts at 0)', 'note');
    s.tag('i7b', 400, 478, 'IBPS SO 2023: match any value in a list → IN', 'note');
    s.tag('i7c', 400, 526, 'UGC NET 2020: distinct IDs on projects 20, 30, 40 → SELECT DISTINCT … IN (…)', 'note');
    // step 8: recap
    s.tag('h8', 400, 40, 'The shape of every query in this lesson', 'title');
    [['q81', 'SELECT DISTINCT name, cgpa AS score'], ['q82', 'FROM Student'], ['q83', 'WHERE cgpa BETWEEN 7 AND 9'], ['q84', 'ORDER BY score DESC'], ['q85', 'LIMIT 3 OFFSET 0']]
      .forEach(([id, t], i) => s.tag(id, 235, 100 + i * 70, t, 'code'));
    [['e81', 'columns; AS renames; DISTINCT drops repeats'], ['e82', 'the table to read'], ['e83', 'rows: = <> < > AND OR NOT LIKE IN BETWEEN'], ['e84', 'sort: ascending unless DESC'], ['e85', 'how many rows (TOP / FETCH FIRST elsewhere)']]
      .forEach(([id, t], i) => s.tag(id, 610, 100 + i * 70, t, ''));
    s.tag('f8', 400, 460, 'Logical order: FROM → WHERE → SELECT → DISTINCT → ORDER BY → LIMIT', 'good');
    s.tag('nx8', 400, 508, 'Next: NULL values and three-valued logic (Lesson 10)', 'plain');
  },
  steps: [
    { short: 'SELECT & FROM', kind: 'concept', title: 'SELECT picks the columns, FROM names the table',
      body: ['A query is a question you ask a table. The answer is a new, temporary table. **FROM** says which table to read, and **SELECT** lists the columns you want to see.',
        'Here we ask for only the name and the CGPA, so all ten students come back, but with just two columns. A star, `SELECT *`, means every column. You can also rename a column in the result with **AS**, for example `name AS student`. In Lesson 8 you created tables; now we read them.'],
      say: 'A query is a question you ask a table. The answer is a new, temporary table. FROM says which table to read, and SELECT lists the columns you want to see. Here we ask for only the name and the CGPA, so all ten students come back, but with just two columns. A star, select star, means every column. You can also rename a column in the result with the keyword as, for example name as student. In Lesson 8 you created tables; now we read them.',
      blocks: [
        { type: 'code', lines: ['SELECT name, cgpa', 'FROM Student;', '-- 10 rows, 2 columns'], try: true },
        { type: 'code', lines: ['SELECT *', 'FROM Student;', '-- 10 rows, every column'], try: true },
        { type: 'code', lines: ['SELECT name AS student, cgpa AS score', 'FROM Student;', '-- same data, new column names'], try: true, caption: '**AS** gives a column (or a table) a new name in the result: an *alias*. The textbook notes the keyword AS is optional; writing it is clearer.' },
        { type: 'code', lines: ['SELECT dept_name,', '       budget / 100000.0 AS budget_lakh', 'FROM Department;', '-- 9.0, 6.5, 5.0, 4.2'], try: true, caption: 'A SELECT can compute new columns. In SQLite, dividing two whole numbers drops the decimals, so we write 100000.0.' },
        { type: 'callout', tone: 'tip', text: 'SQL keywords and names are not case-sensitive: `select`, `SELECT` and `Select` are the same. We write keywords in capitals only so they stand out. Text *values* inside quotes are a different story (see LIKE in step 3).' },
      ],
      async run(s, a) {
        s.show('stu');
        await s.wait(500, a);
        [0, 2, 3, 5].forEach(c => s.col('stu', c, 'dim'));
        s.col('stu', 1, 'hl'); s.col('stu', 4, 'hl');
        s.show('c1');
        await s.wait(500, a);
        s.show('r1'); s.show('n1');
      } },
    { short: 'WHERE', kind: 'how', title: 'WHERE keeps only the rows that pass the test',
      body: ['**WHERE** checks a condition on every row and keeps only the rows where it is true. Conditions use comparisons: equal, not equal, less than, greater than, and so on. Text values go in single quotes, like `\'Pune\'`; numbers do not.',
        'Combine conditions with **AND** (both must be true), **OR** (at least one is true) and **NOT** (turns true into false). Here we want Computer Science students, department 10, with CGPA above 8. Sneha is in department 10, but her CGPA is 6.9, so AND rejects her.',
        'Careful: **AND is applied before OR**, just as multiplication comes before addition. When you mix them, put brackets around the OR part.'],
      blocks: [
        { type: 'table', head: ['Operator', 'Meaning', 'Example'], rows: [['`=`', 'equal', "`city = 'Pune'`"], ['`<>` (or `!=`)', 'not equal', '`dept_id <> 10`'], ['`<`  `>`  `<=`  `>=`', 'less / greater (or equal)', '`cgpa >= 8`'], ['AND', 'both conditions true', '`dept_id = 10 AND cgpa > 8`'], ['OR', 'at least one true', "`city = 'Pune' OR city = 'Kochi'`"], ['NOT', 'reverses a condition', "`NOT city = 'Pune'`"]], caption: 'The textbook lists `<`, `<=`, `>`, `>=`, `=` and `<>`; `!=` also works in MySQL, PostgreSQL and SQLite.' },
        { type: 'code', lines: ['SELECT *', 'FROM Student', 'WHERE dept_id = 10 AND cgpa > 8;', '-- Aarav, Diya, Meera'], try: true },
        { type: 'callout', tone: 'mistake', title: 'The AND-before-OR trap', text: "We want students from Pune or Kochi with CGPA above 9. Without brackets, the database reads `city = 'Pune' OR (city = 'Kochi' AND cgpa > 9)`, so every Pune student comes back, even Sneha with 6.9. Run both queries below and compare." },
        { type: 'code', lines: ['SELECT name, city, cgpa FROM Student', "WHERE city = 'Pune'", "   OR city = 'Kochi' AND cgpa > 9;", "-- 3 rows: wrong"], try: true },
        { type: 'code', lines: ['SELECT name, city, cgpa FROM Student', "WHERE (city = 'Pune' OR city = 'Kochi')", "  AND cgpa > 9;", "-- 1 row: Meera"], try: true, caption: 'Order of the logical operators (PostgreSQL and SQLite docs): NOT first, then AND, then OR.' },
        { type: 'callout', tone: 'note', text: 'To find a missing value, write `dept_id IS NULL`, not `dept_id = NULL` (that matches nothing, even Arjun). Lesson 10 explains why.' },
      ],
      async run(s, a) {
        ['c1', 'r1', 'n1'].forEach(i => s.hide(i));
        [0, 1, 3, 4, 5].forEach(c => s.col('stu', c, null));
        s.show('stu');
        s.col('stu', 2, 'hl'); s.col('stu', 4, 'hl');
        s.show('c2');
        await s.wait(500, a);
        [0, 1, 3, 7].forEach(r => s.mark('stu.' + r, 'hl'));
        await s.wait(700, a);
        [2, 4, 5, 6, 8, 9].forEach(r => s.mark('stu.' + r, 'dim'));
        s.mark('stu.3', 'bad');
        [0, 1, 7].forEach(r => s.mark('stu.' + r, 'good'));
        s.show('r2'); s.show('n2');
      } },
    { short: 'LIKE, IN, BETWEEN', kind: 'how', title: 'LIKE for patterns, IN for lists, BETWEEN for ranges',
      body: ['**LIKE** matches text against a pattern. A percent sign stands for any number of characters, even none, and an underscore stands for exactly one character. So `\'A%\'` means "starts with A", and it finds Aarav, Ananya and Arjun.',
        '**IN** checks whether a value is one of a list: city in Pune, Delhi or Kochi gives four students. **BETWEEN** checks a range, and both ends are included: CGPA between 7 and 8 includes Ishita with exactly 8.0.',
        'Each one has a NOT form: NOT LIKE, NOT IN and NOT BETWEEN.'],
      blocks: [
        { type: 'table', head: ['Pattern', 'Means', 'Matches in Student'], rows: [["'A%'", 'starts with A', 'Aarav, Ananya, Arjun'], ["'%a'", 'ends with a', 'Aarav Sharma, Vihaan Gupta'], ["'%sh%'", 'contains "sh"', 'Aarav Sharma, Ishita Joshi'], ["'_i%'", 'second letter is i', 'Diya Patel, Vihaan Gupta'], ["'% S%'", 'a word after a space starts with S', 'Aarav Sharma, Kabir Singh']], caption: '🟢 To search for a real % or _, mark it with an escape character, e.g. `LIKE \'100\\%\' ESCAPE \'\\\'` (textbook example).' },
        { type: 'code', lines: ['SELECT name, city', 'FROM Student', "WHERE name LIKE 'A%';", "-- Aarav, Ananya, Arjun"], try: true },
        { type: 'code', lines: ['SELECT name, city', 'FROM Student', "WHERE city IN ('Pune', 'Delhi', 'Kochi');", "-- 4 rows"], try: true },
        { type: 'code', lines: ['SELECT name, cgpa', 'FROM Student', 'WHERE cgpa BETWEEN 7 AND 8;', '-- 4 rows; Ishita (8.0, shown as 8) is in'], try: true },
        { type: 'compare', left: { title: 'IN', items: ['A list of exact values', "city IN ('Pune', 'Delhi')", "same as `city = 'Pune' OR city = 'Delhi'`"] }, right: { title: 'BETWEEN', items: ['A range, both ends included', 'cgpa BETWEEN 7 AND 8', 'same as `cgpa >= 7 AND cgpa <= 8`'] } },
        { type: 'callout', tone: 'warning', title: 'Is LIKE case-sensitive? It depends on the database', text: "The SQL textbook says patterns are case sensitive, and **PostgreSQL** follows that (it adds `ILIKE` to ignore case). **SQLite**, our Playground, ignores case for English letters, so `'a%'` also finds Aarav. **MySQL** ignores case with its default collation (utf8mb4_0900_ai_ci). Also write the smaller value first in BETWEEN: `BETWEEN 8 AND 7` returns no rows." },
      ],
      say: 'LIKE matches text against a pattern. A percent sign stands for any number of characters, even none, and an underscore stands for exactly one character. So A percent means "starts with A", and it finds Aarav, Ananya and Arjun. IN checks whether a value is one of a list: city in Pune, Delhi or Kochi gives four students. BETWEEN checks a range, and both ends are included: CGPA between 7 and 8 includes Ishita with exactly 8.0. Each one has a NOT form: not like, not in and not between.',
      async run(s, a) {
        ['stu', 'c2', 'r2', 'n2'].forEach(i => s.hide(i));
        s.show('t3a'); s.show('g3a');
        await s.wait(600, a);
        s.show('u3a'); s.show('t3b'); s.show('g3b');
        await s.wait(600, a);
        s.show('u3b'); s.show('t3c'); s.show('g3c');
        await s.wait(500, a);
        s.mark('g3c.3', 'new'); s.show('u3c');
        await s.wait(400, a);
        s.show('p3'); s.show('k3');
      } },
    { short: 'DISTINCT', kind: 'how', title: 'DISTINCT removes duplicate rows',
      body: ['SQL keeps duplicate rows in a result unless you ask otherwise. Ten employees work in only four departments, so selecting the department column gives IT four times and Sales three times.',
        'Write **DISTINCT** right after SELECT, and each different row appears only once: four rows. DISTINCT compares the **whole row**. With two columns, department and salary, a row is dropped only when both values repeat, so we get eight rows.'],
      blocks: [
        { type: 'code', lines: ['SELECT DISTINCT dept', 'FROM Employee;', '-- Management, IT, HR, Sales'], try: true },
        { type: 'code', lines: ['SELECT DISTINCT dept, salary', 'FROM Employee;', '-- 8 rows: the pair must repeat'], try: true, caption: 'IT 75000 (Sana, Vikram) and Sales 55000 (Karan, Lakshmi) now appear once each.' },
        { type: 'callout', tone: 'interview', title: '"How to select unique records from a table?"', text: 'Answer: `SELECT DISTINCT col1, col2 FROM table;`. DISTINCT removes rows whose values are the same in every selected column. The opposite keyword, ALL, is the default and keeps duplicates (MySQL and PostgreSQL docs).' },
        { type: 'callout', tone: 'tip', title: 'DISTINCT or UNIQUE?', text: 'The standard keyword is DISTINCT, so pick it in an MCQ like the Tech Mahindra test question ("DISTINCTIVE, UNIQUE, DISTINCT, DIFFERENT"). Oracle\'s manual says DISTINCT and UNIQUE "are synonymous" in its SELECT, but that is Oracle-only. Do not confuse it with the UNIQUE *constraint* from Lesson 6.' },
      ],
      async run(s, a) {
        ['t3a', 't3b', 't3c', 'g3a', 'g3b', 'g3c', 'u3a', 'u3b', 'u3c', 'p3', 'k3'].forEach(i => s.hide(i));
        s.show('emp4'); s.col('emp4', 0, 'dim');
        await s.wait(600, a);
        [2, 3, 5, 7, 8, 9].forEach(r => s.mark('emp4.' + r, 'dim'));
        [0, 1, 4, 6].forEach(r => s.mark('emp4.' + r, 'good'));
        await s.wait(500, a);
        s.show('k4'); s.show('c4'); s.show('d4');
        await s.wait(400, a);
        s.show('r4'); s.show('n4'); s.show('n4b');
      } },
    { short: 'ORDER BY & LIMIT', kind: 'how', title: 'ORDER BY sorts the result, LIMIT keeps the first rows',
      body: ['A table has no promised order. **ORDER BY** sorts the result: ascending, smallest first, is the default, and the word **DESC** makes it descending. You can sort by several columns: the second one only breaks ties in the first.',
        'After sorting, **LIMIT 3** keeps the first three rows, which gives the top three students. **OFFSET 3** skips three rows first, which gives the next page. Always use ORDER BY with LIMIT, or the database may hand you any three rows.',
        'LIMIT works in MySQL, PostgreSQL and SQLite. SQL Server writes TOP instead, and Oracle writes FETCH FIRST.'],
      say: 'A table has no promised order. ORDER BY sorts the result: ascending, smallest first, is the default, and the word descending, written D E S C, reverses it. You can sort by several columns: the second one only breaks ties in the first. After sorting, limit 3 keeps the first three rows, which gives the top three students. Offset 3 skips three rows first, which gives the next page. Always use ORDER BY with limit, or the database may hand you any three rows. Limit works in My S Q L, Postgres Q L and S Q L lite. S Q L Server writes top instead, and Oracle writes fetch first.',
      blocks: [
        { type: 'code', lines: ['SELECT name, cgpa', 'FROM Student', 'ORDER BY cgpa DESC', 'LIMIT 3;', '-- Meera 9.4, Diya 9.1, Aarav 8.7'], try: true },
        { type: 'code', lines: ['SELECT name, cgpa', 'FROM Student', 'ORDER BY cgpa DESC', 'LIMIT 3 OFFSET 3;', '-- page 2: Ananya, Ishita, Kabir'], try: true },
        { type: 'code', lines: ['SELECT name, year, cgpa', 'FROM Student', 'ORDER BY year DESC, cgpa DESC;', '-- year 4 first; best CGPA first in a year'], try: true },
        { type: 'table', head: ['Database', 'Top 3', 'Skip 3, then take 3'], rows: [['MySQL', 'LIMIT 3', 'LIMIT 3 OFFSET 3  or  LIMIT 3, 3 (offset first)'], ['PostgreSQL', 'LIMIT 3', 'LIMIT 3 OFFSET 3'], ['SQLite (Playground)', 'LIMIT 3', 'LIMIT 3 OFFSET 3  or  LIMIT 3, 3'], ['SQL Server', 'SELECT TOP (3) …', 'OFFSET 3 ROWS FETCH NEXT 3 ROWS ONLY'], ['Oracle (19c manual)', 'FETCH FIRST 3 ROWS ONLY', 'OFFSET 3 ROWS FETCH NEXT 3 ROWS ONLY']], caption: 'All of these go with ORDER BY. In MySQL "the offset of the initial row is 0 (not 1)". Older Oracle answers on interview sites use ROWNUM instead.' },
        { type: 'callout', tone: 'interview', title: '"How to fetch alternate (even / odd) records?"', text: 'When the rows carry a number such as `roll_no`, the simple answer is `WHERE roll_no % 2 = 0` for even and `= 1` for odd (`%` is the remainder). Strictly, that picks even *numbers*, not every second row; for real row positions you number the rows with ROW_NUMBER(), a window function (Lesson 18). The Oracle-style answers on Guru99 and Edureka use ROWNUM with MOD().' },
        { type: 'code', lines: ['SELECT roll_no, name', 'FROM Student', 'WHERE roll_no % 2 = 0;', '-- 102, 104, 106, 108, 110'], try: true },
      ],
      async run(s, a) {
        ['emp4', 'k4', 'c4', 'd4', 'r4', 'n4', 'n4b'].forEach(i => s.hide(i));
        s.show('o5a');
        await s.wait(500, a);
        s.show('l5'); s.show('o5b');
        for (let r = 0; r < 10; r++) { s.show('o5b.' + r); await s.wait(160, a); }
        await s.wait(300, a);
        [0, 1, 2].forEach(r => s.mark('o5b.' + r, 'good'));
        s.show('lim5');
        await s.wait(500, a);
        [3, 4, 5].forEach(r => s.mark('o5b.' + r, 'hl'));
        s.show('off5');
        s.show('c5'); s.show('n5'); s.show('e5');
      } },
    { short: 'Interview answer', kind: 'interview', title: 'How to answer: the clauses and the order they run in',
      body: ['Interviewers ask what each clause does, and in which order the database works through them. You write SELECT first, but logically the database starts with FROM, then WHERE, then SELECT, then ORDER BY, and LIMIT comes last.',
        'That order explains a classic question. An alias made in SELECT does not exist yet when WHERE runs, so MySQL and SQL Server reject it there. ORDER BY runs later, so sorting by an alias works. Our SQLite Playground is lenient and accepts the alias in WHERE, so do not rely on that.'],
      blocks: [
        { type: 'say', title: 'Definition', text: 'SELECT retrieves data from tables. SELECT chooses the columns, FROM names the table, WHERE filters the rows, DISTINCT removes duplicate rows, ORDER BY sorts the result and LIMIT keeps only the first rows.' },
        { type: 'say', title: '30-second answer', text: 'A SELECT query reads the table named in FROM, keeps the rows whose WHERE condition is true, builds the columns listed in SELECT, removes repeats if I write DISTINCT, sorts with ORDER BY, which is ascending by default and descending with DESC, and LIMIT then keeps the first few rows. In WHERE I can use comparisons with AND, OR and NOT, LIKE with percent and underscore for patterns, IN for a list of values and BETWEEN for an inclusive range. For example, the top three students by CGPA: SELECT name, cgpa FROM Student ORDER BY cgpa DESC LIMIT 3.' },
        { type: 'qa', items: [
          { q: 'How do you perform pattern matching in SQL?', a: "With LIKE and two wildcards: % matches zero or more characters, _ matches exactly one. `name LIKE 'A%'` = starts with A, `'%a'` = ends with a, `'%sh%'` = contains sh." },
          { q: 'What is the default order of ORDER BY? How do you change it?', a: 'Ascending (ASC). Write DESC after a column to sort it descending; each column in ORDER BY can have its own direction.' },
          { q: 'How do you select unique records from a table?', a: '`SELECT DISTINCT col1, col2 FROM t;` DISTINCT removes rows that repeat in every selected column.' },
          { q: 'What is the difference between IN and BETWEEN?', a: "IN matches a list of exact values (`city IN ('Pune','Delhi')`); BETWEEN matches a range with both ends included (`cgpa BETWEEN 7 AND 8` = `>= 7 AND <= 8`)." },
          { q: 'In which order are the clauses of a SELECT executed?', a: 'Logically: FROM (and joins) → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT / TOP. The optimizer may run things differently, but the result is as if in this order (SQL Server docs).' },
          { q: 'Can you use a column alias in WHERE? In ORDER BY?', a: 'Not in WHERE: WHERE runs before SELECT creates the alias (MySQL docs: "not permissible"). Yes in ORDER BY, which runs after SELECT.' },
        ] },
      ],
      async run(s, a) {
        ['o5a', 'o5b', 'l5', 'lim5', 'off5', 'c5', 'n5', 'e5'].forEach(i => s.hide(i));
        s.show('h6');
        for (let i = 1; i <= 5; i++) {
          if (i > 1) s.show('k6' + (i - 2));
          s.show('b6' + i); s.show('m6' + i);
          await s.wait(420, a);
        }
        s.hl('b65');
        s.show('w6'); s.show('a6');
      } },
    { short: 'Exam corner', kind: 'exam', title: 'GATE and IBPS SO: check every row, mind the boundary',
      body: ['In exams this topic comes as small output questions. GATE 2023 gave a five-row table and asked how many rows a WHERE with AND returns. Test each row against every condition, and watch the boundary: 65 is not greater than 65, so Swati is out. The answer is 2.',
        'IBPS SO asks which operator matches a list, which query uses LIKE correctly, and how LIMIT picks the nth row. In MySQL the offset starts at 0, so the nth row is LIMIT n minus 1, 1.'],
      blocks: [
        { type: 'callout', tone: 'exam', title: 'IBPS SO IT Mains 2024 cycle, Q51 (memory-based)', text: '"In MySQL, which query correctly returns the salary appearing in the nth row after sorting all salaries in descending order from the Employees table?" Answer: `SELECT SALARY FROM Employees ORDER BY SALARY DESC LIMIT n-1, 1;` (skip n-1 rows, take 1).' },
        { type: 'code', lines: ['SELECT salary FROM Employee', 'ORDER BY salary DESC', 'LIMIT 4, 1;', '-- 5th ROW: 75000 (Sana and Vikram tie)'], try: true },
        { type: 'code', lines: ['SELECT DISTINCT salary FROM Employee', 'ORDER BY salary DESC', 'LIMIT 4, 1;', '-- 5th highest SALARY: 60000'], try: true, caption: 'The nth row is not the nth highest salary when values tie. Add DISTINCT; Lesson 16 (classic SQL queries) covers the other methods.' },
        { type: 'table', head: ['Exam', 'What was asked', 'Answer'], rows: [['IBPS SO 2023, Q24', 'Operator that matches any value in a list', 'IN'], ['IBPS SO 2024, Q25', 'First_Name and Last_Name match a pattern, City does not', "LIKE '%A%' AND LIKE '%K%' AND NOT LIKE '%Delhi%'"], ['IBPS SO 2024, Q51', 'Salary in the nth row, sorted descending (MySQL)', 'LIMIT n-1, 1'], ['UGC NET CS 2020', 'Distinct EMPIDs working on projects 20, 30 and 40', 'SELECT DISTINCT EMPID … WHERE PROJNO IN (20, 30, 40)'], ['GATE CSE 2023, Q51', "Rows with `gender = 'F' AND marks > 65`", '2']], caption: 'IBPS papers are memory-based (Adda247). Full questions with all options are in the question bank.' },
      ],
      async run(s, a) {
        ['h6', 'b61', 'b62', 'b63', 'b64', 'b65', 'k60', 'k61', 'k62', 'k63', 'm61', 'm62', 'm63', 'm64', 'm65', 'w6', 'a6'].forEach(i => s.hide(i));
        s.show('h7'); s.show('gt7'); s.show('c7');
        await s.wait(600, a);
        [0, 3].forEach(r => s.mark('gt7.' + r, 'dim'));
        await s.wait(500, a);
        s.mark('gt7.4', 'bad'); s.show('x7');
        await s.wait(500, a);
        [1, 2].forEach(r => s.mark('gt7.' + r, 'good'));
        s.show('r7');
        await s.wait(400, a);
        ['i7a', 'i7b', 'i7c'].forEach(i => s.show(i));
      } },
    { short: 'Recap', kind: 'recap', title: 'Recap',
      body: ['SELECT picks columns and FROM names the table. WHERE keeps the rows that pass, with comparisons, AND, OR, NOT, LIKE, IN and BETWEEN. DISTINCT removes repeated rows, ORDER BY sorts, and LIMIT keeps the first rows. Next lesson: NULL, the missing value that makes equal and not-equal behave strangely.'],
      blocks: [{ type: 'checklist', items: ['**SELECT** columns **FROM** table; `*` = every column; **AS** renames a column in the result', '**WHERE**: `=` `<>` `<` `>` `<=` `>=`, AND, OR, NOT. AND is applied before OR, so use brackets', "**LIKE**: % = any number of characters, _ = exactly one; **IN** = a list; **BETWEEN** = a range with both ends included", '**DISTINCT** removes duplicate rows (whole rows). **ORDER BY** is ascending unless DESC; **LIMIT / OFFSET** with ORDER BY (TOP in SQL Server, FETCH FIRST in Oracle)', 'Logical order: FROM → WHERE → SELECT → DISTINCT → ORDER BY → LIMIT, so an alias works in ORDER BY but not in WHERE'] }],
      run(s) {
        ['h7', 'gt7', 'x7', 'c7', 'r7', 'i7a', 'i7b', 'i7c'].forEach(i => s.hide(i));
        ['h8', 'q81', 'q82', 'q83', 'q84', 'q85', 'e81', 'e82', 'e83', 'e84', 'e85', 'f8', 'nx8'].forEach(i => s.show(i));
      } },
  ],
});
