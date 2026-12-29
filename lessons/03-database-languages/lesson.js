/* Lesson 3: Database Languages: DDL, DML, DCL, TCL.
 * Sources for facts (all opened Dec 2026):
 * - Silberschatz, Korth & Sudarshan, Database System Concepts 7e, official slides (db-book.com): ch. 1, slides 1.17–1.19
 *   (DDL defines the schema; DDL output goes to the data dictionary = metadata; DML "also known as query language";
 *   procedural vs declarative (non-procedural) DML; "the portion of a DML that involves information retrieval is called a
 *   query language"; SQL is nonprocedural), slide 1.26 (DDL interpreter, DML compiler); ch. 3, slides 3.3–3.4 (SQL parts:
 *   DDL, DML, integrity, view definition, transaction control, embedded SQL, authorization).
 * - MySQL 8.4 Reference Manual: 15.3.3 Statements That Cause an Implicit Commit (DDL incl. CREATE/ALTER/DROP/RENAME/TRUNCATE
 *   TABLE; GRANT and REVOKE also commit); 15.3.2 Statements That Cannot Be Rolled Back; 15.3.1 START TRANSACTION, COMMIT,
 *   ROLLBACK (autocommit on by default, "You cannot use ROLLBACK to undo the effect"); 15.3.4 SAVEPOINT; 15.1.37 TRUNCATE
 *   TABLE ("classified as a DDL statement rather than a DML statement", "cannot be rolled back"); ch. 15 contents
 *   (SELECT is under "Data Manipulation Statements"; GRANT/REVOKE under "Account Management Statements").
 * - PostgreSQL 19 docs: TRUNCATE ("transaction-safe ... safely rolled back if the surrounding transaction does not commit"),
 *   BEGIN (autocommit by default); PostgreSQL wiki "Transactional DDL in PostgreSQL: A Competitive Analysis" (CREATE TABLE
 *   rolled back; only add/drop of a database or tablespace cannot be).
 * - Oracle Database 23 SQL Language Reference, "Types of SQL Statements": DDL list includes GRANT, REVOKE, TRUNCATE, RENAME;
 *   "implicitly commits the current transaction before and after every DDL statement"; DML list includes SELECT, which is
 *   "a limited form of DML"; DML statements "do not implicitly commit"; transaction control: COMMIT, ROLLBACK, SAVEPOINT,
 *   SET TRANSACTION, SET CONSTRAINT.
 * - SQL Server docs, TRUNCATE TABLE: "A TRUNCATE TABLE operation can be rolled back within a transaction."
 * - SQLite docs: schema table (sqlite_master keeps the CREATE text, updated by ALTER TABLE); DELETE (no TRUNCATE command).
 * Interview wordings and exam questions: see questions.js (each with its source). All "Try it" SQL was run on the sample DB.
 */
(() => {
  const S1 = ['aT', 'aB0', 'aB1', 'aB2', 'aB3', 'aC0', 'aC1', 'aC2', 'aC3', 'aJ0', 'aJ1', 'aJ2', 'aJ3', 'aDb', 'aN'];
  const S2 = ['bT', 'bK0', 'bK1', 'bK2', 'bK3', 'bK4', 'bE0', 'bE1', 'bE2', 'bE3', 'bE4', 'bD', 'bP'];
  const S3 = ['cT', 'cS', 'cI', 'cU', 'cR', 'cD', 'cQ', 'cQ2', 'cP1', 'cP2', 'cP3'];
  const S4 = ['dA', 'dB', 'dU1', 'dL', 'dG', 'dU2', 'dR', 'dN1', 'dH', 'dS', 'dN2', ...[0, 1, 2, 3, 4, 5].flatMap(i => ['dK' + i, 'dV' + i])];
  const S5 = ['eT', 'eN', 'eX2', ...[0, 1, 2, 3].flatMap(r => ['eH' + r, 'eL' + r, 'eI' + r + '0', 'eI' + r + '1', 'eI' + r + '2', 'eI' + r + '3'])];
  const S6 = ['fHa', 'fHb', 'fP', 'fP2', ...[0, 1, 2, 3, 4].flatMap(i => ['fL' + i, 'fR' + i])];
  const S7 = ['gT', 'gS', ...[0, 1, 2, 3].flatMap(i => ['gB' + i, 'gM' + i])];
  const hideAll = (s, ids) => ids.forEach(i => s.hide(i));
  const COL = ['#1d4ed8', '#0f766e', '#b45309', '#7c3aed'];
  // step 8 drill: [command, group (0 DDL, 1 DML, 2 DCL, 3 TCL)]
  const DRILL = [['TRUNCATE', 0], ['SELECT', 1], ['GRANT', 2], ['SAVEPOINT', 3], ['ALTER', 0], ['UPDATE', 1], ['REVOKE', 2], ['COMMIT', 3], ['RENAME', 0], ['INSERT', 1], ['ROLLBACK', 3]];
  const START = [[130, 95], [310, 95], [490, 95], [670, 95], [130, 140], [310, 140], [490, 140], [670, 140], [220, 185], [400, 185], [580, 185]];

  DBMS.lesson({
    id: 'database-languages',
    summary: 'The four groups of SQL commands (DDL, DML, DCL, TCL), the commands in each, DDL vs DML, and which commands can still be undone with ROLLBACK in MySQL and PostgreSQL.',
    minutes: 14,
    askedAs: [
      { q: '"What are DDL and DML commands in SQL?"', src: 'Infosys interview questions, CS section, Q1 (PrepInsta)' },
      { q: '"What are DDL, and DML commands?"', src: 'Wipro NTH technical interview questions, Q12 (PrepInsta)' },
      { q: '"What is the difference between DDL and DML commands in DBMS?"', src: 'Cognizant GenC technical interview questions, Q12 (PrepInsta)' },
      { q: '"How many types of database languages are?"', src: 'Tpoint Tech DBMS Q10; PrepInsta DBMS list Q46' },
      { q: '"What are the main types of SQL commands?"', src: 'GeeksforGeeks SQL interview questions, Q27' },
    ],
    goals: [
      { text: 'The four groups of SQL commands and why there are groups at all', step: 1 },
      { text: 'DDL: CREATE, ALTER, DROP, TRUNCATE, RENAME', step: 2 },
      { text: 'DML: SELECT, INSERT, UPDATE, DELETE, and what DQL means', step: 3 },
      { text: 'DCL (GRANT, REVOKE) and TCL (COMMIT, ROLLBACK, SAVEPOINT)', step: 4 },
      { text: 'Which commands can be rolled back, in MySQL and in PostgreSQL', step: 5 },
      { text: 'DDL vs DML, the most asked difference', step: 6 },
      { text: 'A 30-second interview answer', step: 7 },
    ],
    build(s) {
      // ---- step 1: four groups around the database
      s.tag('aT', 400, 38, 'SQL is one language with four kinds of command', 'title');
      const names = ['DDL · Data Definition Language', 'DML · Data Manipulation Language', 'DCL · Data Control Language', 'TCL · Transaction Control Language'];
      const cmds = ['CREATE · ALTER · DROP · TRUNCATE · RENAME', 'SELECT · INSERT · UPDATE · DELETE', 'GRANT · REVOKE', 'COMMIT · ROLLBACK · SAVEPOINT'];
      const jobs = ['builds and changes the structure', 'reads and changes the rows', 'decides who may do what', 'saves or undoes a group of changes'];
      [[200, 105], [600, 105], [200, 375], [600, 375]].forEach(([x, y], i) => {
        s.bar('aB' + i, x, y, 310, 46, names[i], COL[i]);
        s.tag('aC' + i, x, y + 53, cmds[i], 'code');
        s.tag('aJ' + i, x, y + 95, jobs[i], 'plain');
      });
      s.node('aDb', 400, 275, '🗄️', 'College database', { w: 92, h: 70 });
      s.tag('aN', 400, 528, 'Lesson 2: DDL changes the schema, DML changes the instance (data)', 'note');
      // ---- step 2: DDL commands
      s.tag('bT', 400, 38, 'DDL: commands that define the structure (the schema)', 'title');
      const ddl = [['CREATE', 'makes a new table, view, index or database', ''], ['ALTER', 'changes a table: add, drop or change a column', ''],
        ['RENAME', 'gives a table a new name', ''], ['TRUNCATE', 'removes ALL rows but keeps the empty table', 'note'], ['DROP', 'removes the whole table: structure and data', 'bad']];
      ddl.forEach(([k, t, cls], i) => {
        const y = 100 + i * 70;
        s.bar('bK' + i, 140, y, 170, 44, k, COL[0]);
        s.tag('bE' + i, 262 + (t.length * 7.3 + 20) / 2, y, t, cls);
      });
      s.tag('bD', 400, 455, 'The DBMS records every definition in its data dictionary (metadata: data about data)', 'plain');
      s.tag('bP', 400, 505, 'DELETE vs TRUNCATE vs DROP in full: Lesson 8', 'note');
      // ---- step 3: DML on the Student table
      s.tag('cT', 400, 38, 'DML: commands that work on the rows (the data)', 'title');
      s.grid('cS', 400, 92, { title: 'Student', cols: ['roll_no', 'name', 'city', 'cgpa'], w: [80, 150, 110, 70], key: [0],
        rows: [[101, 'Aarav Sharma', 'Pune', 8.7], [102, 'Diya Patel', 'Ahmedabad', 9.1], [103, 'Rohan Iyer', 'Chennai', 7.4], [104, 'Sneha Kulkarni', 'Pune', 6.9], [111, 'Tanvi Desai', 'Nashik', 8.3]], hide: [4] });
      s.tag('cU', 700, 236, 'UPDATE: 6.9 → 7.2', 'code');
      s.tag('cI', 700, 268, 'INSERT: new row', 'note');
      s.tag('cD', 700, 268, 'DELETE: row gone', 'bad');
      s.tag('cR', 105, 252, 'SELECT: reads only', 'good');
      s.tag('cQ', 400, 335, 'SELECT alone is called DQL (Data Query Language) in some books', 'note');
      s.tag('cQ2', 400, 372, 'The textbook and the MySQL and Oracle manuals keep SELECT inside DML', 'plain');
      s.tag('cP1', 215, 440, 'Procedural: you say WHAT and HOW', '');
      s.tag('cP2', 585, 440, 'Declarative (SQL): you say only WHAT', 'good');
      s.tag('cP3', 400, 495, 'SELECT name FROM Student WHERE cgpa > 9;', 'code');
      // ---- step 4: DCL (left) and TCL (right)
      s.area('dA', 200, 290, 350, 450, 'DCL: who may do what', '');
      s.area('dB', 600, 290, 350, 450, 'TCL: save or undo a group of changes', '');
      s.node('dU1', 200, 140, '🧑‍💼', 'Owner (admin)');
      s.link('dL', [200, 205], [200, 305]);
      s.tag('dG', 200, 255, 'GRANT SELECT ON Account TO clerk', 'code');
      s.node('dU2', 200, 345, '👩‍💼', 'Fees clerk: may read Account');
      s.tag('dR', 200, 445, 'REVOKE SELECT ON Account FROM clerk', 'code');
      s.tag('dN1', 200, 490, 'More in Lesson 20', 'plain');
      s.tag('dH', 600, 108, "Aarav's balance after each step", 'plain');
      const tcl = [['BEGIN', '25000', ''], ['UPDATE balance + 500', '25500', ''], ['SAVEPOINT s1', '25500', ''],
        ['UPDATE balance − 9000', '16500', 'bad'], ['ROLLBACK TO s1', '25500', 'good'], ['COMMIT', '25500 saved', 'good']];
      tcl.forEach(([k, v, cls], i) => { s.tag('dK' + i, 540, 140 + i * 45, k, 'code'); s.tag('dV' + i, 705, 140 + i * 45, v, cls); });
      s.tag('dS', 600, 425, 'ROLLBACK TO s1 undid only the − 9000', 'note');
      s.tag('dN2', 600, 490, 'More in Lesson 37', 'plain');
      // ---- step 5: can it still be undone?
      s.tag('eT', 400, 32, 'Can the change still be undone with ROLLBACK?', 'title');
      const rows5 = [
        ['Autocommit on: the default in MySQL and PostgreSQL', [['DELETE one row', 'code'], ['committed at once', ''], ['ROLLBACK', 'code'], ['too late: row gone', 'bad']]],
        ['Inside a transaction: BEGIN first, then ROLLBACK', [['BEGIN', 'code'], ['DELETE one row', 'code'], ['ROLLBACK', 'code'], ['the row is back', 'good']]],
        ['DDL in MySQL and Oracle: a COMMIT happens by itself', [['BEGIN', 'code'], ['UPDATE one row', 'code'], ['CREATE TABLE t', 'code'], ['ROLLBACK: too late', 'bad']]],
        ['DDL in PostgreSQL: it stays inside the transaction', [['BEGIN', 'code'], ['CREATE TABLE t', 'code'], ['ROLLBACK', 'code'], ['table t is gone', 'good']]],
      ];
      const xs5 = [105, 295, 485, 680];
      rows5.forEach(([h, items], r) => {
        const y0 = 72 + r * 122;
        s.tag('eH' + r, 400, y0, h, 'plain');
        s.link('eL' + r, [105, y0 + 40], [680, y0 + 40]);
        items.forEach(([t, cls], k) => s.tag('eI' + r + k, xs5[k], y0 + 40, t, cls));
      });
      s.tag('eX2', 485, 72 + 2 * 122 + 75, 'implicit COMMIT', 'note');
      s.tag('eN', 400, 530, 'Exam rule: DML can be undone; DDL commits itself (MySQL, Oracle)', 'note');
      // ---- step 6: DDL vs DML
      s.tag('fHa', 215, 55, 'DDL', 'title'); s.tag('fHb', 585, 55, 'DML', 'title');
      const rows6 = [['Defines the structure (schema)', 'Works on the data (rows)', ''], ['CREATE · ALTER · DROP · TRUNCATE · RENAME', 'SELECT · INSERT · UPDATE · DELETE', 'code'],
        ['Acts on a whole table or object', 'Acts on the rows you pick (WHERE)', ''], ['Commits itself in MySQL and Oracle', 'Can be rolled back before COMMIT', ''],
        ['Writes to the data dictionary', 'Changes the stored values', '']];
      rows6.forEach(([l, r, cls], i) => { s.tag('fL' + i, 215, 115 + i * 70, l, cls); s.tag('fR' + i, 585, 115 + i * 70, r, cls); });
      s.tag('fP', 400, 465, 'Preview: DELETE is DML · TRUNCATE and DROP are DDL', 'note');
      s.tag('fP2', 400, 510, 'The full DELETE vs TRUNCATE vs DROP comparison is in Lesson 8', 'plain');
      // ---- step 7: interview summary
      s.tag('gT', 400, 40, 'The four groups in one breath', 'title');
      const lines7 = ['defines structure: CREATE, ALTER, DROP, TRUNCATE', 'works on rows: SELECT, INSERT, UPDATE, DELETE', 'controls access: GRANT, REVOKE', 'controls transactions: COMMIT, ROLLBACK, SAVEPOINT'];
      ['DDL', 'DML', 'DCL', 'TCL'].forEach((g, i) => { s.bar('gB' + i, 150, 110 + i * 90, 200, 52, g, COL[i]); s.tag('gM' + i, 520, 110 + i * 90, lines7[i], ''); });
      s.tag('gS', 400, 480, 'Answer: 4 groups → 2 commands each → DDL vs DML → rollback', 'good');
      // ---- step 8: drill
      s.tag('hT', 400, 38, 'Drill: drop each command into its group', 'title');
      ['DDL', 'DML', 'DCL', 'TCL'].forEach((g, i) => s.bar('hB' + i, 115 + i * 190, 485, 160, 46, g, COL[i]));
      DRILL.forEach(([c], i) => s.tag('hC' + i, START[i][0], START[i][1], c, 'code'));
      s.tag('hK', 400, 150, 'TRUNCATE → DDL · SELECT → DML (or DQL) · GRANT → DCL', 'good');
      s.tag('hK2', 400, 200, "Oracle's manual lists GRANT and REVOKE under DDL; most interview lists say DCL", 'plain');
    },
    steps: [
      { short: 'Four jobs', kind: 'why', title: 'One language, four jobs',
        body: ['A database needs four kinds of work. Someone must **build** the tables, someone must **put in and read** the data, someone must decide **who is allowed** to do what, and every change must be **saved or undone** safely.',
          'SQL does all four jobs, so its commands are grouped by job. **DDL** defines the structure, **DML** works on the data, **DCL** controls access, and **TCL** controls transactions. In Lesson 2 you met the schema and the instance: DDL changes the schema, and DML changes the instance.'],
        blocks: [{ type: 'table', head: ['Group', 'Its job', 'Commands'], rows: [
          ['**DDL**: Data Definition Language', 'Define and change the structure', 'CREATE, ALTER, DROP, TRUNCATE, RENAME'],
          ['**DML**: Data Manipulation Language', 'Read and change the rows', 'SELECT, INSERT, UPDATE, DELETE'],
          ['**DCL**: Data Control Language', 'Give and take back permissions', 'GRANT, REVOKE'],
          ['**TCL**: Transaction Control Language', 'Save or undo a group of changes', 'COMMIT, ROLLBACK, SAVEPOINT']],
          caption: 'This four-group answer is the one most interview lists give (Tpoint Tech DBMS Q10, PrepInsta Q46, GeeksforGeeks SQL Q27). Some lists add a fifth group, DQL, just for SELECT (step 3).' },
          { type: 'callout', tone: 'note', title: 'What the textbook says', text: 'Silberschatz, Korth and Sudarshan introduce two database languages first: a **data-definition language** and a **data-manipulation language**. Their SQL chapter then lists further parts of SQL, including **transaction control** and **authorization** (permissions). TCL and DCL are the interview names for those parts.' }],
        async run(s, a) {
          s.show('aT'); s.show('aDb');
          for (let i = 0; i < 4; i++) { await s.wait(500, a); s.show('aB' + i); s.show('aC' + i); s.show('aJ' + i); }
          await s.wait(400, a); s.show('aN');
        } },
      { short: 'DDL', kind: 'concept', title: 'DDL: build and change the structure',
        body: ['**DDL**, the Data Definition Language, defines the **schema**: which tables exist, their columns, their data types, and their rules such as primary keys.',
          '**CREATE** makes a new table, **ALTER** changes it, for example by adding a column, and **RENAME** gives it a new name. **TRUNCATE** removes every row but keeps the empty table, and **DROP** removes the table completely. The DBMS records these definitions in its **data dictionary**, which holds metadata, that is, data about data.'],
        blocks: [{ type: 'code', try: true, lines: ['CREATE TABLE Hostel (', '  room_no  VARCHAR(6) PRIMARY KEY,', '  roll_no  INTEGER REFERENCES Student(roll_no),', '  block    CHAR(1)', ');',
          '-- change the structure, then rename the table', 'ALTER TABLE Hostel ADD COLUMN fee INTEGER;', 'ALTER TABLE Hostel RENAME TO Hostel_Room;',
          '-- the definition, as stored in the data dictionary', "SELECT sql FROM sqlite_master WHERE name = 'Hostel_Room';",
          '-- TRUNCATE TABLE Hostel_Room;  (not in SQLite)', '-- the table is gone:', 'DROP TABLE Hostel_Room;'],
          caption: '`sqlite_master` is SQLite\'s data dictionary: it keeps the CREATE text, updated by every ALTER. TRUNCATE works in MySQL, PostgreSQL and Oracle; SQLite has no TRUNCATE command. MySQL also has a separate `RENAME TABLE` statement.' },
          { type: 'callout', tone: 'exam', text: 'UGC NET (December 2023, Paper 2, Q13) asked: *"CREATE TABLE T" in SQL is an example of:* Normalization, DML, DDL or Primary key. The answer is **DDL**.' }],
        async run(s, a) {
          hideAll(s, S1);
          s.show('bT');
          for (let i = 0; i < 5; i++) { await s.wait(450, a); s.show('bK' + i); s.show('bE' + i); }
          await s.wait(400, a); s.show('bD'); s.show('bP');
        } },
      { short: 'DML and DQL', kind: 'concept', title: 'DML: put in, change, remove and read the rows',
        body: ['**DML**, the Data Manipulation Language, works on the **data inside** the tables. **INSERT** adds rows, **UPDATE** changes values, **DELETE** removes rows, and **SELECT** reads rows without changing them.',
          'The textbook and the MySQL and Oracle manuals keep SELECT inside DML. Some lists put it alone in a fifth group called **DQL**, the Data Query Language. You will see both in interviews, so mention both.',
          'There are two styles of DML. A **procedural** DML makes you say what data you want and how to get it. A **declarative**, or non-procedural, DML asks only what you want. SQL is declarative.'],
        blocks: [{ type: 'code', try: true, lines: ["INSERT INTO Student VALUES (111, 'Tanvi Desai', 10, 'Nashik', 8.3, 1);", 'UPDATE Student SET cgpa = 7.2 WHERE roll_no = 104;',
          'SELECT roll_no, name, cgpa FROM Student WHERE roll_no IN (104, 111);', 'DELETE FROM Student WHERE roll_no = 111;', '-- back to 10 rows:', 'SELECT COUNT(*) AS students FROM Student;'],
          caption: 'Four DML commands on the sample Student table. The first SELECT shows 104 with CGPA 7.2 and the new student 111.' },
          { type: 'callout', tone: 'exam', text: 'UGC NET (6 January 2025, Shift 1) asked which commands can **modify** data in a table: INSERT, DELETE, UPDATE, SELECT. Answer: **INSERT, DELETE and UPDATE only**. SELECT only reads.' },
          { type: 'callout', tone: 'note', title: 'Inside the DBMS (awareness)', text: 'The **DDL interpreter** records DDL definitions in the data dictionary. The **DML compiler** turns a DML statement into a low-level evaluation plan and picks the cheapest plan (query optimization). Source: Silberschatz, ch. 1.' }],
        async run(s, a) {
          hideAll(s, S2);
          s.show('cT'); s.show('cS');
          await s.wait(600, a);
          s.show('cS.4'); s.mark('cS.4', 'new'); s.show('cI');
          await s.wait(700, a);
          s.cell('cS', 3, 3, 7.2); s.mark('cS.3', 'hl'); s.show('cU');
          await s.wait(700, a);
          s.mark('cS.3', 'good'); s.mark('cS.4', 'good'); s.show('cR');
          await s.wait(700, a);
          s.mark('cS.4', 'bad'); s.hide('cI'); s.show('cD');
          await s.wait(600, a);
          s.show('cQ'); s.show('cQ2');
          await s.wait(600, a);
          s.show('cP1'); s.show('cP2'); s.show('cP3');
        } },
      { short: 'DCL and TCL', kind: 'concept', title: 'DCL and TCL: permissions, and saving or undoing changes',
        body: ['**DCL**, the Data Control Language, decides who may do what. **GRANT** gives a user a permission, such as reading the Account table, and **REVOKE** takes it back. Lesson 20 covers permissions in detail.',
          '**TCL**, the Transaction Control Language, manages a group of DML changes called a **transaction**. **COMMIT** makes the changes permanent, **ROLLBACK** undoes them, and **SAVEPOINT** marks a point that you can roll back to without losing the earlier work. Lesson 37 covers transactions fully.'],
        blocks: [{ type: 'code', lines: ['-- MySQL / PostgreSQL syntax (SQLite, used by the Playground, has no GRANT)', 'GRANT SELECT ON Account TO clerk;      -- clerk may now read Account', 'REVOKE SELECT ON Account FROM clerk;   -- the permission is taken back'] },
          { type: 'code', try: true, lines: ['BEGIN;', 'UPDATE Account SET balance = balance + 500', '  WHERE acc_no = 5001;', 'SAVEPOINT s1;', 'UPDATE Account SET balance = balance - 9000', '  WHERE acc_no = 5001;',
            'ROLLBACK TO SAVEPOINT s1;   -- undo the - 9000', 'COMMIT;                     -- keep the + 500', 'SELECT * FROM Account;      -- 5001: 25500'],
            caption: 'MySQL writes `START TRANSACTION` (BEGIN also works). After COMMIT or a full ROLLBACK, all savepoints are deleted (MySQL manual).' },
          { type: 'callout', tone: 'exam', text: 'UPPCL AE (CS) 2019: *Which is not a transaction control command?* Rollback, Savepoint, **Grant**, Commit. · ISRO 2007: commands that control access to objects: **GRANT & REVOKE**. · IBPS SO IT Mains 2025 (memory-based): balance 1500, SAVEPOINT, add 100, ROLLBACK TO SAVEPOINT, COMMIT: the balance **remains the same** (1500).' }],
        async run(s, a) {
          hideAll(s, S3);
          s.show('dA'); s.show('dB');
          await s.wait(300, a);
          s.show('dU1');
          await s.wait(400, a);
          s.show('dL'); s.show('dG');
          await s.wait(500, a);
          s.show('dU2');
          await s.wait(500, a);
          s.show('dR'); s.show('dN1');
          await s.wait(500, a);
          s.show('dH');
          for (let i = 0; i < 6; i++) { await s.wait(450, a); s.show('dK' + i); s.show('dV' + i); }
          await s.wait(400, a); s.show('dS'); s.show('dN2');
        } },
      { short: 'Undo or not?', kind: 'how', title: 'Which commands can still be undone?',
        body: ['By default, MySQL and PostgreSQL run in **autocommit** mode: each statement is committed the moment it succeeds. So a plain DELETE cannot be undone. To keep the choice, start a transaction with BEGIN first. Then ROLLBACK can undo your DML until you COMMIT.',
          'DDL is where databases differ. MySQL and Oracle commit automatically around DDL, so CREATE, ALTER, DROP and TRUNCATE cannot be rolled back there, and any open transaction is committed too. PostgreSQL keeps most DDL inside the transaction, so even CREATE TABLE and TRUNCATE can be rolled back.'],
        blocks: [{ type: 'code', try: true, lines: ['BEGIN;', 'DELETE FROM Account WHERE acc_no = 5003;', 'SELECT * FROM Account;   -- 2 rows', 'ROLLBACK;', 'SELECT * FROM Account;   -- 3 rows: undone'],
          caption: 'The second SELECT shows all 3 accounts again: ROLLBACK undid the DELETE because it ran inside a transaction.' },
          { type: 'table', head: ['Command', 'MySQL 8.4 (InnoDB tables)', 'PostgreSQL 19'], rows: [
            ['INSERT / UPDATE / DELETE with autocommit on', 'Committed at once; ROLLBACK cannot undo it', 'Committed at once (autocommit mode)'],
            ['INSERT / UPDATE / DELETE after BEGIN', 'Can be rolled back until COMMIT', 'Can be rolled back until COMMIT'],
            ['CREATE / ALTER / DROP / RENAME TABLE', 'Implicit commit: cannot be rolled back', 'Can be rolled back inside a transaction (not adding or dropping a database or tablespace)'],
            ['TRUNCATE', 'Implicit commit: "cannot be rolled back"', '"Transaction-safe": rolled back if the transaction does not commit'],
            ['GRANT / REVOKE', 'Implicit commit', 'Not checked for this lesson']],
            caption: 'From the MySQL 8.4 manual (implicit commit, TRUNCATE TABLE, COMMIT pages), the PostgreSQL 19 docs (TRUNCATE, BEGIN) and the PostgreSQL wiki on transactional DDL. Oracle: "implicitly commits the current transaction before and after every DDL statement". SQL Server: "A TRUNCATE TABLE operation can be rolled back within a transaction."' },
          { type: 'callout', tone: 'exam', text: 'IBPS SO IT Mains 2023 (memory-based, Q45): *which command is generally rollback-able before COMMIT?* SELECT, COMMIT, **DELETE**, CREATE, ALTER. · IBPS SO IT Mains 2024 (Q58) asked for the **incorrect** statement, and it was: *"TRUNCATE can always be reversed using ROLLBACK regardless of the DBMS implementation."* In exams, use the classic rule (DML can be rolled back, DDL commits itself), but never accept "always" or "in every DBMS".' }],
        async run(s, a) {
          hideAll(s, S4);
          s.show('eT');
          for (let r = 0; r < 4; r++) {
            await s.wait(400, a);
            s.show('eH' + r); s.show('eL' + r);
            for (let k = 0; k < 4; k++) { await s.wait(300, a); s.show('eI' + r + k); if (r === 2 && k === 2) s.show('eX2'); }
          }
          await s.wait(400, a); s.show('eN');
        } },
      { short: 'DDL vs DML', kind: 'compare', title: 'DDL vs DML',
        body: ['This is one of the most asked questions. **DDL** works on the structure: it creates, changes and removes tables. **DML** works on the data: it inserts, updates, deletes and reads rows.',
          'DDL acts on a whole table at once, while DML acts on the rows you choose with WHERE. In MySQL and Oracle, DDL commits by itself, while DML can be rolled back until you commit. A quick preview: DELETE is DML, but TRUNCATE and DROP are DDL. Lesson 8 compares the three in full.'],
        blocks: [{ type: 'table', head: ['', 'DDL', 'DML'], rows: [
          ['Full form', 'Data Definition Language', 'Data Manipulation Language'],
          ['Works on', 'The structure (schema): tables, views, indexes', 'The data (rows) inside the tables'],
          ['Commands', 'CREATE, ALTER, DROP, TRUNCATE, RENAME', 'SELECT, INSERT, UPDATE, DELETE'],
          ['Scope', 'The whole table or object', 'The rows picked by WHERE (or all rows)'],
          ['Rollback', 'Commits itself in MySQL and Oracle; PostgreSQL can roll it back', 'Can be rolled back before COMMIT (inside a transaction)'],
          ['Records go to', 'The data dictionary (metadata)', 'The stored data itself']] },
          { type: 'callout', tone: 'mistake', title: 'Spot the wrong answer', text: 'Some prep sites get this wrong. One SQL list says *"TRUNCATE is a DML command"* and another says *"The DML commands can only perform read-only operations on data"* (both Tpoint Tech SQL, Q48 and Q7). Two lists put DELETE under DDL (Tpoint Tech SQL Q6, Edureka SQL Q2). The MySQL manual says TRUNCATE *"is classified as a DDL statement rather than a DML statement"*, DELETE is DML, and INSERT, UPDATE and DELETE all change data.' }],
        async run(s, a) {
          hideAll(s, S5);
          s.show('fHa'); s.show('fHb');
          for (let i = 0; i < 5; i++) { await s.wait(400, a); s.show('fL' + i); s.show('fR' + i); }
          await s.wait(400, a); s.show('fP'); s.show('fP2');
        } },
      { short: 'Interview answer', kind: 'interview', title: 'How to answer "What are DDL and DML commands?"',
        body: ['Name the four groups with two commands each, then give the difference between DDL and DML. If there is time, add one line on rollback.'],
        blocks: [
          { type: 'say', title: 'Definition', text: 'SQL commands are grouped by the job they do: DDL defines the structure of the database, DML works on the data, DCL controls permissions, and TCL controls transactions.' },
          { type: 'say', title: '30-second answer', text: 'SQL commands fall into four groups. DDL, the Data Definition Language, defines the structure with CREATE, ALTER, DROP, TRUNCATE and RENAME. DML, the Data Manipulation Language, works on the rows with SELECT, INSERT, UPDATE and DELETE; some books put SELECT in a separate group called DQL. DCL controls access with GRANT and REVOKE, and TCL controls transactions with COMMIT, ROLLBACK and SAVEPOINT. The key difference: DDL changes the structure and, in MySQL and Oracle, commits automatically, while DML changes the data and can be rolled back before COMMIT.' },
          { type: 'qa', items: [
            { q: 'What is the difference between DDL and DML?', a: 'DDL defines or changes the structure (CREATE, ALTER, DROP, TRUNCATE, RENAME) and acts on whole tables. DML reads or changes the rows (SELECT, INSERT, UPDATE, DELETE). In MySQL and Oracle, DDL commits automatically; DML can be rolled back before COMMIT.' },
            { q: 'Is TRUNCATE DDL or DML?', a: 'DDL. It works on the table as a whole (MySQL drops and re-creates the table). The MySQL manual: "classified as a DDL statement rather than a DML statement". DELETE is the DML way to remove rows.' },
            { q: 'Is SELECT DML or DQL?', a: 'Both labels are used. The textbook and the MySQL and Oracle manuals put SELECT in DML; some lists make a separate group, DQL, for it. Say: "SELECT is DML; some books call it DQL."' },
            { q: 'Can DDL be rolled back?', a: 'Depends on the DBMS. MySQL and Oracle commit implicitly around DDL, so no. PostgreSQL runs most DDL inside the transaction, so CREATE TABLE or TRUNCATE can be rolled back before COMMIT.' },
            { q: 'What are DCL and TCL commands?', a: 'DCL: GRANT gives a permission, REVOKE takes it back. TCL: COMMIT makes a transaction permanent, ROLLBACK undoes it, SAVEPOINT marks a point to roll back to.' },
          ] },
        ],
        async run(s, a) {
          hideAll(s, S6);
          s.show('gT');
          for (let i = 0; i < 4; i++) { await s.wait(350, a); s.show('gB' + i); s.show('gM' + i); }
          await s.wait(400, a); s.show('gS');
        } },
      { short: 'Recap + drill', kind: 'recap', title: 'Recap and a quick drill',
        body: ['DDL builds the structure, DML works on the rows, DCL decides who may do what, and TCL saves or undoes changes. Try the drill below before you open each answer. Next, in Lesson 4, we look at data models, types of DBMS, and one, two and three-tier architecture.'],
        blocks: [
          { type: 'qa', items: [
            { q: 'TRUNCATE?', a: '**DDL.** It removes all rows but keeps the table, and works on the table as a whole.' },
            { q: 'SAVEPOINT?', a: '**TCL.** It marks a point inside a transaction that you can roll back to.' },
            { q: 'REVOKE?', a: '**DCL** in most lists (with GRANT). Note: Oracle\'s manual lists GRANT and REVOKE under DDL, and the accepted answer to UGC NET June 2014 Q50 matched REVOKE with DDL, because DCL was not an option.' },
            { q: 'SELECT?', a: '**DML** (some books: **DQL**). It reads data without changing it.' },
            { q: 'RENAME?', a: '**DDL.** It changes the name of a table, which is part of the structure.' },
            { q: 'INSERT, UPDATE, DELETE?', a: '**DML.** They change the rows.' },
          ] },
          { type: 'checklist', items: ['**DDL** defines the structure: CREATE, ALTER, DROP, TRUNCATE, RENAME', '**DML** works on rows: SELECT, INSERT, UPDATE, DELETE (SELECT is sometimes called **DQL**)',
            '**DCL** controls access (GRANT, REVOKE); **TCL** controls transactions (COMMIT, ROLLBACK, SAVEPOINT)',
            'DML can be rolled back before COMMIT; DDL commits itself in MySQL and Oracle, but PostgreSQL can roll it back', 'SQL is a **declarative** (non-procedural) language: you say what you want, not how'] }],
        async run(s, a) {
          hideAll(s, S7);
          s.show('hT');
          for (let i = 0; i < 4; i++) s.show('hB' + i);
          DRILL.forEach((d, i) => s.show('hC' + i));
          await s.wait(700, a);
          const filled = [0, 0, 0, 0];
          for (let i = 0; i < DRILL.length; i++) {
            const g = DRILL[i][1], k = filled[g]++;
            await s.move('hC' + i, [[115 + g * 190, 425 - k * 45]], 450, a);
          }
          await s.wait(400, a); s.show('hK'); s.show('hK2');
        } },
    ],
  });
})();
