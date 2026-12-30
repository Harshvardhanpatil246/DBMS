/* Lesson 8: SQL DDL: CREATE, ALTER, DROP, TRUNCATE.
 * Sources for facts (all opened Dec 2026):
 * - MySQL 8.4 Reference Manual:
 *   15.1.37 TRUNCATE TABLE ("classified as a DDL statement rather than a DML statement"; "Truncate operations cause an
 *   implicit commit, and so cannot be rolled back"; "drop and re-create the table, which is much faster than deleting rows
 *   one by one"; "Any AUTO_INCREMENT value is reset to its start value"; "does not invoke ON DELETE triggers"; fails for an
 *   InnoDB table referenced by FOREIGN KEY constraints from other tables; "0 rows affected" = "no information").
 *   15.2.2 DELETE ("DELETE is a DML statement"; "With no WHERE clause, all rows are deleted"; a deleted maximum AUTO_INCREMENT
 *   value "is not reused for a MyISAM or InnoDB table"; TRUNCATE "cannot be used within a transaction").
 *   15.1.32 DROP TABLE ("removes the table definition and all table data"; "also drops any triggers"; IF EXISTS gives a NOTE;
 *   implicit commit except with TEMPORARY). 15.3.3 Statements That Cause an Implicit Commit (ALTER/CREATE/DROP/RENAME/
 *   TRUNCATE TABLE). 15.1.20.4 FOREIGN KEY constraints ("A referenced table can only be dropped after foreign_key_checks is
 *   disabled"). 15.1.22 CREATE TRIGGER (DROP TABLE and TRUNCATE TABLE "do not activate" DELETE triggers).
 *   15.1.20.3 CREATE TABLE ... LIKE (empty table "including any column attributes and indexes", not "any foreign key
 *   definitions"); 15.1.20.4 CREATE TABLE ... SELECT ("does not automatically create any indexes for you").
 *   15.1.9 ALTER TABLE (ADD, DROP, MODIFY, CHANGE, RENAME COLUMN, RENAME TO, ADD CONSTRAINT, ALTER ... SET DEFAULT; MODIFY
 *   drops attributes you do not repeat). 13.3.2 The CHAR and VARCHAR Types (CHAR 0-255, right-padded, trailing spaces removed
 *   on retrieval; VARCHAR 0-65,535, 1- or 2-byte length prefix; the CHAR(4)/VARCHAR(4) storage table; strict mode error).
 *   13.1.3 Fixed-Point Types (DECIMAL(5,2) holds -999.99 to 999.99; exact, e.g. money).
 * - PostgreSQL 19 docs: TRUNCATE ("transaction-safe ... safely rolled back if the surrounding transaction does not commit";
 *   "will not fire any ON DELETE triggers ... But it will fire ON TRUNCATE triggers"; CONTINUE IDENTITY is the default,
 *   RESTART IDENTITY; CASCADE; faster than DELETE; reclaims space at once). DROP TABLE (removes indexes, rules, triggers,
 *   constraints; CASCADE removes only the foreign-key constraint of another table). ALTER TABLE (syntax and examples;
 *   RESTRICT is the default for DROP COLUMN). Character types (varchar(n) error on longer strings; character(n) padded;
 *   "no performance difference ... character(n) is usually the slowest"). Data types table 8.1 (SQL-standard names).
 *   PostgreSQL wiki "Transactional DDL in PostgreSQL" (only database / tablespace add/drop cannot be rolled back).
 * - Oracle Database 23 SQL Language Reference: TRUNCATE TABLE ("You cannot roll back a TRUNCATE TABLE statement"; cannot
 *   truncate the parent of an enabled foreign key); DROP TABLE (recycle bin, FLASHBACK TABLE, PURGE, CASCADE CONSTRAINTS);
 *   Data Types (VARCHAR2; "Do not use the VARCHAR data type. Use the VARCHAR2 data type instead").
 * - SQL Server docs, TRUNCATE TABLE (logs only page deallocations; identity reset to the seed; "can be rolled back within a
 *   transaction"; not on tables referenced by a FOREIGN KEY; cannot activate a trigger).
 * - SQLite docs: ALTER TABLE (only RENAME TO, RENAME COLUMN, ADD COLUMN, DROP COLUMN; ADD COLUMN rules; 12-step rebuild),
 *   CREATE TABLE (AS SELECT has "no PRIMARY KEY and no constraints of any kind"; IF NOT EXISTS; NOT NULL only on a column),
 *   datatype3 (lengths such as VARCHAR(255) "are ignored by SQLite"), DELETE (truncate optimization), foreign keys (DROP TABLE
 *   runs an implicit DELETE and fails on an immediate foreign-key violation).
 * Interview wordings and exam questions: see questions.js. Every "Try it" block was run on the sample database
 * (Python sqlite3 3.50.4, then in the Playground).
 */
(() => {
  const S1 = ['aT', 'aC', 'aG', 'aTl', 'aT1', 'aT2', 'aE', 'aD'];
  const S2 = ['bT', 'bT2', 'bH1', 'bH2', 'bV1', 'bV2', 'bC1', 'bC2', 'bB1', 'bB2', 'bD1', 'bD2', 'bE1', 'bE2', 'bN1', 'bN2', 'bN3',
    ...[0, 1, 2, 3, 4].flatMap(i => ['bK' + i, 'bX' + i])];
  const S3 = ['cN', 'cG', 'c6', 'c7', ...[1, 2, 3, 4, 5].flatMap(i => ['c' + i, 'r' + i])];
  const S4 = ['dT', 'dS', 'dA', 'dC', 'dC1', 'dE', 'dW', 'dC2', 'dB', 'dL', 'dX'];
  const S5 = ['eT', 'eS1', 'eS2', 'eS3', 'eX', 'eC0a', 'eC0b', 'eC1', 'eC2', ...[0, 1, 2].flatMap(i => ['eH' + i, 'eG' + i, 'eR' + i])];
  const S6 = ['fT', 'fG', 'fN1', 'fN2', 'fN3', 'fN4'];
  const S7 = ['gT', 'gS', ...[0, 1, 2, 3].flatMap(i => ['gB' + i, 'gM' + i])];
  const hideAll = (s, ids) => ids.forEach(i => s.hide(i));
  // left-aligned code tag: x is the centre, estimated from the text length (mono 13.5px ≈ 8.1px per character)
  const codeAt = (s, id, left, y, t) => s.tag(id, left + (t.length * 8.1 + 20) / 2, y, t, 'code');
  const ACC = [[5001, 'Aarav Sharma', 25000], [5002, 'Diya Patel', 12000], [5003, 'Rohan Iyer', 3000]];

  DBMS.lesson({
    id: 'sql-ddl',
    summary: 'Build tables with CREATE TABLE, choose data types (CHAR vs VARCHAR), change tables with ALTER TABLE, copy a table\'s structure, and remove data with DELETE, TRUNCATE or DROP, including what each one does to rollback, triggers and auto-increment in MySQL and PostgreSQL.',
    minutes: 16,
    askedAs: [
      { q: '"What is the difference between DELETE and TRUNCATE in SQL?"', src: 'TCS NQT interview questions, Q23 (PrepInsta)' },
      { q: '"Explain the difference between Drop, Truncate and Delete."', src: 'TCS Digital interview questions, Q23 (PrepInsta)' },
      { q: '"What is the difference between a char and a varchar?"', src: 'Infosys interview questions, CS section, Q9 (PrepInsta)' },
      { q: '"Write queries to declare the primary key and foreign key for the same table."', src: 'TCS Digital interview questions, Q21 (PrepInsta)' },
      { q: '"What is the purpose of the ALTER command in SQL?"', src: 'GeeksforGeeks SQL interview questions, Q46' },
      { q: '"How can you create an empty table from an existing table?"', src: 'Guru99 SQL interview questions, Q45' },
    ],
    goals: [
      { text: 'Write CREATE TABLE with data types and column-level and table-level constraints', step: 1 },
      { text: 'Choose data types, and explain CHAR vs VARCHAR', step: 2 },
      { text: 'Change a table with ALTER TABLE: add, drop, rename and modify columns', step: 3 },
      { text: 'Copy a table\'s structure, with or without its data', step: 4 },
      { text: 'What DELETE, TRUNCATE and DROP each remove', step: 5 },
      { text: 'DELETE vs TRUNCATE vs DROP in depth, with rollback in MySQL and PostgreSQL', step: 6 },
      { text: 'A 30-second interview answer', step: 7 },
    ],
    build(s) {
      // ---- step 1: anatomy of CREATE TABLE
      s.tag('aT', 400, 36, 'CREATE TABLE builds an empty table: name, columns, types, rules', 'title');
      s.tag('aC', 400, 82, 'CREATE TABLE name ( column type [rules], … , [table rules] );', 'code');
      s.grid('aG', 400, 135, { title: 'BookIssue', cols: ['', 'issue_id', 'roll_no', 'book_code', 'issue_date', 'fine'], w: [110, 105, 100, 105, 110, 120], key: [1], fk: [2], hide: [0, 1],
        rows: [['data type', 'INTEGER', 'INTEGER', 'CHAR(6)', 'DATE', 'DECIMAL(6,2)'], ['column rule', 'PRIMARY KEY', 'NOT NULL', 'NOT NULL', 'NOT NULL', 'DEFAULT 0']] });
      s.tag('aTl', 400, 272, 'Table-level rules come after the columns (needed when a rule uses 2+ columns)', 'note');
      s.tag('aT1', 400, 318, 'FOREIGN KEY (roll_no) REFERENCES Student(roll_no)', 'code');
      s.tag('aT2', 400, 362, 'UNIQUE (roll_no, book_code, issue_date)', 'code');
      s.tag('aE', 400, 430, 'Result: the table exists with 0 rows. INSERT fills it (Lesson 12)', 'good');
      s.tag('aD', 400, 482, 'The DBMS saves this definition in its data dictionary (Lesson 3)', 'plain');
      // ---- step 2: data types, then CHAR(4) vs VARCHAR(4)
      s.tag('bT', 400, 30, 'Every column gets a data type', 'title');
      const types = [['INTEGER', 'roll_no: 101', '#1d4ed8'], ['DECIMAL(3,1)', 'cgpa: 8.7', '#0f766e'], ['VARCHAR(40)', 'name: Aarav Sharma', '#7c3aed'], ['CHAR(6)', 'pin: 411001', '#b45309'], ['DATE', 'issue_date: 2026-12-01', '#334f8a']];
      types.forEach(([t, ex, col], i) => { s.bar('bK' + i, 90 + i * 155, 76, 140, 38, t, col); s.tag('bX' + i, 90 + i * 155, 116, ex, 'plain'); });
      s.tag('bT2', 400, 172, 'CHAR(4) vs VARCHAR(4) in MySQL (1 byte per character)', 'title');
      s.tag('bH1', 220, 212, 'CHAR(4): fixed size, padded with spaces', 'plain');
      s.tag('bH2', 575, 212, 'VARCHAR(4): length byte + the data', 'plain');
      s.tag('bV1', 62, 262, "'ab'", 'code');
      s.tag('bV2', 62, 342, "'abcd'", 'code');
      s.grid('bC1', 200, 246, { cols: ['a', 'b', '·', '·'], w: 40 });
      s.grid('bC2', 200, 326, { cols: ['a', 'b', 'c', 'd'], w: 40 });
      s.tag('bB1', 330, 262, '4 bytes', 'note');
      s.tag('bB2', 330, 342, '4 bytes', 'note');
      s.grid('bD1', 490, 246, { cols: ['2', 'a', 'b'], w: 40 });
      s.grid('bD2', 530, 326, { cols: ['4', 'a', 'b', 'c', 'd'], w: 40 });
      s.tag('bE1', 605, 262, '3 bytes', 'good');
      s.tag('bE2', 685, 342, '5 bytes', 'note');
      s.tag('bN1', 400, 408, 'The first VARCHAR box is the length prefix: 1 byte (2 if values can pass 255 bytes)', 'note');
      s.tag('bN2', 400, 456, 'Fixed-size codes (PIN, IFSC, PAN) → CHAR · names, emails, addresses → VARCHAR', 'good');
      s.tag('bN3', 400, 504, 'Numbers from the MySQL 8.4 manual · SQLite (the Playground) ignores the (n)', 'plain');
      // ---- step 3: ALTER TABLE changes the structure, rows stay
      s.tag('cN', 400, 34, 'BookIssue', 'title');
      s.grid('cG', 400, 60, { cols: ['issue_id', 'roll_no', 'book_code', 'issue_date', 'fine', ''], w: [95, 90, 110, 115, 115, 125],
        rows: [['INTEGER', 'INTEGER', 'CHAR(6)', 'DATE', 'DECIMAL(6,2)', ''], [1, 101, 'DB0042', '2026-12-01', '0', '']] });
      const alters = [['ALTER TABLE BookIssue ADD return_date DATE;', 'new column', 'good'], ['ALTER TABLE BookIssue RENAME COLUMN fine TO late_fee;', 'column renamed', 'good'],
        ['ALTER TABLE BookIssue MODIFY book_code CHAR(8);', 'type changed (MySQL)', 'note'], ['ALTER TABLE BookIssue DROP COLUMN return_date;', 'column removed', 'bad'],
        ['ALTER TABLE BookIssue RENAME TO LibraryIssue;', 'table renamed', 'good']];
      alters.forEach(([t, r, cls], i) => { codeAt(s, 'c' + (i + 1), 36, 205 + i * 48, t); s.tag('r' + (i + 1), 685, 205 + i * 48, r, cls); });
      s.tag('c6', 400, 450, 'The rows stay: ALTER changes only the structure (a new column starts as NULL)', 'plain');
      s.tag('c7', 400, 500, 'Playground (SQLite): only ADD COLUMN, DROP COLUMN, RENAME COLUMN and RENAME TO', 'note');
      // ---- step 4: copy a table
      s.tag('dT', 400, 30, 'Copy a table: structure + data, or structure only', 'title');
      s.grid('dS', 168, 80, { title: 'Student (original)', cols: ['roll_no', 'name', 'cgpa'], w: [75, 130, 60], rh: 30, key: [0],
        rows: [[101, 'Aarav Sharma', 8.7], [102, 'Diya Patel', 9.1], [103, 'Rohan Iyer', 7.4]] });
      s.link('dA', [308, 140], [458, 140]);
      s.grid('dC', 600, 80, { title: 'Student_copy', cols: ['roll_no', 'name', 'cgpa'], w: [75, 130, 60], rh: 30,
        rows: [[101, 'Aarav Sharma', 8.7], [102, 'Diya Patel', 9.1], [103, 'Rohan Iyer', 7.4]] });
      s.tag('dC1', 400, 232, 'CREATE TABLE Student_copy AS SELECT * FROM Student;', 'code');
      s.grid('dE', 600, 292, { title: 'Student_empty (0 rows)', cols: ['roll_no', 'name', 'cgpa'], w: [75, 130, 60], rh: 30 });
      s.tag('dW', 215, 307, 'WHERE 1 = 0 is never true → no row is copied', 'note');
      s.tag('dC2', 400, 360, 'CREATE TABLE Student_empty AS SELECT * FROM Student WHERE 1 = 0;', 'code');
      s.tag('dB', 400, 412, 'Copied: columns and rows. NOT copied: PRIMARY KEY, CHECK, indexes', 'bad');
      s.tag('dL', 400, 460, 'MySQL: CREATE TABLE Student_empty LIKE Student;  (columns + indexes, 0 rows)', 'note');
      s.tag('dX', 400, 508, 'SQL Server: SELECT * INTO Student_empty FROM Student WHERE 1 = 2;', 'plain');
      // ---- step 5: what each command removes
      s.tag('eT', 400, 30, 'Three ways to remove: some rows, all rows, or the whole table', 'title');
      [['DELETE (DML)', '#0f766e'], ['TRUNCATE (DDL)', '#1d4ed8'], ['DROP (DDL)', '#b91c1c']].forEach(([t, c], i) => s.bar('eH' + i, 135 + i * 265, 74, 220, 40, t, c));
      s.tag('eC0a', 135, 120, 'DELETE FROM Acc_copy', 'code');
      s.tag('eC0b', 135, 152, 'WHERE balance < 5000;', 'code');
      s.tag('eC1', 400, 120, 'TRUNCATE TABLE Acc_copy;', 'code');
      s.tag('eC2', 665, 120, 'DROP TABLE Acc_copy;', 'code');
      [0, 1, 2].forEach(i => s.grid('eG' + i, 135 + i * 265, 192, { title: 'Acc_copy', cols: ['acc_no', 'holder', 'balance'], w: [62, 112, 70], rh: 30, rows: ACC, hide: [0, 1, 2] }));
      s.tag('eX', 665, 260, 'table no longer exists', 'bad');
      s.tag('eR0', 135, 345, '1 row gone · table stays', 'good');
      s.tag('eR1', 400, 345, 'all rows gone · structure stays', 'note');
      s.tag('eR2', 665, 345, 'rows + structure gone', 'bad');
      s.tag('eS1', 400, 405, 'TRUNCATE keeps the empty table with its columns, constraints and indexes', 'plain');
      s.tag('eS2', 400, 452, 'DROP also removes the table\'s indexes, triggers and constraints', 'plain');
      s.tag('eS3', 400, 504, 'SQLite (Playground) has no TRUNCATE: DELETE with no WHERE empties the table', 'note');
      // ---- step 6: comparison grid
      s.tag('fT', 400, 26, 'DELETE vs TRUNCATE vs DROP', 'title');
      s.grid('fG', 400, 48, { cols: ['', 'DELETE', 'TRUNCATE', 'DROP TABLE'], w: [200, 190, 190, 170], rh: 31, hide: [0, 1, 2, 3, 4, 5, 6, 7],
        rows: [['Command type', 'DML', 'DDL', 'DDL'], ['Removes', 'chosen rows (WHERE)', 'all rows', 'rows + structure'], ['Table afterwards', 'stays', 'stays, empty', 'gone'],
          ['ROLLBACK in MySQL', 'yes, after BEGIN', 'no: auto-commits', 'no: auto-commits'], ['ROLLBACK in PostgreSQL', 'yes, after BEGIN', 'yes, after BEGIN', 'yes, after BEGIN'],
          ['DELETE triggers', 'fire', 'do not fire', 'dropped with table'], ['Auto-increment', 'keeps counting', 'reset (MySQL)', 'gone'], ['Speed on big tables', 'slow: row by row', 'fast', '—']] });
      s.tag('fN1', 400, 362, 'MySQL and Oracle: TRUNCATE and DROP commit by themselves, so ROLLBACK cannot undo them', 'note');
      s.tag('fN2', 400, 408, 'PostgreSQL: TRUNCATE is "transaction-safe": undone if the transaction does not commit', 'good');
      s.tag('fN3', 400, 454, '"TRUNCATE can never be rolled back" is true in MySQL, false in PostgreSQL', 'bad');
      s.tag('fN4', 400, 502, 'Autocommit on (the default)? Even DELETE is saved at once: start with BEGIN', 'plain');
      // ---- step 7: interview summary
      s.tag('gT', 400, 40, 'One line for each command', 'title');
      const lines7 = [['DELETE', 'DML · chosen rows (WHERE) · undo only inside a transaction', '#0f766e'], ['TRUNCATE', 'DDL · all rows go, the table stays · fast · no WHERE', '#1d4ed8'],
        ['DROP', 'DDL · the whole table goes: data, structure, indexes', '#b91c1c'], ['ALTER', 'DDL · change the structure: add, drop, rename columns', '#7c3aed']];
      lines7.forEach(([b, m, c], i) => { s.bar('gB' + i, 130, 115 + i * 90, 180, 52, b, c); s.tag('gM' + i, 500, 115 + i * 90, m, ''); });
      s.tag('gS', 400, 490, 'Then add: rollback depends on the DBMS (MySQL no, PostgreSQL yes)', 'good');
      // ---- step 8: the DDL life cycle
      s.tag('hT', 400, 36, 'A table\'s life in DDL', 'title');
      [['CREATE', '#0f766e'], ['ALTER', '#7c3aed'], ['TRUNCATE', '#1d4ed8'], ['DROP', '#b91c1c']].forEach(([t, c], i) => s.bar('hB' + i, 115 + i * 190, 120, 150, 50, t, c));
      [0, 1, 2].forEach(i => s.link('hL' + i, [190 + i * 190, 120], [230 + i * 190, 120]));
      ['build the table', 'change its structure', 'empty it, keep it', 'remove it'].forEach((t, i) => s.tag('hM' + i, 115 + i * 190, 178, t, 'plain'));
      s.tag('hX', 230, 262, 'CREATE TABLE t2 AS SELECT … WHERE 1 = 0', 'code');
      s.tag('hXm', 230, 304, 'copy a structure (keys not copied)', 'plain');
      s.bar('hB4', 590, 262, 190, 46, 'DELETE (DML)', '#0f766e');
      s.tag('hDm', 590, 304, 'remove chosen rows', 'plain');
      s.tag('hE', 400, 390, 'Exam rule: TRUNCATE and DROP are DDL, DELETE is DML; rollback depends on the DBMS', 'note');
      s.tag('hN', 400, 450, 'Next: Lesson 9, reading rows with SELECT, WHERE and ORDER BY', 'good');
    },
    steps: [
      { short: 'CREATE TABLE', kind: 'concept', title: 'CREATE TABLE: build the empty table first',
        body: ['Before you can store a single student or book, the table must exist. **DDL**, the Data Definition Language from Lesson 3, builds it, and the command is **CREATE TABLE**.',
          'You give the table a name and list its columns. Each column has a **data type**, and it can have rules called **constraints**, such as PRIMARY KEY or NOT NULL. A rule written next to one column is a **column-level** constraint. A rule written after all the columns is a **table-level** constraint, and you need that form when the rule uses two or more columns.',
          'The result is an empty table with zero rows. INSERT fills it later, in Lesson 12.'],
        blocks: [
          { type: 'code', try: true, lines: ['DROP TABLE IF EXISTS BookIssue;   -- start fresh if you ran this before', 'CREATE TABLE BookIssue (', '  issue_id    INTEGER PRIMARY KEY,           -- column-level rules',
            '  roll_no     INTEGER NOT NULL,', '  book_code   CHAR(6) NOT NULL,', '  issue_date  DATE NOT NULL,', '  fine        DECIMAL(6,2) DEFAULT 0 CHECK (fine >= 0),',
            '  FOREIGN KEY (roll_no) REFERENCES Student(roll_no),   -- table-level rules', '  UNIQUE (roll_no, book_code, issue_date)', ');',
            "INSERT INTO BookIssue (issue_id, roll_no, book_code, issue_date)", "  VALUES (1, 101, 'DB0042', '2026-12-01');", 'SELECT * FROM BookIssue;   -- fine shows 0, the DEFAULT'],
            caption: 'The new table appears in the Playground\'s table list. One book issued to student 101; `fine` was not given, so the DEFAULT 0 was used.' },
          { type: 'compare', left: { title: 'Column-level constraint', items: ['Written inside one column\'s definition', '`issue_id INTEGER PRIMARY KEY`', 'NOT NULL always goes here (SQLite: "may only be attached to a column definition")'] },
            right: { title: 'Table-level constraint', items: ['Written after all the columns', '`FOREIGN KEY (roll_no) REFERENCES Student(roll_no)`', 'Needed for rules on 2+ columns: `UNIQUE (roll_no, book_code, issue_date)`, a composite PRIMARY KEY'] } },
          { type: 'callout', tone: 'interview', text: 'TCS Digital (PrepInsta, Q21) asked: *"Write queries to declare the primary key and foreign key for the same table."* The course\'s Employee table does exactly that: `emp_id INTEGER PRIMARY KEY` and `manager_id INTEGER REFERENCES Employee(emp_id)`, a foreign key that points back to its own table (each employee\'s manager is also an employee).' },
          { type: 'callout', tone: 'tip', text: '`CREATE TABLE IF NOT EXISTS t (…)` does nothing, with no error, when the table already exists (SQLite docs). Give constraints names, such as `CONSTRAINT chk_fine CHECK (fine >= 0)`, so you can drop them later by name. The rules themselves (keys, CHECK, foreign keys) are explained in Lessons 6 and 7.' }],
        async run(s, a) {
          s.show('aT'); s.show('aC');
          await s.wait(600, a);
          s.show('aG');
          await s.wait(500, a); s.show('aG.0'); s.mark('aG.0', 'hl');
          await s.wait(600, a); s.mark('aG.0', null); s.show('aG.1'); s.mark('aG.1', 'hl');
          await s.wait(600, a); s.mark('aG.1', null);
          s.show('aTl'); await s.wait(400, a); s.show('aT1'); await s.wait(300, a); s.show('aT2');
          await s.wait(500, a); s.show('aE'); s.show('aD');
        } },
      { short: 'Data types', kind: 'compare', title: 'Data types, and CHAR vs VARCHAR',
        body: ['A **data type** decides what a column may hold and how it is stored. Whole numbers use INTEGER. Exact decimals, like money or CGPA, use DECIMAL: DECIMAL(5,2) means five digits in all, two of them after the point, so it holds up to 999.99. Dates use DATE, and text uses CHAR or VARCHAR.',
          '**CHAR(n)** is fixed length: every value takes n characters, and shorter values are padded with spaces. **VARCHAR(n)** is variable length: it stores only the characters you give, plus a small length prefix, up to a maximum of n. So CHAR suits codes that always have the same length, like a six-digit PIN code, and VARCHAR suits names and emails.',
          'Oracle\'s variable type is **VARCHAR2**, and its manual says to use VARCHAR2, not VARCHAR. One honest warning: the Playground runs SQLite, which ignores the length in brackets, so it cannot show padding or length errors.'],
        say: 'A data type decides what a column may hold and how it is stored. Whole numbers use integer. Exact decimals, like money or C G P A, use decimal: decimal 5 comma 2 means five digits in all, two of them after the point, so it holds up to 999.99. Dates use date, and text uses char or var char. Char of n is fixed length: every value takes n characters, and shorter values are padded with spaces. Var char of n is variable length: it stores only the characters you give, plus a small length prefix, up to a maximum of n. So char suits codes that always have the same length, like a six-digit pin code, and var char suits names and emails. Oracle\'s variable type is var char 2, and its manual says to use var char 2, not var char. One honest warning: the Playground runs S Q L lite, which ignores the length in brackets, so it cannot show padding or length errors.',
        blocks: [
          { type: 'table', head: ['Type', 'Holds', 'Example'], rows: [
            ['`INTEGER` (`INT`), `SMALLINT`, `BIGINT`', 'Whole numbers', '`roll_no INTEGER` → 101'],
            ['`DECIMAL(p,s)` = `NUMERIC(p,s)`', 'Exact decimals: p digits in all, s after the point', '`cgpa DECIMAL(3,1)` → 8.7 · `DECIMAL(5,2)` → −999.99 to 999.99'],
            ['`REAL`, `DOUBLE PRECISION`', 'Approximate (floating-point) numbers', 'a sensor reading'],
            ['`CHAR(n)`', 'Fixed-length text, padded with spaces', '`pin CHAR(6)` → 411001'],
            ['`VARCHAR(n)`', 'Variable-length text, at most n characters', '`name VARCHAR(40)` → Aarav Sharma'],
            ['`DATE`, `TIME`, `TIMESTAMP`', 'A date · a time of day · a date and time', '`issue_date DATE` → 2026-12-01'],
            ['`BOOLEAN`', 'true / false', '`is_hosteller BOOLEAN`']],
            caption: 'All of these names are in the SQL standard (PostgreSQL 19 docs, ch. 8). MySQL: DECIMAL "store[s] exact numeric data values ... for example with monetary data". Oracle uses `NUMBER(p,s)` and `VARCHAR2(n)`.' },
          { type: 'compare', left: { title: 'CHAR(n): fixed length', items: ['Always takes n characters; short values are padded with spaces', 'MySQL removes the padding again when you read the value', 'MySQL: n from 0 to 255', 'Best for fixed-size codes: PIN, IFSC, PAN, a one-letter grade'] },
            right: { title: 'VARCHAR(n): variable length', items: ['Stores only the characters given, up to n', 'Plus a 1- or 2-byte length prefix (MySQL)', 'MySQL: n from 0 to 65,535 (shared row-size limit)', 'Best for names, emails, addresses'] } },
          { type: 'callout', tone: 'insight', title: '"Is CHAR faster?" It depends on the DBMS', text: 'Many prep sites say CHAR is faster. The PostgreSQL manual says the opposite for PostgreSQL: *"There is no performance difference among these three types ... in fact character(n) is usually the slowest of the three because of its additional storage costs."* Safe answer: CHAR saves the length prefix for truly fixed-size values; VARCHAR saves space when lengths vary.' },
          { type: 'code', try: true, lines: ['DROP TABLE IF EXISTS TypeTest;', 'CREATE TABLE TypeTest (pin CHAR(6), name VARCHAR(5), cgpa DECIMAL(3,1));', "INSERT INTO TypeTest VALUES ('411001', 'Aarav Sharma', 8.7);",
            'SELECT pin, name, length(name) AS name_length, typeof(cgpa) AS cgpa_type', 'FROM TypeTest;   -- SQLite kept all 12 characters!'],
            caption: 'SQLite ignores the (5): lengths in brackets "are ignored by SQLite" (SQLite docs). MySQL in strict mode refuses this INSERT with an error, and PostgreSQL says "value too long for type character varying(5)". Never rely on SQLite to check lengths.' }],
        async run(s, a) {
          hideAll(s, S1);
          s.show('bT');
          for (let i = 0; i < 5; i++) { await s.wait(250, a); s.show('bK' + i); s.show('bX' + i); }
          await s.wait(400, a); s.show('bT2'); s.show('bH1'); s.show('bH2');
          await s.wait(400, a); s.show('bV1'); s.show('bC1'); s.show('bB1'); s.show('bD1'); s.col('bD1', 0, 'hl'); s.show('bE1');
          await s.wait(700, a); s.show('bV2'); s.show('bC2'); s.show('bB2'); s.show('bD2'); s.col('bD2', 0, 'hl'); s.show('bE2');
          await s.wait(600, a); s.show('bN1'); s.show('bN2'); s.show('bN3');
        } },
      { short: 'ALTER TABLE', kind: 'how', title: 'ALTER TABLE: change a table that already has data',
        body: ['Tables change after they are built. The library now wants a return date, or a column needs a better name. You do not drop and rebuild the table. You use **ALTER TABLE**, and the rows already inside stay.',
          'ALTER TABLE can **add** a column, **drop** a column, **rename** a column or the whole table, **change a column\'s type**, and **add or drop a constraint**. A new column gets NULL, or its default value, in the old rows.',
          'Changing a type is where products differ. MySQL writes MODIFY, and PostgreSQL writes ALTER COLUMN with TYPE. SQLite, used by the Playground, allows only adding, dropping and renaming.'],
        blocks: [
          { type: 'table', head: ['Task', 'MySQL 8.4', 'PostgreSQL 19'], rows: [
            ['Add a column', '`ADD return_date DATE`', '`ADD COLUMN return_date DATE`'],
            ['Drop a column', '`DROP COLUMN return_date`', 'same'],
            ['Change a type', '`MODIFY book_code CHAR(8)`', '`ALTER COLUMN book_code TYPE CHAR(8)`'],
            ['Rename a column', '`RENAME COLUMN fine TO late_fee`', 'same'],
            ['Rename the table', '`RENAME TO LibraryIssue`', 'same'],
            ['Add a constraint', '`ADD CONSTRAINT chk_fee CHECK (late_fee >= 0)`', 'same'],
            ['Drop a constraint', '`DROP CONSTRAINT chk_fee`', 'same'],
            ['Set a default', '`ALTER late_fee SET DEFAULT 0`', '`ALTER COLUMN late_fee SET DEFAULT 0`']],
            caption: 'Every line starts with `ALTER TABLE BookIssue` and ends with a semicolon, for example `ALTER TABLE BookIssue ADD return_date DATE;`. From the MySQL 8.4 and PostgreSQL 19 ALTER TABLE pages. MySQL also has `CHANGE old new type` (rename and retype together) and a separate `RENAME TABLE` statement. Careful: MySQL\'s MODIFY replaces the whole column definition, so repeat NOT NULL or DEFAULT if you want to keep them.' },
          { type: 'code', try: true, lines: ['DROP TABLE IF EXISTS Club;', 'DROP TABLE IF EXISTS StudentClub;', 'CREATE TABLE Club (club_id INTEGER PRIMARY KEY, name VARCHAR(30) NOT NULL);', "INSERT INTO Club VALUES (1, 'Coding Club'), (2, 'Music Club');",
            'ALTER TABLE Club ADD COLUMN faculty_id INTEGER;   -- old rows get NULL', 'SELECT * FROM Club;', 'ALTER TABLE Club RENAME COLUMN name TO club_name;', 'ALTER TABLE Club DROP COLUMN faculty_id;',
            'ALTER TABLE Club RENAME TO StudentClub;', 'SELECT * FROM StudentClub;              -- both rows are still there', "SELECT sql FROM sqlite_master WHERE name = 'StudentClub';"],
            caption: 'SQLite supports only RENAME TO, RENAME COLUMN, ADD COLUMN and DROP COLUMN. An added column may not be PRIMARY KEY or UNIQUE, and a NOT NULL column needs a non-NULL default. For other changes SQLite rebuilds: create a new table, copy the rows across, drop the old table, rename the new one (SQLite docs).' },
          { type: 'callout', tone: 'exam', text: 'UGC NET (2020 paper, as given by Testbook): which queries drop the column SALARY from EMPLOYEE? (A) `ALTER TABLE EMPLOYEE DROP SALARY CASCADE;` (B) `ALTER TABLE EMPLOYEE DROP SALARY RESTRICT;` (C) `ALTER EMPLOYEE DROP SALARY;`. Answer: **(A) and (B) only**; (C) has no TABLE keyword. RESTRICT refuses if another object depends on the column; CASCADE drops those objects too. In PostgreSQL, RESTRICT is the default.' },
          { type: 'callout', tone: 'mistake', title: 'ALTER is not UPDATE', text: 'ALTER TABLE changes the **structure** (DDL). UPDATE changes **values in rows** (DML, Lesson 12). "Add a city column" is ALTER TABLE; "change Sneha\'s city to Mumbai" is UPDATE.' }],
        async run(s, a) {
          hideAll(s, S2);
          s.show('cN'); s.show('cG'); s.col('cG', 5, 'dim');
          await s.wait(600, a);
          s.show('c1'); s.cell('cG', -1, 5, 'return_date'); s.cell('cG', 0, 5, 'DATE'); s.cell('cG', 1, 5, 'NULL'); s.col('cG', 5, 'hl'); s.show('r1');
          await s.wait(900, a);
          s.col('cG', 5, null); s.show('c2'); s.cell('cG', -1, 4, 'late_fee'); s.col('cG', 4, 'hl'); s.show('r2');
          await s.wait(900, a);
          s.col('cG', 4, null); s.show('c3'); s.cell('cG', 0, 2, 'CHAR(8)'); s.col('cG', 2, 'hl'); s.show('r3');
          await s.wait(900, a);
          s.col('cG', 2, null); s.show('c4'); s.cell('cG', -1, 5, ''); s.cell('cG', 0, 5, ''); s.cell('cG', 1, 5, ''); s.col('cG', 5, 'dim'); s.show('r4');
          await s.wait(900, a);
          s.show('c5'); s.setText('cN', 'LibraryIssue'); s.show('r5');
          await s.wait(600, a); s.show('c6'); s.show('c7');
        } },
      { short: 'Copy a table', kind: 'example', title: 'Copy a table: with its data, or the structure only',
        body: ['Before a risky change, developers often make a copy. **CREATE TABLE ... AS SELECT** builds a new table from the result of a query: the same column names, and the rows that the query returns.',
          'To copy only the **structure**, add a condition that is never true, such as WHERE 1 = 0. No row passes it, so you get an empty table with the same columns. Interviewers ask this as: create an empty table from an existing table.',
          'One catch: a copy made this way has **no primary key and no constraints** in SQLite, and MySQL creates no indexes for it. In MySQL, **CREATE TABLE ... LIKE** copies the column definitions and the indexes too, but not the foreign keys.'],
        blocks: [
          { type: 'code', try: true, lines: ['DROP TABLE IF EXISTS Student_copy;', 'DROP TABLE IF EXISTS Student_empty;', '-- structure + data', 'CREATE TABLE Student_copy AS SELECT * FROM Student;',
            '-- structure only: the WHERE is never true, so no row is copied', 'CREATE TABLE Student_empty AS SELECT * FROM Student WHERE 1 = 0;',
            'SELECT (SELECT COUNT(*) FROM Student_copy)  AS copy_rows,', '       (SELECT COUNT(*) FROM Student_empty) AS empty_rows;   -- 10 and 0',
            "SELECT sql FROM sqlite_master WHERE name = 'Student_empty';"],
            caption: 'The last line shows the copy\'s definition: `roll_no INT, name TEXT, dept_id INT, city TEXT, cgpa NUM, year INT`. The PRIMARY KEY, the foreign key and both CHECK rules are gone. SQLite docs: "A table created using CREATE TABLE AS has no PRIMARY KEY and no constraints of any kind."' },
          { type: 'table', head: ['DBMS', 'Structure only (0 rows)', 'Structure + data'], rows: [
            ['MySQL', '`CREATE TABLE s2 LIKE Student;` (keeps column definitions and indexes, not foreign keys)', '`CREATE TABLE s2 AS SELECT * FROM Student;` (no indexes created)'],
            ['PostgreSQL, SQLite', '`CREATE TABLE s2 AS SELECT * FROM Student WHERE 1 = 0;`', '`CREATE TABLE s2 AS SELECT * FROM Student;`'],
            ['SQL Server', '`SELECT * INTO s2 FROM Student WHERE 1 = 2;`', '`SELECT * INTO s2 FROM Student;`']],
            caption: 'MySQL 8.4: CREATE TABLE ... LIKE makes "an empty table based on the definition of another table, including any column attributes and indexes", but not "any foreign key definitions"; CREATE TABLE ... SELECT "does not automatically create any indexes for you". The SQL Server line is the answer given on Guru99 (SQL Q45).' },
          { type: 'callout', tone: 'interview', text: 'Asked as *"How can you create an empty table from an existing table?"* (Guru99 SQL Q45), *"How do I create empty tables with the same structure as another table?"* (Edureka SQL Q14) and *"Write a query to create a new table which consists of data and structure copied from the other table"* (GeeksforGeeks SQL query Q40). Mention that keys and constraints are not copied: it shows real understanding.' }],
        async run(s, a) {
          hideAll(s, S3);
          s.show('dT'); s.show('dS');
          await s.wait(600, a);
          s.show('dA'); s.show('dC'); s.mark('dC', 'new'); s.show('dC1');
          await s.wait(800, a);
          s.show('dE'); s.show('dW'); s.show('dC2');
          await s.wait(700, a);
          s.show('dB'); s.show('dL'); s.show('dX');
        } },
      { short: 'Remove data', kind: 'how', title: 'Removing data: DELETE, TRUNCATE or DROP',
        body: ['There are three ways to remove things, and they remove different amounts. **DELETE** removes the rows you choose with WHERE, or every row if you leave WHERE out. It is DML: it works row by row, and the table stays.',
          '**TRUNCATE** removes every row at once, and it takes no WHERE. The empty table stays, with its columns, constraints and indexes. It is DDL: MySQL actually drops and re-creates the table, which is much faster than deleting rows one by one.',
          '**DROP TABLE** removes the table itself: its data, its structure, and its indexes, triggers and constraints. After that the name no longer exists, so any query on it fails.'],
        blocks: [
          { type: 'code', try: true, lines: ['DROP TABLE IF EXISTS Acc_copy;', 'CREATE TABLE Acc_copy AS SELECT * FROM Account;', 'DELETE FROM Acc_copy WHERE balance < 5000;   -- only Rohan\'s row', 'SELECT * FROM Acc_copy;                      -- 2 rows left',
            'DELETE FROM Acc_copy;                        -- no WHERE: every row', 'SELECT COUNT(*) AS rows_left FROM Acc_copy;  -- 0, but the table is still there', 'DROP TABLE Acc_copy;                         -- now the table itself is gone',
            "SELECT COUNT(*) AS tables_named_acc_copy FROM sqlite_master WHERE name = 'Acc_copy';   -- 0"],
            caption: 'We work on a copy of Account, so the real table is safe. SQLite has no TRUNCATE statement: a DELETE with no WHERE (on a table with no triggers) uses its "truncate optimization", which erases the whole table without visiting each row (SQLite docs).' },
          { type: 'code', lines: ['-- MySQL, PostgreSQL, Oracle, SQL Server (not SQLite)', 'TRUNCATE TABLE Acc_copy;              -- every row gone, the table stays', 'DROP TABLE IF EXISTS Acc_copy;        -- no error if it is already gone',
            '-- PostgreSQL extras', 'TRUNCATE Acc_copy RESTART IDENTITY;   -- also restart its id counter', 'TRUNCATE Department CASCADE;          -- also empties tables whose foreign keys point here'],
            caption: 'With IF EXISTS, a missing table gives a note instead of an error (MySQL 8.4 and PostgreSQL 19 DROP TABLE pages). TRUNCATE CASCADE is from the PostgreSQL TRUNCATE page.' },
          { type: 'callout', tone: 'tip', title: 'Which one should you use?', text: 'Some rows → `DELETE ... WHERE`. Empty a big table but keep it → `TRUNCATE` (use DELETE instead if delete triggers must run or other tables point to it with a foreign key). The table is not needed any more → `DROP TABLE`. Before any DELETE, run a SELECT with the same WHERE to see exactly which rows will go.' }],
        async run(s, a) {
          hideAll(s, S4);
          s.show('eT');
          for (let i = 0; i < 3; i++) { s.show('eH' + i); s.show('eG' + i); [0, 1, 2].forEach(r => s.show('eG' + i + '.' + r)); }
          s.show('eC0a'); s.show('eC0b'); s.show('eC1'); s.show('eC2');
          await s.wait(800, a);
          s.mark('eG0.2', 'bad'); await s.wait(600, a); s.hide('eG0.2'); s.show('eR0');
          await s.wait(700, a);
          [0, 1, 2].forEach(r => s.mark('eG1.' + r, 'bad')); await s.wait(600, a); [0, 1, 2].forEach(r => s.hide('eG1.' + r)); s.show('eR1');
          await s.wait(700, a);
          s.mark('eG2', 'bad'); await s.wait(600, a); s.hide('eG2'); s.show('eX'); s.show('eR2');
          await s.wait(600, a); s.show('eS1'); s.show('eS2'); s.show('eS3');
        } },
      { short: 'DELETE vs TRUNCATE vs DROP', kind: 'compare', title: 'DELETE vs TRUNCATE vs DROP, in depth',
        body: ['This is the most asked question of this lesson: eighteen of the twenty interview lists we checked ask it, and so do TCS interview pages. The basics are simple. DELETE is DML and removes chosen rows. TRUNCATE is DDL and empties the table. DROP is DDL and removes the table.',
          'The tricky part is **rollback**. In MySQL and Oracle, TRUNCATE and DROP commit by themselves, so ROLLBACK cannot undo them. PostgreSQL is different: inside a transaction, even TRUNCATE and DROP can be rolled back. And DELETE can be rolled back only inside a transaction. With autocommit on, which is the default, it is saved the moment it runs.',
          'Three more facts: TRUNCATE does not fire delete triggers; in MySQL it resets the auto-increment counter, while DELETE does not; and you cannot TRUNCATE a table that other tables point to with a foreign key.'],
        blocks: [
          { type: 'table', head: ['', 'DELETE', 'TRUNCATE', 'DROP'], rows: [
            ['Group', 'DML', 'DDL', 'DDL'],
            ['Removes', 'Rows that match WHERE (all if no WHERE)', 'All rows; no WHERE', 'The whole table'],
            ['Table after', 'Stays', 'Stays, empty', 'Gone'],
            ['Undo in MySQL', 'In a transaction', 'No: implicit commit', 'No: implicit commit'],
            ['Undo in PostgreSQL', 'In a transaction', 'In a transaction', 'In a transaction'],
            ['Undo in Oracle', 'Until COMMIT', 'No', 'No ¹'],
            ['Undo in SQL Server', 'In a transaction', 'In a transaction', 'Not checked'],
            ['Delete triggers', 'Fire', 'Do not fire ²', 'Dropped'],
            ['Auto-increment', 'Keeps counting', 'Reset ³', 'Gone'],
            ['Speed, big table', 'Slow: row by row', 'Fast', '—'],
            ['Foreign keys point here', 'Allowed; rows checked', 'Refused ⁴', 'Refused ⁴']],
            caption: '¹ Oracle can bring a dropped table back from its recycle bin with FLASHBACK TABLE, unless PURGE was used. ² PostgreSQL fires ON TRUNCATE triggers instead. ³ MySQL and SQL Server reset the counter; PostgreSQL keeps it unless you add RESTART IDENTITY; after DELETE, MySQL does not reuse a deleted maximum value. ⁴ TRUNCATE is refused in MySQL (InnoDB), Oracle and SQL Server, and PostgreSQL needs CASCADE. DROP: MySQL only with foreign_key_checks off; PostgreSQL CASCADE removes the other table\'s foreign key; Oracle uses CASCADE CONSTRAINTS. Also: MySQL TRUNCATE reports "0 rows affected", meaning "no information". Sources: MySQL 8.4 manual (TRUNCATE TABLE, DELETE, DROP TABLE, implicit commit, CREATE TRIGGER, foreign keys); PostgreSQL 19 docs (TRUNCATE, DROP TABLE) and wiki (transactional DDL); Oracle Database 23 SQL reference; Microsoft SQL Server docs (TRUNCATE TABLE).' },
          { type: 'code', try: true, lines: ['DROP TABLE IF EXISTS Acc_copy;', 'CREATE TABLE Acc_copy AS SELECT * FROM Account;', 'BEGIN;', 'DELETE FROM Acc_copy;                                  -- every row',
            'SELECT COUNT(*) AS inside_transaction FROM Acc_copy;   -- 0', 'ROLLBACK;', 'SELECT COUNT(*) AS after_rollback FROM Acc_copy;       -- 3: the DELETE is undone',
            'BEGIN;', 'DROP TABLE Acc_copy;', 'ROLLBACK;', 'SELECT COUNT(*) AS after_drop_rollback FROM Acc_copy;  -- 3: even the DROP is undone', 'DROP TABLE Acc_copy;'],
            caption: 'SQLite behaves like PostgreSQL here: inside BEGIN, even DROP TABLE is undone by ROLLBACK (we ran this on the sample database). MySQL would commit the DROP at once.' },
          { type: 'code', lines: ['-- MySQL 8.4', 'START TRANSACTION;', 'TRUNCATE TABLE Acc_copy;   -- an implicit COMMIT happens here', 'ROLLBACK;                  -- nothing left to undo: the rows are gone', '',
            '-- PostgreSQL 19', 'BEGIN;', 'TRUNCATE Acc_copy;', 'ROLLBACK;                  -- the rows are back'],
            caption: 'MySQL: "Truncate operations cause an implicit commit, and so cannot be rolled back." PostgreSQL: "the truncation will be safely rolled back if the surrounding transaction does not commit."' },
          { type: 'code', try: true, lines: ['DROP TABLE Department;   -- fails: Instructor and Course rows still point at it'],
            caption: 'Expected: "FOREIGN KEY constraint failed", and Department stays. With foreign keys on, SQLite first runs a hidden DELETE on the table; a foreign-key violation makes the DROP fail (SQLite docs).' },
          { type: 'callout', tone: 'mistake', title: 'Spot the wrong answer', text: 'Five lists state that TRUNCATE "cannot be rolled back" as if it were true everywhere (GeeksforGeeks DBMS Q19, Tpoint Tech DBMS Q46, Guru99 SQL Q24, Edureka SQL Q49, GUVI Q16): true for MySQL and Oracle, false for PostgreSQL and SQL Server. PrepInsta\'s TCS Digital answer (Q23) has it backwards: TRUNCATE "It\'s possible to revert", DELETE "There is no way back". Tpoint Tech says TRUNCATE "doesn\'t maintain a log"; SQL Server\'s manual says it logs the page deallocations, which is far less than DELETE\'s one entry per row, but not nothing. DataCamp (SQL Q73) gets it right: DELETE "is reversible only if wrapped in a transaction".' }],
        async run(s, a) {
          hideAll(s, S5);
          s.show('fT'); s.show('fG');
          for (let r = 0; r < 8; r++) { await s.wait(300, a); s.show('fG.' + r); }
          s.mark('fG.3', 'hl'); s.mark('fG.4', 'hl');
          await s.wait(500, a); s.show('fN1'); s.show('fN2');
          await s.wait(500, a); s.show('fN3'); s.show('fN4');
        } },
      { short: 'Interview answer', kind: 'interview', title: 'How to answer "DELETE vs TRUNCATE vs DROP"',
        body: ['Give one line for each command, then two or three differences, then one honest line on rollback. That order shows the basics first and the real-world detail last.'],
        blocks: [
          { type: 'say', title: 'Definition', text: 'DDL commands define the structure: CREATE TABLE builds a table, ALTER TABLE changes it, TRUNCATE empties it and DROP TABLE removes it. DELETE is a DML command that removes rows.' },
          { type: 'say', title: '30-second answer', text: 'DELETE is a DML command. It removes the rows that match a WHERE condition, or all rows without one, row by row, so it fires delete triggers and can be rolled back inside a transaction. TRUNCATE is DDL. It removes all rows at once but keeps the empty table, so it is much faster, takes no WHERE clause, does not fire delete triggers, and in MySQL resets the auto-increment counter. DROP is DDL that removes the whole table, its structure and its data. One caution: whether TRUNCATE and DROP can be rolled back depends on the database. MySQL and Oracle commit them automatically, while PostgreSQL can roll them back inside a transaction.' },
          { type: 'qa', items: [
            { q: 'What is the difference between DELETE and TRUNCATE?', a: 'DELETE (DML) removes chosen rows with WHERE, row by row, fires delete triggers, and can be rolled back inside a transaction. TRUNCATE (DDL) removes all rows at once, keeps the table, takes no WHERE, is faster, and fires no delete triggers. In MySQL TRUNCATE commits implicitly and resets AUTO_INCREMENT.' },
            { q: 'What is the difference between TRUNCATE and DROP?', a: 'TRUNCATE empties the table but keeps its structure (columns, constraints, indexes), so you can insert again at once. DROP removes the table itself; queries on it then fail.' },
            { q: 'Can TRUNCATE be rolled back?', a: 'It depends on the DBMS. MySQL and Oracle: no (implicit commit). PostgreSQL and SQL Server: yes, inside a transaction that has not committed.' },
            { q: 'What is the difference between CHAR and VARCHAR?', a: 'CHAR(n) is fixed length: values are padded with spaces to n. VARCHAR(n) is variable length: it stores only the actual characters plus a 1- or 2-byte length prefix. CHAR suits fixed-size codes; VARCHAR suits names and emails. Oracle uses VARCHAR2.' },
            { q: 'How do you add, rename or drop a column?', a: '`ALTER TABLE t ADD col type;` · `ALTER TABLE t RENAME COLUMN old TO new;` · `ALTER TABLE t DROP COLUMN col;`. The existing rows stay; a new column starts as NULL or its default.' },
            { q: 'How do you create an empty table with the same structure as another?', a: '`CREATE TABLE t2 AS SELECT * FROM t1 WHERE 1 = 0;` (or `CREATE TABLE t2 LIKE t1;` in MySQL, which also copies indexes). Keys and constraints are not copied by the AS SELECT form.' },
          ] }],
        async run(s, a) {
          hideAll(s, S6);
          s.show('gT');
          for (let i = 0; i < 4; i++) { await s.wait(350, a); s.show('gB' + i); s.show('gM' + i); }
          await s.wait(400, a); s.show('gS');
        } },
      { short: 'Exam + recap', kind: 'recap', title: 'Exam corner and recap',
        body: ['Bank and government exams test the same facts, often with a twist in the wording. Read the exam questions below, then the five takeaways. Next, in Lesson 9, you start reading data with SELECT, WHERE and ORDER BY.'],
        blocks: [
          { type: 'callout', tone: 'exam', title: 'IBPS SO IT Officer (memory-based papers, Adda247)', text: '**Mains 2024, Q58:** which statement about DROP and TRUNCATE is **incorrect**? (a) DROP removes both the table structure and table data (b) TRUNCATE removes all rows while preserving the table structure (c) TRUNCATE is generally faster than DELETE (d) *TRUNCATE can always be reversed using ROLLBACK regardless of the DBMS implementation* (e) DROP removes associated indexes and constraints. **Answer: (d).** · **Mains 2023, Q45:** which command is generally rollback-able before COMMIT? SELECT, COMMIT, **DELETE**, CREATE, ALTER. **Answer: DELETE.**' },
          { type: 'callout', tone: 'exam', title: 'ISRO and UGC NET', text: '**ISRO 2020, Q48:** DELETE vs TRUNCATE: after TRUNCATE, COMMIT and ROLLBACK cannot retrieve the lost data, while DELETE allows it (GATE Overflow accepts options A and C, which say the same thing). · **UGC NET June 2015, Q18:** DROP TABLE cannot drop a table referenced by a **foreign key** constraint. · **UGC NET December 2018 (Testbook):** VARCHAR(20) holding \'xyz\' and CHAR(20) holding \'lmnop\' take **3 and 20** characters. · **UGC NET December 2023, Q13:** "CREATE TABLE T" is an example of **DDL**.' },
          { type: 'checklist', items: ['**CREATE TABLE** = name + columns + data types + constraints (column-level, or table-level when a rule uses 2+ columns)',
            '**CHAR(n)** is fixed and padded; **VARCHAR(n)** stores only the data plus a length prefix (Oracle: VARCHAR2)',
            '**ALTER TABLE** adds, drops, renames and retypes columns and adds or drops constraints; the rows stay',
            '**DELETE** (DML) removes chosen rows; **TRUNCATE** (DDL) empties the table; **DROP** (DDL) removes the table',
            'Rollback depends on the DBMS: MySQL and Oracle commit TRUNCATE and DROP at once, PostgreSQL can roll them back, and DELETE is undoable only inside a transaction'] }],
        async run(s, a) {
          hideAll(s, S7);
          s.show('hT');
          for (let i = 0; i < 4; i++) { await s.wait(350, a); s.show('hB' + i); s.show('hM' + i); if (i > 0) s.show('hL' + (i - 1)); }
          await s.wait(400, a); s.show('hX'); s.show('hXm'); s.show('hB4'); s.show('hDm');
          await s.wait(400, a); s.show('hE'); s.show('hN');
        } },
    ],
  });
})();
