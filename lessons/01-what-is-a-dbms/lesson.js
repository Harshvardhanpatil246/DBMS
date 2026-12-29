/* Lesson 1: Data, Database and DBMS.
 * Sources for facts: Silberschatz, Korth & Sudarshan, Database System Concepts 7e, ch. 1 (purpose of database systems:
 * redundancy and inconsistency, difficulty in accessing data, data isolation, integrity, atomicity, concurrent access,
 * security). Interview wordings: see questions.js (each with its source). Sample rows: the course's own sample DB.
 */
DBMS.lesson({
  id: 'what-is-a-dbms',
  summary: 'What data, a database and a DBMS are, why we stopped keeping data in plain files, and how to answer "What is DBMS?" in an interview.',
  minutes: 12,
  askedAs: [
    { q: '"Are you familiar with DBMS? If yes, what is it?"', src: 'Wipro NTH technical interview questions, Q20 (PrepInsta)' },
    { q: '"List different advantages of DBMS."', src: 'TCS technical interview questions, Q13 (PrepInsta)' },
    { q: '"What are the advantages of DBMS?"', src: 'Cognizant GenC interview experience 2025, round 3 (PrepInsta)' },
    { q: '"What is RDBMS?"', src: 'Infosys interview questions, non-CS section, Q1 (PrepInsta)' },
    { q: '"Define the following terms: DBMS, query, SQL?"', src: 'Accenture technical interview questions, Q21 (PrepInsta)' },
  ],
  goals: [
    { text: 'The difference between data, information and a database', step: 1 },
    { text: 'The problems of keeping data in plain files', step: 2 },
    { text: 'What a DBMS does, and how an app talks to it', step: 4 },
    { text: 'DBMS vs file system, and what an RDBMS is', step: 6 },
    { text: 'The interview answer for "What is DBMS?"', step: 7 },
  ],
  build(s) {
    // step 1: raw data → a table
    s.tag('d1', 120, 110, 'Aarav', 'note'); s.tag('d2', 230, 80, '8.7', 'note'); s.tag('d3', 300, 140, 'Pune', 'note'); s.tag('d4', 170, 175, '101', 'note');
    s.tag('lraw', 210, 240, 'Raw data: facts with no meaning yet', 'plain');
    s.link('ar1', [350, 150], [420, 150]);
    s.grid('stu', 590, 92, { title: 'Student (a table in the college database)', cols: ['roll_no', 'name', 'city', 'cgpa'], w: [80, 130, 100, 70], key: [0],
      rows: [[101, 'Aarav Sharma', 'Pune', 8.7], [102, 'Diya Patel', 'Ahmedabad', 9.1], [103, 'Rohan Iyer', 'Chennai', 7.4], [104, 'Sneha Kulkarni', 'Pune', 6.9]] });
    s.tag('linfo', 590, 290, 'Organised data → information you can ask questions about', 'good');
    s.tag('ldb', 400, 380, 'Database = an organised collection of related data (many such tables)', '');
    s.tag('lq', 400, 430, 'Who has CGPA above 8?  →  Aarav, Diya', 'code');
    // step 2: life with plain files
    s.node('f1', 160, 120, '📄', 'fees.xlsx', { w: 92, h: 64, iconSize: 28 });
    s.node('f2', 400, 120, '📄', 'library.csv', { w: 92, h: 64, iconSize: 28 });
    s.node('f3', 640, 120, '📄', 'hostel.txt', { w: 92, h: 64, iconSize: 28 });
    s.tag('c1', 160, 215, 'Aarav · Pune', ''); s.tag('c2', 400, 215, 'Aarav · Pune', ''); s.tag('c3', 640, 215, 'Aarav · Mumbai', 'bad');
    s.tag('p1', 400, 300, 'The same student stored 3 times → redundancy', 'bad');
    s.tag('p2', 400, 345, 'The copies disagree (Pune or Mumbai?) → inconsistency', 'bad');
    s.tag('p3', 400, 390, 'A new question needs a new program → hard to access data', 'bad');
    s.tag('p4', 400, 435, 'Two clerks edit at once → one change is lost', 'bad');
    s.tag('p5', 400, 480, 'Whoever opens the file sees everything → weak security', 'bad');
    // step 3: the DBMS in the middle
    s.node('a1', 150, 95, '📱', 'Student app'); s.node('a2', 400, 95, '🧑‍💼', 'Admin office'); s.node('a3', 650, 95, '🏦', 'Fees portal');
    s.bar('dbms', 400, 265, 560, 64, 'DBMS software (e.g. MySQL, PostgreSQL, Oracle)', '#0f766e');
    s.node('db', 400, 410, '🗄️', 'Database: one shared copy of the data', { w: 96, h: 70 });
    s.link('k1', [150, 155], [250, 233]); s.link('k2', [400, 155], [400, 233]); s.link('k3', [650, 155], [550, 233]); s.link('k4', [400, 297], [400, 375]);
    s.tag('jobs', 400, 520, 'Stores · finds · protects · backs up · lets many users work at once', 'note');
    // step 4: one query, end to end
    s.node('app4', 110, 260, '📱', 'Student app');
    s.bar('dbms4', 400, 260, 190, 70, 'DBMS', '#0f766e');
    s.node('db4', 690, 260, '🗄️', 'Database files', { w: 96, h: 70 });
    s.link('m1', [158, 260], [305, 260]); s.link('m2', [495, 260], [642, 260]);
    s.tag('code4', 400, 110, 'SELECT name, cgpa FROM Student WHERE roll_no = 101;', 'code');
    s.packet('q4', 'SQL query', '#5eead4'); s.packet('r4', 'row', '#fbbf24');
    s.tag('chk4', 400, 350, '1 check permission  ·  2 find the row  ·  3 read it from disk', 'plain');
    s.grid('res4', 400, 395, { cols: ['name', 'cgpa'], w: [150, 80], rows: [['Aarav Sharma', 8.7]] });
    s.tag('note4', 400, 505, 'The app never opens the data files itself: it only talks to the DBMS', 'good');
    // step 5: file system vs DBMS
    s.tag('h5a', 215, 60, 'File system', 'title'); s.tag('h5b', 585, 60, 'DBMS', 'title');
    const rows5 = [['Data copied in many files', 'One shared copy'], ['Copies disagree', 'Constraints keep data correct'], ['New program for every question', 'Ask any question in SQL'], ['Edits overwrite each other', 'Transactions and locking'], ['All-or-nothing access, no backup', 'Permissions, backup, recovery']];
    rows5.forEach(([l, r], i) => { s.tag('fl' + i, 215, 120 + i * 78, l, 'bad'); s.tag('fr' + i, 585, 120 + i * 78, r, 'good'); });
    // step 6: RDBMS
    s.grid('stu6', 215, 110, { title: 'Student', cols: ['roll_no', 'name', 'dept_id'], w: [80, 140, 80], key: [0], fk: [2],
      rows: [[101, 'Aarav Sharma', 10], [103, 'Rohan Iyer', 20], [105, 'Kabir Singh', 30], [108, 'Meera Nair', 10]] });
    s.grid('dep6', 600, 110, { title: 'Department', cols: ['dept_id', 'dept_name'], w: [80, 160], key: [0],
      rows: [[10, 'Computer Science'], [20, 'Electronics'], [30, 'Mechanical']] });
    s.link('lk6', [365, 158], [480, 158], { dashed: true });
    s.tag('lk6t', 420, 300, 'Tables are linked through common columns (dept_id)', 'note');
    s.tag('pr6', 400, 365, 'RDBMS products', 'title');
    ['MySQL', 'PostgreSQL', 'Oracle', 'SQL Server', 'SQLite'].forEach((p, i) => s.bar('pb' + i, 136 + i * 132, 410, 118, 40, p, '#334f8a'));
    s.tag('nosql6', 400, 480, 'Not tables? Document or key-value stores (MongoDB, Redis) are NoSQL: Lesson 44', 'plain');
    // step 7 + 8: summary
    s.bar('w1', 180, 130, 230, 54, 'Data', '#475569'); s.bar('w2', 180, 220, 230, 54, 'Database', '#1d4ed8');
    s.bar('w3', 180, 310, 230, 54, 'DBMS', '#0f766e'); s.bar('w4', 180, 400, 230, 54, 'RDBMS', '#6d28d9');
    s.tag('m1t', 540, 130, 'Raw facts: 101, Aarav, 8.7', ''); s.tag('m2t', 540, 220, 'Organised, related data', '');
    s.tag('m3t', 540, 310, 'Software that manages the database', ''); s.tag('m4t', 540, 400, 'A DBMS that stores data in tables', '');
    s.tag('sum8', 400, 490, 'Interview: define → why (file problems) → example (MySQL, college / bank)', 'good');
  },
  steps: [
    { short: 'Data & database', kind: 'concept', title: 'From raw data to a database',
      body: ['**Data** is raw facts: 101, Aarav, Pune, 8.7. On their own they mean very little.',
        'Put them in order and they become **information**: student 101, Aarav, lives in Pune, CGPA 8.7. A **database** is an organised collection of related data, so that we can store it once and ask questions about it.'],
      blocks: [{ type: 'callout', tone: 'real', text: 'Your college keeps students, courses and fees in a database. A bank keeps accounts and transactions. UPI apps, food delivery and train booking all sit on databases.' }],
      async run(s, a) {
        ['d1', 'd2', 'd3', 'd4', 'lraw'].forEach(i => s.show(i));
        await s.wait(700, a);
        s.show('ar1'); s.show('stu'); s.show('linfo');
        await s.wait(600, a);
        s.show('ldb'); s.mark('stu.0', 'hl'); s.mark('stu.1', 'hl'); s.show('lq');
      } },
    { short: 'Before DBMS', kind: 'why', title: 'Life before a DBMS: data in plain files',
      body: ['Before database systems, each office kept its own files. The fees office, the library and the hostel each stored their own copy of every student.',
        'That causes real problems: the same data is stored many times, the copies start to disagree, every new question needs a new program, two people editing together lose changes, and anyone who opens a file can read all of it.'],
      blocks: [{ type: 'table', head: ['Problem', 'Meaning'], rows: [['Redundancy', 'The same data stored in many places'], ['Inconsistency', 'Copies of the same data do not match'], ['Hard access', 'Every new question needs a new program'], ['Concurrency', 'Two users editing at once overwrite each other'], ['Integrity and security', 'Rules (CGPA ≤ 10) and access control are hard to enforce']], caption: 'These are the classic reasons for database systems (Silberschatz, Korth & Sudarshan, ch. 1).' }],
      async run(s, a) {
        ['d1', 'd2', 'd3', 'd4', 'lraw', 'ar1', 'stu', 'linfo', 'ldb', 'lq'].forEach(i => s.hide(i));
        ['f1', 'f2', 'f3'].forEach(i => s.show(i));
        await s.wait(500, a);
        ['c1', 'c2', 'c3'].forEach(i => s.show(i));
        for (const p of ['p1', 'p2', 'p3', 'p4', 'p5']) { await s.wait(450, a); s.show(p); }
      } },
    { short: 'What a DBMS is', kind: 'concept', title: 'A DBMS sits between the apps and the data',
      body: ['A **Database Management System (DBMS)** is software that stores the database and controls every access to it. MySQL, PostgreSQL and Oracle are examples.',
        'All the apps share **one copy** of the data through the DBMS. The DBMS stores it, finds it quickly, checks permissions, keeps it correct, lets many users work at the same time, and takes backups.'],
      blocks: [{ type: 'callout', tone: 'insight', text: 'The classic textbook (Silberschatz, Korth and Sudarshan) defines a DBMS as a collection of interrelated data plus a set of programs to access that data.' }],
      async run(s, a) {
        ['f1', 'f2', 'f3', 'c1', 'c2', 'c3', 'p1', 'p2', 'p3', 'p4', 'p5'].forEach(i => s.hide(i));
        ['a1', 'a2', 'a3'].forEach(i => s.show(i));
        await s.wait(400, a);
        ['k1', 'k2', 'k3'].forEach(i => s.show(i)); s.show('dbms');
        await s.wait(500, a);
        s.show('k4'); s.show('db'); s.hl('dbms');
        await s.wait(400, a);
        s.show('jobs');
      } },
    { short: 'One query', kind: 'how', title: 'How an app gets data from a DBMS',
      body: ['The app never opens the data files. It sends a request, usually written in **SQL**, the standard language for relational databases.',
        'The DBMS checks that the user is allowed, finds the right row using its indexes, reads it from disk and sends back only the answer. A request like this is called a **query**.'],
      blocks: [{ type: 'code', lines: ['SELECT name, cgpa', 'FROM Student', 'WHERE roll_no = 101;   -- returns: Aarav Sharma, 8.7'], try: true, caption: 'Press "Try it" to run this on the sample database.' }],
      async run(s, a) {
        ['a1', 'a2', 'a3', 'k1', 'k2', 'k3', 'k4', 'dbms', 'db', 'jobs'].forEach(i => s.hide(i));
        ['app4', 'dbms4', 'db4', 'm1', 'm2', 'code4'].forEach(i => s.show(i));
        await s.wait(300, a);
        s.at('q4', 'app4'); s.show('q4');
        await s.move('q4', ['dbms4'], 900, a); s.hide('q4');
        s.hl('dbms4'); s.show('chk4');
        await s.wait(500, a);
        s.at('r4', 'db4'); s.show('r4');
        await s.move('r4', ['dbms4', 'app4'], 1300, a); s.hide('r4');
        s.show('res4'); s.mark('res4.0', 'good'); s.show('note4');
      } },
    { short: 'DBMS vs files', kind: 'compare', title: 'DBMS vs file system',
      body: ['This is one of the most asked comparisons. A file system just stores files. A DBMS manages the data inside them.',
        'With a DBMS you keep one shared copy, rules keep the data correct, you can ask any question in SQL, transactions stop edits from clashing, and you get permissions, backup and recovery.'],
      blocks: [{ type: 'table', head: ['', 'File system', 'DBMS'], rows: [['Redundancy', 'High: copies in many files', 'Controlled: one shared copy'], ['Consistency', 'Copies can disagree', 'Constraints keep data correct'], ['Access', 'Write a program for each question', 'Ask in SQL (a query language)'], ['Many users at once', 'Edits can overwrite each other', 'Transactions and locking'], ['Security', 'Whole file or nothing', 'Per-user permissions'], ['Backup and recovery', 'Manual', 'Built in']] },
        { type: 'callout', tone: 'tip', title: 'Disadvantages of a DBMS (often asked as a follow-up)', text: 'Cost of software and hardware, more complexity, the need for trained staff, and some extra overhead, which is not worth it for a tiny one-person file.' }],
      async run(s, a) {
        ['app4', 'dbms4', 'db4', 'm1', 'm2', 'code4', 'chk4', 'res4', 'note4'].forEach(i => s.hide(i));
        s.show('h5a'); s.show('h5b');
        for (let i = 0; i < 5; i++) { await s.wait(380, a); s.show('fl' + i); s.show('fr' + i); }
      } },
    { short: 'RDBMS', kind: 'concept', title: 'RDBMS: a DBMS that stores data in tables',
      body: ['A **Relational DBMS (RDBMS)** stores data in **tables**, also called relations. Tables are linked to each other through common columns, like `dept_id` here.',
        'MySQL, PostgreSQL, Oracle Database, Microsoft SQL Server and SQLite are all RDBMS products, and you use SQL with all of them. Databases that do not use tables, like MongoDB, are called NoSQL; they come in Lesson 44.'],
      blocks: [{ type: 'compare', left: { title: 'DBMS (general)', items: ['Any software that manages a database', 'Data can be files, documents, trees…', 'Example: a document store'] }, right: { title: 'RDBMS', items: ['Data in tables (rows and columns)', 'Tables linked by keys', 'SQL; examples: MySQL, PostgreSQL, Oracle'] } }],
      async run(s, a) {
        ['h5a', 'h5b', 'fl0', 'fl1', 'fl2', 'fl3', 'fl4', 'fr0', 'fr1', 'fr2', 'fr3', 'fr4'].forEach(i => s.hide(i));
        s.show('stu6'); s.show('dep6');
        await s.wait(500, a);
        s.show('lk6'); s.col('stu6', 2, 'hl'); s.col('dep6', 0, 'hl'); s.show('lk6t');
        await s.wait(500, a);
        s.show('pr6'); for (let i = 0; i < 5; i++) s.show('pb' + i);
        s.show('nosql6');
      } },
    { short: 'Interview answer', kind: 'interview', title: 'How to answer "What is DBMS?"',
      body: ['Keep it to about thirty seconds: define it, say why we need it, give one example, then stop and let the interviewer ask the next question.'],
      blocks: [
        { type: 'say', title: 'Definition', text: 'A DBMS is software that stores, organises and manages a database, and lets users and programs create, read, update and delete data safely, usually through SQL.' },
        { type: 'say', title: '30-second answer', text: 'A database is an organised collection of related data, and a DBMS is the software that manages it, like MySQL or Oracle. Earlier, data was kept in separate files, which caused duplicate and inconsistent data and made every new question need a new program. A DBMS keeps one shared copy, enforces rules, answers queries in SQL, handles many users at once with transactions, and controls access with backup and recovery. For example, a college keeps students, courses and fees in one database.' },
        { type: 'qa', items: [
          { q: 'What are the advantages of DBMS?', a: 'Less redundancy, consistent data, easy access through SQL, safe concurrent use (transactions), integrity rules, security (permissions), and backup and recovery.' },
          { q: 'What is RDBMS?', a: 'A DBMS that stores data in tables (relations) linked by keys, and is used with SQL. Examples: MySQL, PostgreSQL, Oracle, SQL Server.' },
          { q: 'Define DBMS, query and SQL.', a: 'DBMS: software that manages a database. Query: a request to read or change data. SQL: Structured Query Language, the standard language for writing queries on relational databases.' },
          { q: 'Disadvantages of DBMS?', a: 'Cost, complexity, need for trained people, and overhead that is not worth it for very small or simple data.' },
        ] },
      ],
      async run(s, a) {
        ['stu6', 'dep6', 'lk6', 'lk6t', 'pr6', 'nosql6', 'pb0', 'pb1', 'pb2', 'pb3', 'pb4'].forEach(i => s.hide(i));
        for (const [w, m] of [['w1', 'm1t'], ['w2', 'm2t'], ['w3', 'm3t'], ['w4', 'm4t']]) { s.show(w); s.show(m); await s.wait(350, a); }
        s.hl('w3');
      } },
    { short: 'Recap', kind: 'recap', title: 'Recap',
      body: ['Data is raw facts. A database is organised, related data. A DBMS is the software that manages it, and an RDBMS keeps the data in linked tables. Next, we look inside a DBMS: its three levels.'],
      blocks: [{ type: 'checklist', items: ['**Database** = organised collection of related data', '**DBMS** = software that stores, retrieves and protects it (MySQL, Oracle)', 'File system problems: redundancy, inconsistency, hard access, clashing edits, weak security', 'DBMS gives: one copy, constraints, SQL queries, transactions, permissions, backup', '**RDBMS** = data in tables linked by keys, queried with SQL'] }],
      run(s) {
        ['stu6', 'dep6', 'lk6', 'lk6t', 'pr6', 'nosql6', 'pb0', 'pb1', 'pb2', 'pb3', 'pb4'].forEach(i => s.hide(i));
        ['w1', 'w2', 'w3', 'w4', 'm1t', 'm2t', 'm3t', 'm4t'].forEach(i => s.show(i));
        s.hl('w3', false); s.show('sum8');
      } },
  ],
});
