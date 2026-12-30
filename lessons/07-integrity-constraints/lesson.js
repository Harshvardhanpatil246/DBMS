/* Lesson 7: Foreign Keys and Integrity Constraints.
 * Sources for facts (all opened Dec 2026):
 *  - Silberschatz, Korth & Sudarshan, Database System Concepts 7e, slides ch. 4 (db-book.com), "Integrity Constraints":
 *    constraints "guard against accidental damage to the database"; constraints on a single relation: not null, primary key,
 *    unique, check (P); referential integrity and foreign keys; "When a referential-integrity constraint is violated, the
 *    normal procedure is to reject the action"; on delete / on update cascade, set null, set default; person(mother, father)
 *    insert-order example (insert parents first, or NULL then update, or defer the check).
 *  - Elmasri & Navathe, Fundamentals of Database Systems, slides ch. 5 (Purdue course copy): key, entity integrity and
 *    referential integrity constraints plus the implicit domain constraint; entity integrity = no NULL in the primary key;
 *    an FK value is an existing PK value of the referenced relation or NULL; INSERT may violate any constraint, DELETE only
 *    referential integrity (RESTRICT, CASCADE, SET NULL), UPDATE of a PK is like DELETE + INSERT; semantic constraints.
 *  - PostgreSQL docs 5.5 (ddl-constraints): CHECK "is satisfied if the check expression evaluates to true or the null value";
 *    foreign keys, referencing vs referenced table, "A table can have more than one foreign key constraint", self-referential
 *    foreign key (tree example), NO ACTION default, RESTRICT not deferrable, CASCADE, SET NULL, SET DEFAULT, ON UPDATE; FK
 *    must reference a primary key or unique constraint; no automatic index on the referencing columns; order_items example.
 *  - MySQL 8.4 docs, FOREIGN KEY constraints: parent / child table; CASCADE, SET NULL (child column must not be NOT NULL),
 *    RESTRICT = NO ACTION in InnoDB (checked immediately); InnoDB rejects SET DEFAULT; default is NO ACTION; index on the
 *    foreign key created automatically; self-referencing foreign keys; foreign_key_checks enabled by default.
 *  - SQLite docs, foreignkeys.html: disabled by default, PRAGMA foreign_keys = ON per connection; parent/child table and key;
 *    satisfied if the child key is NULL or a parent row matches; NO ACTION default; RESTRICT checked at once.
 *  - Microsoft SQL Server docs, primary and foreign key constraints: FK definition; no automatic index on an FK; cascading
 *    referential integrity (NO ACTION, CASCADE, SET NULL needs nullable columns, SET DEFAULT).
 *  - GATE PYQs from GATE Overflow: 1997 Q6.10, 2005 Q76, 2012 Q43, 2017 S2 Q19, 2021 S2 Q6, DA 2026 Q16 (see questions.js).
 * Interview wordings: see questions.js (each with its source). Sample rows: the course's own sample DB (assets/js/sampledb.js).
 * Every "Try it" statement and every cascade answer was run in SQLite (3.53, node:sqlite) on the sample database.
 */
DBMS.lesson({
  id: 'integrity-constraints',
  summary: 'What constraints are and why the DBMS checks them, NOT NULL, CHECK and DEFAULT, entity integrity, foreign keys and referential integrity, ON DELETE / ON UPDATE CASCADE, SET NULL and RESTRICT, self-referencing keys, and primary key vs foreign key.',
  minutes: 15,
  askedAs: [
    { q: '"What is a foreign key in SQL?"', src: 'TCS NQT technical/managerial round, Q21 (PrepInsta)' },
    { q: '"What is a foreign key?"', src: 'HCL technical interview questions, Q4 (PrepInsta)' },
    { q: '"Explain the difference between primary key and foreign key."', src: 'Wipro NTH technical interview questions, Q19 (PrepInsta)' },
    { q: '"Write queries to declare the primary key and foreign key for the same table."', src: 'TCS Digital interview questions, Q21 (PrepInsta)' },
    { q: '"What are the two integrity rules in a DBMS?"', src: 'TCS Prime technical round, Q16 (PrepInsta)' },
    { q: '"What is a constraint?"', src: 'Capgemini technical interview questions for freshers, Q10 (PrepInsta)' },
    { q: '"Which referential integrity action of a foreign key constraint automatically deletes related child records when the corresponding parent record is deleted?"', src: 'IBPS SO IT Officer Mains, 2024 cycle, Q59 (memory-based, Adda247)' },
  ],
  goals: [
    { text: 'What a constraint is, and the integrity rules a DBMS checks', step: 1 },
    { text: 'NOT NULL, CHECK, DEFAULT and entity integrity on one table', step: 2 },
    { text: 'What a foreign key is: referencing (child) and referenced (parent) tables', step: 3 },
    { text: 'What happens when a parent row is deleted or updated: NO ACTION, RESTRICT, CASCADE, SET NULL', step: 4 },
    { text: 'Self-referencing foreign keys, and primary key vs foreign key', step: 5 },
    { text: 'Following a cascade chain the way GATE asks it', step: 7 },
  ],
  build(s) {
    // step 1: a new row meets the rules
    s.tag('in1', 400, 46, "INSERT INTO Student VALUES (112, 'Riya Sen', 99, 'Surat', 11.5, 1);", 'code');
    s.link('a1', [400, 64], [400, 112]);
    s.bar('gate1', 400, 138, 470, 50, 'The DBMS checks every rule of the table', '#0f766e');
    s.packet('p1', 'new row', '#5eead4');
    s.tag('c1a', 400, 202, 'roll_no 112: new, not NULL (PRIMARY KEY)  ✓', 'good');
    s.tag('c1b', 400, 246, "name 'Riya Sen': given (NOT NULL)  ✓", 'good');
    s.tag('c1c', 400, 290, 'cgpa 11.5: outside 0 to 10 (CHECK)  ✗', 'bad');
    s.tag('c1d', 400, 334, 'dept_id 99: no such department (FOREIGN KEY)  ✗', 'bad');
    s.tag('res1', 400, 386, 'Refused: the bad row never enters the table', 'bad');
    s.bar('t1a', 150, 452, 230, 44, 'Domain constraints', '#475569');
    s.bar('t1b', 400, 452, 230, 44, 'Entity integrity', '#6d28d9');
    s.bar('t1c', 650, 452, 230, 44, 'Referential integrity', '#1d4ed8');
    s.tag('u1a', 150, 504, 'allowed values: type, NOT NULL, CHECK', 'plain');
    s.tag('u1b', 400, 504, 'primary key: unique, never NULL', 'plain');
    s.tag('u1c', 650, 504, 'foreign key: must match a parent row', 'plain');
    // step 2: rules on one table
    s.grid('stu2', 400, 62, { title: 'Student (sample database)', cols: ['roll_no', 'name', 'dept_id', 'cgpa', 'year'], w: [80, 140, 80, 70, 60], key: [0], fk: [2],
      rows: [[101, 'Aarav Sharma', 10, 8.7, 4], [102, 'Diya Patel', 10, 9.1, 4], [103, 'Rohan Iyer', 20, 7.4, 3]] });
    s.tag('h2a', 210, 226, 'Rule in CREATE TABLE', 'title');
    s.tag('h2b', 590, 226, 'A new row that breaks it', 'title');
    const R2 = [['roll_no INTEGER PRIMARY KEY', "(101, 'Kiran Rao', …)  ✗ 101 is taken"], ['name VARCHAR(40) NOT NULL', '(113, NULL, …)  ✗ no name given'],
      ['CHECK (cgpa BETWEEN 0 AND 10)', 'cgpa = 11.5  ✗ outside 0 to 10'], ['CHECK (year BETWEEN 1 AND 4)', 'year = 5  ✗ only 1 to 4']];
    R2.forEach(([l, r], i) => { s.tag('l2' + i, 210, 270 + i * 46, l, 'code'); s.tag('r2' + i, 590, 270 + i * 46, r, 'bad'); });
    s.tag('d2', 400, 466, 'DEFAULT fills a column you leave out:  balance INTEGER DEFAULT 0', 'note');
    s.tag('e2', 400, 514, 'Entity integrity: the primary key is unique and never NULL', 'good');
    // step 3: foreign key Student.dept_id -> Department.dept_id
    s.tag('fk3t', 422, 44, 'FOREIGN KEY', 'code');
    s.grid('stu3', 215, 80, { title: 'Student: child (referencing)', cols: ['roll_no', 'name', 'dept_id'], w: [70, 130, 80], key: [0], fk: [2], hide: [5],
      rows: [[101, 'Aarav Sharma', 10], [102, 'Diya Patel', 10], [103, 'Rohan Iyer', 20], [105, 'Kabir Singh', 30], [109, 'Arjun Das', 'NULL'], [111, 'New student', 99]] });
    s.grid('dep3', 610, 80, { title: 'Department: parent (referenced)', cols: ['dept_id', 'dept_name'], w: [80, 160], key: [0],
      rows: [[10, 'Computer Science'], [20, 'Electronics'], [30, 'Mechanical'], [40, 'Civil']] });
    s.link('k3a', [355, 128], [490, 128]); s.link('k3b', [355, 160], [490, 128]); s.link('k3c', [355, 192], [490, 160]); s.link('k3d', [355, 224], [490, 192]);
    s.tag('r3a', 400, 340, 'dept_id INTEGER REFERENCES Department(dept_id)', 'code');
    s.tag('r3b', 400, 386, 'dept_id 10 twice  ✓ a foreign key value may repeat', 'good');
    s.tag('r3c', 400, 432, 'Arjun: dept_id NULL  ✓ allowed (no department yet)', 'good');
    s.tag('r3d', 400, 478, 'New student with dept_id 99  ✗ no such parent row: refused', 'bad');
    s.tag('r3e', 400, 526, 'Every dept_id in Student must match a dept_id in Department, or be NULL', 'note');
    // step 4: deleting a parent row, three possible rules
    s.tag('q4', 400, 36, 'DELETE FROM Department WHERE dept_id = 30;   -- Mechanical', 'code');
    s.tag('h4', 400, 76, 'What happens to the students of department 30?', 'plain');
    s.bar('b4a', 140, 116, 230, 40, 'NO ACTION / RESTRICT', '#9a3412');
    s.bar('b4b', 400, 116, 230, 40, 'ON DELETE CASCADE', '#6d28d9');
    s.bar('b4c', 660, 116, 230, 40, 'ON DELETE SET NULL', '#0f766e');
    [['g4a', 140], ['g4b', 400], ['g4c', 660]].forEach(([g, x]) => s.grid(g, x, 152, { cols: ['roll_no', 'name', 'dept_id'], w: [62, 100, 62], fk: [2],
      rows: [[105, 'Kabir Singh', 30], [110, 'Ishita Joshi', 30]] }));
    s.tag('o4a', 140, 278, '✗ The delete is refused', 'bad');
    s.tag('o4b', 400, 278, 'Their rows are deleted too', 'note');
    s.tag('o4c', 660, 278, 'Their dept_id becomes NULL', 'note');
    s.tag('h4b', 400, 330, 'Which change can break a foreign key?', 'title');
    s.tag('k4a', 210, 374, 'INSERT into parent (Department)  ✓ safe', 'good');
    s.tag('k4b', 590, 374, 'DELETE from child (Student)  ✓ safe', 'good');
    s.tag('k4c', 210, 420, 'INSERT / UPDATE child  ✗ may point nowhere', 'bad');
    s.tag('k4d', 590, 420, 'DELETE / UPDATE parent  ✗ may leave orphans', 'bad');
    s.tag('n4', 400, 476, 'No ON DELETE written  →  NO ACTION: the delete is refused (the default)', 'note');
    s.tag('n4b', 400, 524, 'Sample DB: Enrollment.roll_no CASCADE · Student.dept_id SET NULL · Course, Instructor: default', 'plain');
    // step 5: self-referencing foreign key in Employee
    s.grid('emp5', 200, 70, { title: 'Employee', cols: ['emp_id', 'name', 'manager_id'], w: [64, 120, 96], key: [0], fk: [2],
      rows: [[1, 'Priya Menon', 'NULL'], [2, 'Rahul Verma', 1], [3, 'Sana Shaikh', 2], [5, 'Neha Joshi', 1], [7, 'Pooja Iyer', 1], [8, 'Karan Mehta', 7], [9, 'Lakshmi Nair', 7]] });
    s.bar('tP', 590, 90, 100, 34, 'Priya (1)', '#0f766e');
    s.bar('tR', 470, 175, 92, 34, 'Rahul (2)', '#334f8a'); s.bar('tN', 590, 175, 92, 34, 'Neha (5)', '#334f8a'); s.bar('tO', 692, 175, 92, 34, 'Pooja (7)', '#334f8a');
    s.bar('tS', 470, 260, 92, 34, 'Sana (3)', '#475569'); s.bar('tK', 640, 260, 92, 34, 'Karan (8)', '#475569'); s.bar('tL', 745, 260, 92, 34, 'Lakshmi (9)', '#475569');
    s.link('e5a', [590, 107], [470, 158]); s.link('e5b', [590, 107], [590, 158]); s.link('e5c', [590, 107], [692, 158]);
    s.link('e5d', [470, 192], [470, 243]); s.link('e5e', [692, 192], [640, 243]); s.link('e5f', [692, 192], [745, 243]);
    s.tag('t5', 590, 306, 'manager_id points to another row of the same table', 'plain');
    s.tag('c5', 400, 360, 'manager_id INTEGER REFERENCES Employee(emp_id)', 'code');
    s.tag('n5', 400, 404, 'Priya is the top boss: her manager_id is NULL  ✓', 'good');
    s.tag('b5a', 400, 448, 'New employee with manager_id 99  ✗ there is no employee 99', 'bad');
    s.tag('b5b', 400, 492, 'DELETE Pooja (7)  ✗ Karan and Lakshmi still report to her', 'bad');
    s.tag('g5', 400, 536, 'One table, two roles: emp_id is the primary key, manager_id a foreign key', 'note');
    // step 6 + 8: all the constraints on one page
    const K = [['NOT NULL', '#475569', 'name must always have a value'], ['CHECK', '#a16207', 'cgpa BETWEEN 0 AND 10,  year BETWEEN 1 AND 4'],
      ['DEFAULT', '#9a3412', 'balance DEFAULT 0 fills a value you leave out'], ['UNIQUE', '#6d28d9', 'dept_name never repeats (NULL allowed)'],
      ['PRIMARY KEY', '#0f766e', 'roll_no: unique + not null (entity integrity)'], ['FOREIGN KEY', '#1d4ed8', 'Student.dept_id → Department (referential integrity)'],
      ['ON DELETE / UPDATE', '#334f8a', 'NO ACTION (default) · RESTRICT · CASCADE · SET NULL']];
    K.forEach(([name, col, ex], i) => { s.bar('kb' + i, 140, 64 + i * 66, 210, 46, name, col); s.tag('kt' + i, 520, 64 + i * 66, ex, ''); });
    s.tag('next8', 400, 532, 'Next: writing all of this with CREATE and ALTER TABLE (Lesson 8)', 'good');
    // step 7: GATE 2005 cascade chain
    s.tag('h7', 400, 40, 'GATE CSE 2005 Q76:  C refers to A in the same table, ON DELETE CASCADE', 'title');
    s.grid('g7', 170, 96, { title: 'R', cols: ['A', 'C'], w: [80, 80], key: [0], fk: [1],
      rows: [[2, 4], [3, 4], [4, 3], [5, 2], [7, 2], [9, 5], [6, 4]] });
    s.tag('w0', 520, 120, 'Delete (2, 4): key value 2 is gone', '');
    s.tag('w1', 520, 180, 'Wave 1: rows with C = 2  →  (5, 2), (7, 2)', 'bad');
    s.tag('w2', 520, 240, 'Wave 2: rows with C = 5 or 7  →  (9, 5)', 'bad');
    s.tag('w3', 520, 300, 'Wave 3: rows with C = 9  →  none, stop', 'good');
    s.tag('ans7', 400, 410, 'Also deleted: (5, 2), (7, 2), (9, 5)  →  option C', 'big');
    s.tag('f7', 400, 466, 'Keep going wave by wave until a wave deletes nothing', 'note');
    s.tag('s7', 400, 516, 'A SET NULL link stops the chain: the child row stays (GATE 2017)', 'plain');
  },
  steps: [
    { short: 'Why constraints', kind: 'why', title: 'Why a database needs constraints',
      body: ['A college database is used by many apps and many people. Sooner or later someone types a CGPA of 11.5, forgets a student\'s name, or gives a department that does not exist. If the database accepted that, every report built on it would be wrong.',
        'A **constraint** is a rule written into the table design. The DBMS checks it on every INSERT, UPDATE and DELETE. If a change breaks a rule, the DBMS refuses the statement, so the bad data never gets in.',
        'Textbooks group the rules into **domain constraints** on the values of a column, key and **entity integrity** rules for the primary key, and **referential integrity** between two tables. When an interviewer asks for "the two integrity rules", they mean entity integrity and referential integrity.'],
      blocks: [
        { type: 'code', lines: ['INSERT INTO Student VALUES (112, \'Riya Sen\', 99, \'Surat\', 11.5, 1);'], try: true, caption: 'SQLite reports one broken rule: "CHECK constraint failed: cgpa BETWEEN 0 AND 10". Fix the CGPA and it reports the next one, the foreign key.' },
        { type: 'table', head: ['Kind of rule', 'What it guards', 'Example from the sample tables'], rows: [['Domain constraint', 'Which values a column may hold (type, NOT NULL, CHECK)', 'cgpa between 0 and 10; every student has a name'], ['Key constraint', 'No two rows share a key value', 'Two students cannot both be roll_no 101'], ['Entity integrity', 'The primary key is never NULL', 'Every student has a roll_no'], ['Referential integrity', 'A foreign key matches a row of the other table, or is NULL', 'dept_id in Student must exist in Department']], caption: 'Elmasri and Navathe (ch. 5) list key, entity integrity and referential integrity constraints plus the implicit domain constraint. Silberschatz says integrity constraints "guard against accidental damage to the database".' },
      ],
      async run(s, a) {
        s.show('in1'); s.show('a1'); s.show('gate1');
        s.at('p1', 'in1'); s.show('p1');
        await s.move('p1', ['gate1'], 900, a); s.hide('p1');
        s.hl('gate1');
        for (const t of ['c1a', 'c1b', 'c1c', 'c1d']) { await s.wait(450, a); s.show(t); }
        await s.wait(500, a);
        s.hl('gate1', false); s.show('res1');
        await s.wait(500, a);
        ['t1a', 't1b', 't1c', 'u1a', 'u1b', 'u1c'].forEach(i => s.show(i));
      } },
    { short: 'One-table rules', kind: 'concept', title: 'Rules on one table: domain constraints and entity integrity',
      body: ['Each column has a **domain**, the set of values it may hold, as you saw in Lesson 5. The data type is the first limit. **NOT NULL** says a value must always be given, so every student needs a name. **CHECK** adds a condition every row must pass: CGPA between 0 and 10, and year between 1 and 4.',
        '**DEFAULT** does not reject anything. It is a helper: when an INSERT leaves a column out, the DBMS fills in the default value, like a starting wallet balance of 0. **UNIQUE**, from Lesson 6, stops repeated values.',
        '**Entity integrity** is the rule for the primary key: it must be unique and never NULL, because the primary key is how we tell one row from another. A second student with roll number 101, or a student with no roll number at all, is refused.'],
      blocks: [
        { type: 'code', lines: ['CREATE TABLE Student (', '  roll_no  INTEGER PRIMARY KEY,                       -- entity integrity', '  name     VARCHAR(40) NOT NULL,                      -- must be given', '  dept_id  INTEGER REFERENCES Department(dept_id) ON DELETE SET NULL,', '  city     VARCHAR(30),', '  cgpa     DECIMAL(3,1) CHECK (cgpa BETWEEN 0 AND 10),', '  year     INTEGER CHECK (year BETWEEN 1 AND 4)', ');'], caption: 'This is how the sample database defines Student. Lesson 8 covers CREATE TABLE in full.' },
        { type: 'code', lines: ['INSERT INTO Student VALUES (112, \'Riya Sen\', 10, \'Surat\', 11.5, 1);   -- CGPA out of range'], try: true, caption: 'Expected: "CHECK constraint failed: cgpa BETWEEN 0 AND 10". Then try NULL in place of the name: "NOT NULL constraint failed: Student.name".' },
        { type: 'code', lines: ['INSERT INTO Student VALUES (101, \'Kiran Rao\', 10, \'Pune\', 8.0, 2);   -- roll_no 101 is taken'], try: true, caption: 'Expected: "UNIQUE constraint failed: Student.roll_no". The primary key never accepts a duplicate.' },
        { type: 'code', lines: ['DROP TABLE IF EXISTS Wallet;   -- start fresh', 'CREATE TABLE Wallet (', '  user_id  INTEGER PRIMARY KEY,', '  phone    CHAR(10) NOT NULL UNIQUE,', '  balance  INTEGER NOT NULL DEFAULT 0 CHECK (balance >= 0)', ');', 'INSERT INTO Wallet (user_id, phone) VALUES (1, \'9876543210\');   -- balance left out', 'SELECT * FROM Wallet;   -- balance is 0, filled in by DEFAULT'], try: true, caption: 'A UPI-style wallet. The table lives only in the Playground; "Reset database" removes it.' },
        { type: 'callout', tone: 'warning', title: 'CHECK lets NULL through', text: 'The PostgreSQL manual says a check constraint "is satisfied if the check expression evaluates to true or the null value". So `CHECK (cgpa BETWEEN 0 AND 10)` still accepts a missing CGPA. If the value must be present, add NOT NULL too. (One SQLite quirk: an INTEGER PRIMARY KEY given NULL picks a new number by itself instead of storing NULL.)' },
      ],
      async run(s, a) {
        ['in1', 'a1', 'gate1', 'p1', 'c1a', 'c1b', 'c1c', 'c1d', 'res1', 't1a', 't1b', 't1c', 'u1a', 'u1b', 'u1c'].forEach(i => s.hide(i));
        s.hl('gate1', false);
        s.show('stu2'); s.show('h2a'); s.show('h2b');
        const cols = [0, 1, 3, 4];
        for (let i = 0; i < 4; i++) {
          [0, 1, 2, 3, 4].forEach(c => s.col('stu2', c, c === cols[i] ? 'hl' : null));
          await s.wait(350, a); s.show('l2' + i);
          await s.wait(350, a); s.show('r2' + i);
        }
        [0, 1, 2, 3, 4].forEach(c => s.col('stu2', c, null));
        await s.wait(400, a);
        s.show('d2');
        await s.wait(400, a);
        s.col('stu2', 0, 'hl'); s.show('e2');
      } },
    { short: 'Foreign key', kind: 'concept', title: 'A foreign key points to a row of another table',
      body: ['Student has a column dept_id. It stores the id of the student\'s department, and the department itself lives in the Department table. A **foreign key** is a column, or a set of columns, whose values must match the primary key, or another unique key, of a row in another table.',
        'The table that holds the foreign key, Student, is the **referencing** or **child** table. The table it points to, Department, is the **referenced** or **parent** table. The rule that every foreign key value must match an existing parent row is called **referential integrity**.',
        'Two things surprise beginners. A foreign key value can repeat: four students share department 10. And it can be NULL, unless you add NOT NULL: Arjun has no department yet. What it can never hold is a value with no parent row, like 99.'],
      blocks: [
        { type: 'code', lines: ['dept_id INTEGER REFERENCES Department(dept_id)          -- written with the column', 'FOREIGN KEY (dept_id) REFERENCES Department(dept_id)    -- or as a separate line in CREATE TABLE'], caption: 'Both forms mean the same. If you leave out the column list, the foreign key refers to the parent\'s primary key (Silberschatz, PostgreSQL docs).' },
        { type: 'code', lines: ['INSERT INTO Student VALUES (111, \'Test Student\', 99, \'Mumbai\', 8.0, 1);   -- department 99 does not exist'], try: true, caption: 'Expected: "FOREIGN KEY constraint failed".' },
        { type: 'code', lines: ['SELECT roll_no, name, dept_id FROM Student WHERE dept_id = 10 OR dept_id IS NULL;'], try: true, caption: 'Four students with dept_id 10 and one with NULL: repeats and NULL are both fine in a foreign key.' },
        { type: 'callout', tone: 'note', title: 'One table, many foreign keys', text: 'Enrollment has two: roll_no refers to Student and course_id refers to Course. The PostgreSQL manual says "A table can have more than one foreign key constraint", and that is how many-to-many relationships are stored. A foreign key may also span several columns, and it may refer to a UNIQUE column instead of the primary key.' },
        { type: 'callout', tone: 'warning', title: 'SQLite checks foreign keys only when asked', text: 'The SQLite docs say foreign key constraints "are disabled by default" and must be switched on for each connection with `PRAGMA foreign_keys = ON`. The Playground does this for you. MySQL checks them by default (its foreign_key_checks setting is on).' },
      ],
      async run(s, a) {
        ['stu2', 'h2a', 'h2b', 'l20', 'l21', 'l22', 'l23', 'r20', 'r21', 'r22', 'r23', 'd2', 'e2'].forEach(i => s.hide(i));
        s.show('stu3'); s.show('dep3');
        await s.wait(500, a);
        s.col('stu3', 2, 'hl'); s.col('dep3', 0, 'hl'); s.show('fk3t');
        for (const k of ['k3a', 'k3b', 'k3c', 'k3d']) { await s.wait(300, a); s.show(k); }
        await s.wait(300, a);
        s.show('r3a');
        await s.wait(500, a);
        s.mark('stu3.0', 'hl'); s.mark('stu3.1', 'hl'); s.mark('dep3.0', 'hl'); s.show('r3b');
        await s.wait(700, a);
        s.mark('stu3.0', null); s.mark('stu3.1', null); s.mark('dep3.0', null);
        s.mark('stu3.4', 'good'); s.show('r3c');
        await s.wait(700, a);
        s.show('stu3.5'); s.mark('stu3.5', 'bad'); s.show('r3d');
        await s.wait(600, a);
        s.show('r3e');
      } },
    { short: 'ON DELETE', kind: 'how', title: 'Deleting or updating a parent row: ON DELETE and ON UPDATE',
      body: ['Adding a department, or deleting a student, can never break this foreign key. The risky changes are the other two: giving a child a value that points nowhere, and deleting or changing a parent row that children still point to. Those children would become **orphans**.',
        'For a parent delete or update, the designer chooses what happens. **NO ACTION**, the default, and **RESTRICT** both refuse the change. **CASCADE** deletes the child rows too, or on an update copies the new key value into them. **SET NULL** keeps the child rows but empties their foreign key. SET DEFAULT puts the column default there instead.',
        'The sample database uses these ideas. Deleting a student cascades to their enrollments, and the dept_id of Student is SET NULL. But Course and Instructor keep the default, so deleting department 30 is refused while its course and its teacher still refer to it.'],
      blocks: [
        { type: 'table', head: ['Action', 'When the parent row is deleted', 'When the parent key is updated'], rows: [['NO ACTION (the default)', 'Refused with an error', 'Refused'], ['RESTRICT', 'Refused, checked at once', 'Refused'], ['CASCADE', 'Child rows are deleted too', 'The new key value is copied into the child rows'], ['SET NULL', 'Child foreign key becomes NULL', 'Child foreign key becomes NULL'], ['SET DEFAULT', 'Child foreign key gets its default value', 'Same']], caption: 'From the PostgreSQL, MySQL 8.4 and SQLite docs. PostgreSQL: RESTRICT cannot be deferred to the end of a transaction, NO ACTION can. MySQL (InnoDB): NO ACTION is the same as RESTRICT, and SET DEFAULT is rejected.' },
        { type: 'code', lines: ['DELETE FROM Department WHERE dept_id = 30;   -- course ME201 and Dr. Farah Khan still use 30'], try: true, caption: 'Expected: "FOREIGN KEY constraint failed". The whole statement is undone, so students 105 and 110 keep dept_id 30 as well.' },
        { type: 'code', lines: ['SELECT COUNT(*) AS enrollments_of_105 FROM Enrollment WHERE roll_no = 105;   -- 1', 'DELETE FROM Student WHERE roll_no = 105;                                     -- ON DELETE CASCADE', 'SELECT COUNT(*) AS enrollments_of_105 FROM Enrollment WHERE roll_no = 105;   -- 0'], try: true, caption: 'Kabir\'s enrollment row disappears with him. "Reset database" brings both back.' },
        { type: 'code', lines: ['INSERT INTO Department VALUES (50, \'Chemical\', \'D Block\', 300000);', 'INSERT INTO Student VALUES (120, \'Riya Sen\', 50, \'Surat\', 8.3, 1);', 'DELETE FROM Department WHERE dept_id = 50;                  -- ON DELETE SET NULL', 'SELECT roll_no, name, dept_id FROM Student WHERE roll_no = 120;   -- dept_id is now NULL'], try: true, caption: 'A new department with one student, then the department closes. Run it once; press "Reset database" before running it again.' },
        { type: 'callout', tone: 'real', title: 'Which action should you choose?', text: 'CASCADE for rows that mean nothing without the parent: a student\'s enrollments, an order\'s items. SET NULL when the child can live on its own: a student whose department closes. The default (refuse) when history must stay: a bank\'s transactions should never vanish because an account row was deleted. The PostgreSQL manual\'s own example: order items CASCADE with their order, but RESTRICT on the product.' },
      ],
      async run(s, a) {
        ['stu3', 'stu3.5', 'dep3', 'fk3t', 'k3a', 'k3b', 'k3c', 'k3d', 'r3a', 'r3b', 'r3c', 'r3d', 'r3e'].forEach(i => s.hide(i));
        s.show('q4'); s.show('h4');
        ['b4a', 'b4b', 'b4c', 'g4a', 'g4b', 'g4c'].forEach(i => s.show(i));
        ['g4a', 'g4b', 'g4c'].forEach(g => { s.mark(g + '.0', 'hl'); s.mark(g + '.1', 'hl'); });
        await s.wait(800, a);
        s.hl('b4a'); s.show('o4a');
        await s.wait(800, a);
        s.hl('b4a', false); s.hl('b4b'); s.mark('g4b.0', 'bad'); s.mark('g4b.1', 'bad'); s.show('o4b');
        await s.wait(800, a);
        s.hl('b4b', false); s.hl('b4c'); s.cell('g4c', 0, 2, 'NULL'); s.cell('g4c', 1, 2, 'NULL'); s.mark('g4c.0', 'new'); s.mark('g4c.1', 'new'); s.show('o4c');
        await s.wait(700, a);
        s.hl('b4c', false);
        s.show('h4b');
        for (const t of ['k4a', 'k4b', 'k4c', 'k4d']) { await s.wait(350, a); s.show(t); }
        await s.wait(400, a);
        s.show('n4'); s.show('n4b');
      } },
    { short: 'Self-ref & PK vs FK', kind: 'compare', title: 'A self-referencing foreign key, and primary key vs foreign key',
      body: ['A foreign key can point into its own table. In Employee, every manager is also an employee, so manager_id refers to emp_id in the same table. This is a **self-referencing**, or recursive, foreign key. Priya is the top boss, so her manager_id is NULL.',
        'This answers the TCS Digital task "declare the primary key and foreign key for the same table": one CREATE TABLE in which emp_id is the primary key and manager_id is a foreign key. GATE 2021 tested the same idea: a foreign key may refer to its own table, and a table may have more than one foreign key.',
        'Now the most asked difference. A primary key identifies the rows of its own table, so it is unique, never NULL, and there is only one. A foreign key points to a row somewhere else; it may repeat, it may be NULL, and a table can have many.'],
      blocks: [
        { type: 'code', lines: ['CREATE TABLE Employee (', '  emp_id      INTEGER PRIMARY KEY,                    -- primary key', '  name        VARCHAR(40) NOT NULL,', '  dept        VARCHAR(20),', '  salary      INTEGER,', '  manager_id  INTEGER REFERENCES Employee(emp_id)     -- foreign key to the same table', ');'], caption: 'The sample database\'s Employee table. PrepInsta\'s own answer to the TCS Digital question shows one table whose foreign key points to a different table; that also has "a primary key and a foreign key in the same table". The self-reference is the classic example.' },
        { type: 'code', lines: ['DELETE FROM Employee WHERE emp_id = 7;   -- Pooja still manages Karan and Lakshmi'], try: true, caption: 'Expected: "FOREIGN KEY constraint failed". The default action protects the employees who report to her.' },
        { type: 'code', lines: ['SELECT e.name AS employee, m.name AS manager', 'FROM Employee e', 'LEFT JOIN Employee m ON e.manager_id = m.emp_id;'], try: true, caption: 'A self join follows the foreign key back into the same table. Joins come in Lessons 13 and 14.' },
        { type: 'table', head: ['', 'Primary key', 'Foreign key'], rows: [['Job', 'Identifies each row of its own table', 'Links a row to a row of another (or the same) table'], ['Repeats?', 'Never', 'Allowed'], ['NULL?', 'Never', 'Allowed, unless declared NOT NULL'], ['How many per table', 'One', 'Any number'], ['Must match', 'Nothing', 'An existing primary key or unique value in the parent'], ['Integrity rule', 'Entity integrity', 'Referential integrity'], ['Index', 'Created automatically', 'MySQL creates one; PostgreSQL and SQL Server do not']], caption: 'From the PostgreSQL, MySQL 8.4 and SQL Server docs. Wipro NTH asks exactly this question.' },
        { type: 'callout', tone: 'note', title: 'Rows that point at each other', text: 'Silberschatz asks how to insert a person whose mother and father columns refer to the same person table. Insert the parents first; or insert NULL for them and fill it in later with an UPDATE (not possible if the columns are NOT NULL); or defer the check to the end of the transaction.' },
      ],
      async run(s, a) {
        ['q4', 'h4', 'b4a', 'b4b', 'b4c', 'g4a', 'g4b', 'g4c', 'o4a', 'o4b', 'o4c', 'h4b', 'k4a', 'k4b', 'k4c', 'k4d', 'n4', 'n4b'].forEach(i => s.hide(i));
        ['b4a', 'b4b', 'b4c'].forEach(i => s.hl(i, false));
        s.show('emp5');
        await s.wait(400, a);
        s.col('emp5', 0, 'hl'); s.col('emp5', 2, 'hl');
        s.show('tP'); s.mark('emp5.0', 'good');
        await s.wait(500, a);
        ['e5a', 'e5b', 'e5c', 'tR', 'tN', 'tO'].forEach(i => s.show(i));
        await s.wait(500, a);
        ['e5d', 'e5e', 'e5f', 'tS', 'tK', 'tL', 't5'].forEach(i => s.show(i));
        await s.wait(400, a);
        s.show('c5'); s.show('n5');
        await s.wait(500, a);
        s.show('b5a');
        await s.wait(500, a);
        s.hl('tO'); s.mark('emp5.4', 'bad'); s.show('b5b');
        await s.wait(500, a);
        s.show('g5');
      } },
    { short: 'Interview answer', kind: 'interview', title: 'How to answer foreign key and constraint questions',
      body: ['The usual order is: what is a foreign key, then primary key versus foreign key, then which constraints do you know. Define it in one line, give the Student and Department example, say what happens on a delete, and stop.'],
      blocks: [
        { type: 'say', title: 'Definition', text: 'A foreign key is a column, or a set of columns, in one table that refers to the primary key or a unique key of another table, or of the same table. The DBMS makes sure every foreign key value matches an existing row there, or is NULL. That rule is called referential integrity.' },
        { type: 'say', title: '30-second answer: constraints and foreign keys', text: 'Constraints are rules on a table that the DBMS checks on every insert, update and delete, so wrong data is refused. Domain constraints such as the data type, NOT NULL and CHECK limit the values of a column, and DEFAULT fills in a value that was left out. Entity integrity says the primary key is unique and never NULL. Referential integrity is enforced with foreign keys: for example, dept_id in Student refers to dept_id in Department, so a student cannot be given a department that does not exist. When a department is deleted, the foreign key\'s rule decides what happens to its students: by default the delete is refused, with CASCADE they are deleted too, and with SET NULL their dept_id becomes NULL.' },
        { type: 'qa', items: [
          { q: 'Primary key vs foreign key?', a: 'A primary key identifies each row of its own table: unique, never NULL, one per table. A foreign key refers to a primary or unique key of another (or the same) table: it may repeat, may be NULL, and a table can have many.' },
          { q: 'Can a foreign key be NULL? Can it have duplicates?', a: 'Yes to both, unless you add NOT NULL. Many students can share dept_id 10, and a student with no department has NULL. It can never hold a value with no matching parent row.' },
          { q: 'What are the two integrity rules?', a: 'Entity integrity: the primary key is never NULL (and unique). Referential integrity: a foreign key value is NULL or matches an existing key value in the referenced table.' },
          { q: 'What does ON DELETE CASCADE do?', a: 'When a parent row is deleted, the child rows that refer to it are deleted automatically. Example: deleting a student deletes their Enrollment rows. ON UPDATE CASCADE copies a changed key into the child rows.' },
          { q: 'Can a foreign key refer to the same table? Can a table have several foreign keys?', a: 'Yes to both. Employee.manager_id refers to Employee.emp_id, and Enrollment has two foreign keys (to Student and to Course). GATE 2021 asked exactly this.' },
          { q: 'Which constraints do you know?', a: 'NOT NULL, UNIQUE, PRIMARY KEY, FOREIGN KEY, CHECK and DEFAULT.' },
        ] },
      ],
      async run(s, a) {
        ['emp5', 'tP', 'tR', 'tN', 'tO', 'tS', 'tK', 'tL', 'e5a', 'e5b', 'e5c', 'e5d', 'e5e', 'e5f', 't5', 'c5', 'n5', 'b5a', 'b5b', 'g5'].forEach(i => s.hide(i));
        s.hl('tO', false);
        for (let i = 0; i < 7; i++) { s.show('kb' + i); s.show('kt' + i); await s.wait(300, a); }
        s.hl('kb5');
      } },
    { short: 'GATE drill', kind: 'drill', title: 'GATE drill: follow a cascade chain',
      body: ['GATE likes cascades that run in a chain. Here table R has two columns, A and C. A is the primary key, and C is a foreign key that refers to A in the same table, with ON DELETE CASCADE. We delete the row 2, 4.',
        'Work in waves. Deleting that row removes the key value 2, so every row whose C is 2 must go: 5, 2 and 7, 2. That removes the keys 5 and 7, so the row 9, 5 goes next. No row has C equal to 9, so the chain stops. Three more rows are deleted, which is option C.',
        'A SET NULL link stops a chain, because the child row stays and only its foreign key is emptied. That is the trick in GATE 2017.'],
      blocks: [
        { type: 'steps', items: ['GATE CSE 2017 Set 2 Q19: T1(P, Q) has P as primary key, and Q refers to R in T2 with ON DELETE CASCADE and ON UPDATE CASCADE. T2(R, S) has R as primary key, and S refers to P in T1 with ON DELETE SET NULL. T1 = (2,2), (3,8), (7,3), (5,8), (6,9), (8,5), (9,8); T2 = (2,2), (8,3), (3,2), (9,7), (5,7), (7,2). Delete (3, 8) from T1. How many more rows of T1 must be deleted?', 'Which rows point at P = 3? Only T2 rows can, through S. The one with S = 3 is (8, 3).', 'That link is ON DELETE SET NULL, so (8, 3) becomes (8, NULL) and stays in T2.', 'No T2 row was deleted, so the CASCADE from T1.Q to T2 never fires. (5, 8) and (9, 8) stay.', 'Answer: **0**, which matches GATE Overflow. We also checked it in SQLite.'] },
        { type: 'code', lines: ['DROP TABLE IF EXISTS R;   -- start fresh', 'CREATE TABLE R (A INTEGER PRIMARY KEY, C INTEGER REFERENCES R(A) ON DELETE CASCADE);', 'INSERT INTO R VALUES (2, 4), (3, 4), (4, 3), (5, 2), (7, 2), (9, 5), (6, 4);', 'DELETE FROM R WHERE A = 2;', 'SELECT * FROM R;   -- left: (3, 4), (4, 3), (6, 4)'], try: true, caption: 'Run the GATE 2005 question yourself: the DBMS follows the whole chain.' },
        { type: 'callout', tone: 'mistake', text: 'Do not stop after the first wave: (9, 5) is the row people miss. And do not cascade through a SET NULL link: in GATE 2017 some answers wrongly deleted (5, 8) and (9, 8) as well.' },
        { type: 'callout', tone: 'exam', title: 'Where this is asked', text: 'GATE CSE asked foreign key questions in 1997 (which operations can break it), 2005 (cascade chain), 2012, 2017 (cascade with SET NULL) and 2021 (self-reference, many foreign keys), and GATE DA in 2026. UGC NET (2012, 2013, 2017, 2019, 2022), ISRO (2009, 2025), NIELIT and the IBPS SO IT mains (2023, 2024 and 2025 cycles, memory-based) asked definitions, CASCADE and domain constraints. Section E of the question bank has them all with answers.' },
      ],
      async run(s, a) {
        for (let i = 0; i < 7; i++) { s.hide('kb' + i); s.hide('kt' + i); }
        s.hl('kb5', false);
        s.show('h7'); s.show('g7');
        await s.wait(500, a);
        s.mark('g7.0', 'bad'); s.show('w0');
        await s.wait(800, a);
        s.col('g7', 1, 'hl'); s.mark('g7.3', 'bad'); s.mark('g7.4', 'bad'); s.show('w1');
        await s.wait(800, a);
        s.mark('g7.5', 'bad'); s.show('w2');
        await s.wait(800, a);
        s.show('w3'); ['g7.1', 'g7.2', 'g7.6'].forEach(r => s.mark(r, 'good'));
        await s.wait(600, a);
        s.col('g7', 1, null); s.show('ans7');
        await s.wait(500, a);
        s.show('f7'); s.show('s7');
      } },
    { short: 'Recap', kind: 'recap', title: 'Recap',
      body: ['Constraints are rules the DBMS checks on every change. Domain constraints limit a column\'s values, entity integrity protects the primary key, and foreign keys enforce referential integrity, with ON DELETE and ON UPDATE deciding what happens to child rows. Next, in Lesson 8, we write all of this with CREATE and ALTER TABLE.'],
      blocks: [{ type: 'checklist', items: ['A **constraint** is a rule in the table design; a change that breaks it is refused.', '**Domain**: data type, NOT NULL, CHECK (CHECK lets NULL through). **DEFAULT** fills a column left out of an INSERT.', '**Entity integrity**: the primary key is unique and never NULL. **Referential integrity**: a foreign key is NULL or matches a row of the parent table.', 'A **foreign key** may repeat, may be NULL, may refer to its own table, and a table can have many. Primary key: one per table, unique, not null.', 'Parent delete or update: **NO ACTION** (default) / **RESTRICT** refuse it, **CASCADE** spreads it, **SET NULL** empties the child\'s key. Follow cascade chains wave by wave.'] }],
      run(s) {
        ['h7', 'g7', 'w0', 'w1', 'w2', 'w3', 'ans7', 'f7', 's7'].forEach(i => s.hide(i));
        for (let i = 0; i < 7; i++) { s.show('kb' + i); s.show('kt' + i); }
        s.hl('kb5', false); s.show('next8');
      } },
  ],
});
