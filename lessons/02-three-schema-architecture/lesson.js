/* Lesson 2: Three-Schema Architecture and Data Independence.
 * Sources for facts (all opened Dec 2026):
 *  - Silberschatz, Korth & Sudarshan, Database System Concepts 7e, official ch. 1 slides (db-book.com, slides-dir/PPTX-dir/ch1.pptx):
 *    "Levels of Abstraction" (physical: how a record is stored; logical: what data is stored and the relationships;
 *    view: hides details, and views can hide information such as an employee's salary), "Instances and Schemas"
 *    (like types and variables; instance = content at a point in time), "Physical Data Independence" (modify the physical
 *    schema without changing the logical schema; applications depend on the logical schema); DBA slide (storage structure
 *    and access-method definition).
 *  - Elmasri & Navathe, ch. 2 slides "Database System Concepts and Architecture" (copy on cs.purdue.edu CS448):
 *    schema = description incl. structure, data types, constraints; state = data at a moment, also instance / snapshot;
 *    schema changes very infrequently, state on every update; schema = intension, state = extension; three-schema
 *    architecture: internal (storage structures, access paths e.g. indexes), conceptual (whole database, structure and
 *    constraints), external (user views); mappings transform requests and data; logical / physical data independence;
 *    internal schema changes when file structures are reorganised or new indexes are created; only mappings change.
 *  - University of Waterloo CS 338 slides "DB System": physical DI via the conceptual/internal mapping, logical DI via
 *    the external/conceptual mappings.
 *  - Wikipedia "ANSI-SPARC Architecture": first proposed 1975, never a formal standard, one conceptual and one internal
 *    schema, many external schemas, no mainstream DBMS fully based on it.
 *  - Wikipedia "Data independence" and SFU CMPT 354 notes (Zaiane): logical DI is harder because application programs
 *    are heavily dependent on the logical structure of the data.
 *  - GeeksforGeeks "Physical and Logical Data Independence" (15 Jul 2025): examples (adding indexes, storing data in a
 *    different location; adding a new column).  SQLite docs: CREATE VIEW names a pre-packaged SELECT.
 * Interview and exam wordings: see questions.js (each with its source). Sample rows: the course's own sample DB.
 */
DBMS.lesson({
  id: 'three-schema-architecture',
  summary: 'The three levels of data abstraction (view, logical, physical), schema vs instance, the three-schema architecture with its mappings, and physical vs logical data independence.',
  minutes: 12,
  askedAs: [
    { q: '"Define the data abstraction. Mention the different levels of data abstraction."', src: 'TCS technical interview questions, Q19 (PrepInsta)' },
    { q: '"What are the different levels of abstraction in the DBMS?"', src: 'Capgemini technical interview questions, Q14 (PrepInsta); also Edureka Q8, SoftwareTestingHelp Q15' },
    { q: '"What is Database schema and its type ?"', src: 'TCS Prime interview, technical round, Q2 (PrepInsta)' },
    { q: '"Explain the Three-Schema Architecture in DBMS ?"', src: 'GeeksforGeeks DBMS interview questions, Q1' },
    { q: '"What do you understand by data independence? How many types of data independence are there?"', src: 'Indeed India database interview questions, design section Q4' },
    { q: '"What do you understand by intension and extension?"', src: 'Edureka DBMS interview questions, Q26' },
  ],
  goals: [
    { text: 'What data abstraction is and why a DBMS needs it', step: 1 },
    { text: 'The three levels: view, logical and physical', step: 2 },
    { text: 'Schema vs instance (intension vs extension)', step: 3 },
    { text: 'The three-schema architecture and its two mappings', step: 4 },
    { text: 'Physical vs logical data independence, and why logical is harder', step: 5 },
    { text: 'The interview answer, and how exams ask it', step: 6 },
  ],
  build(s) {
    // step 1: one table, many users
    s.grid('stu1', 400, 80, { title: 'Student (one shared table in the college database)', cols: ['roll_no', 'name', 'dept_id', 'city', 'cgpa', 'year'], w: [72, 130, 70, 100, 58, 52], key: [0], fk: [2],
      rows: [[101, 'Aarav Sharma', 10, 'Pune', 8.7, 4], [102, 'Diya Patel', 10, 'Ahmedabad', 9.1, 4], [103, 'Rohan Iyer', 20, 'Chennai', 7.4, 3], [106, 'Ananya Reddy', 20, 'Hyderabad', 8.2, 4]] });
    s.node('u1', 150, 330, '🎓', 'Placement cell'); s.node('u2', 400, 330, '🏠', 'Hostel office'); s.node('u3', 650, 330, '🛠️', 'DBA');
    s.link('l1', [150, 294], [270, 244]); s.link('l2', [400, 294], [400, 244]); s.link('l3', [650, 294], [530, 244]);
    s.tag('s1', 150, 432, 'name, cgpa of final years', 'code'); s.tag('s2', 400, 432, 'name, city', 'code'); s.tag('s3', 650, 432, 'files, pages, indexes', 'code');
    s.tag('abs1', 400, 505, 'Data abstraction: hide the details each user does not need', 'good');
    // step 2: three levels
    s.bar('lvV', 400, 95, 560, 52, 'View level (external): what one user group sees', '#6d28d9');
    s.tag('exV', 400, 150, 'Placement cell sees: name, cgpa of final-year students', 'code');
    s.bar('lvL', 400, 240, 560, 52, 'Logical level (conceptual): what data, how it is related', '#1d4ed8');
    s.tag('exL', 400, 295, 'Student(roll_no, name, dept_id, city, cgpa, year) · key roll_no', 'code');
    s.bar('lvP', 400, 385, 560, 52, 'Physical level (internal): how the data is stored', '#0f766e');
    s.tag('exP', 400, 440, 'Data files on disk · pages · an index on roll_no', 'code');
    s.tag('hi2', 62, 95, 'highest', 'plain'); s.tag('lo2', 62, 385, 'lowest', 'plain');
    s.tag('up2', 400, 505, '↑ Each level hides the details of the level below it', 'good');
    // step 3: schema vs instance
    s.grid('sch', 175, 120, { title: 'Schema: the design (intension)', cols: ['column', 'type'], w: [95, 135],
      rows: [['roll_no', 'INTEGER, key'], ['name', 'VARCHAR(40)'], ['cgpa', 'DECIMAL(3,1)'], ['year', 'INTEGER']] });
    s.grid('ins', 575, 120, { title: 'Instance: the data right now (extension)', cols: ['roll_no', 'name', 'cgpa', 'year'], w: [70, 135, 55, 50], key: [0],
      rows: [[101, 'Aarav Sharma', 8.7, 4], [102, 'Diya Patel', 9.1, 4], [103, 'Rohan Iyer', 7.4, 3], [111, 'Tanvi Shah', 8.3, 2]], hide: [3] });
    s.link('si_l', [296, 215], [414, 215], { dashed: true });
    s.tag('si_lt', 355, 190, 'describes', 'plain');
    s.tag('sch_t', 175, 318, 'Changes rarely', '');
    s.tag('t1', 575, 318, '9:00 am · 3 rows', 'note');
    s.tag('t2', 575, 318, '9:05 am · a new admission → 4 rows', 'good');
    s.tag('an3', 400, 405, 'Like a variable:  its type = schema,  its current value = instance', '');
    s.tag('kw3', 400, 465, 'Schema = intension  ·  Instance = state = snapshot = extension', 'note');
    // step 4: three-schema architecture
    s.tag('a_t', 400, 36, 'External level: many external schemas (views)', 'title');
    s.bar('e1', 130, 86, 210, 46, 'Placement view', '#6d28d9'); s.bar('e2', 400, 86, 210, 46, 'Hostel view', '#6d28d9'); s.bar('e3', 670, 86, 210, 46, 'Student portal', '#6d28d9');
    s.tag('e1t', 130, 136, 'name, cgpa · year 4', 'code'); s.tag('e2t', 400, 136, 'name, city', 'code'); s.tag('e3t', 670, 136, 'my own row only', 'code');
    s.link('ae1', [130, 151], [130, 233]); s.link('ae2', [400, 151], [400, 233]); s.link('ae3', [670, 151], [670, 233]);
    s.tag('m1', 265, 193, 'external/conceptual mapping', 'note');
    s.bar('c4', 400, 258, 640, 50, 'Conceptual schema (one): all tables, columns, keys, constraints', '#1d4ed8');
    s.link('ac1', [130, 283], [130, 383]); s.link('ac2', [400, 283], [400, 383]);
    s.tag('m2', 265, 333, 'conceptual/internal mapping', 'note');
    s.bar('i4', 400, 408, 640, 50, 'Internal schema (one): files, pages, indexes on disk', '#0f766e');
    s.packet('q4', 'request', '#c4b5fd'); s.packet('r4', 'rows', '#fbbf24');
    s.tag('n4', 400, 470, 'Programs use an external schema; the DBMS maps requests down and results up', 'good');
    s.tag('n4b', 400, 515, 'Not the same as 1/2/3-tier client-server architecture (that is Lesson 4)', 'plain');
    // step 5: data independence
    s.bar('x1', 215, 95, 300, 50, 'External level: views, programs', '#6d28d9');
    s.tag('xw1', 215, 175, '↕ logical data independence', 'good');
    s.bar('x2', 215, 255, 300, 50, 'Conceptual level: tables, columns', '#1d4ed8');
    s.tag('xw2', 215, 335, '↕ physical data independence', 'good');
    s.bar('x3', 215, 415, 300, 50, 'Internal level: files, indexes', '#0f766e');
    s.tag('ch1', 590, 415, 'Change: add an index, move files to an SSD', 'note');
    s.tag('ok1', 590, 335, 'Tables and SQL queries stay the same', 'good');
    s.tag('ch2', 590, 255, 'Change: add a column email to Student', 'note');
    s.tag('ok2', 590, 175, 'Views and programs stay the same', 'good');
    s.tag('bad5', 590, 95, 'Drop a column a view uses → the view breaks', 'bad');
    s.link('xl1', [432, 415], [367, 415]); s.link('xl2', [447, 255], [367, 255]); s.link('xl3', [426, 95], [367, 95]);
    s.link('xv1', [590, 400], [590, 350]); s.link('xv2', [590, 240], [590, 190]);
    s.tag('hard5', 400, 505, 'Logical independence is harder: programs depend on the tables and columns they name', 'plain');
    // step 6 + 8: cheat card
    s.bar('i_v', 195, 95, 290, 52, 'View level (external)', '#6d28d9');
    s.tag('i_vt', 565, 95, 'What one user group sees · many', '');
    s.tag('i_d1', 195, 175, '↕ logical data independence', 'note');
    s.bar('i_l', 195, 255, 290, 52, 'Logical level (conceptual)', '#1d4ed8');
    s.tag('i_lt', 565, 255, 'What data, how it is related · one', '');
    s.tag('i_d2', 195, 335, '↕ physical data independence', 'note');
    s.bar('i_p', 195, 415, 290, 52, 'Physical level (internal)', '#0f766e');
    s.tag('i_pt', 565, 415, 'How the data is stored · one', '');
    s.tag('i_sum', 400, 500, 'Schema = design (intension)  ·  Instance = data right now (extension)', 'good');
    // step 7: exam corner (GATE CSE 2026 Set 2 Q5)
    s.tag('g_t', 400, 40, 'GATE CSE 2026 (Set 2) Q5: match T with S', 'title');
    s.tag('gT', 190, 85, 'T', 'plain'); s.tag('gS', 600, 85, 'S', 'plain');
    s.tag('tI', 190, 130, 'I   Logical schema', ''); s.tag('tII', 190, 190, 'II   Physical schema', ''); s.tag('tIII', 190, 250, 'III   External schema', '');
    s.tag('sL', 600, 130, 'L   Views', ''); s.tag('sM', 600, 190, 'M   File organization and indexes', ''); s.tag('sN', 600, 250, 'N   Relations', '');
    s.tag('p1', 400, 320, 'I  Logical schema  →  N  Relations', 'good');
    s.tag('p2', 400, 365, 'II  Physical schema  →  M  File organization and indexes', 'good');
    s.tag('p3', 400, 410, 'III  External schema  →  L  Views', 'good');
    s.tag('g_ans', 400, 465, 'So the answer is option C:  I–N,  II–M,  III–L', 'big');
    s.tag('g_cnt', 400, 515, 'Many external schemas  ·  one conceptual  ·  one internal', 'note');
  },
  steps: [
    { short: 'Many users', kind: 'why', title: 'One database, many kinds of users',
      body: ['A college keeps one shared **Student** table. But different people need very different things from it. The placement cell needs the names and marks of final-year students. The hostel office needs names and home cities. The database administrator cares about files and indexes on disk.',
        'Showing everyone everything would be confusing and unsafe. So a DBMS hides the details that each user does not need. This is called **data abstraction**: hiding irrelevant details from the users.'],
      blocks: [{ type: 'callout', tone: 'real', text: 'A bank works the same way: a customer sees only their own balance, while the people who run the bank see much more, and the DBA looks after how it is stored. Same data, different views.' },
        { type: 'callout', tone: 'insight', text: 'Abstraction has a second benefit: the DBMS can change how data is stored without disturbing the users. That is called **data independence** (step 5).' }],
      async run(s, a) {
        s.show('stu1');
        await s.wait(600, a);
        s.show('u1'); s.show('l1'); s.show('s1'); s.col('stu1', 1, 'hl'); s.col('stu1', 4, 'hl'); s.mark('stu1.2', 'dim');
        await s.wait(1100, a);
        s.col('stu1', 4, null); s.mark('stu1.2', null);
        s.show('u2'); s.show('l2'); s.show('s2'); s.col('stu1', 3, 'hl');
        await s.wait(1100, a);
        s.col('stu1', 1, null); s.col('stu1', 3, null);
        s.show('u3'); s.show('l3'); s.show('s3'); s.hl('u3');
        await s.wait(800, a);
        s.hl('u3', false); s.show('abs1');
      } },
    { short: 'Three levels', kind: 'concept', title: 'The three levels of data abstraction',
      body: ['A DBMS describes the same data at three levels. The lowest is the **physical level**: how the data is actually stored, in files, pages and indexes on disk.',
        'In the middle is the **logical level**: what data is stored and how it is related, like the Student table with its columns and keys. At the top is the **view level**: only the part of the database that one group of users needs.',
        'One textbook calls them physical, logical and view. The ANSI-SPARC model calls them internal, conceptual and external. They are the same three levels.'],
      blocks: [{ type: 'table', head: ['Level', 'Also called', 'Describes', 'College example'], rows: [
          ['View (highest)', 'External', 'Only the part of the data one user group needs', 'Placement cell: name and CGPA of final-year students'],
          ['Logical', 'Conceptual', 'What data is stored and how it is related', 'Student(roll_no, name, dept_id, city, cgpa, year), key roll_no'],
          ['Physical (lowest)', 'Internal', 'How the data is stored', 'Data files on disk, an index on roll_no']],
        caption: 'Silberschatz, Korth & Sudarshan use physical / logical / view; Elmasri & Navathe and ANSI-SPARC use internal / conceptual / external.' },
        { type: 'callout', tone: 'tip', text: 'Say them top to bottom: **View → Logical → Physical** (External → Conceptual → Internal). Views can also hide data for security, for example an employee\'s salary.' }],
      async run(s, a) {
        ['stu1', 'u1', 'u2', 'u3', 'l1', 'l2', 'l3', 's1', 's2', 's3', 'abs1'].forEach(i => s.hide(i));
        s.show('lvP'); s.show('exP'); s.show('lo2');
        await s.wait(700, a);
        s.show('lvL'); s.show('exL');
        await s.wait(700, a);
        s.show('lvV'); s.show('exV'); s.show('hi2');
        await s.wait(500, a);
        s.show('up2');
      } },
    { short: 'Schema vs instance', kind: 'concept', title: 'Schema vs instance: the design and the data',
      body: ['The **schema** is the design of the database: which tables exist, their columns, data types and constraints. It is planned once and changes rarely.',
        'The **instance** is the actual data stored at one moment, also called the database state or snapshot. It changes every time a row is inserted, updated or deleted. Think of a variable in a program: its type is like the schema, and its current value is like the instance.'],
      blocks: [{ type: 'compare', left: { title: 'Schema (intension)', items: ['The design: tables, columns, types, constraints', 'Changes very rarely', 'Example: Student(roll_no, name, cgpa, year)'] },
          right: { title: 'Instance (state, extension)', items: ['The data in the tables at one moment', 'Changes with every insert, update or delete', 'Example: the rows in Student right now'] } },
        { type: 'callout', tone: 'note', title: 'Interview words', text: 'Schema = **intension**, instance (state) = **extension** (Elmasri & Navathe). One popular list says "extension is the number of tuples"; the textbooks mean the data itself at that moment, not just a count.' }],
      async run(s, a) {
        ['lvV', 'lvL', 'lvP', 'exV', 'exL', 'exP', 'hi2', 'lo2', 'up2'].forEach(i => s.hide(i));
        s.show('sch'); s.show('sch_t');
        await s.wait(600, a);
        s.show('si_l'); s.show('si_lt'); s.show('ins'); s.show('t1');
        await s.wait(1000, a);
        s.hide('t1'); s.show('ins.3'); s.mark('ins.3', 'new'); s.show('t2');
        await s.wait(700, a);
        s.show('an3'); s.show('kw3');
      } },
    { short: 'Three-schema', kind: 'how', title: 'The three-schema architecture and its mappings',
      body: ['The **three-schema architecture**, from the ANSI-SPARC committee, gives each level its own schema. There are many **external schemas**, one for each group of users. There is only **one conceptual schema** for the whole database, and **one internal schema** for storage.',
        'In this model, programs refer only to an external schema. The DBMS uses two **mappings** to translate. The external to conceptual mapping turns a request on a view into a request on the tables. The conceptual to internal mapping turns that into reads from files and indexes. The rows found are then reshaped to fit the user\'s view.'],
      blocks: [{ type: 'code', lines: ['CREATE VIEW PlacementView AS', '  SELECT roll_no, name, cgpa', '  FROM Student', '  WHERE year = 4;', '-- the placement cell sees 3 students:', 'SELECT * FROM PlacementView;'], try: true,
          caption: 'In SQL, external schemas are usually built as **views**: a view gives a name to a SELECT on the tables (Lesson 17). Press "Try it" to run it.' },
        { type: 'callout', tone: 'warning', title: 'Do not mix it up with 3-tier architecture', text: 'The three-schema architecture is about three levels of **describing data**. 1-tier / 2-tier / 3-tier architecture is about **where the programs run** (client, application server, database server). That comes in Lesson 4.' },
        { type: 'callout', tone: 'note', text: '🟢 It was first proposed in 1975 and never became a formal standard. No mainstream DBMS follows it exactly, but it is the standard way to explain how a DBMS is organised.' }],
      async run(s, a) {
        ['sch', 'ins', 'si_l', 'si_lt', 'sch_t', 't1', 't2', 'an3', 'kw3'].forEach(i => s.hide(i));
        ['a_t', 'e1', 'e2', 'e3', 'e1t', 'e2t', 'e3t'].forEach(i => s.show(i));
        await s.wait(600, a);
        ['ae1', 'ae2', 'ae3', 'm1', 'c4'].forEach(i => s.show(i));
        await s.wait(600, a);
        ['ac1', 'ac2', 'm2', 'i4'].forEach(i => s.show(i));
        await s.wait(500, a);
        s.hl('e1'); s.at('q4', 'e1'); s.show('q4');
        await s.move('q4', ['e1', [130, 258], [130, 408]], 1500, a); s.hide('q4');
        s.hl('i4');
        await s.wait(300, a);
        s.at('r4', [130, 408]); s.show('r4');
        await s.move('r4', [[130, 408], [130, 258], 'e1'], 1500, a); s.hide('r4');
        s.hl('i4', false); s.hl('e1', false);
        s.show('n4'); s.show('n4b');
      } },
    { short: 'Data independence', kind: 'compare', title: 'Data independence: physical vs logical',
      body: ['**Data independence** means you can change the schema at one level without changing the schema at the next higher level. Only the mapping between them changes, so the application programs keep working.',
        '**Physical data independence**: change the internal schema, like adding an index or moving the files to a faster disk, and the tables and queries stay the same. **Logical data independence**: change the conceptual schema, like adding a new column, and the views and programs stay the same.',
        'Logical independence is harder to achieve, because programs depend heavily on the logical structure: the tables and columns they name. Drop a column that a view uses, and that view breaks.'],
      blocks: [{ type: 'table', head: ['Change', 'Level changed', 'What protects the users'], rows: [
          ['Add an index on city', 'Internal', 'Physical data independence'], ['Move data files to a new disk', 'Internal', 'Physical data independence'], ['Change the file organization', 'Internal', 'Physical data independence'],
          ['Add a column email to Student', 'Conceptual', 'Logical data independence'], ['Add a new table, like Hostel', 'Conceptual', 'Logical data independence'], ['Drop a column that a view uses', 'Conceptual', 'Nothing: that view must be changed']] },
        { type: 'code', lines: ['SELECT name FROM Student', "WHERE city = 'Pune';", '-- physical change: add an index', 'CREATE INDEX idx_city ON Student(city);', '-- same query, same answer:', 'SELECT name FROM Student', "WHERE city = 'Pune';", '-- logical change: add a column', 'ALTER TABLE Student', '  ADD COLUMN email VARCHAR(50);', '-- still works, unchanged:', 'SELECT name FROM Student', "WHERE city = 'Pune';"], try: true,
          caption: 'All three SELECTs return Aarav Sharma and Sneha Kulkarni. CREATE INDEX and ALTER TABLE are DDL commands (Lesson 3); here, just notice that the query never had to change.' }],
      async run(s, a) {
        ['a_t', 'e1', 'e2', 'e3', 'e1t', 'e2t', 'e3t', 'ae1', 'ae2', 'ae3', 'm1', 'c4', 'ac1', 'ac2', 'm2', 'i4', 'n4', 'n4b'].forEach(i => s.hide(i));
        s.hl('e1', false); s.hl('i4', false);
        s.show('x1'); s.show('x2'); s.show('x3');
        await s.wait(500, a);
        s.show('ch1'); s.show('xl1'); s.hl('x3');
        await s.wait(800, a);
        s.show('xv1'); s.show('xw2'); s.show('ok1');
        await s.wait(800, a);
        s.hl('x3', false); s.show('ch2'); s.show('xl2'); s.hl('x2');
        await s.wait(800, a);
        s.show('xv2'); s.show('xw1'); s.show('ok2');
        await s.wait(800, a);
        s.hl('x2', false); s.show('bad5'); s.show('xl3');
        await s.wait(600, a);
        s.show('hard5');
      } },
    { short: 'Interview answer', kind: 'interview', title: 'How to answer "What are the levels of abstraction?"',
      body: ['Interviewers often ask three things together: the levels of abstraction, schema versus instance, and data independence. Name the three levels, give one college example, end with the two types of data independence, and then stop.'],
      blocks: [
        { type: 'say', title: 'Definition', text: 'Data abstraction is hiding the details a user does not need. A DBMS does it at three levels: the physical level, which is how the data is stored; the logical level, which is what data is stored and how it is related; and the view level, which is the part of the data one user group sees.' },
        { type: 'say', title: '30-second answer', text: 'A DBMS describes data at three levels. The physical or internal level is how the data is stored, in files and indexes. The logical or conceptual level is the whole design: tables, columns, keys and constraints, and there is only one. The view or external level is what each group of users sees, and there can be many views. This is the three-schema architecture, and the DBMS maps requests between the levels. These mappings give data independence: physical independence means storage can change without changing the tables, and logical independence means tables can change without changing the views. Logical independence is harder, because programs depend on the tables and columns.' },
        { type: 'qa', items: [
          { q: 'What are the different levels of abstraction in a DBMS?', a: 'Physical (how data is stored), logical or conceptual (what data is stored and how it is related), and view or external (the part one user group sees).' },
          { q: 'What is data independence? How many types are there?', a: 'The ability to change the schema at one level without changing the schema at the next higher level. Two types: physical and logical.' },
          { q: 'What is the difference between intension and extension?', a: 'Intension is the schema: the design, which changes rarely. Extension is the instance: the data at one moment, which changes with every update.' },
          { q: 'What is a database schema, and what are its types?', a: 'The description of the database: tables, columns, data types and constraints. By level: the physical (internal) schema, the logical (conceptual) schema, and the view (external) schemas, also called subschemas.' },
          { q: 'Which data independence is harder to achieve, and why?', a: 'Logical, because application programs depend heavily on the logical structure (tables and columns) of the data they use.' },
          { q: 'Is the three-schema architecture the same as 3-tier architecture?', a: 'No. Three-schema is about levels of describing data. 3-tier is about where programs run: client, application server, database server.' },
        ] },
      ],
      async run(s, a) {
        ['x1', 'x2', 'x3', 'xw1', 'xw2', 'ch1', 'ch2', 'ok1', 'ok2', 'bad5', 'xl1', 'xl2', 'xl3', 'xv1', 'xv2', 'hard5'].forEach(i => s.hide(i));
        s.hl('x2', false); s.hl('x3', false);
        for (const [b, t] of [['i_v', 'i_vt'], ['i_l', 'i_lt'], ['i_p', 'i_pt']]) { s.show(b); s.show(t); await s.wait(400, a); }
        s.show('i_d1'); s.show('i_d2');
        await s.wait(400, a);
        s.show('i_sum');
      } },
    { short: 'Exam corner', kind: 'exam', title: 'GATE and government exam corner',
      body: ['Exams test this topic with matching questions and one-line definitions. Remember where things belong: views are at the external level, file organization and indexes are at the physical level, and relations are at the logical level.',
        'Remember the counts too: many external schemas, but only one conceptual schema and one internal schema. And remember that logical data independence is the harder one.'],
      blocks: [{ type: 'table', head: ['Exam', 'Question (short)', 'Answer'], rows: [
          ['GATE CSE 2026 Set 2, Q5', 'Match logical, physical and external schema with relations, file organization and indexes, views', 'Logical → relations, physical → file organization and indexes, external → views'],
          ['GATE CSE 1994, Q3.11', 'True or false: logical data independence is easier to achieve than physical data independence', 'False'],
          ['UGC NET June 2014, Paper 2 Q46', '"Manager\'s salary details are hidden from the employee. This is called as"', 'External level data hiding'],
          ['ISRO Scientist CS 2018', '"Immunity of the external schemas (or application programs) to changes in the conceptual schema is referred to as"', 'Logical data independence'],
          ['ISRO 2007', '"A view of database that appears to an application program is known as"', 'Subschema']],
        caption: 'Answers as shown on GATE Overflow (community answers), Testbook and a study blog; no official answer key was opened. Full questions with options: question bank, section E.' },
        { type: 'callout', tone: 'exam', text: 'Physical data independence comes from the **conceptual/internal mapping**; logical data independence comes from the **external/conceptual mapping**.' }],
      async run(s, a) {
        ['i_v', 'i_l', 'i_p', 'i_vt', 'i_lt', 'i_pt', 'i_d1', 'i_d2', 'i_sum'].forEach(i => s.hide(i));
        ['g_t', 'gT', 'gS', 'tI', 'tII', 'tIII', 'sL', 'sM', 'sN'].forEach(i => s.show(i));
        await s.wait(900, a);
        for (const [t, m, p] of [['tI', 'sN', 'p1'], ['tII', 'sM', 'p2'], ['tIII', 'sL', 'p3']]) {
          s.hl(t); s.hl(m); s.show(p);
          await s.wait(800, a);
          s.hl(t, false); s.hl(m, false);
        }
        s.show('g_ans'); s.show('g_cnt');
      } },
    { short: 'Recap', kind: 'recap', title: 'Recap',
      body: ['Data abstraction hides details through three levels: view, logical and physical. The schema is the design, and the instance is the data right now. Mappings between the levels give physical and logical data independence, and logical is the harder one. Next: the languages we use to define and use a database: DDL, DML, DCL and TCL.'],
      blocks: [{ type: 'checklist', items: ['**Three levels**: view (external) → logical (conceptual) → physical (internal)', '**Schema** = the design, changes rarely (intension); **instance** = the data at one moment (extension)', '**Many** external schemas (views), **one** conceptual schema, **one** internal schema', '**Physical data independence**: change storage, tables and queries stay; **logical**: change tables, views stay', '**Logical** independence is the harder one. Three-schema architecture is **not** 3-tier architecture'] }],
      run(s) {
        ['g_t', 'gT', 'gS', 'tI', 'tII', 'tIII', 'sL', 'sM', 'sN', 'p1', 'p2', 'p3', 'g_ans', 'g_cnt'].forEach(i => s.hide(i));
        ['tI', 'tII', 'tIII', 'sL', 'sM', 'sN'].forEach(i => s.hl(i, false));
        ['i_v', 'i_l', 'i_p', 'i_vt', 'i_lt', 'i_pt', 'i_d1', 'i_d2', 'i_sum'].forEach(i => s.show(i));
      } },
  ],
});
