/* Lesson 12: INSERT, UPDATE, DELETE.
 * Sources for facts (all opened Dec 2026):
 *  - Silberschatz, Korth & Sudarshan, Database System Concepts 7e, slides ch. 3 (db-book.com), 3.53–3.61 "Modification of the
 *    Database": delete all / with WHERE / with an IN subquery (Watson building); delete below the average salary ("First, compute
 *    avg (salary) and find all tuples to delete", then delete "without recomputing avg or retesting the tuples"); insert with and
 *    without a column list, with null; insert ... select ("evaluated fully before any of its results are inserted", otherwise
 *    "insert into table1 select * from table1" would cause problems); update with expressions, WHERE, a subquery; two updates
 *    where "The order is important", and the case statement; update with a scalar subquery.
 *  - PostgreSQL 19 docs: INSERT (columns not listed get their default or null; no column list = all columns "in their declared
 *    order"; DEFAULT, DEFAULT VALUES, multi-row VALUES, INSERT ... query, RETURNING, ON CONFLICT DO NOTHING / DO UPDATE with
 *    EXCLUDED, "atomic INSERT or UPDATE outcome", RETURNING and ON CONFLICT are PostgreSQL extensions); UPDATE ("columns not
 *    explicitly modified retain their previous values"; expressions "can use the old values"; sub-SELECT form; FROM and
 *    RETURNING are extensions; count 0 "is not considered an error"); DELETE (no WHERE: "a valid, but empty table"; TRUNCATE is
 *    faster; USING and RETURNING are extensions); MERGE ("conditionally INSERT, UPDATE or DELETE rows"; conforms to the SQL
 *    standard); release notes 15.0 ("Support for the SQL MERGE command").
 *  - MySQL 8.4 docs: INSERT (no column list = a value for every column; DEFAULT; multi-row VALUES; strict mode error for a column
 *    with no default; INSERT ... SELECT); INSERT ... ON DUPLICATE KEY UPDATE (UNIQUE index or PRIMARY KEY; affected rows 1/2/0;
 *    VALUES() deprecated, use a row alias); UPDATE ("With no WHERE clause, all rows are updated"; assignments left to right,
 *    "differs from standard SQL"; "You cannot update a table and select directly from the same table in a subquery", ERROR 1093);
 *    DELETE ("With no WHERE clause, all rows are deleted"; returns the number of deleted rows; no RETURNING in its syntax);
 *    START TRANSACTION / COMMIT ("autocommit mode enabled" by default; "You cannot use ROLLBACK to undo the effect; however, if an
 *    error occurs during statement execution, the statement is rolled back"); InnoDB error handling ("A duplicate-key error rolls
 *    back the SQL statement"); REPLACE ("the old row is deleted before the new row is inserted"; missing columns get defaults);
 *    mysql client tips, safe-updates mode; Data Manipulation Statements list (no MERGE statement).
 *  - SQLite docs: UPSERT (added in 3.24.0, 2018-06-04; "follows the syntax established by PostgreSQL"; "excluded." qualifier);
 *    RETURNING (since 3.35.0, 2021-03-12; modelled after PostgreSQL; output order arbitrary); ON CONFLICT / conflict resolution
 *    (ABORT is the default: "backs out any changes made by the current SQL statement; but changes caused by prior SQL statements
 *    within the same transaction are preserved and the transaction remains active"; REPLACE deletes the old row first);
 *    transactions (automatic transactions "are committed when the last SQL statement finishes"; BEGIN inside a transaction fails).
 *  - Oracle Database 23 SQL Language Reference, MERGE ("select rows from one or more sources for update or insertion").
 *  - PYQ: UGC NET CS 2020 Paper 2 (Testbook): UPDATE with an IN subquery vs "UPDATE TABLE" vs ALTER TABLE. See questions.js.
 * Every "Try it" block and every number on this page was run on the course's sample database (Node's SQLite 3.53.1, then the
 * Playground). Try-it blocks that change data are wrapped in BEGIN ... ROLLBACK so the sample stays the same.
 */
(() => {
  const S1 = ['aT', 'aG', 'aB0', 'aB1', 'aB2', 'aD0', 'aD1', 'aD2', 'aC0', 'aC1', 'aC2', 'aN'];
  const S2 = ['bT', 'bG', 'bR0', 'bR1', 'bR2', 'bR3', 'bC0', 'bC1', 'bC2', 'bC3', 'bC4'];
  const S3 = ['cT', 'cG', 'c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', 'cR1', 'cR2', 'cN1', 'cN2', 'cN3'];
  const S4 = ['dT', 'dS', 'dE', 'dL0', 'dL1', 'dL2', 'dC1', 'dR1', 'dC2', 'dR2', 'dN'];
  const S5 = ['eT', 'eG', 'eC1', 'eR1', 'eR2', 'eT2', 'eU1', 'eU2', 'eR3', 'eR4', 'eN'];
  const S6 = ['fT', 'fG', 'fC1', 'fR1', 'fC2', 'fR2', 'fH', 'fB0', 'fB1', 'fB2', 'fB3', 'fB4', 'fN'];
  const S7 = ['gT', 'gS', 'gS2', ...[0, 1, 2, 3].flatMap(i => ['gB' + i, 'gM' + i])];
  const hideAll = (s, ids) => ids.forEach(i => s.hide(i));
  // left-aligned code tag: x is the centre, estimated from the text length (mono 13.5px ≈ 8.1px per character)
  const codeAt = (s, id, left, y, t) => s.tag(id, left + (t.length * 8.1 + 20) / 2, y, t, 'code');
  const EMP = [[1, 'Priya Menon', 'Management', 150000], [2, 'Rahul Verma', 'IT', 90000], [3, 'Sana Shaikh', 'IT', 75000], [4, 'Vikram Rao', 'IT', 75000],
    [5, 'Neha Joshi', 'HR', 60000], [6, 'Amit Kumar', 'HR', 48000], [7, 'Pooja Iyer', 'Sales', 82000], [8, 'Karan Mehta', 'Sales', 55000],
    [9, 'Lakshmi Nair', 'Sales', 55000], [10, 'Deepak Singh', 'IT', 'NULL']];

  DBMS.lesson({
    id: 'insert-update-delete',
    summary: 'Change the data in tables with DML: INSERT one row, many rows or rows copied by a SELECT; UPDATE values with SET and WHERE, also from a subquery; DELETE rows and see what foreign keys do; why a broken constraint cancels the whole statement; UPSERT (ON CONFLICT, ON DUPLICATE KEY UPDATE, MERGE); and the safe way to change data inside a transaction.',
    minutes: 16,
    askedAs: [
      { q: '"write queries to Insert and Update"', src: 'IBM Associate System Engineer 2023, Round 4 interview (GeeksforGeeks interview experience)' },
      { q: '"How do you add a record to a table?"', src: 'DataCamp SQL interview questions, Q76' },
      { q: '"How to update a table?"', src: 'DataCamp SQL interview questions, Q30' },
      { q: '"How do you insert many rows in a table?"', src: 'DataCamp SQL interview questions, Q83' },
      { q: '"How can you insert NULL values in a column while inserting the data?"', src: 'Edureka SQL interview questions, Q85' },
      { q: '"What is the purpose of the SQL MERGE statement?"', src: 'GeeksforGeeks SQL interview questions, Q64' },
      { q: '"Which of the following command can be used to modify data in an SQL Table?"', src: 'UGC NET Computer Science Paper 2, 6 January 2025, Shift 1 (Testbook)' },
    ],
    goals: [
      { text: 'What INSERT, UPDATE and DELETE do, and what they leave alone', step: 1 },
      { text: 'INSERT one row, several rows, NULL and DEFAULT values, and rows copied with INSERT ... SELECT', step: 2 },
      { text: 'UPDATE with SET expressions, WHERE and subqueries', step: 3 },
      { text: 'DELETE with WHERE, and how foreign keys (CASCADE, SET NULL, NO ACTION) affect it', step: 4 },
      { text: 'Why one broken constraint cancels the whole statement, and UPSERT', step: 5 },
      { text: 'The missing-WHERE mistake, and changing data safely with BEGIN ... COMMIT / ROLLBACK', step: 6 },
      { text: 'A 30-second interview answer and the exam questions on DML', step: 7 },
    ],
    build(s) {
      // ---- step 1: the three commands on Student
      s.tag('aT', 400, 28, 'Three DML commands change the rows of a table', 'title');
      s.grid('aG', 255, 78, { title: 'Student', cols: ['roll_no', 'name', 'city', 'cgpa'], w: [80, 150, 110, 92], rh: 34, key: [0], hide: [5],
        rows: [[101, 'Aarav Sharma', 'Pune', '8.7'], [102, 'Diya Patel', 'Ahmedabad', '9.1'], [103, 'Rohan Iyer', 'Chennai', '7.4'], [104, 'Sneha Kulkarni', 'Pune', '6.9'],
          [105, 'Kabir Singh', 'Lucknow', '7.8'], [111, 'Tanvi Desai', 'Nashik', '8.3']] });
      [['INSERT', '#0f766e', 'adds new rows'], ['UPDATE', '#b45309', 'changes values in rows'], ['DELETE', '#b91c1c', 'removes whole rows']].forEach(([t, c, d], i) => {
        s.bar('aB' + i, 630, 118 + i * 92, 200, 40, t, c); s.tag('aD' + i, 630, 156 + i * 92, d, 'plain'); });
      s.tag('aC0', 400, 400, "INSERT INTO Student VALUES (111, 'Tanvi Desai', 10, 'Nashik', 8.3, 1);", 'code');
      s.tag('aC1', 400, 442, 'UPDATE Student SET cgpa = 7.2 WHERE roll_no = 104;', 'code');
      s.tag('aC2', 400, 484, 'DELETE FROM Student WHERE roll_no = 103;', 'code');
      s.tag('aN', 400, 530, 'The columns stay the same: changing columns is ALTER TABLE (Lesson 8)', 'note');
      // ---- step 2: INSERT
      s.tag('bT', 400, 24, 'INSERT: name the columns, then give the values', 'title');
      s.grid('bG', 330, 66, { title: 'Student: two old rows, then the new ones', cols: ['roll_no', 'name', 'dept_id', 'city', 'cgpa', 'year'], w: [68, 124, 66, 100, 52, 52], key: [0], fk: [2], hide: [2, 3, 4, 5, 6],
        rows: [[109, 'Arjun Das', 'NULL', 'Kolkata', '7.1', 1], [110, 'Ishita Joshi', 30, 'Nagpur', '8.0', 3], [111, 'Tanvi Desai', 10, 'Nashik', '8.3', 1],
          [112, 'Kunal Shah', 'NULL', 'NULL', 'NULL', 'NULL'], [113, 'Farhan Ali', 20, 'Bhopal', '7.6', 2], [114, 'Riya Sen', 30, 'Surat', '8.1', 1], [115, 'Pune', 10, 'Om Patil', '7.0', 2]] });
      s.tag('bR0', 680, 178, 'all 6 columns named', 'good');
      s.tag('bR1', 680, 210, '2 columns: rest NULL', 'note');
      s.tag('bR2', 680, 258, 'two rows, one INSERT', 'plain');
      s.tag('bR3', 680, 306, 'no column list: swapped!', 'bad');
      s.tag('bC0', 400, 362, "INSERT INTO Student (roll_no, name) VALUES (112, 'Kunal Shah');", 'code');
      s.tag('bC1', 400, 404, "INSERT INTO Student VALUES (115, 'Pune', 10, 'Om Patil', 7.0, 2);", 'code');
      s.tag('bC2', 400, 446, 'Name and city are swapped, but both are text, so there is no error', 'bad');
      s.tag('bC3', 400, 490, 'Safe habit: always write the column list', 'good');
      s.tag('bC4', 400, 534, 'Copy rows: INSERT INTO Alumni (roll_no, name, cgpa) SELECT … FROM Student', 'code');
      // ---- step 3: UPDATE on Employee
      s.tag('cT', 400, 24, 'UPDATE: SET gives new values, WHERE picks the rows', 'title');
      s.grid('cG', 245, 64, { title: 'Employee', cols: ['emp_id', 'name', 'dept', 'salary'], w: [64, 130, 104, 132], rh: 30, key: [0], rows: EMP });
      codeAt(s, 'c1', 482, 80, 'UPDATE Employee');
      codeAt(s, 'c2', 482, 114, 'SET salary = ROUND(salary * 1.10)');
      codeAt(s, 'c3', 482, 148, "WHERE dept = 'HR';");
      s.tag('cR1', 630, 190, 'only the 2 HR rows change', 'good');
      codeAt(s, 'c4', 482, 246, 'UPDATE Employee SET salary =');
      codeAt(s, 'c5', 482, 280, '(SELECT MIN(salary) FROM Employee');
      codeAt(s, 'c6', 500, 314, "WHERE dept = 'IT')");
      codeAt(s, 'c7', 482, 348, 'WHERE emp_id = 10;');
      s.tag('cR2', 630, 390, 'Deepak: NULL → 75000', 'good');
      s.tag('cN1', 400, 440, 'salary * 1.10 reads the old salary of the same row', 'plain');
      s.tag('cN2', 400, 486, 'Columns not named in SET keep their old values', 'note');
      s.tag('cN3', 400, 532, 'No WHERE? Then every row changes (step 6)', 'bad');
      // ---- step 4: DELETE and foreign keys
      s.tag('dT', 400, 24, 'DELETE removes whole rows; foreign keys decide what else happens', 'title');
      s.grid('dS', 190, 76, { title: 'Student', cols: ['roll_no', 'name', 'dept_id'], w: [70, 140, 70], rh: 30, key: [0], fk: [2],
        rows: [[101, 'Aarav Sharma', 10], [102, 'Diya Patel', 10], [103, 'Rohan Iyer', 20], [104, 'Sneha Kulkarni', 10], [105, 'Kabir Singh', 30]] });
      s.grid('dE', 600, 76, { title: 'Enrollment (ON DELETE CASCADE)', cols: ['roll_no', 'course_id', 'grade'], w: [70, 90, 60], rh: 30, fk: [0],
        rows: [[101, 'CS201', 'A'], [101, 'CS202', 'B'], [101, 'HS101', 'A'], [102, 'CS201', 'O'], [102, 'CS203', 'A'], [103, 'EC201', 'B']] });
      [0, 1, 2].forEach(i => s.link('dL' + i, [330, 121], [490, 121 + i * 30]));
      s.tag('dC1', 400, 322, 'DELETE FROM Student WHERE roll_no = 101;', 'code');
      s.tag('dR1', 400, 364, 'CASCADE: Aarav\'s 3 enrollment rows are deleted with him', 'good');
      s.tag('dC2', 400, 416, 'DELETE FROM Department WHERE dept_id = 30;', 'code');
      s.tag('dR2', 400, 458, 'Refused: course ME201 and Dr. Farah Khan still point to 30 (NO ACTION)', 'bad');
      s.tag('dN', 400, 508, 'No WHERE: every row goes, but the empty table stays', 'plain');
      // ---- step 5: constraints and UPSERT on Account
      s.tag('eT', 400, 24, 'One row breaks a rule → the whole statement fails', 'title');
      s.grid('eG', 190, 74, { title: 'Account', cols: ['acc_no', 'holder', 'balance'], w: [74, 130, 120], key: [0], hide: [3],
        rows: [[5001, 'Aarav Sharma', 25000], [5002, 'Diya Patel', 12000], [5003, 'Rohan Iyer', 3000], [5004, 'Meera Nair', 1000]] });
      s.tag('eC1', 590, 92, 'UPDATE Account SET balance = balance - 5000;', 'code');
      s.tag('eR1', 590, 136, 'Rohan: 3000 − 5000 = −2000 breaks CHECK (balance >= 0)', 'bad');
      s.tag('eR2', 590, 180, 'Error → all 3 rows keep their old balance', 'good');
      s.tag('eT2', 400, 284, 'UPSERT: insert, or update if the key already exists', 'title');
      codeAt(s, 'eU1', 40, 326, "INSERT INTO Account (acc_no, holder, balance) VALUES (5003, 'Rohan Iyer', 1000)");
      codeAt(s, 'eU2', 70, 362, 'ON CONFLICT (acc_no) DO UPDATE SET balance = balance + excluded.balance;');
      s.tag('eR3', 400, 406, '5003 exists → it is updated: 3000 + 1000 = 4000', 'good');
      s.tag('eR4', 400, 450, 'Same statement for a new 5004 → no conflict → a new row is inserted', 'good');
      s.tag('eN', 400, 500, 'MySQL: ON DUPLICATE KEY UPDATE   ·   SQL standard: MERGE', 'plain');
      // ---- step 6: the missing WHERE, and a safe routine
      s.tag('fT', 400, 24, 'Forgot the WHERE? Every row changes', 'title');
      s.grid('fG', 165, 64, { title: 'Employee', cols: ['name', 'salary'], w: [140, 120], rh: 30, rows: EMP.map(r => [r[1], r[3]]) });
      s.tag('fC1', 560, 78, 'UPDATE Employee SET salary = 50000;', 'code');
      s.tag('fR1', 560, 120, 'no WHERE → all 10 rows now earn 50000', 'bad');
      s.tag('fC2', 560, 162, 'ROLLBACK;', 'code');
      s.tag('fR2', 560, 204, 'inside BEGIN … ROLLBACK, every salary comes back', 'good');
      s.tag('fH', 560, 252, 'A safe routine for UPDATE and DELETE', 'title');
      [['1  SELECT … WHERE  (see the rows first)', '#334f8a'], ['2  BEGIN', '#0f766e'], ['3  UPDATE / DELETE … same WHERE', '#b45309'],
        ['4  check: SELECT again, or RETURNING', '#6d28d9'], ['5  COMMIT to keep · ROLLBACK to undo', '#475569']].forEach(([t, c], i) => s.bar('fB' + i, 560, 294 + i * 44, 340, 36, t, c));
      s.tag('fN', 400, 524, 'MySQL safe-updates mode refuses UPDATE / DELETE without a key in WHERE', 'note');
      // ---- step 7: interview summary
      s.tag('gT', 400, 40, 'One line for each command', 'title');
      [['INSERT', '#0f766e', 'INSERT INTO t (cols) VALUES (…), (…): adds rows'], ['UPDATE', '#b45309', 'UPDATE t SET col = expr WHERE …: changes values'],
        ['DELETE', '#b91c1c', 'DELETE FROM t WHERE …: removes whole rows'], ['UPSERT', '#6d28d9', 'insert, or update the row whose key exists']].forEach(([b, c, m], i) => {
        s.bar('gB' + i, 130, 110 + i * 86, 180, 50, b, c); s.tag('gM' + i, 500, 110 + i * 86, m, ''); });
      s.tag('gS', 400, 466, 'Then add: WHERE picks the rows; without it, every row changes', 'good');
      s.tag('gS2', 400, 514, 'A broken constraint cancels the whole statement', 'plain');
      // ---- step 8: UGC NET 2020 question
      s.tag('hT', 400, 30, 'UGC NET CS 2020: a 20% rise for the SCIENCE department', 'title');
      codeAt(s, 'hA1', 40, 84, '(A) UPDATE EMPLOYEE SET SALARY = SALARY*1.20');
      codeAt(s, 'hA2', 76, 118, "WHERE DEPTNO IN (SELECT DID FROM DEPARTMENT WHERE DNAME='SCIENCE');");
      s.tag('hA3', 400, 160, '✓ valid: the subquery finds the department\'s DID, then those rows change', 'good');
      codeAt(s, 'hB1', 40, 214, "(B) UPDATE TABLE EMPLOYEE SET SALARY = SALARY*1.20 WHERE DNAME='SCIENCE';");
      s.tag('hB2', 400, 256, '✗ there is no UPDATE TABLE, and DNAME is not a column of EMPLOYEE', 'bad');
      codeAt(s, 'hC1', 40, 310, '(C) ALTER TABLE EMPLOYEE SET SALARY=SALARY*1.20 WHERE DEPTNO IN (…);');
      s.tag('hC2', 400, 352, '✗ ALTER TABLE changes the structure, never the values in rows', 'bad');
      s.tag('hK', 400, 412, 'Answer: (A) only', 'good');
      s.tag('hN', 400, 470, 'Next: Lesson 13, joins: combine the rows of two tables', 'plain');
    },
    steps: [
      { short: 'Change rows', kind: 'concept', title: 'INSERT, UPDATE and DELETE change the rows',
        body: ['A table is not frozen. A new student joins, results change a CGPA, a student leaves. SQL keeps the table up to date with three commands of the **DML**, the Data Manipulation Language from Lesson 3. **INSERT** adds new rows. **UPDATE** changes values in rows that are already there. **DELETE** removes rows.',
          'All three work on rows only. The columns, their data types and the constraints stay exactly as they were. Changing those is the job of ALTER TABLE, from Lesson 8.',
          'Every Try it in this lesson that changes data starts with BEGIN and ends with ROLLBACK. You see the change, and then the sample database goes back to how it was. Step 6 explains why this is a good habit.'],
        blocks: [
          { type: 'code', try: true, lines: ['BEGIN;', "INSERT INTO Student VALUES (111, 'Tanvi Desai', 10, 'Nashik', 8.3, 1);   -- add a row", 'UPDATE Student SET cgpa = 7.2 WHERE roll_no = 104;                        -- change a value',
            'DELETE FROM Student WHERE roll_no = 103;                                  -- remove a row', 'SELECT * FROM Student;     -- 10 rows: 111 is in, 103 is gone, Sneha has 7.2', 'ROLLBACK;                  -- undo all three', 'SELECT COUNT(*) AS students FROM Student;   -- 10 again, the original rows'],
            caption: 'Remove the ROLLBACK line and the changes stay in the Playground until you press "Reset database".' },
          { type: 'table', head: ['Command', 'What it does', 'Basic form', 'Rows it touches'], rows: [
            ['INSERT', 'Adds new rows', '`INSERT INTO t (col1, col2) VALUES (v1, v2);`', 'The new rows only'],
            ['UPDATE', 'Changes values in existing rows', '`UPDATE t SET col1 = v1 WHERE condition;`', 'Rows that match WHERE (all rows if there is no WHERE)'],
            ['DELETE', 'Removes whole rows', '`DELETE FROM t WHERE condition;`', 'Rows that match WHERE (all rows if there is no WHERE)']],
            caption: 'MySQL 8.4: "With no WHERE clause, all rows are updated" and "With no WHERE clause, all rows are deleted." SELECT is also DML, but it only reads (Lesson 9).' },
          { type: 'callout', tone: 'interview', title: 'Asked in a real interview', text: 'An IBM Associate System Engineer interview (2023, Round 4, GeeksforGeeks experience) asked "Which database you have used in college", then "what important operations have you done in MySQL", then **"write queries to Insert and Update"**. Be ready to write all three commands on paper, with a WHERE.' }],
        async run(s, a) {
          s.show('aT'); s.show('aG');
          await s.wait(600, a);
          s.show('aB0'); s.show('aD0'); s.show('aC0');
          await s.wait(400, a);
          s.show('aG.5'); s.mark('aG.5', 'new');
          await s.wait(800, a);
          s.show('aB1'); s.show('aD1'); s.show('aC1');
          await s.wait(400, a);
          s.cell('aG', 3, 3, '6.9 → 7.2'); s.mark('aG.3', 'hl');
          await s.wait(800, a);
          s.show('aB2'); s.show('aD2'); s.show('aC2');
          await s.wait(400, a);
          s.mark('aG.2', 'bad');
          await s.wait(600, a);
          s.mark('aG.2', 'dim'); s.show('aN');
        } },
      { short: 'INSERT', kind: 'how', title: 'INSERT: one row, many rows, or rows copied from a query',
        body: ['INSERT INTO names the table and, in brackets, the columns you will fill. Then VALUES gives the data, in the same order, left to right. Text and dates go in single quotes; numbers do not.',
          'You may leave the column list out, but then you must give a value for every column, in the order the table was created. Swap two of them, like name and city here, and the database may accept it without any error. So always name the columns. A column you leave out gets its **DEFAULT** value, or NULL if it has no default. If it is NOT NULL with no default, the INSERT fails.',
          'One INSERT can add several rows: put a comma between the brackets. And INSERT can take its rows from a SELECT instead of VALUES. That copies rows from one table into another table that already exists.'],
        blocks: [
          { type: 'code', try: true, lines: ['BEGIN;', '-- 1. one row, every column named (the safest form)', 'INSERT INTO Student (roll_no, name, dept_id, city, cgpa, year)', "VALUES (111, 'Tanvi Desai', 10, 'Nashik', 8.3, 1);",
            '-- 2. only some columns: the others become NULL', "INSERT INTO Student (roll_no, name) VALUES (112, 'Kunal Shah');", '-- 3. several rows in one statement', 'INSERT INTO Student (roll_no, name, dept_id, city, cgpa, year) VALUES',
            "  (113, 'Farhan Ali', 20, 'Bhopal', 7.6, 2),", "  (114, 'Riya Sen',   30, 'Surat',  8.1, 1);", 'SELECT * FROM Student WHERE roll_no > 110;   -- 4 new rows; 112 has NULLs', 'ROLLBACK;'],
            caption: 'DataCamp\'s list asks both "How do you add a record to a table?" (Q76) and "How do you insert many rows in a table?" (Q83). MySQL 8.4 and PostgreSQL both accept several bracketed rows after one VALUES.' },
          { type: 'code', try: true, lines: ['BEGIN;', '-- no column list: values must follow the table\'s column order', "INSERT INTO Student VALUES (115, 'Pune', 10, 'Om Patil', 7.0, 2);   -- name and city swapped!",
            'SELECT * FROM Student WHERE roll_no = 115;   -- name = Pune, city = Om Patil, and no error', 'ROLLBACK;'],
            caption: 'With too few values and no column list, SQLite refuses: "table Student has 6 columns but 2 values were supplied". MySQL 8.4: without a column list, "values for every column in the table must be provided".' },
          { type: 'code', try: true, lines: ['DROP TABLE IF EXISTS FeePayment;   -- a small new table for this demo', 'CREATE TABLE FeePayment (', '  pay_id   INTEGER PRIMARY KEY,', '  roll_no  INTEGER NOT NULL REFERENCES Student(roll_no),',
            '  amount   INTEGER NOT NULL CHECK (amount > 0),', "  mode     VARCHAR(10) DEFAULT 'UPI'", ');', 'INSERT INTO FeePayment (pay_id, roll_no, amount) VALUES (1, 101, 45000);           -- mode left out: DEFAULT',
            "INSERT INTO FeePayment (pay_id, roll_no, amount, mode) VALUES (2, 102, 45000, 'Card');",
            'INSERT INTO FeePayment (pay_id, roll_no, amount, mode) VALUES (3, 103, 20000, NULL);  -- NULL written: no default', 'SELECT * FROM FeePayment;   -- UPI, Card, NULL'],
            caption: 'An explicit NULL wins over the DEFAULT. "Reset database" removes the FeePayment table again.' },
          { type: 'table', head: ['You want', 'Write', 'Works in'], rows: [
            ['The column\'s default (NULL if it has none)', 'Leave the column out of the list', 'All databases'],
            ['NULL, even if there is a default', 'Write `NULL` in VALUES', 'All databases'],
            ['The default, while still listing the column', '`VALUES (1, 101, 45000, DEFAULT)`', 'MySQL, PostgreSQL. Not SQLite: "syntax error"'],
            ['A row of defaults only', '`INSERT INTO t DEFAULT VALUES;` (MySQL: `INSERT INTO t () VALUES ();`)', 'PostgreSQL, SQLite; MySQL with its own form']],
            caption: 'Edureka (SQL Q85) asks "How can you insert NULL values in a column while inserting the data?": leave the column out (implicit) or write NULL (explicit). PostgreSQL: "Each column not present in the explicit or implicit column list will be filled with a default value, either its declared default value or null if there is none." MySQL in strict mode gives an error if a column with no default gets no value.' },
          { type: 'code', try: true, lines: ['DROP TABLE IF EXISTS Alumni;', 'CREATE TABLE Alumni (roll_no INTEGER PRIMARY KEY, name VARCHAR(40) NOT NULL,', '                     cgpa DECIMAL(3,1), batch INTEGER DEFAULT 2027);',
            '-- INSERT ... SELECT: copy the final-year students', 'INSERT INTO Alumni (roll_no, name, cgpa)', 'SELECT roll_no, name, cgpa FROM Student WHERE year = 4;', 'SELECT * FROM Alumni;   -- 101, 102, 106, each with batch 2027'],
            caption: 'No VALUES keyword: the SELECT supplies the rows. Silberschatz: the SELECT "is evaluated fully before any of its results are inserted", so even `INSERT INTO t SELECT * FROM t` copies each row only once.' },
          { type: 'callout', tone: 'tip', title: 'INSERT ... SELECT vs CREATE TABLE ... AS SELECT', text: '`INSERT INTO Alumni SELECT ...` adds rows to a table that **already exists**, and its keys and constraints check every copied row. `CREATE TABLE t AS SELECT ...` (Lesson 8) **builds a new table** with no keys. Guru99\'s MCQ 17 tests the order: `INSERT INTO movies_archive SELECT * FROM movies;` is right; `SELECT * FROM movies INSERT INTO movies_archive` is an error.' }],
        async run(s, a) {
          hideAll(s, S1);
          s.show('bT'); s.show('bG');
          await s.wait(600, a);
          s.show('bG.2'); s.mark('bG.2', 'new'); s.show('bR0');
          await s.wait(600, a);
          s.show('bG.3'); s.mark('bG.3', 'new'); s.show('bR1'); s.show('bC0');
          await s.wait(700, a);
          s.show('bG.4'); s.show('bG.5'); s.mark('bG.4', 'new'); s.mark('bG.5', 'new'); s.show('bR2');
          await s.wait(700, a);
          s.show('bG.6'); s.mark('bG.6', 'bad'); s.show('bR3'); s.show('bC1');
          await s.wait(600, a);
          s.show('bC2');
          await s.wait(400, a);
          s.show('bC3'); s.show('bC4');
        } },
      { short: 'UPDATE', kind: 'how', title: 'UPDATE: SET the new values, WHERE picks the rows',
        body: ['UPDATE names the table. SET says which columns get which new values, and WHERE says which rows. Only the rows that match the WHERE change, and only the columns named in SET. Every other column keeps its old value. Separate several columns with commas.',
          'A new value can be worked out from the old one. Salary times one point one gives a ten percent raise: for each matching row, the database reads the current salary and writes the new one back. Here only the two HR employees get it.',
          'The WHERE, and even the new value, can come from a subquery. Deepak\'s salary is unknown, so we set it to the lowest IT salary, which a subquery finds: 75000. In the same way, a subquery on the Department table can pick the instructors of the Electronics department by its name.'],
        blocks: [
          { type: 'code', try: true, lines: ['BEGIN;', 'UPDATE Employee', 'SET salary = ROUND(salary * 1.10)   -- a 10% raise', "WHERE dept = 'HR';", "SELECT name, dept, salary FROM Employee WHERE dept = 'HR';   -- 66000 and 52800", 'ROLLBACK;'],
            caption: 'ROUND avoids a floating-point tail: without it, 48000 * 1.10 gives 52800.00000000001 in SQLite. GeeksforGeeks (SQL query Q41) asks the same shape: "update the GPA of all the students in \'Computer Science\' MAJOR subject to 7.5".' },
          { type: 'code', try: true, lines: ['BEGIN;', '-- several columns at once; year + 1 uses the old year', "UPDATE Student SET city = 'Mumbai', year = year + 1 WHERE roll_no = 107;", 'SELECT * FROM Student WHERE roll_no = 107;   -- Vihaan: Mumbai, year 2', 'ROLLBACK;'] },
          { type: 'code', try: true, lines: ['BEGIN;', '-- a subquery in WHERE: instructors of the department named Electronics', 'UPDATE Instructor SET salary = salary + 5000', 'WHERE dept_id IN (SELECT dept_id FROM Department',
            "                  WHERE dept_name = 'Electronics');", 'SELECT name, dept_id, salary FROM Instructor;   -- Anil 96000, Neha Bose 110000', 'ROLLBACK;'],
            caption: 'Instructor has no dept_name column, so the subquery turns the name into dept_id 20. This is exactly the UGC NET 2020 question in step 8.' },
          { type: 'code', try: true, lines: ['BEGIN;', '-- a subquery in SET: give Deepak (salary NULL) the lowest IT salary', "UPDATE Employee SET salary = (SELECT MIN(salary) FROM Employee WHERE dept = 'IT')", 'WHERE emp_id = 10;',
            "SELECT name, salary FROM Employee WHERE dept = 'IT';   -- Deepak now 75000", 'ROLLBACK;'],
            caption: 'SQLite and PostgreSQL run this. MySQL 8.4 refuses it: "You cannot update a table and select directly from the same table in a subquery" (ERROR 1093). The MySQL fix is a multi-table UPDATE with a derived table.' },
          { type: 'callout', tone: 'insight', title: 'Two UPDATEs: the order matters (Silberschatz)', text: 'Goal: +6000 for salaries up to 60000, +3000 for the rest. Two statements in this order go wrong: `UPDATE Employee SET salary = salary + 6000 WHERE salary <= 60000;` lifts Neha to 66000, and then `... + 3000 WHERE salary > 60000;` raises her **again**, to 69000 (Karan and Lakshmi too: 64000). One statement with CASE gives each row exactly one raise: `UPDATE Employee SET salary = CASE WHEN salary <= 60000 THEN salary + 6000 ELSE salary + 3000 END;` (Neha 66000, Karan 61000). The textbook\'s own example uses 3% and 5% with a 100000 limit.' },
          { type: 'callout', tone: 'note', title: 'Two engine details', text: 'The PostgreSQL manual says SET expressions "can use the old values of this and other columns". MySQL 8.4 evaluates single-table assignments "from left to right", so in `SET col1 = col1 + 1, col2 = col1` MySQL puts the **new** col1 in col2, and its manual says this "differs from standard SQL". An UPDATE that matches no row is not an error: it simply changes 0 rows.' }],
        async run(s, a) {
          hideAll(s, S2);
          s.show('cT'); s.show('cG');
          await s.wait(500, a);
          s.show('c1'); s.show('c2'); s.show('c3');
          await s.wait(500, a);
          s.col('cG', 2, 'hl');
          await s.wait(500, a);
          s.col('cG', 2, null);
          s.cell('cG', 4, 3, '60000 → 66000'); s.cell('cG', 5, 3, '48000 → 52800'); s.mark('cG.4', 'hl'); s.mark('cG.5', 'hl'); s.show('cR1');
          await s.wait(900, a);
          s.show('c4'); s.show('c5'); s.show('c6'); s.show('c7');
          [1, 2, 3].forEach(r => s.mark('cG.' + r, 'good'));
          await s.wait(800, a);
          [1, 2, 3].forEach(r => s.mark('cG.' + r, null));
          s.cell('cG', 9, 3, 'NULL → 75000'); s.mark('cG.9', 'new'); s.show('cR2');
          await s.wait(600, a);
          s.show('cN1'); s.show('cN2'); s.show('cN3');
        } },
      { short: 'DELETE', kind: 'how', title: 'DELETE: remove the rows that match WHERE',
        body: ['DELETE FROM names the table, and WHERE picks the rows to remove. Whole rows go: you cannot delete just one value. To empty a single cell, UPDATE it to NULL. Leave the WHERE out and every row is deleted, but the empty table stays.',
          'Foreign keys from Lesson 7 still guard the data. Deleting Aarav cascades to his three enrollment rows, because Enrollment says ON DELETE CASCADE. Deleting department 30 is refused, because a course and an instructor still point to it with the default rule, NO ACTION.',
          'A subquery can choose the rows too. Delete the students whose CGPA is below the average: the database works out the average once, first, and then deletes. Lesson 8 compares DELETE with TRUNCATE and DROP, and Lesson 16 shows how to delete duplicate rows but keep one copy.'],
        blocks: [
          { type: 'code', try: true, lines: ['BEGIN;', 'DELETE FROM Enrollment WHERE grade IS NULL;            -- 1 row: (104, CS202)', 'SELECT COUNT(*) AS enrollments_left FROM Enrollment;   -- 15 of 16', 'ROLLBACK;'],
            caption: 'DataCamp Q77: "How do you delete a record from a table?" Write `IS NULL`, never `= NULL` (Lesson 10): `WHERE grade = NULL` deletes nothing.' },
          { type: 'code', try: true, lines: ['BEGIN;', '-- every enrollment in a course of department 20 (Electronics)', 'DELETE FROM Enrollment', 'WHERE course_id IN (SELECT course_id FROM Course WHERE dept_id = 20);   -- 3 rows',
            '-- every student below the average CGPA (the average is 7.91)', 'DELETE FROM Student WHERE cgpa < (SELECT AVG(cgpa) FROM Student);          -- 5 students', 'SELECT roll_no, name, cgpa FROM Student;   -- 101, 102, 106, 108, 110 remain', 'ROLLBACK;'],
            caption: 'Silberschatz: as rows are deleted the average would change, so SQL first computes avg and finds all rows to delete, then deletes them "without recomputing avg or retesting the tuples". (After the delete the average of the rest is 8.68.)' },
          { type: 'code', try: true, lines: ['BEGIN;', 'SELECT COUNT(*) AS before FROM Enrollment WHERE roll_no = 101;   -- 3', 'DELETE FROM Student WHERE roll_no = 101;                          -- ON DELETE CASCADE',
            'SELECT COUNT(*) AS after FROM Enrollment WHERE roll_no = 101;    -- 0', 'ROLLBACK;'] },
          { type: 'code', try: true, lines: ['DELETE FROM Department WHERE dept_id = 30;   -- fails: FOREIGN KEY constraint failed'],
            caption: 'Course ME201 and Dr. Farah Khan refer to department 30 with no ON DELETE rule, so the delete is refused and nothing changes. (Student.dept_id says SET NULL, but the refusal wins.)' },
          { type: 'table', head: ['Foreign key rule on the child', 'DELETE of a parent row', 'Sample database'], rows: [
            ['ON DELETE CASCADE', 'Child rows are deleted too', 'Enrollment.roll_no → Student'], ['ON DELETE SET NULL', 'Child\'s foreign key becomes NULL', 'Student.dept_id → Department'],
            ['NO ACTION (the default) / RESTRICT', 'The DELETE is refused', 'Course and Instructor → Department']],
            caption: 'Full details in Lesson 7. Deleting a child row (for example one enrollment) never breaks a foreign key.' }],
        async run(s, a) {
          hideAll(s, S3);
          s.show('dT'); s.show('dS'); s.show('dE');
          await s.wait(600, a);
          s.show('dC1'); s.mark('dS.0', 'bad');
          await s.wait(600, a);
          [0, 1, 2].forEach(i => { s.show('dL' + i); s.mark('dE.' + i, 'bad'); });
          await s.wait(800, a);
          s.mark('dS.0', 'dim'); [0, 1, 2].forEach(i => { s.hide('dL' + i); s.mark('dE.' + i, 'dim'); });
          s.show('dR1');
          await s.wait(700, a);
          s.show('dC2');
          await s.wait(500, a);
          s.mark('dS.4', 'hl'); s.show('dR2');
          await s.wait(600, a);
          s.show('dN');
        } },
      { short: 'Rules and UPSERT', kind: 'concept', title: 'Break a rule and the whole statement fails; UPSERT for expected duplicates',
        body: ['The DBMS checks every constraint on every INSERT, UPDATE and DELETE. If even one row breaks a rule, the whole statement fails, and none of its rows change.',
          'Here every balance should drop by 5000. Aarav and Diya could afford it, but Rohan has only 3000, so the CHECK rule fails. The database does not change two rows and then stop. It undoes the statement, and all three balances stay as they were. The same happens when one row of a multi-row INSERT repeats a primary key.',
          'Sometimes a repeated key is expected. Add money to a wallet, or create the wallet if it does not exist yet. That is an **UPSERT**: insert, or update if the key already exists. PostgreSQL and SQLite write ON CONFLICT, MySQL writes ON DUPLICATE KEY UPDATE, and the SQL standard has MERGE.'],
        blocks: [
          { type: 'code', try: true, lines: ['UPDATE Account SET balance = balance - 5000;   -- fails: CHECK constraint failed: balance >= 0'] },
          { type: 'code', try: true, lines: ["INSERT INTO Student (roll_no, name) VALUES (115, 'Om Patil'), (101, 'Duplicate Roll');", '-- fails: UNIQUE constraint failed: Student.roll_no'] },
          
          { type: 'table', head: ['Rule', 'Breaking statement (sample database)', 'SQLite message'], rows: [
            ['PRIMARY KEY / UNIQUE', '`INSERT INTO Student (roll_no, name) VALUES (101, \'X\');`', 'UNIQUE constraint failed: Student.roll_no'],
            ['NOT NULL', '`INSERT INTO Student (roll_no, city) VALUES (116, \'Mumbai\');`', 'NOT NULL constraint failed: Student.name'],
            ['CHECK', '`UPDATE Student SET cgpa = cgpa + 1;` (Meera would have 10.4)', 'CHECK constraint failed: cgpa BETWEEN 0 AND 10'],
            ['FOREIGN KEY (child)', '`UPDATE Student SET dept_id = 99 WHERE roll_no = 101;`', 'FOREIGN KEY constraint failed'],
            ['FOREIGN KEY (parent)', '`UPDATE Student SET roll_no = 201 WHERE roll_no = 101;` (enrollments point to 101)', 'FOREIGN KEY constraint failed']],
            caption: 'Each was run on the sample database. The UGC NET syllabus calls this "Update Operations and Dealing with Constraint Violations".' },
          
          { type: 'code', try: true, lines: ['BEGIN;', '-- deposit 1000: update the account if it exists, otherwise open it', 'INSERT INTO Account (acc_no, holder, balance) VALUES (5003, \'Rohan Iyer\', 1000)',
            '  ON CONFLICT (acc_no) DO UPDATE SET balance = balance + excluded.balance;   -- 3000 + 1000', 'INSERT INTO Account (acc_no, holder, balance) VALUES (5004, \'Meera Nair\', 1000)',
            '  ON CONFLICT (acc_no) DO UPDATE SET balance = balance + excluded.balance;   -- new row', 'SELECT * FROM Account;   -- 5003 has 4000, 5004 is new with 1000', 'ROLLBACK;'],
            caption: '`excluded.balance` is the value that the INSERT tried to put in (1000); plain `balance` is the old value in the table. SQLite added UPSERT in version 3.24.0 (2018) and "follows the syntax established by PostgreSQL". `ON CONFLICT DO NOTHING` simply skips the duplicate row.' },
          { type: 'table', head: ['Database', 'Insert-or-update in one statement'], rows: [
            ['PostgreSQL, SQLite', '`INSERT ... ON CONFLICT (key) DO UPDATE SET col = excluded.col` or `DO NOTHING`'],
            ['MySQL 8.4', '`INSERT ... VALUES (...) AS new ON DUPLICATE KEY UPDATE balance = balance + new.balance`'],
            ['SQL standard: MERGE', 'PostgreSQL (since version 15), Oracle, SQL Server. Not in MySQL 8.4 or SQLite']],
            caption: 'MySQL: if a row "would cause a duplicate value in a UNIQUE index or PRIMARY KEY, an UPDATE of the old row occurs"; the older `VALUES(balance)` form is deprecated. PostgreSQL: ON CONFLICT DO UPDATE "guarantees an atomic INSERT or UPDATE outcome". Careful: SQLite\'s `INSERT OR REPLACE` and MySQL\'s `REPLACE` delete the old row first, so columns you do not give are lost.' },
          ],
        async run(s, a) {
          hideAll(s, S4);
          s.show('eT'); s.show('eG'); s.show('eC1');
          await s.wait(600, a);
          s.cell('eG', 0, 2, '25000 → 20000'); s.cell('eG', 1, 2, '12000 → 7000'); s.cell('eG', 2, 2, '3000 → −2000');
          s.mark('eG.0', 'hl'); s.mark('eG.1', 'hl'); s.mark('eG.2', 'bad');
          await s.wait(700, a);
          s.show('eR1');
          await s.wait(800, a);
          s.cell('eG', 0, 2, 25000); s.cell('eG', 1, 2, 12000); s.cell('eG', 2, 2, 3000);
          [0, 1, 2].forEach(r => s.mark('eG.' + r, 'good')); s.show('eR2');
          await s.wait(800, a);
          [0, 1, 2].forEach(r => s.mark('eG.' + r, null));
          s.show('eT2'); s.show('eU1'); s.show('eU2');
          await s.wait(600, a);
          s.cell('eG', 2, 2, '3000 → 4000'); s.mark('eG.2', 'hl'); s.show('eR3');
          await s.wait(700, a);
          s.show('eG.3'); s.mark('eG.3', 'new'); s.show('eR4');
          await s.wait(500, a);
          s.show('eN');
        } },
      { short: 'Missing WHERE', kind: 'mistake', title: 'The classic mistake: UPDATE or DELETE without WHERE',
        body: ['The most common accident in SQL is a missing WHERE. You meant to change only Amit\'s salary, but you wrote UPDATE Employee SET salary equals 50000, and forgot the WHERE. All ten rows now earn 50000, even Deepak, whose salary was unknown. A DELETE without WHERE is worse: every row is gone.',
          'By default, MySQL and SQLite save each statement the moment it finishes. This is called **autocommit**, and after it there is no undo, unless you started a transaction first.',
          'So build a habit. First run a SELECT with the same WHERE, to see exactly which rows will change. Then BEGIN, run the change, and check the result. COMMIT keeps it; ROLLBACK undoes it. Lesson 37 covers transactions in depth.'],
        blocks: [
          { type: 'code', try: true, lines: ['BEGIN;', 'UPDATE Employee SET salary = 50000;     -- meant for Amit only: WHERE forgotten', 'SELECT name, salary FROM Employee;      -- all 10 rows say 50000',
            'ROLLBACK;                               -- saved by the transaction', 'SELECT name, salary FROM Employee;      -- the real salaries are back'] },
          { type: 'steps', items: ['**Preview:** `SELECT * FROM Employee WHERE emp_id = 6;` shows the exact rows the change will touch.', '**BEGIN;** (MySQL also accepts `START TRANSACTION;`).', '**Change** with the same WHERE: `UPDATE Employee SET salary = 50000 WHERE emp_id = 6;`',
            '**Check:** SELECT again, or add RETURNING to the change itself (SQLite, PostgreSQL).', '**COMMIT;** to keep the change, or **ROLLBACK;** to undo it.'] },
          { type: 'code', try: true, lines: ['SELECT * FROM Employee WHERE emp_id = 6;              -- 1. preview: only Amit', 'BEGIN;                                                 -- 2.',
            'UPDATE Employee SET salary = 50000 WHERE emp_id = 6   -- 3. change', '  RETURNING emp_id, name, salary;                      -- 4. see the changed row', 'ROLLBACK;                                              -- 5. or COMMIT to keep it'],
            caption: 'RETURNING gives back one row for every row inserted, updated or deleted. SQLite has it since 3.35.0 (2021) and models it on PostgreSQL. MySQL 8.4 has no RETURNING; check with a SELECT, or ROW_COUNT() for the number of rows.' },
          { type: 'callout', tone: 'real', title: 'Guard rails in real projects', text: 'MySQL\'s safe-updates mode (`SET sql_safe_updates = 1`, or start the mysql client with `--safe-updates`) makes an UPDATE or DELETE fail if it has no key condition in WHERE and no LIMIT. MySQL 8.4: autocommit is on by default, and then "You cannot use ROLLBACK to undo the effect". SQLite: automatic transactions "are committed when the last SQL statement finishes".' }],
        async run(s, a) {
          hideAll(s, S5);
          s.show('fT'); s.show('fG'); s.show('fC1');
          await s.wait(600, a);
          for (let r = 0; r < 10; r++) { s.cell('fG', r, 1, 50000); s.mark('fG.' + r, 'bad'); }
          s.show('fR1');
          await s.wait(900, a);
          s.show('fC2');
          await s.wait(500, a);
          EMP.forEach((e, r) => { s.cell('fG', r, 1, e[3]); s.mark('fG.' + r, 'good'); });
          s.show('fR2');
          await s.wait(700, a);
          for (let r = 0; r < 10; r++) s.mark('fG.' + r, null);
          s.show('fH');
          for (let i = 0; i < 5; i++) { await s.wait(300, a); s.show('fB' + i); }
          await s.wait(300, a);
          s.show('fN');
        } },
      { short: 'Interview answer', kind: 'interview', title: 'How to answer INSERT, UPDATE and DELETE questions',
        body: ['Interviewers usually ask you to write the statements, so say the definition in one line and then write each command with a WHERE. Mention two things that show real experience: a missing WHERE changes every row, and you make risky changes inside a transaction.'],
        blocks: [
          { type: 'say', title: 'Definition', text: 'INSERT, UPDATE and DELETE are DML commands that change the data in a table, not its structure. INSERT adds new rows, UPDATE changes column values in existing rows, and DELETE removes rows. UPDATE and DELETE use a WHERE clause to choose the rows.' },
          { type: 'say', title: '30-second answer', text: 'INSERT INTO adds rows: I name the columns and give VALUES, and one statement can add several rows, or copy rows with INSERT ... SELECT. Columns I leave out get their default or NULL. UPDATE ... SET changes values, and the new value can use the old one, like salary times 1.1. DELETE FROM removes the rows that match the WHERE. Without a WHERE, UPDATE and DELETE affect every row, so I first run a SELECT with the same WHERE and make the change inside a transaction, so I can roll it back. If any row breaks a constraint, the whole statement fails. For insert-or-update there is UPSERT: ON CONFLICT in PostgreSQL, ON DUPLICATE KEY UPDATE in MySQL, or MERGE.' },
          { type: 'qa', items: [
            { q: 'How do you add a record, and many records, to a table?', a: '`INSERT INTO Student (roll_no, name) VALUES (112, \'Kunal Shah\');` For many rows, list several bracketed rows after one VALUES, separated by commas, or use `INSERT INTO t (cols) SELECT ...`.' },
            { q: 'How do you update a table? What if you forget WHERE?', a: '`UPDATE Employee SET salary = salary + 5000 WHERE dept = \'HR\';` Without WHERE every row is updated (MySQL: "With no WHERE clause, all rows are updated"). With autocommit on, that is saved at once.' },
            { q: 'How can you insert NULL values in a column while inserting?', a: 'Implicitly: leave the column out of the column list (it gets NULL, or its DEFAULT if it has one). Explicitly: write NULL in VALUES. Not possible for NOT NULL or primary key columns.' },
            { q: 'What is the difference between UPDATE and ALTER?', a: 'UPDATE is DML: it changes values in rows. ALTER TABLE is DDL: it changes the structure (add, drop or rename a column). "Raise salaries" is UPDATE; "add a bonus column" is ALTER.' },
            { q: 'What happens if one row of an INSERT or UPDATE breaks a constraint?', a: 'The whole statement fails with an error and none of its rows change. Earlier statements in the same transaction are not undone automatically: decide with COMMIT or ROLLBACK.' },
            { q: 'What is UPSERT? What is MERGE for?', a: 'UPSERT inserts a row, or updates it if its key already exists: `INSERT ... ON CONFLICT (key) DO UPDATE` (PostgreSQL, SQLite) or `ON DUPLICATE KEY UPDATE` (MySQL). MERGE is the SQL-standard statement that matches a source table with a target and updates matched rows, inserts the rest (and can delete).' },
          ] }],
        async run(s, a) {
          hideAll(s, S6);
          s.show('gT');
          for (let i = 0; i < 4; i++) { await s.wait(350, a); s.show('gB' + i); s.show('gM' + i); }
          await s.wait(400, a);
          s.show('gS'); s.show('gS2');
        } },
      { short: 'Exam + recap', kind: 'recap', title: 'Exam corner and recap',
        body: ['Government exams test the same ideas with a twist. In UGC NET 2020, only option A is a valid query: it finds the department\'s number with a subquery and then updates those employees. Option B writes UPDATE TABLE and uses a column that the table does not have, and option C uses ALTER, which never changes values. Next, in Lesson 13, we combine the rows of two tables with joins.'],
        blocks: [
          { type: 'callout', tone: 'exam', title: 'UGC NET Computer Science', text: '**2020 Paper 2 (Testbook):** EMPLOYEE(NAME, EID, DEPTNO, HODEID, SALARY), DEPARTMENT(DID, DNAME, HODID, HODNAME). "University decided to give all employees in the \'SCIENCE\' department a 20% rise in salary. Which of the following query/queries will compute the above results?" (A) `UPDATE EMPLOYEE SET SALARY = SALARY*1.20 WHERE DEPTNO IN (SELECT DID FROM DEPARTMENT WHERE DNAME=\'SCIENCE\');` (B) `UPDATE TABLE EMPLOYEE SET SALARY = SALARY*1.20 WHERE DNAME=\'SCIENCE\';` (C) `ALTER TABLE EMPLOYEE SET SALARY=SALARY*1.20 WHERE DEPTNO IN (SELECT DNAME FROM DEPARTMENT WHERE DNAME =\'SCIENCE\')`. **Answer: (A) only.** · **6 January 2025, Shift 1:** which commands modify data in a table: INSERT, DELETE, UPDATE, SELECT? **Answer: INSERT, DELETE and UPDATE**; SELECT only reads.' },
          { type: 'callout', tone: 'exam', title: 'IBPS SO IT Officer, GATE and ISRO', text: '**IBPS SO Mains 2024 cycle, Q36** (memory-based, Adda247): inserting a non-NULL value into a foreign key column: "The value must match an existing value in the referenced primary key or unique key column." · **IBPS SO Mains 2023 cycle, Q45:** which command is "generally rollback-able before COMMIT"? **DELETE.** · **GATE CSE 1997 (also ISRO 2016):** with S.d a foreign key to R, which operations can break referential integrity? **Insert into S and delete from R.** · **ISRO 2020 Q48:** DELETE can be undone with ROLLBACK before COMMIT, TRUNCATE cannot (Lesson 8). Full questions are in section E of the question bank.' },
          { type: 'checklist', items: ['**INSERT INTO t (cols) VALUES (...), (...);** adds rows. Name the columns: without a list, values must follow the table\'s column order. Left-out columns get their DEFAULT or NULL. `INSERT INTO t SELECT ...` copies rows.',
            '**UPDATE t SET col = expr WHERE ...;** changes values. The expression can use the old value; WHERE and SET can use subqueries (MySQL refuses a subquery on the same table).',
            '**DELETE FROM t WHERE ...;** removes whole rows; foreign keys then CASCADE, SET NULL or refuse. No WHERE = every row, the table stays.',
            'One row breaking a constraint makes the **whole statement fail**. UPSERT: `ON CONFLICT` (PostgreSQL, SQLite), `ON DUPLICATE KEY UPDATE` (MySQL), MERGE (SQL standard).',
            'Safe changes: SELECT with the same WHERE first, then BEGIN, change, check, and COMMIT or ROLLBACK. Autocommit saves each statement at once.'] }],
        async run(s, a) {
          hideAll(s, S7);
          s.show('hT');
          await s.wait(400, a);
          s.show('hA1'); s.show('hA2');
          await s.wait(500, a);
          s.show('hB1');
          await s.wait(400, a);
          s.show('hC1');
          await s.wait(600, a);
          s.show('hA3');
          await s.wait(400, a);
          s.show('hB2');
          await s.wait(400, a);
          s.show('hC2');
          await s.wait(500, a);
          s.show('hK'); s.show('hN');
        } },
    ],
  });
})();
