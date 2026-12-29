/* Lesson 6: Keys: Super, Candidate, Primary, Alternate, Composite.
 * Sources for facts (all opened Dec 2026):
 *  - Silberschatz, Korth & Sudarshan, Database System Concepts 7e, slides ch. 2, "Keys" (db-book.com): superkey = values
 *    "sufficient to identify a unique tuple of each possible relation r(R)"; candidate key = minimal superkey; one candidate
 *    key is selected as the primary key.
 *  - PostgreSQL docs 5.5.3–5.5.4 (ddl-constraints): unique = unique among all rows; two NULLs are not equal by default;
 *    primary key = unique and not null, at most one per table, creates a unique B-tree index, default target of foreign keys.
 *  - MySQL 8.4 docs, CREATE TABLE: PRIMARY KEY columns are NOT NULL (implicitly), only one per table, multi-column key needs a
 *    separate PRIMARY KEY(...) clause; a UNIQUE index "permits multiple NULL values"; keep the primary key short (InnoDB).
 *    MySQL 8.4 docs, InnoDB clustered index: the PRIMARY KEY is the clustered index; add an auto-increment column if no
 *    natural unique non-null column exists.
 *  - Microsoft SQL Server docs (unique constraints; primary and foreign key constraints): UNIQUE allows NULL but "only one
 *    null value is allowed per column"; UNIQUE gets a nonclustered index by default and can be referenced by a FOREIGN KEY;
 *    PRIMARY KEY gets a clustered index if the table has none; one primary key per table; its columns are NOT NULL.
 *  - SQLite docs, CREATE TABLE: NULLs are distinct for UNIQUE; a known quirk lets NULL into some PRIMARY KEY columns.
 *  - Wikipedia "Surrogate key" (not derived from application data, unlike a natural key) and "Composite key" (compound key).
 *  - GATE PYQs from GATE Overflow: 1994 Q3.7, 2011 Q12, 2014 S2 Q21/Q22, 2014 S3 Q22, 2022 Q21, 2026 S1 Q55 (see questions.js).
 * Interview wordings: see questions.js (each with its source). Sample rows: the course's own sample DB (assets/js/sampledb.js).
 * Every count in step 7 was checked with a brute-force script over all column subsets.
 */
DBMS.lesson({
  id: 'keys',
  summary: 'Why tables need keys, what super, candidate, primary, alternate, composite and unique keys are, primary key vs unique key, and how GATE asks you to count super keys.',
  minutes: 14,
  askedAs: [
    { q: '"What is the difference between primary key constraint and unique key constraint?"', src: 'Wipro technical interview questions, Q2 (PrepInsta)' },
    { q: '"What is the difference between a Primary Key and Unique Key in SQL?"', src: 'Accenture technical interview questions, Q2 (PrepInsta)' },
    { q: '"What are the different types of Keys in Database Management Systems?"', src: 'Accenture technical interview questions, Q11 (PrepInsta)' },
    { q: '"What is a unique key?"', src: 'Capgemini technical interview questions for freshers, Q18 (PrepInsta)' },
    { q: '"What is the difference between a superkey and a candidate key?"', src: 'GeeksforGeeks DBMS interview questions, Q41' },
    { q: '"The maximum number of superkeys for the relation schema R(E,F,G,H) with E as the key is ____."', src: 'GATE CSE 2014 Set 2 Q21 (GATE Overflow)' },
  ],
  goals: [
    { text: 'Why every table needs a key, and why a key is a rule, not luck in today\'s data', step: 1 },
    { text: 'Super key vs candidate key (a minimal super key)', step: 2 },
    { text: 'Primary key, alternate key, and natural vs surrogate keys', step: 3 },
    { text: 'Composite keys made of two or more columns', step: 4 },
    { text: 'Primary key vs unique key, the most asked comparison', step: 5 },
    { text: 'Counting super keys the way GATE asks it', step: 7 },
  ],
  build(s) {
    // step 1: which column identifies one student?
    s.grid('stu1', 400, 70, { title: 'Student', cols: ['roll_no', 'name', 'city', 'cgpa'], w: [90, 170, 120, 70], key: [0],
      rows: [[101, 'Aarav Sharma', 'Pune', 8.7], [102, 'Diya Patel', 'Ahmedabad', 9.1], [103, 'Rohan Iyer', 'Chennai', 7.4], [104, 'Sneha Kulkarni', 'Pune', 6.9], [105, 'Kabir Singh', 'Lucknow', 7.8]] });
    s.tag('q1', 400, 298, 'Which column points to exactly ONE student?', 'title');
    s.tag('t1c', 400, 346, 'city ✗   "Pune" appears twice (101 and 104)', 'bad');
    s.tag('t1n', 400, 392, 'name ✗   unique today, but a second "Aarav Sharma" can join next year', 'bad');
    s.tag('t1r', 400, 438, 'roll_no ✓   the college never gives one number to two students', 'good');
    s.tag('t1k', 400, 498, 'A key must hold for every row the table can ever have, not just today\'s rows', 'note');
    // step 2: super keys and candidate keys of Department
    s.grid('dep2', 400, 70, { title: 'Department  (rule: ids and names never repeat)', cols: ['dept_id', 'dept_name', 'building', 'budget'], w: [90, 170, 110, 100],
      rows: [[10, 'Computer Science', 'A Block', 900000], [20, 'Electronics', 'B Block', 650000], [30, 'Mechanical', 'C Block', 500000], [40, 'Civil', 'C Block', 420000]] });
    s.tag('h2a', 200, 272, 'Super keys: never repeat', 'title');
    s.tag('h2b', 590, 272, 'Candidate keys: minimal', 'title');
    ['{dept_id}', '{dept_name}', '{dept_id, building}', '{dept_name, budget}', '{dept_id, dept_name, building}'].forEach((t, i) => s.tag('sk2' + i, 200, 318 + i * 42, t, 'code'));
    s.tag('sk2n', 200, 532, '… 12 super keys in all (count them in step 7)', 'plain');
    s.tag('ck20', 590, 318, '{dept_id}', 'good'); s.tag('ck21', 590, 360, '{dept_name}', 'good');
    s.tag('m2', 590, 410, 'Minimal: drop any column and it stops being unique', 'note');
    s.tag('x2a', 590, 460, '{building} ✗   "C Block" repeats', 'bad');
    s.tag('x2b', 590, 506, '{budget} ✗   unique today only by chance', 'bad');
    // step 3: super ⊇ candidate ⊇ primary, and the chosen key
    s.ring('rS', 220, 300, 200, '', '#94a3b8');
    s.ring('rC', 220, 350, 135, '', '#60a5fa');
    s.ring('rP', 220, 395, 75, '', '#2dd4bf');
    s.tag('rSl', 220, 134, 'Super keys (12)', 'plain');
    s.tag('rCl', 220, 250, 'Candidate keys (2)', 'plain');
    s.tag('rPl', 220, 366, 'Primary key (1)', 'plain');
    s.tag('sk3', 220, 182, '{dept_id, building} …', 'code');
    s.tag('ak3', 220, 290, 'alternate: {dept_name}', 'code');
    s.tag('pk3', 220, 412, '{dept_id}', 'good');
    s.grid('dep3', 615, 120, { title: 'Department', cols: ['dept_id', 'dept_name'], w: [90, 160], key: [0],
      rows: [[10, 'Computer Science'], [20, 'Electronics'], [30, 'Mechanical'], [40, 'Civil']] });
    s.tag('p3a', 615, 320, 'PRIMARY KEY (dept_id)', 'good');
    s.tag('p3b', 615, 364, 'dept_name: UNIQUE NOT NULL', 'note');
    s.tag('p3c', 615, 420, 'Pick one that is never NULL, never changes, short', 'plain');
    s.tag('p3d', 615, 470, 'Foreign key (Lesson 7): Student.dept_id → here', 'plain');
    // step 4: composite key in Enrollment
    s.grid('enr4', 400, 70, { title: 'Enrollment', cols: ['roll_no', 'course_id', 'semester', 'grade'], w: [90, 110, 120, 80], key: [0, 1, 2], hide: [5],
      rows: [[101, 'CS201', '2026-ODD', 'A'], [101, 'CS202', '2026-ODD', 'B'], [102, 'CS201', '2026-ODD', 'O'], [103, 'CS201', '2026-ODD', 'C'], [103, 'EC201', '2026-ODD', 'B'], [103, 'CS201', '2027-EVEN', '—']] });
    s.tag('n4', 680, 278, 'takes it again', 'note');
    s.tag('t4a', 400, 332, 'roll_no alone ✗   101 appears twice', 'bad');
    s.tag('t4b', 400, 374, 'course_id alone ✗   CS201 repeats', 'bad');
    s.tag('t4c', 400, 416, '(roll_no, course_id) ✗   103 takes CS201 again next year', 'bad');
    s.tag('t4d', 400, 458, '(roll_no, course_id, semester) ✓   never repeats', 'good');
    s.tag('t4e', 400, 512, 'PRIMARY KEY (roll_no, course_id, semester)', 'code');
    // step 5: primary key vs unique key
    s.tag('h5a', 210, 56, 'PRIMARY KEY (dept_id)', 'title'); s.tag('h5b', 590, 56, 'UNIQUE (dept_name)', 'title');
    const rows5 = [['No duplicate values', 'No duplicate values', ''], ['NULL is never allowed', 'NULL allowed (unless NOT NULL)', 'note'], ['Exactly one per table', 'Many per table', 'note'],
      ['The row\'s main identity', 'Other unique facts: email, phone', ''], ['SQL Server: clustered index', 'SQL Server: nonclustered index', '']];
    rows5.forEach(([l, r, c], i) => { s.tag('l5' + i, 210, 112 + i * 74, l, c); s.tag('r5' + i, 590, 112 + i * 74, r, c); });
    s.tag('f5', 400, 488, 'Primary key = UNIQUE + NOT NULL, chosen as the main identity', 'good');
    s.tag('s5', 400, 532, 'Both build a unique index, and a foreign key can refer to either', 'plain');
    // step 6 + 8: all the keys on one page
    const K = [['Super key', '#475569', '{dept_id}, {dept_id, building}, …: any set that never repeats'], ['Candidate key', '#1d4ed8', '{dept_id}, {dept_name}: the minimal super keys'],
      ['Primary key', '#0f766e', '{dept_id}: the chosen candidate key, never NULL'], ['Alternate key', '#6d28d9', '{dept_name}: a candidate key that was not chosen'],
      ['Composite key', '#9a3412', '(roll_no, course_id, semester): two or more columns'], ['Unique key', '#a16207', 'UNIQUE constraint: no duplicates, NULL allowed'],
      ['Foreign key', '#334f8a', 'Student.dept_id → Department.dept_id (Lesson 7)']];
    K.forEach(([name, col, ex], i) => { s.bar('kb' + i, 140, 70 + i * 68, 210, 46, name, col); s.tag('kt' + i, 520, 70 + i * 68, ex, ''); });
    s.tag('next8', 400, 535, 'Next: foreign keys and integrity constraints (Lesson 7)', 'good');
    // step 7: counting super keys with two candidate keys
    s.tag('h7', 400, 46, 'Department: n = 4 columns, candidate keys {dept_id} and {dept_name}', 'title');
    s.ring('vA', 310, 270, 150, '', '#2dd4bf');
    s.ring('vB', 490, 270, 150, '', '#a78bfa');
    s.tag('vAl', 265, 98, 'contain dept_id: 2³ = 8', '');
    s.tag('vBl', 535, 98, 'contain dept_name: 2³ = 8', '');
    s.tag('a7', 228, 280, 'only dept_id: 4', '');
    s.tag('b7', 400, 280, 'both: 4', 'note');
    s.tag('c7', 572, 280, 'only dept_name: 4', '');
    s.tag('f7', 400, 462, '8 + 8 − 4 = 12 super keys', 'big');
    s.tag('g7', 400, 514, 'One candidate key of k columns: 2^(n − k) super keys', 'code');
  },
  steps: [
    { short: 'Why keys', kind: 'why', title: 'Why every table needs a key',
      body: ['A college table can have thousands of rows. To change one student\'s CGPA, the database must find exactly that student\'s row, and no other.',
        'A **key** is a column, or a set of columns, whose values never repeat in two rows. City is not a key, because two students live in Pune. Name looks unique today, but a second Aarav Sharma could join next year. The roll number is a key, because the college never gives one number to two students.',
        'So a key is a rule the designer decides from the meaning of the data. It must hold for every row the table could ever have, not just for the rows of today.'],
      blocks: [
        { type: 'code', lines: ['SELECT roll_no, name FROM Student WHERE city = \'Pune\';   -- 2 rows: city is not a key', 'SELECT roll_no, name FROM Student WHERE roll_no = 101;   -- 1 row: roll_no is a key'], try: true, caption: 'Press "Try it": the Playground shows both results.' },
        { type: 'callout', tone: 'insight', title: 'A key is a rule, not a coincidence', text: 'The classic textbook (Silberschatz, Korth and Sudarshan) says a superkey must identify a unique row "of each possible relation". GATE 1994 asked: if one instance has different values of A in every row, can you conclude that A is a candidate key? The answer is no. One snapshot of the data cannot prove a key.' },
      ],
      async run(s, a) {
        s.show('stu1'); s.show('q1');
        await s.wait(600, a);
        s.col('stu1', 2, 'hl'); s.mark('stu1.0', 'bad'); s.mark('stu1.3', 'bad'); s.show('t1c');
        await s.wait(900, a);
        s.col('stu1', 2, null); s.mark('stu1.0', null); s.mark('stu1.3', null);
        s.col('stu1', 1, 'hl'); s.show('t1n');
        await s.wait(900, a);
        s.col('stu1', 1, null); s.col('stu1', 0, 'hl'); s.show('t1r');
        await s.wait(600, a);
        s.show('t1k');
      } },
    { short: 'Super & candidate', kind: 'concept', title: 'Super keys and candidate keys',
      body: ['A **super key** is any set of one or more columns that identifies every row uniquely. In Department, dept_id is a super key. So is dept_id together with building, because adding extra columns never breaks uniqueness.',
        'A **candidate key** is a *minimal* super key: remove any one of its columns and it stops being unique. Department has two candidate keys, dept_id and dept_name. The pair dept_id and building is a super key, but not a candidate key, because building is extra.',
        'Building is not a key at all, because C Block appears twice. Budget happens to be different in every row today, but no rule promises that, so it is not a key either.'],
      blocks: [
        { type: 'table', head: ['Set of columns', 'Super key?', 'Candidate key?'], rows: [['{dept_id}', 'Yes', 'Yes (minimal)'], ['{dept_name}', 'Yes', 'Yes (minimal)'], ['{dept_id, building}', 'Yes', 'No: building is extra'], ['{dept_id, dept_name}', 'Yes', 'No: either one alone is enough'], ['{building}', 'No: C Block repeats', 'No'], ['{budget}', 'No: no rule keeps it unique', 'No']], caption: 'Every candidate key is a super key, but not every super key is a candidate key.' },
        { type: 'callout', tone: 'note', title: 'Prime attributes (a word you will need later)', text: 'A column that is part of at least one candidate key is called a **prime attribute**: here dept_id and dept_name. GATE CSE 2014 asked for this definition, and the normal forms (Lessons 27–28) depend on it.' },
      ],
      async run(s, a) {
        ['stu1', 'q1', 't1c', 't1n', 't1r', 't1k'].forEach(i => s.hide(i));
        s.show('dep2');
        await s.wait(500, a);
        s.show('h2a');
        const cols = [[0], [1], [0, 2], [1, 3], [0, 1, 2]];
        for (let i = 0; i < 5; i++) {
          [0, 1, 2, 3].forEach(c => s.col('dep2', c, cols[i].includes(c) ? 'hl' : null));
          s.show('sk2' + i); await s.wait(450, a);
        }
        s.show('sk2n');
        [0, 1, 2, 3].forEach(c => s.col('dep2', c, null));
        s.show('h2b'); s.show('ck20'); s.show('ck21'); s.show('m2');
        await s.wait(600, a);
        s.col('dep2', 2, 'hl'); s.mark('dep2.2', 'bad'); s.mark('dep2.3', 'bad'); s.show('x2a');
        await s.wait(800, a);
        s.col('dep2', 2, null); s.mark('dep2.2', null); s.mark('dep2.3', null);
        s.col('dep2', 3, 'hl'); s.show('x2b');
        await s.wait(800, a);
        s.col('dep2', 3, null); s.col('dep2', 0, 'hl'); s.col('dep2', 1, 'hl');
      } },
    { short: 'Primary & alternate', kind: 'concept', title: 'Primary key and alternate keys: choose one candidate',
      body: ['A table can have several candidate keys, but the designer picks just one as the **primary key**: the main way to identify a row. For Department we pick dept_id. It is short, it never changes, and it can never be empty.',
        'The candidate keys that were not picked are **alternate keys**. dept_name is an alternate key. It is still unique, so we protect it with UNIQUE and NOT NULL. A table has exactly one primary key, but it can have many alternate keys.',
        'Other tables point to the primary key. The dept_id column in Student stores a department\'s id: that is a **foreign key**, the topic of Lesson 7.'],
      blocks: [
        { type: 'code', lines: ['CREATE TABLE Department (', '  dept_id    INTEGER PRIMARY KEY,           -- primary key', '  dept_name  VARCHAR(40) NOT NULL UNIQUE,   -- alternate key', '  building   VARCHAR(20),', '  budget     INTEGER CHECK (budget > 0)', ');'], caption: 'This is how the course\'s sample database defines Department.' },
        { type: 'code', lines: ['SELECT * FROM Department WHERE dept_name = \'Civil\';   -- an alternate key also finds exactly one row'], try: true },
        { type: 'callout', tone: 'tip', title: 'Choosing the primary key, and natural vs surrogate keys', text: 'Pick a candidate key that is never NULL, rarely or never changes, and is short (the MySQL manual advises keeping the primary key short). A **natural key** comes from real data, like an email address. A **surrogate key** is a value the system makes up, like an auto-increment id; the MySQL manual says to add one when no natural column is unique and non-null.' },
      ],
      async run(s, a) {
        ['dep2', 'h2a', 'h2b', 'sk20', 'sk21', 'sk22', 'sk23', 'sk24', 'sk2n', 'ck20', 'ck21', 'm2', 'x2a', 'x2b'].forEach(i => s.hide(i));
        s.show('rS'); s.show('rSl'); s.show('sk3');
        await s.wait(500, a);
        s.show('rC'); s.show('rCl'); s.show('ak3');
        await s.wait(500, a);
        s.show('rP'); s.show('rPl'); s.show('pk3');
        await s.wait(500, a);
        s.show('dep3'); s.col('dep3', 0, 'hl'); s.show('p3a');
        await s.wait(500, a);
        s.show('p3b'); s.show('p3c');
        await s.wait(400, a);
        s.show('p3d');
      } },
    { short: 'Composite key', kind: 'example', title: 'Composite key: when one column is not enough',
      body: ['Sometimes no single column is unique. In Enrollment, one student takes many courses, and one course has many students. So neither roll_no nor course_id can identify a row on its own.',
        'A key made of two or more columns is a **composite key**. Our college lets a student take the same course again in a later semester, so the sample database uses three columns together: roll_no, course_id and semester. Each column repeats, but the combination never does.'],
      blocks: [
        { type: 'code', lines: ['-- The same student, course and semester again: rejected', 'INSERT INTO Enrollment VALUES (101, \'CS201\', \'2026-ODD\', \'B\');'], try: true, caption: 'SQLite answers "UNIQUE constraint failed": a primary key never accepts a duplicate.' },
        { type: 'code', lines: ['-- Same student and course, new semester: a new combination, accepted', 'INSERT INTO Enrollment VALUES (103, \'CS201\', \'2027-EVEN\', NULL);', 'SELECT * FROM Enrollment WHERE roll_no = 103;'], try: true },
        { type: 'callout', tone: 'note', title: 'Composite or compound?', text: 'Most interview pages use the two words for the same thing. Some sources give "compound key" a narrower meaning (Wikipedia: a composite key whose parts are each foreign keys). Write a composite primary key as a separate clause, `PRIMARY KEY (roll_no, course_id, semester)`, not by putting PRIMARY KEY after each column.' },
      ],
      async run(s, a) {
        ['rS', 'rC', 'rP', 'rSl', 'rCl', 'rPl', 'sk3', 'ak3', 'pk3', 'dep3', 'p3a', 'p3b', 'p3c', 'p3d'].forEach(i => s.hide(i));
        s.show('enr4');
        await s.wait(500, a);
        s.col('enr4', 0, 'hl'); s.mark('enr4.0', 'bad'); s.mark('enr4.1', 'bad'); s.show('t4a');
        await s.wait(800, a);
        s.col('enr4', 0, null); s.mark('enr4.0', null); s.mark('enr4.1', null);
        s.col('enr4', 1, 'hl'); ['enr4.0', 'enr4.2', 'enr4.3'].forEach(r => s.mark(r, 'bad')); s.show('t4b');
        await s.wait(800, a);
        ['enr4.0', 'enr4.2'].forEach(r => s.mark(r, null));
        s.col('enr4', 0, 'hl'); s.show('enr4.5'); s.mark('enr4.5', 'new'); s.show('n4'); s.show('t4c');
        await s.wait(900, a);
        s.mark('enr4.3', null); s.col('enr4', 2, 'hl'); s.show('t4d');
        await s.wait(500, a);
        s.show('t4e');
      } },
    { short: 'PK vs unique', kind: 'compare', title: 'Primary key vs unique key',
      body: ['This is one of the most asked questions at service companies. Both constraints stop duplicate values, and the database builds an index for each of them.',
        'The differences are simple. A primary key can never be NULL, and a table has only one. A unique key can hold NULL, and a table can have many. In one line: a primary key is unique plus not null, and it is the main identity of the row.'],
      blocks: [
        { type: 'table', head: ['', 'Primary key', 'Unique key'], rows: [['Duplicate values', 'Not allowed', 'Not allowed'], ['NULL', 'Never (its columns become NOT NULL)', 'Allowed, unless you also write NOT NULL'], ['How many per table', 'Only one', 'Many'], ['Purpose', 'Main identity of the row; the default target of foreign keys', 'Other values that must not repeat (email, phone)'], ['Index it creates', 'A unique index (SQL Server: clustered by default; MySQL InnoDB: the clustered index)', 'A unique index (SQL Server: nonclustered by default)']], caption: 'From the PostgreSQL, MySQL 8.4 and Microsoft SQL Server documentation.' },
        { type: 'callout', tone: 'warning', title: 'How many NULLs can a unique key hold? Sources disagree', text: 'GeeksforGeeks says at most one NULL. That is SQL Server\'s rule: Microsoft\'s docs allow "only one null value" per column. PostgreSQL, MySQL and SQLite allow many NULLs in a UNIQUE column, because one NULL is not equal to another (DataCamp lists Oracle with them). A safe interview answer: "A unique key allows NULL; SQL Server allows only one."' },
        { type: 'code', lines: ['-- dept_name is UNIQUE: a second \'Civil\' is rejected', 'INSERT INTO Department VALUES (50, \'Civil\', \'D Block\', 300000);'], try: true },
        { type: 'code', lines: ['-- A UNIQUE column without NOT NULL: SQLite accepts many NULLs', 'CREATE TABLE Contact (', '  roll_no INTEGER PRIMARY KEY,', '  email   VARCHAR(50) UNIQUE', ');', 'INSERT INTO Contact VALUES (101, \'aarav@college.edu\'), (102, NULL), (103, NULL);', 'SELECT * FROM Contact;'], try: true, caption: 'The table lives only in the Playground; "Reset database" removes it.' },
      ],
      async run(s, a) {
        ['enr4', 'enr4.5', 'n4', 't4a', 't4b', 't4c', 't4d', 't4e'].forEach(i => s.hide(i));
        s.show('h5a'); s.show('h5b');
        for (let i = 0; i < 5; i++) { await s.wait(380, a); s.show('l5' + i); s.show('r5' + i); }
        await s.wait(400, a);
        s.show('f5'); s.show('s5');
      } },
    { short: 'Interview answer', kind: 'interview', title: 'How to answer key questions in an interview',
      body: ['Interviewers usually start with "what are the types of keys", then ask primary key versus unique key. Define each key in one line, give one example from the same table, and stop.'],
      blocks: [
        { type: 'say', title: 'Definition', text: 'A key is one or more columns that uniquely identify each row of a table. A super key is any such set, a candidate key is a minimal super key, and the primary key is the candidate key we choose as the main identifier: it must be unique and not null, and a table has only one.' },
        { type: 'say', title: '30-second answer: types of keys', text: 'Keys identify rows uniquely. A super key is any set of columns that is unique for every row, like dept_id, or dept_id with building. A candidate key is a minimal super key; the Department table has two, dept_id and dept_name. We choose one as the primary key, dept_id, which must be unique and not null, and only one is allowed per table. The other candidate key, dept_name, becomes an alternate key, protected with a UNIQUE constraint. A composite key uses two or more columns, like roll number, course and semester in Enrollment. And a foreign key refers to another table\'s primary key, like dept_id in Student.' },
        { type: 'qa', items: [
          { q: 'Primary key vs unique key?', a: 'Both stop duplicates. A primary key allows no NULL, there is only one per table, and it is the main identity that foreign keys point to. A unique key allows NULL (SQL Server: only one NULL; PostgreSQL and MySQL: many), and a table can have many unique keys.' },
          { q: 'Super key vs candidate key?', a: 'A super key is any set of columns that identifies rows uniquely, possibly with extra columns. A candidate key is a minimal super key: no column can be removed. Every candidate key is a super key, not the other way round.' },
          { q: 'What is a composite key?', a: 'A key made of two or more columns, used when no single column is unique. Example: (roll_no, course_id, semester) in Enrollment.' },
          { q: 'What is an alternate key?', a: 'A candidate key that was not chosen as the primary key, like dept_name in Department. It is usually declared UNIQUE NOT NULL.' },
          { q: 'Can a table have two primary keys? Can a primary key be NULL?', a: 'No to both. A table has one primary key, though it may span several columns, and primary key columns are always NOT NULL.' },
          { q: 'What is a surrogate key?', a: 'A key the system makes up, like an auto-increment id, used when no natural column is a good key. A natural key comes from real data, like an email.' },
        ] },
      ],
      async run(s, a) {
        ['h5a', 'h5b', 'f5', 's5', 'l50', 'l51', 'l52', 'l53', 'l54', 'r50', 'r51', 'r52', 'r53', 'r54'].forEach(i => s.hide(i));
        for (let i = 0; i < 7; i++) { s.show('kb' + i); s.show('kt' + i); await s.wait(300, a); }
        s.hl('kb2');
      } },
    { short: 'GATE drill', kind: 'drill', title: 'GATE drill: counting super keys',
      body: ['GATE likes to ask how many super keys a table has. Take a table with n columns and one candidate key of k columns. Every super key must contain the whole key. Each of the other columns can be in or out, so the count is two raised to the number of other columns.',
        'With two candidate keys, count the super keys of each, then subtract the sets you counted twice: the ones that contain both keys. For Department, eight sets contain dept_id, eight contain dept_name, and four contain both. Eight plus eight minus four gives twelve.'],
      blocks: [
        { type: 'formula', text: 'One candidate key:  super keys = 2^(n − k)', note: 'n = columns in the table, k = columns in the key. Example: R(E, F, G, H) with key E gives 2^(4 − 1) = 8 (GATE CSE 2014 Set 2 Q21).' },
        { type: 'formula', text: 'Two candidate keys X and Y:  S(X) + S(Y) − S(X ∪ Y)', note: 'S(Z) = 2^(n − size of Z) counts the super keys that contain every column of Z.' },
        { type: 'steps', items: ['GATE CSE 2026 Set 1 Q55: R(A, B, C, D) has exactly two candidate keys, {A, B} and {A, C}. How many super keys?', 'Sets that contain A and B: 2^(4 − 2) = 4 (AB, ABC, ABD, ABCD).', 'Sets that contain A and C: 2^(4 − 2) = 4 (AC, ABC, ACD, ABCD).', 'Counted twice, the sets that contain A, B and C: 2^(4 − 3) = 2 (ABC, ABCD).', 'Answer: 4 + 4 − 2 = **6**, which matches GATE Overflow\'s answer.'] },
        { type: 'callout', tone: 'mistake', text: 'Do not forget the key itself, and do not count the empty set. With E as the only key of R(E, F, G, H), E alone is a super key too, so the answer is 8 (not 7, and not 15).' },
        { type: 'callout', tone: 'exam', title: 'Where this is asked', text: 'GATE CSE asked numerical key questions in 2013, 2014 (two questions), 2022 and 2026. ISRO 2014, UGC NET (2008, 2016, 2022, 2025, 2026), NIELIT and the IBPS SO IT mains (2023 cycle) asked definitions. When the keys are not given, you first find them from functional dependencies with attribute closure (Lesson 26). Section E of the question bank has these questions with answers.' },
      ],
      async run(s, a) {
        for (let i = 0; i < 7; i++) { s.hide('kb' + i); s.hide('kt' + i); }
        s.hl('kb2', false);
        s.show('h7');
        await s.wait(400, a);
        s.show('vA'); s.show('vAl'); s.show('a7');
        await s.wait(700, a);
        s.show('vB'); s.show('vBl'); s.show('c7');
        await s.wait(700, a);
        s.show('b7');
        await s.wait(600, a);
        s.show('f7'); s.show('g7');
      } },
    { short: 'Recap', kind: 'recap', title: 'Recap',
      body: ['Keys tell rows apart. Super keys are any unique sets of columns, candidate keys are the minimal ones, the primary key is the one we choose, and the rest are alternate keys. Next, in Lesson 7, foreign keys link tables, and integrity constraints keep the data correct.'],
      blocks: [{ type: 'checklist', items: ['**Super key**: any set of columns that never repeats. **Candidate key**: a minimal super key.', '**Primary key**: the chosen candidate key: unique, never NULL, only one per table. The other candidate keys are **alternate keys**.', '**Composite key**: two or more columns together, like (roll_no, course_id, semester).', '**Primary key vs unique key**: both stop duplicates; a unique key allows NULL (SQL Server: only one) and a table can have many.', 'GATE: one key of k columns in n columns gives 2^(n − k) super keys; with two keys, add both counts and subtract the overlap.'] }],
      run(s) {
        ['h7', 'vA', 'vB', 'vAl', 'vBl', 'a7', 'b7', 'c7', 'f7', 'g7'].forEach(i => s.hide(i));
        for (let i = 0; i < 7; i++) { s.show('kb' + i); s.show('kt' + i); }
        s.hl('kb2', false); s.show('next8');
      } },
  ],
});
