/* Lesson 17: Views and materialized views (what a view is, why use one, CREATE / OR REPLACE / DROP VIEW, always-current data,
 * updatable vs read-only views and WITH CHECK OPTION, materialized views and REFRESH, view vs table vs materialized view).
 * Sources for facts (all opened Dec 2026):
 *  - SQLite docs: CREATE VIEW ("The CREATE VIEW command assigns a name to a pre-packaged SELECT statement"; "You cannot DELETE, INSERT, or
 *    UPDATE a view. Views are read-only in SQLite. However, in many cases you can use an INSTEAD OF trigger on the view"; "Views are removed
 *    with the DROP VIEW command"); omitted.html ("VIEWs in SQLite are read-only"); lang.html (no CREATE MATERIALIZED VIEW, no REFRESH).
 *  - PostgreSQL 19 docs: CREATE VIEW ("The view is not physically materialized. Instead, the query is run every time the view is referenced
 *    in a query"; CREATE OR REPLACE: "The new query must generate the same columns ... but it may add additional columns to the end of the
 *    list"; Updatable Views: "exactly one entry in its FROM list", no WITH, DISTINCT, GROUP BY, HAVING, LIMIT, OFFSET, no UNION / INTERSECT /
 *    EXCEPT, no aggregates, window functions or set-returning functions; WITH CHECK OPTION: new rows "are checked to ensure that they are
 *    visible through the view"; "If the CHECK OPTION is not specified, INSERT, UPDATE, and MERGE commands on the view are allowed to create rows
 *    that are not visible through the view"; CASCADED is assumed). CREATE MATERIALIZED VIEW ("The query is executed and used to populate the
 *    view at the time the command is issued ... and may be refreshed later using REFRESH MATERIALIZED VIEW"; "similar to CREATE TABLE AS,
 *    except that it also remembers the query"). REFRESH MATERIALIZED VIEW ("completely replaces the contents"). 39.3 Materialized Views ("the
 *    materialized view cannot subsequently be directly updated"; access "is often much faster ... the data is not always current"). DROP TABLE
 *    ("to drop a table that is referenced by a view ... CASCADE must be specified"; CASCADE "will remove a dependent view entirely"; RESTRICT
 *    "Refuse to drop the table if any objects depend on it. This is the default").
 *  - MySQL 8.4 Reference Manual: 15.1.23 CREATE VIEW (syntax with OR REPLACE and WITH [CASCADED | LOCAL] CHECK OPTION; "creates a new view, or
 *    replaces an existing view if the OR REPLACE clause is given"; "Within a database, base tables and views share the same namespace"; the
 *    definition is "frozen" at creation time: with SELECT *, new columns do not appear and "columns dropped from the table result in an error
 *    when selecting from the view"). 27.5.3 Updatable and Insertable Views ("there must be a one-to-one relationship between the rows in the
 *    view and the rows in the underlying table"; not updatable with aggregate or window functions, DISTINCT, GROUP BY, HAVING, UNION, ...;
 *    insertable only if the view contains "all columns in the base table that do not have a default value"; some inner-join views can be
 *    updated). 27.5.4 WITH CHECK OPTION ("prevents visible rows from being updated to nonvisible rows"; default CASCADED; "ERROR 1369 (HY000):
 *    CHECK OPTION failed"). 15.1 Data Definition Statements: no CREATE MATERIALIZED VIEW.
 *  - Oracle Database SQL Language Reference, CREATE MATERIALIZED VIEW ("A materialized view is a database object that contains the results of
 *    a query"; REFRESH ON COMMIT / ON DEMAND; "The keyword SNAPSHOT is supported in place of MATERIALIZED VIEW for backward compatibility").
 *  - Interview lists (R2 codes, opened again for this lesson): GeeksforGeeks DBMS Q14, Q47, Q53; GeeksforGeeks SQL Q2, Q59; Tpoint Tech DBMS
 *    Q67; Tpoint Tech SQL Q24; Guru99 SQL Q14; GUVI Q17, Q23; DataCamp SQL Q62-64; DataCamp DBMS (two view questions); Edureka SQL Q104, Q105;
 *    Edureka DBMS SQL Q10; Final Round AI Q16, Q47, Q52; PrepInsta DBMS; Indeed India database page. Company: PrepInsta Infosys, Q8.
 *  - PYQs: ISRO SC (CS) 2025 official paper Q43 (isro.gov.in, text read from the PDF; no key); UGC NET CSE Nov 2017 Paper 2 Q16 (GATE Overflow
 *    166250 and Testbook); ISRO CSE 2007 Q50 (GATE Overflow 49530); GATE CSE 2026 Set 2 Q5 (GATE Overflow 523141, via Lesson 2).
 * Every result on this page was checked by running the SQL on the sample database (Node's SQLite 3.53.1). MySQL / PostgreSQL code is shown
 * without "Try it" (updates through views and materialized views do not run in SQLite).
 */
(() => {
  const hideAll = (s, ids) => ids.forEach(i => s.hide(i));
  const S1 = ['aT', 'aS', 'aC1', 'aC2', 'aC3', 'aD', 'aL', 'aV', 'aK', 'aN'];
  const S2 = ['bT', 'bB1', 'bB2', 'bB3', 'bE', 'bH1', 'bH2', 'bJ1', 'bJ2', 'bJ3', 'bQ', 'bS', 'bP', 'bVv', 'bTb', 'bL1', 'bL2', 'bLd', 'bLs', 'bK', 'bG'];
  const S3 = ['cT', 'cK', 'cM', ...[0, 1, 2, 3, 4].flatMap(i => ['cB' + i, 'cC' + i, 'cR' + i])];
  const S4 = ['dT', 'dS', 'dV', 'dU', 'dI', 'dR', 'dX', 'dC', 'dK'];
  const S5 = ['eT', 'eA1', 'eA2', 'eU1', 'eU2', 'eU3', 'eU4', 'eU5', 'eG', 'eR', 'eR2', 'eC', 'eC2', 'eS', 'eK'];
  const S6 = ['fT', 'fE', 'fV', 'fM', 'fSt', 'fOk', 'fI', 'fR', 'fK'];
  const S7 = ['gT', 'gS', 'gS2', 'gS3', ...[0, 1, 2].flatMap(i => ['gB' + i, 'gM' + i, 'gP' + i])];
  // Student: [roll_no, name, dept_id, cgpa]; the last row (Riya, step 4) is hidden at first
  const STU = [[101, 'Aarav Sharma', 10, 8.7], [102, 'Diya Patel', 10, 9.1], [103, 'Rohan Iyer', 20, 7.4], [104, 'Sneha Kulkarni', 10, 6.9],
    [105, 'Kabir Singh', 30, 7.8], [106, 'Ananya Reddy', 20, 8.2], [107, 'Vihaan Gupta', 40, 6.5], [108, 'Meera Nair', 10, 9.4],
    [109, 'Arjun Das', 'NULL', 7.1], [110, 'Ishita Joshi', 30, '8.0']];
  const CS = [0, 1, 3, 7];                                                 // row indexes with dept_id = 10
  const CSV = [[101, 'Aarav Sharma', 8.7], [102, 'Diya Patel', 9.1], [104, 'Sneha Kulkarni', 6.9], [108, 'Meera Nair', 9.4]];
  const EMP = [['Priya Menon', 'Management', 150000], ['Rahul Verma', 'IT', 90000], ['Sana Shaikh', 'IT', 75000], ['Vikram Rao', 'IT', 75000],
    ['Neha Joshi', 'HR', 60000], ['Amit Kumar', 'HR', 48000], ['Pooja Iyer', 'Sales', 82000], ['Karan Mehta', 'Sales', 55000],
    ['Lakshmi Nair', 'Sales', 55000], ['Deepak Singh', 'IT', 'NULL']];
  const PAY = [['HR', 2, 108000], ['IT', 4, 240000], ['Management', 1, 150000], ['Sales', 3, 192000]];   // GROUP BY dept, checked

  DBMS.lesson({
    id: 'views',
    summary: 'A view is a named, stored SELECT query that you use like a table (a virtual table with no rows of its own). Why views are used (hide columns or rows, hide a join, a stable interface), CREATE VIEW, CREATE OR REPLACE and DROP VIEW, why a view always shows current data, which views can be updated (and WITH CHECK OPTION), and materialized views, which store the result and need REFRESH. With the two most asked differences: view vs table and view vs materialized view.',
    minutes: 15,
    askedAs: [
      { q: '"What is a view in DBMS? How does it differ from a table?"', src: 'GeeksforGeeks DBMS interview questions, Q14 (the question is on 14 of the 20 lists counted for this course; also Final Round AI Q16)' },
      { q: '"What is a View?"', src: 'Infosys technical questions for CS candidates, Q8 (PrepInsta); also Guru99 SQL Q14, Edureka SQL Q104' },
      { q: '"What is purpose of using views?"', src: 'Tpoint Tech DBMS interview questions, Q67 (also Edureka SQL Q105 "What are Views used for?", Final Round AI Q47)' },
      { q: '"What is the use of the "WITH CHECK OPTION" in SQL views?"', src: 'GeeksforGeeks DBMS interview questions, Q53' },
      { q: '"What is a materialized view and how does it differ from a standard view?"', src: 'GeeksforGeeks SQL interview questions, Q59 (also GeeksforGeeks DBMS Q47, GUVI Q23, DataCamp DBMS, Final Round AI Q52)' },
      { q: '"Can we still use a view if the original table is deleted?"', src: 'DataCamp SQL interview questions, Q64 (and Q63 "Can we create a view based on another view in SQL?")' },
    ],
    goals: [
      { text: 'What a view is: a stored query, a virtual table with no data of its own', step: 1 },
      { text: 'Why use views: security, simplicity and a stable interface', step: 2 },
      { text: 'CREATE VIEW, querying a view, a view on a view, CREATE OR REPLACE and DROP VIEW', step: 3 },
      { text: 'Why a view always shows current data, and what happens if its table is dropped', step: 4 },
      { text: 'Which views can be updated, and what WITH CHECK OPTION does', step: 5 },
      { text: 'Materialized views and REFRESH; view vs table vs materialized view', step: 6 },
      { text: 'A 30-second interview answer for "What is a view?"', step: 7 },
      { text: 'How ISRO, UGC NET and GATE ask about views', step: 8 },
    ],
    build(s) {
      // ---- step 1: a view is a saved query
      s.tag('aT', 400, 22, 'A view is a saved query that looks like a table', 'title');
      s.grid('aS', 190, 64, { title: 'Student (base table: stores rows)', cols: ['roll_no', 'name', 'dept_id', 'cgpa'], w: [62, 122, 62, 50], rh: 30, key: [0], rows: STU });
      s.tag('aC1', 590, 70, 'CREATE VIEW cs_students AS', 'code');
      s.tag('aC2', 590, 104, 'SELECT roll_no, name, cgpa', 'code');
      s.tag('aC3', 590, 138, 'FROM Student WHERE dept_id = 10;', 'code');
      s.tag('aD', 590, 184, 'Saved: only this query, no rows', 'note');
      s.link('aL', [344, 222], [462, 300], { dashed: true });
      s.grid('aV', 590, 246, { title: 'cs_students: rows built when you ask', cols: ['roll_no', 'name', 'cgpa'], w: [64, 128, 56], rh: 30, rows: CSV });
      s.tag('aK', 400, 452, 'A table stores rows · a view stores a SELECT and runs it every time', 'good');
      s.tag('aN', 400, 500, 'That is why a view is called a virtual table', 'plain');
      // ---- step 2: why views
      s.tag('bT', 400, 22, 'Why views: security, simplicity, a stable interface', 'title');
      s.bar('bB1', 138, 70, 240, 40, '1  Security', '#9a3412');
      s.bar('bB2', 400, 70, 240, 40, '2  Simplicity', '#1d4ed8');
      s.bar('bB3', 662, 70, 240, 40, '3  Stable interface', '#6d28d9');
      s.grid('bE', 138, 124, { title: 'Employee', cols: ['name', 'dept', 'salary'], w: [102, 94, 62], rh: 28,
        rows: EMP.slice(0, 6).map(r => [r[0], r[1], r[2]]) });
      s.tag('bH1', 138, 346, 'emp_directory: name, dept, no salary', 'good');
      s.tag('bH2', 138, 384, "WHERE dept = 'Sales' hides rows", 'plain');
      s.tag('bJ1', 400, 130, 'CREATE VIEW student_info AS', 'code');
      s.tag('bJ2', 400, 164, 'SELECT … FROM Student s', 'code');
      s.tag('bJ3', 400, 198, 'LEFT JOIN Department d …', 'code');
      s.grid('bQ', 400, 254, { title: 'student_info WHERE cgpa >= 9', cols: ['name', 'dept_name'], w: [96, 136], rh: 28,
        rows: [['Diya Patel', 'Computer Science'], ['Meera Nair', 'Computer Science']] });
      s.tag('bS', 400, 364, 'The join is written once', 'good');
      s.bar('bP', 662, 140, 236, 38, 'Programs and reports', '#475569');
      s.bar('bVv', 662, 220, 236, 38, 'View: same name, same columns', '#6d28d9');
      s.bar('bTb', 662, 300, 236, 38, 'Tables: may be split, renamed', '#0f766e');
      s.link('bL1', [662, 160], [662, 200]); s.link('bL2', [662, 240], [662, 280]);
      s.tag('bLd', 662, 350, 'Logical data independence', 'note');
      s.tag('bLs', 662, 384, 'Lesson 2: the external level', 'plain');
      s.tag('bK', 400, 450, 'A view is a window on the tables: users see only what it shows', 'good');
      s.tag('bG', 400, 500, 'With GRANT (Lesson 20): SELECT on the view, no access to the table', 'plain');
      // ---- step 3: create, use, replace, drop
      s.tag('cT', 400, 22, 'CREATE, use, change and drop a view', 'title');
      [['CREATE VIEW', '#0f766e', 'CREATE VIEW cs_students AS SELECT …;', 'The query is saved under a name'],
        ['Use it like a table', '#1d4ed8', 'SELECT name FROM cs_students WHERE cgpa > 9;', 'Meera 9.4, Diya 9.1'],
        ['View on a view', '#6d28d9', 'CREATE VIEW cs_toppers AS … FROM cs_students …;', 'cs_toppers reads cs_students, which reads Student'],
        ['Change the query', '#9a3412', 'CREATE OR REPLACE VIEW cs_students AS …;', 'MySQL, PostgreSQL · SQLite: DROP VIEW, then CREATE VIEW'],
        ['Drop it', '#be185d', 'DROP VIEW cs_students;', 'Only the query goes: Student still has 10 rows']].forEach(([b, c, code, r], i) => {
        const y = 78 + i * 78;
        s.bar('cB' + i, 130, y, 210, 44, b, c); s.tag('cC' + i, 520, y - 10, code, 'code'); s.tag('cR' + i, 520, y + 22, r, 'plain'); });
      s.tag('cK', 400, 486, 'CREATE VIEW and DROP VIEW are DDL, like CREATE TABLE (Lesson 3)', 'good');
      s.tag('cM', 400, 530, 'Not "CREATE VIEW OR REPLACE": the order is CREATE OR REPLACE VIEW', 'bad');
      // ---- step 4: always current
      s.tag('dT', 400, 22, 'A view always shows the current data', 'title');
      s.grid('dS', 190, 64, { title: 'Student (base table)', cols: ['roll_no', 'name', 'dept_id', 'cgpa'], w: [62, 122, 62, 50], rh: 28, key: [0],
        rows: [...STU, [111, 'Riya Sen', 10, 8.8]], hide: [10] });
      s.grid('dV', 590, 64, { title: 'SELECT * FROM cs_students', cols: ['roll_no', 'name', 'cgpa'], w: [64, 128, 56], rh: 28,
        rows: [...CSV, [111, 'Riya Sen', 8.8]], hide: [4] });
      s.tag('dU', 590, 272, 'UPDATE Student SET cgpa = 7.6 …', 'code');
      s.tag('dI', 590, 310, "INSERT INTO Student … 'Riya Sen', 10 …", 'code');
      s.tag('dR', 590, 352, 'The view changed by itself', 'good');
      s.tag('dX', 400, 440, 'Drop Student, and cs_students breaks: "no such table"', 'bad');
      s.tag('dC', 400, 484, 'PostgreSQL refuses the DROP; DROP TABLE … CASCADE drops the view too', 'plain');
      s.tag('dK', 400, 528, 'Nothing to refresh: the SELECT runs on every use', 'good');
      // ---- step 5: updatable or read-only
      s.tag('eT', 400, 22, 'Updating through a view: only simple views', 'title');
      s.area('eA1', 200, 196, 370, 300, 'Updatable: one table, plain columns', '');
      s.tag('eU1', 200, 102, 'UPDATE toppers SET cgpa = 9.3', 'code');
      s.tag('eU2', 200, 136, 'WHERE roll_no = 102;', 'code');
      s.tag('eU3', 200, 180, "Diya's row in Student changes", 'good');
      s.tag('eU4', 200, 226, 'Each view row = exactly one table row', 'note');
      s.tag('eU5', 200, 270, 'MySQL, PostgreSQL: yes · SQLite: no', 'plain');
      s.area('eA2', 600, 196, 370, 300, 'Read-only: GROUP BY, DISTINCT, AVG, UNION', '');
      s.grid('eG', 600, 98, { title: 'dept_avg (GROUP BY dept)', cols: ['dept', 'avg_salary'], w: [110, 100], rh: 28,
        rows: [['HR', 54000], ['IT', 80000], ['Management', 150000], ['Sales', 64000]] });
      s.tag('eR', 600, 272, 'Set HR to 70000: which rows change?', 'bad');
      s.tag('eR2', 600, 310, 'No answer, so the database refuses', 'plain');
      s.tag('eC', 400, 384, 'CREATE VIEW toppers … WHERE cgpa >= 9.0 WITH CHECK OPTION;', 'code');
      s.tag('eC2', 400, 424, 'UPDATE toppers SET cgpa = 8.0 WHERE roll_no = 108  →  rejected', 'bad');
      s.tag('eS', 400, 468, 'SQLite (the Playground): "cannot modify toppers_sqlite because it is a view"', 'note');
      s.tag('eK', 400, 512, 'An UPDATE on a view really changes the base table', 'good');
      // ---- step 6: materialized view
      s.tag('fT', 400, 22, 'A materialized view stores its result, so it can go stale', 'title');
      s.grid('fE', 180, 64, { title: 'Employee', cols: ['name', 'dept', 'salary'], w: [112, 96, 66], rh: 26,
        rows: [...EMP, ['Ritu Sharma', 'HR', 52000]], hide: [10] });
      s.grid('fV', 590, 64, { title: 'dept_pay: view (runs every time)', cols: ['dept', 'staff', 'total'], w: [104, 56, 80], rh: 26, rows: PAY });
      s.grid('fM', 590, 236, { title: 'dept_pay_mv: materialized (stored)', cols: ['dept', 'staff', 'total'], w: [104, 56, 80], rh: 26, rows: PAY });
      s.tag('fSt', 590, 394, 'HR still 2 | 108000: stale', 'bad');
      s.tag('fOk', 590, 394, 'After REFRESH: 3 | 160000', 'good');
      s.tag('fI', 400, 432, "INSERT INTO Employee … ('Ritu Sharma', 'HR', 52000 …);", 'code');
      s.tag('fR', 400, 472, 'REFRESH MATERIALIZED VIEW dept_pay_mv;', 'code');
      s.tag('fK', 400, 516, 'View: always current · materialized view: fast, but only as fresh as its last REFRESH', 'good');
      // ---- step 7: interview summary
      s.tag('gT', 400, 30, 'Table, view, materialized view: what each one stores', 'title');
      [['Table', '#0f766e', 'Stores the rows', 'You change them with INSERT, UPDATE, DELETE'],
        ['View', '#6d28d9', 'Stores only the SELECT: a virtual table', 'Runs it on every use: always current; simple views can be updated'],
        ['Materialized view', '#9a3412', 'Stores the SELECT and its result', 'Fast reads; stale until REFRESH (PostgreSQL, Oracle)']].forEach(([b, c, m, p], i) => {
        const y = 100 + i * 90;
        s.bar('gB' + i, 140, y, 220, 46, b, c); s.tag('gM' + i, 530, y - 13, m, ''); s.tag('gP' + i, 530, y + 17, p, 'plain'); });
      s.tag('gS', 400, 380, 'Uses: security (hide columns, rows) · simplicity (hide joins) · a stable interface', 'good');
      s.tag('gS2', 400, 428, 'Say the definition, one use with an example, then the difference', 'plain');
      s.tag('gS3', 400, 476, 'Infosys asks "What is a View?"; 14 of 20 lists ask view vs table', 'note');
      // ---- step 8: exam corner
      s.tag('kT', 400, 22, 'Exam corner: views in ISRO, UGC NET and GATE', 'title');
      [['ISRO 2025 Q43', '#0f766e', 'Which statement about database views is true?', '(b) Views can restrict access to sensitive columns'],
        ['UGC NET Nov 2017 Q16', '#1d4ed8', '(i) a stored procedure run on an event? (ii) a virtual table?', 'Only (ii): a view is a virtual table'],
        ['ISRO 2007 Q50', '#6d28d9', 'The view of the database that a program sees is a …', 'Subschema (the trap: "virtual table")'],
        ['GATE 2026 Q5', '#9a3412', 'Match the schema levels with what they hold', 'External schema → views (Lesson 2)']].forEach(([b, c, q, ans], i) => {
        const y = 82 + i * 80;
        s.bar('kB' + i, 140, y, 220, 44, b, c); s.tag('kQ' + i, 530, y - 13, q, 'plain'); s.tag('kA' + i, 530, y + 15, ans, 'good'); });
      s.tag('kS', 400, 424, 'Wrong options to spot: views store a copy · cannot be queried · can never be updated', 'bad');
      s.tag('kN', 400, 484, 'Next: Lesson 18, window functions', 'good');
    },
    steps: [
      { short: 'What a view is', kind: 'concept', title: 'A view is a saved query that looks like a table',
        body: ['A **view** is a named SELECT query that is saved in the database. You use it like a table, so it is often called a **virtual table**.',
          'Here the view cs_students saves the query "students of department 10". The view stores no rows of its own. Each time you select from it, the database runs the saved query on the Student table, the **base table**, and you get four rows: Aarav, Diya, Sneha and Meera.',
          'That is also the most asked difference: a table stores data, a view stores only a query.'],
        blocks: [
          { type: 'code', try: true, lines: ['BEGIN;', 'CREATE VIEW cs_students AS', 'SELECT roll_no, name, cgpa', 'FROM Student', 'WHERE dept_id = 10;', '',
            'SELECT * FROM cs_students;   -- 4 rows: 101, 102, 104, 108', '', '-- what is saved: only the query text',
            "SELECT type, name, sql FROM sqlite_schema WHERE type = 'view';", 'ROLLBACK;   -- the view disappears again'],
            caption: 'BEGIN … ROLLBACK keeps the Playground clean (Lesson 12). SQLite: "The CREATE VIEW command assigns a name to a pre-packaged SELECT statement." PostgreSQL: "The view is not physically materialized. Instead, the query is run every time the view is referenced in a query."' },
          { type: 'callout', tone: 'interview', title: 'Where it was asked', text: '**Infosys**: PrepInsta, Infosys technical questions for CS candidates, Q8 "What is a View?". The lists: "What is a view in DBMS? How does it differ from a table?" (GeeksforGeeks DBMS Q14) is on **14 of the 20** general lists counted for this course, rank 9 of all DBMS questions. For example GeeksforGeeks SQL Q2, Tpoint Tech SQL Q24, Guru99 SQL Q14, GUVI Q17, DataCamp SQL Q62, Edureka SQL Q104, Final Round AI Q16.' },
          { type: 'callout', tone: 'note', title: 'One name space', text: 'A view and a table cannot have the same name. MySQL 8.4: "Within a database, base tables and views share the same namespace". In SQLite, `CREATE VIEW Student AS …` fails with "table Student already exists".' }],
        async run(s, a) {
          s.show('aT'); s.show('aS');
          await s.wait(400, a);
          s.show('aC1'); s.show('aC2'); s.show('aC3');
          await s.wait(500, a);
          s.show('aD');
          await s.wait(400, a);
          s.col('aS', 2, 'hl');
          for (const r of CS) { s.mark('aS.' + r, 'hl'); await s.wait(180, a); }
          s.show('aL'); s.show('aV');
          await s.wait(600, a);
          s.show('aK');
          await s.wait(300, a);
          s.show('aN');
        } },
      { short: 'Why views', kind: 'why', title: 'Why use views: security, simplicity, a stable interface',
        body: ['Views solve three everyday problems. **Security**: the company phone list should not show salaries. A view with only emp_id, name and dept hides the salary column, and a WHERE clause can hide rows, such as everyone outside Sales.',
          '**Simplicity**: write a long join once, inside a view, and everyone queries the short name.',
          '**A stable interface**: if the tables are later split or renamed, you change only the view\'s query. Programs that read the view keep working. That is logical data independence from Lesson 2.'],
        blocks: [
          { type: 'code', try: true, lines: ['BEGIN;', '-- 1. security: a phone list without salaries', 'CREATE VIEW emp_directory AS', 'SELECT emp_id, name, dept FROM Employee;', 'SELECT * FROM emp_directory;   -- 10 rows, no salary column', '',
            '-- 2. simplicity: hide a join', 'CREATE VIEW student_info AS', 'SELECT s.roll_no, s.name, d.dept_name, s.cgpa', 'FROM Student s LEFT JOIN Department d ON d.dept_id = s.dept_id;',
            'SELECT name, dept_name FROM student_info WHERE cgpa >= 9;   -- Diya, Meera: Computer Science', 'ROLLBACK;'],
            caption: 'A row filter works the same way: `CREATE VIEW sales_team AS SELECT emp_id, name, salary FROM Employee WHERE dept = \'Sales\';` shows only Pooja, Karan and Lakshmi.' },
          { type: 'callout', tone: 'tip', title: 'A view hides data only together with permissions', text: 'If users can still read Employee itself, the view hides nothing. With GRANT (Lesson 20) a user gets SELECT on emp_directory and no access to Employee: that is column-level security. PostgreSQL: "By default, access to the underlying base relations referenced in the view is determined by the permissions of the view owner." ISRO asked this in 2025 (step 8).' },
          { type: 'callout', tone: 'interview', title: 'What the lists say', text: 'Tpoint Tech DBMS Q67 ("What is purpose of using views?"): security by "hiding parts of database from the users", data from several tables, the same data seen in different ways. Edureka SQL Q105 ("What are Views used for?"): restricting access, simplifying complex queries, data independence. Final Round AI Q47 adds the costs: "performance overhead", dependencies, and "complex views may not be updatable".' }],
        async run(s, a) {
          hideAll(s, S1);
          s.show('bT'); s.show('bB1'); s.show('bB2'); s.show('bB3');
          await s.wait(400, a);
          s.show('bE');
          await s.wait(300, a);
          s.col('bE', 2, 'dim'); s.show('bH1');
          await s.wait(400, a);
          s.show('bH2');
          await s.wait(500, a);
          s.show('bJ1'); s.show('bJ2'); s.show('bJ3');
          await s.wait(400, a);
          s.show('bQ'); s.show('bS');
          await s.wait(500, a);
          s.show('bP'); s.show('bL1'); s.show('bVv'); s.show('bL2'); s.show('bTb');
          await s.wait(400, a);
          s.show('bLd'); s.show('bLs');
          await s.wait(400, a);
          s.show('bK');
          await s.wait(300, a);
          s.show('bG');
        } },
      { short: 'Create, drop', kind: 'how', title: 'CREATE, use, change and drop a view',
        body: ['CREATE VIEW, a name, AS, and then any SELECT makes a view. After that you query it like a table: add WHERE, ORDER BY or a join. You can even build a view on another view, sometimes called a nested view.',
          'To change the query, MySQL and PostgreSQL have CREATE OR REPLACE VIEW. SQLite does not, so there you drop the view and create it again. DROP VIEW removes only the saved query. The rows stay in the Student table.'],
        blocks: [
          { type: 'code', try: true, lines: ['BEGIN;', 'CREATE VIEW cs_students AS', 'SELECT roll_no, name, cgpa FROM Student WHERE dept_id = 10;', '',
            'SELECT name, cgpa FROM cs_students WHERE cgpa > 9 ORDER BY cgpa DESC;   -- Meera 9.4, Diya 9.1', '',
            '-- a view on a view', 'CREATE VIEW cs_toppers AS SELECT * FROM cs_students WHERE cgpa >= 9;', 'SELECT * FROM cs_toppers;   -- Diya, Meera', '',
            'DROP VIEW cs_toppers;', 'DROP VIEW cs_students;', 'SELECT COUNT(*) AS students FROM Student;   -- still 10: dropping a view deletes no data', 'ROLLBACK;'] },
          { type: 'code', lines: ['-- MySQL / PostgreSQL: change the query of an existing view', 'CREATE OR REPLACE VIEW cs_students AS', 'SELECT roll_no, name, cgpa, city FROM Student WHERE dept_id = 10;', '',
            'DROP VIEW IF EXISTS cs_students;'],
            caption: 'MySQL 8.4: "The CREATE VIEW statement creates a new view, or replaces an existing view if the OR REPLACE clause is given." PostgreSQL: the new query "must generate the same columns" in the same order, "but it may add additional columns to the end of the list" (city here). SQLite has `CREATE VIEW IF NOT EXISTS` but no OR REPLACE: it reports "near "OR": syntax error".' },
          { type: 'callout', tone: 'mistake', title: 'Spot the wrong syntax', text: 'Edureka DBMS, SQL section Q10 ("…mention the steps to create, update and drop a view") writes `CREATE VIEW OR REPLACE ViewName AS …`. The correct order is `CREATE OR REPLACE VIEW`. Note also that "update a view" can mean two things: **change its query** (this step) or **change data through it** (step 5). DataCamp SQL Q63 asks "Can we create a view based on another view in SQL?": yes, "nested views", but long chains are hard to read and debug.' }],
        async run(s, a) {
          hideAll(s, S2);
          s.show('cT');
          for (let i = 0; i < 5; i++) { await s.wait(350, a); s.show('cB' + i); s.show('cC' + i); s.show('cR' + i); }
          await s.wait(400, a);
          s.show('cK');
          await s.wait(300, a);
          s.show('cM');
        } },
      { short: 'Always current', kind: 'example', title: 'A view always shows the current data',
        body: ['Because a view stores no rows, it can never be out of date. Watch the picture. We raise Sneha\'s CGPA in the Student table, and the view shows the new value at once. We add a new Computer Science student, Riya, and she appears in the view too. Nobody touched the view.',
          'The flip side: a view depends on its tables. Drop the Student table and the view breaks. PostgreSQL refuses to drop a table that a view uses, unless you add CASCADE, which drops the view as well.'],
        blocks: [
          { type: 'code', try: true, lines: ['BEGIN;', 'CREATE VIEW cs_students AS', 'SELECT roll_no, name, cgpa FROM Student WHERE dept_id = 10;', '',
            'UPDATE Student SET cgpa = 7.6 WHERE roll_no = 104;', "INSERT INTO Student VALUES (111, 'Riya Sen', 10, 'Mumbai', 8.8, 1);", '',
            'SELECT * FROM cs_students;   -- 5 rows: Sneha now 7.6, Riya is new', 'ROLLBACK;   -- Student is back to its 10 rows'] },
          { type: 'code', lines: ['-- PostgreSQL', 'DROP TABLE Student;           -- refused: the view cs_students (and Enrollment\'s foreign key) depend on it', 'DROP TABLE Student CASCADE;   -- drops the table AND the view; from Enrollment only the foreign key goes'],
            caption: 'PostgreSQL DROP TABLE: "to drop a table that is referenced by a view … CASCADE must be specified", and CASCADE "will remove a dependent view entirely, but in the foreign-key case it will only remove the foreign-key constraint"; RESTRICT, which refuses, "is the default". SQLite lets you drop the table; using the view then fails with "no such table: main.Student". DataCamp SQL Q64 ("Can we still use a view if the original table is deleted?"): "Not in a usable way".' },
          { type: 'callout', tone: 'mistake', title: 'Half true on one list', text: 'The Indeed India database page says that because views store no data, restructuring the base tables does not affect them. Adding a column is harmless, but MySQL 8.4 says a view\'s definition is "frozen" at creation time: with `SELECT *`, new columns do not appear in the view, and "columns dropped from the table result in an error when selecting from the view". Lesson 2 said the same: drop a column a view uses, and the view breaks.' }],
        async run(s, a) {
          hideAll(s, S3);
          s.show('dT'); s.show('dS'); s.show('dV');
          for (const r of CS) s.mark('dS.' + r, 'hl');
          await s.wait(500, a);
          s.show('dU');
          await s.wait(400, a);
          s.cell('dS', 3, 3, 7.6); s.mark('dS.3', 'new');
          await s.wait(300, a);
          s.cell('dV', 2, 2, 7.6); s.mark('dV.2', 'new');
          await s.wait(500, a);
          s.show('dI');
          await s.wait(400, a);
          s.show('dS.10'); s.mark('dS.10', 'new');
          await s.wait(300, a);
          s.show('dV.4'); s.mark('dV.4', 'new');
          await s.wait(400, a);
          s.show('dR');
          await s.wait(500, a);
          s.show('dX');
          await s.wait(300, a);
          s.show('dC');
          await s.wait(300, a);
          s.show('dK');
        } },
      { short: 'Updating a view', kind: 'how', title: 'Can you INSERT, UPDATE or DELETE through a view?',
        body: ['Sometimes. An UPDATE on a view really changes its base table, so it only works when every row of the view comes from exactly one row of one table. A simple view, one table with plain columns, is updatable in MySQL and PostgreSQL.',
          'A view with GROUP BY, DISTINCT, an aggregate like AVG, or UNION is read-only: if you change a department\'s average, which rows should change? In SQLite, which the Playground runs, every view is read-only.',
          'WITH CHECK OPTION stops an insert or update that would move a row out of the view.'],
        blocks: [
          { type: 'code', lines: ['-- MySQL / PostgreSQL', 'CREATE VIEW toppers AS', 'SELECT roll_no, name, cgpa FROM Student WHERE cgpa >= 9.0;', '',
            "UPDATE toppers SET cgpa = 9.3 WHERE roll_no = 102;   -- works: Diya's row in Student changes", 'UPDATE toppers SET cgpa = 8.5 WHERE roll_no = 102;   -- also works, and Diya vanishes from the view', '',
            'CREATE VIEW dept_avg AS', 'SELECT dept, AVG(salary) AS avg_salary FROM Employee GROUP BY dept;', "UPDATE dept_avg SET avg_salary = 70000 WHERE dept = 'HR';   -- error: the view is not updatable"],
            caption: 'MySQL 8.4: "For a view to be updatable, there must be a one-to-one relationship between the rows in the view and the rows in the underlying table"; aggregate functions, DISTINCT, GROUP BY, HAVING and UNION make it not updatable. PostgreSQL: "exactly one entry in its FROM list", and no DISTINCT, GROUP BY, HAVING, LIMIT, OFFSET, UNION or aggregates. For INSERT, MySQL also needs "all columns in the base table that do not have a default value" in the view.' },
          { type: 'code', lines: ['-- MySQL / PostgreSQL: keep rows inside the view', 'CREATE OR REPLACE VIEW toppers AS', 'SELECT roll_no, name, cgpa FROM Student WHERE cgpa >= 9.0', 'WITH CHECK OPTION;', '',
            'UPDATE toppers SET cgpa = 8.0 WHERE roll_no = 108;   -- rejected: Meera would leave the view', "INSERT INTO toppers VALUES (112, 'Kavya Rao', 7.5);   -- rejected too: 7.5 < 9.0",
            "-- MySQL: ERROR 1369 (HY000): CHECK OPTION failed '<database>.toppers'"],
            caption: 'MySQL: it "prevents visible rows from being updated to nonvisible rows" and blocks inserts that the WHERE clause rejects; the default scope is CASCADED (the conditions of underlying views are checked too). PostgreSQL: new rows "are checked to ensure that they are visible through the view". Asked as GeeksforGeeks DBMS Q53.' },
          { type: 'code', try: true, lines: ['DROP VIEW IF EXISTS toppers_sqlite;', 'CREATE VIEW toppers_sqlite AS', 'SELECT roll_no, name, cgpa FROM Student WHERE cgpa >= 9.0;', 'SELECT * FROM toppers_sqlite;   -- Diya, Meera', '',
            'UPDATE toppers_sqlite SET cgpa = 9.3 WHERE roll_no = 102;', '-- SQLite: cannot modify toppers_sqlite because it is a view'],
            caption: 'SQLite: "You cannot DELETE, INSERT, or UPDATE a view. Views are read-only in SQLite. However, in many cases you can use an INSTEAD OF trigger on the view" (triggers: Lesson 19). This Try-it leaves the small view in the Playground; **Reset database** removes it.' }],
        async run(s, a) {
          hideAll(s, S4);
          s.show('eT'); s.show('eA1'); s.show('eA2');
          await s.wait(400, a);
          s.show('eU1'); s.show('eU2');
          await s.wait(400, a);
          s.show('eU3');
          await s.wait(300, a);
          s.show('eU4'); s.show('eU5');
          await s.wait(500, a);
          s.show('eG');
          await s.wait(300, a);
          s.mark('eG.0', 'bad'); s.show('eR'); s.show('eR2');
          await s.wait(600, a);
          s.show('eC');
          await s.wait(400, a);
          s.show('eC2');
          await s.wait(400, a);
          s.show('eS');
          await s.wait(300, a);
          s.show('eK');
        } },
      { short: 'Materialized', kind: 'compare', title: 'Materialized views: the result is stored, and must be refreshed',
        body: ['A **materialized view** saves the query and also stores its result, like a table. Reading it is fast, because nothing is recomputed. That helps heavy reports, such as totals over millions of orders.',
          'The price: the stored result can go **stale**. In the picture, Ritu joins HR. The normal view shows three HR staff at once, but the materialized view still shows two, until someone runs REFRESH MATERIALIZED VIEW.',
          'PostgreSQL and Oracle have materialized views. MySQL and SQLite do not: there you keep a summary table yourself and rebuild it when needed.'],
        blocks: [
          { type: 'code', lines: ['-- PostgreSQL', 'CREATE MATERIALIZED VIEW dept_pay_mv AS', 'SELECT dept, COUNT(*) AS staff, SUM(salary) AS total', 'FROM Employee GROUP BY dept;   -- the query runs now; the result is stored', '',
            "INSERT INTO Employee VALUES (11, 'Ritu Sharma', 'HR', 52000, 5);", "SELECT * FROM dept_pay_mv WHERE dept = 'HR';   -- still HR | 2 | 108000 (stale)", '',
            'REFRESH MATERIALIZED VIEW dept_pay_mv;          -- runs the query again, replaces the rows', "SELECT * FROM dept_pay_mv WHERE dept = 'HR';   -- HR | 3 | 160000"],
            caption: 'PostgreSQL 19: the query "is executed and used to populate the view at the time the command is issued … and may be refreshed later using REFRESH MATERIALIZED VIEW"; it "is similar to CREATE TABLE AS, except that it also remembers the query". REFRESH "completely replaces the contents". Access "is often much faster", but "the data is not always current". Oracle can refresh ON COMMIT or ON DEMAND; its old keyword is SNAPSHOT.' },
          { type: 'code', try: true, lines: ['BEGIN;', '-- a normal view, and a stored copy (what MySQL and SQLite users do instead)', 'CREATE VIEW dept_pay AS', 'SELECT dept, COUNT(*) AS staff, SUM(salary) AS total FROM Employee GROUP BY dept;',
            'CREATE TABLE dept_pay_copy AS SELECT * FROM dept_pay;', '', "INSERT INTO Employee VALUES (11, 'Ritu Sharma', 'HR', 52000, 5);",
            "SELECT * FROM dept_pay WHERE dept = 'HR';        -- HR | 3 | 160000: current", "SELECT * FROM dept_pay_copy WHERE dept = 'HR';   -- HR | 2 | 108000: stale", 'ROLLBACK;'] },
          { type: 'table', head: ['', 'Table', 'View', 'Materialized view'], rows: [
            ['Stores', 'the rows (the data)', 'only the SELECT', 'the SELECT and its result'],
            ['Space', 'yes', 'almost none', 'yes, like a table'],
            ['Data is', 'what you stored', 'always current', 'as of the last refresh'],
            ['Reading it', 'fast', 'runs the query every time', 'fast: nothing recomputed'],
            ['INSERT / UPDATE', 'yes', 'simple views only (not in SQLite)', 'PostgreSQL: no, REFRESH instead'],
            ['Made with', 'CREATE TABLE', 'CREATE VIEW', 'CREATE MATERIALIZED VIEW (PostgreSQL, Oracle)']],
            caption: 'PostgreSQL: "the materialized view cannot subsequently be directly updated". "What is a materialized view?" is on 5 lists: GeeksforGeeks DBMS Q47, GeeksforGeeks SQL Q59, GUVI Q23, DataCamp DBMS, Final Round AI Q52. MySQL 8.4 has no CREATE MATERIALIZED VIEW statement.' }],
        async run(s, a) {
          hideAll(s, S5);
          s.show('fT'); s.show('fE'); s.show('fV'); s.show('fM');
          await s.wait(600, a);
          s.show('fI');
          await s.wait(300, a);
          s.show('fE.10'); s.mark('fE.10', 'new');
          await s.wait(400, a);
          s.cell('fV', 0, 1, 3); s.cell('fV', 0, 2, 160000); s.mark('fV.0', 'good');
          await s.wait(400, a);
          s.mark('fM.0', 'bad'); s.show('fSt');
          await s.wait(700, a);
          s.show('fR');
          await s.wait(400, a);
          s.cell('fM', 0, 1, 3); s.cell('fM', 0, 2, 160000); s.mark('fM.0', 'good'); s.hide('fSt'); s.show('fOk');
          await s.wait(500, a);
          s.show('fK');
        } },
      { short: 'Interview answer', kind: 'interview', title: 'How to answer "What is a view?"',
        body: ['Start with the one-line definition: a view is a virtual table defined by a stored query. Then say what it does not do: it stores no data, so it is always current. Give one use with an example, such as hiding the salary column. If they ask for the difference from a table or a materialized view, compare what each one stores. Bring up updatable views only if they ask, and keep it to the one-table rule.'],
        blocks: [
          { type: 'say', title: 'The key idea', text: 'A view is a named, stored SELECT query that you use like a table: a virtual table. It stores no rows; the database runs its query every time the view is used, so it always shows current data. A materialized view also stores the result, so it is fast to read but has to be refreshed.' },
          { type: 'say', title: '30-second answer', text: 'A view is a virtual table defined by a SELECT query that is saved in the database. It does not store data itself: when I query the view, the database runs the saved query on the base tables, so the result is always up to date. We use views for security, for example a view of Employee without the salary column, for simplicity, by hiding a complex join behind a short name, and to give programs a stable interface when the tables change. A simple view on one table can even be updated in MySQL or PostgreSQL. A materialized view is different: it stores the query result physically, so reads are fast, but it must be refreshed, for example with REFRESH MATERIALIZED VIEW in PostgreSQL.' },
          { type: 'qa', items: [
            { q: 'What is a view?', a: 'A virtual table defined by a stored SELECT query. It holds no data of its own; selecting from it runs the query on the base tables.' },
            { q: 'View vs table?', a: 'A table stores rows. A view stores only the query and builds its rows when used: almost no space, always current, can combine several tables. Only simple views can be updated.' },
            { q: 'Why use views?', a: 'Security (hide columns or rows; with GRANT users get the view, not the table), simplicity (hide joins), a stable interface for programs (logical data independence), and reuse of a query.' },
            { q: 'Can we update a view?', a: 'Yes, if each view row comes from one row of one table: no GROUP BY, DISTINCT, aggregates or UNION (MySQL, PostgreSQL). SQLite views are read-only. WITH CHECK OPTION rejects changes that would move a row out of the view.' },
            { q: 'What is a materialized view?', a: 'A view whose result is stored physically. Fast to read, takes space, can be stale; refresh it with REFRESH MATERIALIZED VIEW (PostgreSQL) or ON COMMIT / ON DEMAND (Oracle). MySQL has none.' },
            { q: 'View on a view? Base table dropped?', a: 'A view can be built on another view (a nested view). If its base table is dropped, the view stops working; PostgreSQL refuses the DROP unless you add CASCADE, which drops the view too.' },
          ] },
          { type: 'callout', tone: 'interview', title: 'How often each part was asked', text: 'What is a view / view vs table: **14 of 20 lists** (rank 9) and Infosys Q8. Uses of views: Tpoint Tech DBMS Q67, Edureka SQL Q105, Final Round AI Q47, DataCamp SQL Q62. Materialized views: **5 lists**. WITH CHECK OPTION: GeeksforGeeks DBMS Q53. View on a view, dropped base table: DataCamp SQL Q63, Q64. Create, update and drop steps: Edureka DBMS SQL Q10.' }],
        async run(s, a) {
          hideAll(s, S6);
          s.show('gT');
          for (let i = 0; i < 3; i++) { await s.wait(350, a); s.show('gB' + i); s.show('gM' + i); s.show('gP' + i); }
          await s.wait(400, a);
          s.show('gS');
          await s.wait(300, a);
          s.show('gS2'); s.show('gS3');
        } },
      { short: 'Exam + recap', kind: 'recap', title: 'Exam corner and recap',
        body: ['Exams ask views as short facts. ISRO in 2025 asked which statement about views is true: views can restrict access to sensitive columns. They do not store a copy, they can be queried like tables, and some of them can be updated.',
          'UGC NET in November 2017 asked whether a view is a stored procedure that runs on an event, or a virtual table: it is a virtual table. And GATE 2026 matched the external schema with views, as in Lesson 2.',
          'Next, Lesson 18: window functions.'],
        blocks: [
          { type: 'table', head: ['Paper', 'What it asks', 'Answer'], rows: [
            ['ISRO SC (CS) 2025, Q43 (official paper)', '"Which of the following statement is true about database views?"', '(b) "Views can be used to restrict access to sensitive columns"'],
            ['UGC NET CSE Nov 2017, Paper 2, Q16', '(i) "a special stored procedure executed when certain event occurs"; (ii) "a virtual table, which occurs after executing a pre-compiled query"', 'Only (ii) is true'],
            ['GATE CSE 2026 Set 2, Q5', 'Match logical, physical and external schema with relations, file organization and indexes, views', 'External schema → views (Lesson 2)'],
            ['ISRO 2007, Q50', '"A view of database that appears to an application program is known as"', 'Subschema (not "virtual table")'],
            ['LMRC Assistant Manager IT 2018', '"Which of the following is considered a virtual table and DOES NOT necessarily exist in physical form?"', 'View']],
            caption: 'The ISRO 2025 paper has no key: (b) is this course\'s answer, checked against the MySQL and PostgreSQL docs. The other answers are as posted on GATE Overflow and Testbook (community or site answers, not official keys). No GATE question on CREATE VIEW, updatable views or materialized views was found. Full questions: section E of the question bank.' },
          { type: 'checklist', items: ['**A view** is a named, stored SELECT: a virtual table with no rows of its own. A table stores data; a view stores a query.',
            '**Uses**: security (hide columns or rows, together with GRANT), simplicity (hide joins), a stable interface (logical data independence).',
            '**SQL**: `CREATE VIEW v AS SELECT …`, then query it like a table; `CREATE OR REPLACE VIEW` (MySQL, PostgreSQL); `DROP VIEW v` removes only the query.',
            '**Always current**: change the base table and the view shows it. **Updatable** only when each view row is one table row (no GROUP BY, DISTINCT, aggregates, UNION); SQLite views are read-only; `WITH CHECK OPTION` keeps rows inside the view.',
            '**Materialized view**: stores the result: fast to read, but stale until `REFRESH MATERIALIZED VIEW` (PostgreSQL, Oracle; not MySQL or SQLite).'] }],
        async run(s, a) {
          hideAll(s, S7);
          s.show('kT');
          for (let i = 0; i < 4; i++) { await s.wait(300, a); s.show('kB' + i); s.show('kQ' + i); s.show('kA' + i); }
          await s.wait(400, a);
          s.show('kS');
          await s.wait(300, a);
          s.show('kN');
        } },
    ],
  });
})();
