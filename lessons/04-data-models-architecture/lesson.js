/* Lesson 4: Data Models, Types of DBMS and 1/2/3-Tier Architecture.
 * Sources for facts (all opened during research, Dec 2026):
 * - Silberschatz, Korth & Sudarshan, Database System Concepts 7e, official slides (db-book.com):
 *   ch. 1 slide 1.10 (data models: relational, ER "mainly for database design", object-based, semi-structured;
 *   older: network, hierarchical), 1.23-1.26 (storage manager and its parts, query processor: DDL interpreter,
 *   DML compiler + optimization, query evaluation engine), 1.29 (centralized, client-server, parallel, distributed),
 *   1.30 (two-tier and three-tier), 1.32-1.33 (database users and DBA functions), 1.34-1.36 (history);
 *   ch. 8 slides 8.3-8.4, 8.17 (semi-structured: JSON and XML, flexible schema; object-relational);
 *   ch. 9 slide 9.5 ("Web browsers have become the de-facto standard user interface to databases").
 * - Elmasri & Navathe, Fundamentals of Database Systems 7e, ch. 2 slides (2016): data model definition (2-3),
 *   centralized and client-server architectures (2-30 to 2-38: three-tier "Common for Web applications",
 *   "Clients cannot directly access database server"), classification of DBMSs (2-40), history of data models
 *   (2-44 to 2-50: IDS network 1964-65, IMS hierarchical ~1965, relational 1970 by Codd, "most dominant").
 * - IBM, "What is three-tier architecture?" (ibm.com/think/topics/three-tier-architecture).
 * - GeeksforGeeks "Types of DBMS Architecture" (updated 24 Apr 2026) and Guru99 "DBMS Architecture" (1-tier examples;
 *   they disagree on MS Access, see step 4).
 * - PostgreSQL docs "What Is PostgreSQL?" (object-relational DBMS); MongoDB manual "Documents" (BSON documents).
 * Interview wordings and past-paper items: see questions.js (each with its source).
 */
DBMS.lesson({
  id: 'data-models-architecture',
  summary: 'What a data model is, the main data models and types of DBMS, 1-tier, 2-tier and 3-tier architecture, database users, the DBA and the main parts of a DBMS.',
  minutes: 14,
  askedAs: [
    { q: '"What are the various types of DMBS?"', src: 'Infosys interview questions, non-CS section, Q7 (PrepInsta)' },
    { q: '"What are the different types of DBMS?"', src: 'GeeksforGeeks DBMS interview questions, Q4' },
    { q: '"What is the difference between two and three-tier architectures?"', src: 'Edureka DBMS interview questions, Q19' },
    { q: '"What do you understand by Data Model?"', src: 'Tpoint Tech DBMS interview questions, Q11' },
    { q: '"In a DBMS, what is the function of a database administrator (DBA)?"', src: 'Tpoint Tech DBMS interview questions, Q53' },
    { q: '"What is OODBMS?"', src: 'IBM technical interview questions, Q8 (PrepInsta)' },
  ],
  goals: [
    { text: 'What a data model is, and why we need one', step: 1 },
    { text: 'The main data models, with one real example each', step: 2 },
    { text: 'The types of DBMS that interviewers ask about', step: 3 },
    { text: '1-tier and 2-tier (client-server) architecture', step: 4 },
    { text: '3-tier architecture, and why web apps use it', step: 5 },
    { text: 'Database users, the DBA and the parts of a DBMS', step: 6 },
    { text: 'Interview answers for this topic', step: 7 },
  ],
  build(s) {
    // step 1: what a data model describes
    s.tag('a_t', 400, 48, 'A data model describes four things about your data', 'title');
    s.bar('a_dm', 400, 285, 210, 60, 'Data model', '#0f766e');
    s.tag('a_h1', 190, 120, 'Data', 'title'); s.tag('a_v1', 190, 160, 'Student(roll_no, name, cgpa)', 'code');
    s.tag('a_h2', 610, 120, 'Relationships', 'title'); s.tag('a_v2', 610, 160, 'Each student belongs to a department', '');
    s.tag('a_h3', 190, 400, 'Meaning (semantics)', 'title'); s.tag('a_v3', 190, 440, 'cgpa = grade points out of 10', '');
    s.tag('a_h4', 610, 400, 'Constraints (rules)', 'title'); s.tag('a_v4', 610, 440, 'cgpa between 0 and 10, roll_no unique', '');
    s.link('a_l1', [295, 262], [215, 182]); s.link('a_l2', [505, 262], [585, 182]);
    s.link('a_l3', [295, 308], [215, 380]); s.link('a_l4', [505, 308], [585, 380]);
    s.tag('a_b', 400, 515, 'The model you pick decides the shape: tables, documents or objects', 'good');
    // step 2: the main data models today
    s.link('b_d1', [400, 28], [400, 445], { dashed: true }); s.link('b_d2', [20, 240], [780, 240], { dashed: true });
    s.tag('b_h1', 200, 48, 'Relational: tables', 'title');
    s.grid('b_g', 200, 80, { cols: ['roll_no', 'name', 'cgpa'], w: [70, 130, 60], rh: 28, key: [0], rows: [[101, 'Aarav Sharma', 8.7], [102, 'Diya Patel', 9.1]] });
    s.tag('b_e1', 200, 198, 'MySQL, PostgreSQL, Oracle: rows and columns', 'plain');
    s.tag('b_h2', 600, 48, 'ER model: a design picture', 'title');
    s.tag('b_s', 470, 120, 'Student', ''); s.tag('b_r', 600, 120, '◇ enrols in ◇', 'note'); s.tag('b_c', 730, 120, 'Course', '');
    s.link('b_l1', [507, 120], [540, 120]); s.link('b_l2', [660, 120], [696, 120]);
    s.tag('b_e2', 600, 165, 'Entities, attributes, relationships', 'plain');
    s.tag('b_e3', 600, 198, 'Used to design, then turned into tables', 'plain');
    s.tag('b_h3', 200, 290, 'Object-based: objects', 'title');
    s.tag('b_o', 200, 340, 'Student { name, cgpa, getGrade() }', 'code');
    s.tag('b_e4', 200, 385, 'Data and its methods together, like Java', 'plain');
    s.tag('b_e5', 200, 415, 'Object-relational: PostgreSQL', 'plain');
    s.tag('b_h4', 600, 290, 'Semi-structured: JSON, XML', 'title');
    s.tag('b_j', 600, 340, '{ "name": "Aarav", "skills": ["SQL"] }', 'code');
    s.tag('b_e6', 600, 385, 'Each record can have different fields', 'plain');
    s.tag('b_e7', 600, 415, 'MongoDB stores JSON-like documents', 'plain');
    s.tag('b_b', 400, 500, 'Older models (hierarchical, network) come in the next step', 'note');
    // step 3: types of DBMS on a timeline
    s.tag('c_t0', 85, 90, 'Dept 10', ''); s.tag('c_t1', 45, 160, 'Aarav', ''); s.tag('c_t2', 128, 160, 'Diya', '');
    s.link('c_tl1', [80, 104], [50, 146]); s.link('c_tl2', [90, 104], [122, 146]);
    s.tag('c_n0', 205, 90, 'Aarav', ''); s.tag('c_n1', 282, 90, 'Diya', ''); s.tag('c_n2', 205, 160, 'CS201', ''); s.tag('c_n3', 282, 160, 'CS202', '');
    s.link('c_nl1', [205, 104], [205, 146]); s.link('c_nl2', [214, 104], [274, 146]); s.link('c_nl3', [274, 104], [214, 146]);
    s.grid('c_g', 400, 76, { cols: ['roll_no', 'name'], w: [62, 76], rh: 26, key: [0], rows: [[101, 'Aarav'], [102, 'Diya']] });
    s.tag('c_o', 560, 125, 'aarav.getCgpa()', 'code');
    s.tag('c_d', 715, 125, '{ "cgpa": 9.4 }', 'code');
    s.link('c_line', [20, 215], [780, 215]);
    const X3 = [85, 240, 400, 560, 715];
    const Y3 = ['1960s', '1960s', '1970', '1980s', '2000s'];
    const N3 = ['Hierarchical', 'Network', 'Relational', 'Object-oriented', 'NoSQL'];
    const D3 = ['Tree: one parent', 'Graph: many parents', 'Tables + SQL', 'Objects, like Java', 'Documents, key-value'];
    const E3 = ['IBM IMS', 'IDS, IDMS', 'MySQL, Oracle', 'ObjectDB', 'MongoDB, Redis'];
    X3.forEach((x, i) => {
      s.tag('c_y' + i, x, 215, Y3[i], 'note'); s.tag('c_m' + i, x, 262, N3[i], i === 2 ? 'good' : '');
      s.tag('c_s' + i, x, 296, D3[i], 'plain'); s.tag('c_x' + i, x, 324, E3[i], 'plain');
    });
    s.tag('c_q', 400, 385, 'Asked as "types of DBMS": classify by the data model', 'note');
    s.tag('c_o1', 400, 432, 'By users: single-user (your laptop) · multi-user (most DBMSs)', 'plain');
    s.tag('c_o2', 400, 462, 'By sites: centralized (one computer) · distributed (many sites, Lesson 45)', 'plain');
    s.tag('c_rel', 400, 510, 'Relational is still the most used model today', 'good');
    // step 4: 1-tier and 2-tier
    s.link('d_div', [400, 25], [400, 530], { dashed: true });
    s.tag('d_h1', 200, 45, '1-tier: everything on one machine', 'title');
    s.tag('d_h2', 600, 45, '2-tier: client → database server', 'title');
    s.area('d_box', 200, 250, 290, 280, 'Your laptop', '');
    s.bar('d_b1', 200, 175, 230, 46, 'User interface / SQL tool', '#6d28d9');
    s.bar('d_b2', 200, 250, 230, 46, 'DBMS (SQLite, MySQL)', '#0f766e');
    s.bar('d_b3', 200, 325, 230, 46, 'Data files', '#475569');
    s.link('d_k1', [200, 198], [200, 227]); s.link('d_k2', [200, 273], [200, 302]);
    s.tag('d_g1', 200, 425, 'Simple and cheap, but one user', 'good');
    s.tag('d_e1', 200, 462, 'e.g. practising SQL on your own laptop,', 'plain');
    s.tag('d_e2', 200, 490, 'or this Playground (SQLite runs in your browser)', 'plain');
    s.node('d_c', 560, 135, '🖥️', 'Client: desktop app\n(screens + logic)', { h: 64 });
    s.link('d_l', [560, 212], [560, 312]);
    s.tag('d_sql', 690, 262, 'SQL via JDBC / ODBC', 'code');
    s.node('d_s', 560, 345, '🗄️', 'Database server\n(DBMS + data)', { h: 64 });
    s.packet('d_p', 'SQL', '#5eead4');
    s.tag('d_bad', 600, 455, 'Every client logs in to the database directly', 'bad');
    s.tag('d_e3', 600, 490, 'e.g. a library desk app on the college network', 'plain');
    // step 5: 3-tier
    s.tag('e_t1', 120, 58, 'Tier 1: presentation', 'title');
    s.tag('e_t2', 400, 58, 'Tier 2: application (logic)', 'title');
    s.tag('e_t3', 680, 58, 'Tier 3: data', 'title');
    s.node('e_n1', 120, 145, '🌐', 'Browser / mobile app');
    s.node('e_n2', 400, 145, '⚙️', 'App server (backend)');
    s.node('e_n3', 680, 145, '🗄️', 'Database server');
    s.link('e_l1', [168, 145], [352, 145]); s.link('e_l2', [448, 145], [632, 145]);
    s.packet('e_p1', 'Show my CGPA', '#5eead4'); s.packet('e_p2', 'SQL', '#a78bfa'); s.packet('e_p3', 'row', '#fbbf24'); s.packet('e_p4', 'JSON', '#4ade80');
    s.tag('e_chk', 400, 248, '1 check login · 2 apply rules · 3 build the SQL', 'plain');
    s.tag('e_sql', 400, 290, 'SELECT name, cgpa FROM Student WHERE roll_no = 108;', 'code');
    s.tag('e_res', 120, 248, 'Meera Nair · CGPA 9.4', 'good');
    s.tag('e_ok', 400, 356, 'The browser never talks to the database: only the app server does', 'good');
    s.tag('e_w1', 400, 402, 'Safer: no database password inside the app', 'plain');
    s.tag('e_w2', 400, 432, 'Rules in one place: web, Android and iPhone apps share one backend', 'plain');
    s.tag('e_w3', 400, 462, 'Each tier can grow on its own: add more app servers', 'plain');
    s.tag('e_ns', 400, 515, '3-tier ≠ three-schema (Lesson 2: levels of data, not machines)', 'note');
    // step 6: users, DBA and the parts of a DBMS
    s.node('f_u1', 110, 76, '📱', 'Naive user\n(uses the app)', { h: 60 });
    s.node('f_u2', 300, 76, '💻', 'App programmer\n(writes the app)', { h: 60 });
    s.node('f_u3', 500, 76, '📊', 'Sophisticated user\n(writes SQL)', { h: 60 });
    s.node('f_u4', 690, 76, '🛡️', 'DBA\n(controls it all)', { h: 60 });
    [110, 300, 500, 690].forEach((x, i) => s.link('f_k' + i, [x, 160], [x, 205]));
    s.area('f_area', 400, 305, 760, 200, 'DBMS', '');
    s.bar('f_qp', 210, 262, 340, 42, 'Query processor', '#1d4ed8');
    s.bar('f_sm', 590, 262, 340, 42, 'Storage manager', '#0f766e');
    s.tag('f_q1', 210, 304, 'DDL interpreter → data dictionary', 'plain');
    s.tag('f_q2', 210, 334, 'DML compiler + optimizer → cheapest plan', 'plain');
    s.tag('f_q3', 210, 364, 'Query evaluation engine → runs the plan', 'plain');
    s.tag('f_m1', 590, 304, 'Authorization and integrity manager', 'plain');
    s.tag('f_m2', 590, 334, 'Transaction manager (Lesson 37)', 'plain');
    s.tag('f_m3', 590, 364, 'File manager · buffer manager', 'plain');
    s.link('f_kd', [400, 405], [400, 436]);
    s.node('f_db', 400, 464, '🗄️', 'Disk: data files · data dictionary · indexes', { w: 90, h: 56 });
    // step 7 + 8: summary
    const G = [['Data model', '#0f766e', 'How data is shaped: data, links, meaning, rules'], ['Types of DBMS', '#1d4ed8', 'Hierarchical · network · relational · OO · NoSQL'],
      ['2-tier', '#475569', 'Client app → database server, directly'], ['3-tier', '#6d28d9', 'Browser → app server → database (web apps)'], ['DBA', '#92400e', 'Central control: schema, access, backups']];
    G.forEach(([b, c, t], i) => { s.bar('g_b' + i, 160, 95 + i * 80, 220, 50, b, c); s.tag('g_t' + i, 530, 95 + i * 80, t, ''); });
    s.tag('g_tip', 400, 510, 'Interview: define → name the types → contrast 2-tier and 3-tier → example', 'note');
    s.tag('g_next', 400, 510, 'Next: Lesson 5, the relational model in detail', 'good');
  },
  steps: [
    { short: 'Data model', kind: 'concept', title: 'A data model is the plan for how data is organised',
      body: ['A **data model** is a set of ideas for describing a database. It describes the data itself, how pieces of data are related, what they mean, and the rules they must follow.',
        'Why do we need one? Before anything is stored, the designer, the DBMS and the developers must agree on one shape for the data. The model you choose decides that shape: tables, documents or objects.'],
      blocks: [
        { type: 'callout', tone: 'insight', text: 'Silberschatz, Korth and Sudarshan: a data model is "a collection of tools for describing data, data relationships, data semantics, data constraints". Elmasri and Navathe add the operations on the data (insert, delete, update) to the definition.' },
        { type: 'callout', tone: 'tip', title: 'Data model vs schema', text: 'The data model is the *kind* of structure, for example "tables". A schema is one particular database described in that model, for example Student(roll_no, name, dept_id, cgpa). Schemas and their levels are in Lesson 2.' },
      ],
      async run(s, a) {
        Object.keys(s.items).forEach(k => { if (!k.includes('.') && !k.startsWith('a_')) s.hide(k); });
        s.show('a_t'); s.show('a_dm');
        await s.wait(500, a);
        for (const i of [1, 2, 3, 4]) { s.show('a_l' + i); s.show('a_h' + i); s.show('a_v' + i); await s.wait(400, a); }
        s.hl('a_dm'); s.show('a_b');
      } },
    { short: 'Main models', kind: 'concept', title: 'The four main data models, with one example each',
      body: ['The **relational model** stores data in tables of rows and columns. Almost every company database you will meet uses it. The **entity-relationship model**, or ER model, is a picture of entities and the relationships between them. We use it to design a database, and then turn the design into tables.',
        'The **object-based** models store objects: data together with its methods, like objects in Java. The **semi-structured** model stores documents in JSON or XML, where each record can have different fields. MongoDB is the best-known example.'],
      blocks: [
        { type: 'table', head: ['Model', 'Data looks like', 'Real example'], rows: [
          ['Relational', 'Tables of rows and columns, linked by keys', 'MySQL, PostgreSQL, Oracle, SQL Server'],
          ['Entity-Relationship (ER)', 'A diagram of entities, attributes and relationships', 'Designing a college database before building it (Lessons 21–24)'],
          ['Object-based', 'Objects with attributes and methods; object-relational adds object features to tables', 'PostgreSQL calls itself an object-relational DBMS'],
          ['Semi-structured', 'JSON or XML documents; flexible schema', 'MongoDB stores documents in BSON, a binary form of JSON']],
          caption: 'Silberschatz et al. list these four as the main models today; network and hierarchical are "other older models" (slide 1.10).' },
        { type: 'code', lines: ['SELECT roll_no, name, cgpa', 'FROM Student', 'WHERE dept_id = 10;   -- 4 rows: the CSE students'], try: true, caption: 'The relational model in action: data in a table that you can query. Press "Try it".' },
      ],
      async run(s, a) {
        Object.keys(s.items).forEach(k => { if (!k.includes('.') && !k.startsWith('b_')) s.hide(k); });
        s.show('b_d1'); s.show('b_d2');
        s.show('b_h1'); s.show('b_g'); s.show('b_e1');
        await s.wait(600, a);
        ['b_h2', 'b_s', 'b_l1', 'b_r', 'b_l2', 'b_c', 'b_e2', 'b_e3'].forEach(i => s.show(i));
        await s.wait(600, a);
        ['b_h3', 'b_o', 'b_e4', 'b_e5'].forEach(i => s.show(i));
        await s.wait(600, a);
        ['b_h4', 'b_j', 'b_e6', 'b_e7'].forEach(i => s.show(i));
        await s.wait(400, a);
        s.show('b_b');
      } },
    { short: 'Types of DBMS', kind: 'concept', title: 'Types of DBMS: named after their data model',
      body: ['When an interviewer asks for the **types of DBMS**, they usually mean the data model the DBMS uses. The two oldest were **hierarchical**, a tree where each child has exactly one parent, and **network**, a graph where a record can have many parents. Both are history now.',
        'Then came **relational** DBMSs, which are still the most used. Later came **object-oriented** DBMSs and, in the 2000s, **NoSQL** systems like MongoDB. You can also classify a DBMS by its users, single-user or multi-user, and by its sites, centralized on one computer or distributed over many.'],
      blocks: [
        { type: 'table', head: ['Type', 'Structure', 'Example'], rows: [
          ['Hierarchical', 'Tree: each child has one parent (one-to-many)', 'IBM IMS'],
          ['Network', 'Graph: a record can have many parents (many-to-many)', 'IDS, IDMS'],
          ['Relational', 'Tables linked by keys, queried with SQL', 'MySQL, Oracle, PostgreSQL'],
          ['Object-oriented', 'Objects, as in object-oriented programming', 'ObjectDB'],
          ['NoSQL', 'Documents, key-value pairs, wide columns or graphs', 'MongoDB, Redis (Lesson 44)']],
          caption: 'Interview lists (GeeksforGeeks Q4, GUVI Q2, PrepInsta Infosys Q7) give the first four. Elmasri and Navathe classify DBMSs as legacy (network, hierarchical), current (relational, object-oriented, object-relational) and recent (NoSQL, native XML).' },
        { type: 'callout', tone: 'exam', text: 'UGC NET June 2013 asked which is NOT a type of DBMS: hierarchical, network, relational or sequential. Answer: sequential (it is a way of arranging records in a file, Lesson 33). The same paper asked what a network schema allows: many-to-many relationships. UGC NET 2023 asked which models use parent-child links: hierarchical and network.' },
        { type: 'callout', tone: 'note', title: 'Relational vs NoSQL, in one line', text: 'Relational: tables with a fixed schema, queried with SQL. NoSQL: not tables, but documents, key-value pairs, wide columns or graphs. Full comparison in Lesson 44.' },
      ],
      async run(s, a) {
        Object.keys(s.items).forEach(k => { if (!k.includes('.') && !k.startsWith('c_')) s.hide(k); });
        s.show('c_line');
        const pics = [['c_t0', 'c_t1', 'c_t2', 'c_tl1', 'c_tl2'], ['c_n0', 'c_n1', 'c_n2', 'c_n3', 'c_nl1', 'c_nl2', 'c_nl3'], ['c_g'], ['c_o'], ['c_d']];
        for (let i = 0; i < 5; i++) {
          pics[i].forEach(id => s.show(id));
          ['c_y', 'c_m', 'c_s', 'c_x'].forEach(p => s.show(p + i));
          await s.wait(450, a);
        }
        s.show('c_q');
        await s.wait(400, a);
        s.show('c_o1'); s.show('c_o2'); s.show('c_rel');
      } },
    { short: '1- and 2-tier', kind: 'how', title: '1-tier and 2-tier: where the programs run',
      body: ['**Tiers** describe where the parts of a database application run. In a **1-tier** setup, the user interface, the DBMS and the data are all on one machine. Practising SQL on your own laptop is 1-tier, and so is this course Playground, which runs SQLite inside your browser.',
        'In a **2-tier** setup, also called client-server, the application runs on the client machine and talks **directly** to the database server, through drivers such as JDBC or ODBC. A library desk app on the college computers, connected to one MySQL server, is a classic example.'],
      blocks: [
        { type: 'compare', left: { title: '1-tier', items: ['UI, DBMS and data on one machine', 'Simple and cheap, but one user at a time', 'Example: SQLite or MySQL on your own laptop'] },
          right: { title: '2-tier (client-server)', items: ['Client app → database server', 'The client sends SQL directly (JDBC / ODBC)', 'Example: a library desk app on the campus network'] } },
        { type: 'callout', tone: 'warning', title: 'Sources disagree on one example', text: 'GeeksforGeeks calls MS Access 1-tier; Guru99 calls a contact-management app built with MS Access 2-tier. The tier depends on where the data sits, not on the product: data on your own PC is 1-tier, data on a shared server that many clients reach directly is 2-tier. In an interview, give a clear example instead of a product name.' },
      ],
      async run(s, a) {
        Object.keys(s.items).forEach(k => { if (!k.includes('.') && !k.startsWith('d_')) s.hide(k); });
        s.show('d_div'); s.show('d_h1'); s.show('d_box');
        await s.wait(300, a);
        for (const i of ['d_b1', 'd_k1', 'd_b2', 'd_k2', 'd_b3']) { s.show(i); await s.wait(250, a); }
        s.show('d_g1'); s.show('d_e1'); s.show('d_e2');
        await s.wait(500, a);
        s.show('d_h2'); s.show('d_c'); s.show('d_l'); s.show('d_s');
        await s.wait(400, a);
        s.at('d_p', 'd_c'); s.show('d_p');
        await s.move('d_p', ['d_s'], 900, a); s.hide('d_p');
        s.show('d_sql'); s.hl('d_s');
        await s.wait(300, a);
        s.show('d_bad'); s.show('d_e3');
      } },
    { short: '3-tier', kind: 'how', title: '3-tier: how web apps reach the database',
      body: ['A **3-tier** architecture adds a middle layer, the **application server**, also called the backend. The browser or mobile app only shows screens. The application server holds the business logic, and it is the only part that talks to the database.',
        'This is the usual design for web and mobile apps. The app never holds the database password, the rules live in one place, and each tier can be scaled or changed on its own. Do not mix it up with the three-schema architecture from Lesson 2: that is about levels of describing data, not about machines.'],
      blocks: [
        { type: 'table', head: ['', '2-tier', '3-tier'], rows: [
          ['Layers', 'Client + database server', 'Client + application server + database server'],
          ['Who talks to the database', 'Every client, directly', 'Only the application server'],
          ['Business logic', 'In the client app (or in the database)', 'In the application server'],
          ['Security', 'Every client can reach the database', 'Database hidden behind the middle tier'],
          ['Many users', 'Harder: each client is a database connection', 'Easier: add more application servers'],
          ['Cost and speed', 'Simpler, fewer hops', 'More parts, a little more latency'],
          ['Example', 'Library desk app using JDBC', 'Results portal: browser → backend → MySQL']],
          caption: 'Sources: Silberschatz et al. slide 1.30; Elmasri and Navathe slides 2-37 and 2-38 (three-tier is "Common for Web applications"; "Clients cannot directly access database server"); IBM, "What is three-tier architecture?".' },
        { type: 'code', lines: ['-- the app server (not the browser) sends this:', 'SELECT name, cgpa', 'FROM Student', 'WHERE roll_no = 108;   -- Meera Nair, 9.4'], try: true, caption: 'The query from the picture. Press "Try it" to run it.' },
        { type: 'callout', tone: 'mistake', title: '3-tier is not three-schema', text: 'Three-tier = where the programs run (client, application server, database server). Three-schema = levels of describing the data (external, conceptual, internal), from Lesson 2. Interviewers notice when the two are mixed up.' },
      ],
      async run(s, a) {
        Object.keys(s.items).forEach(k => { if (!k.includes('.') && !k.startsWith('e_')) s.hide(k); });
        ['e_t1', 'e_t2', 'e_t3', 'e_n1', 'e_n2', 'e_n3', 'e_l1', 'e_l2'].forEach(i => s.show(i));
        await s.wait(400, a);
        s.at('e_p1', 'e_n1'); s.show('e_p1');
        await s.move('e_p1', ['e_n2'], 1000, a); s.hide('e_p1');
        s.hl('e_n2'); s.show('e_chk');
        await s.wait(500, a);
        s.at('e_p2', 'e_n2'); s.show('e_p2'); s.show('e_sql');
        await s.move('e_p2', ['e_n3'], 900, a); s.hide('e_p2');
        s.at('e_p3', 'e_n3'); s.show('e_p3');
        await s.move('e_p3', ['e_n2'], 900, a); s.hide('e_p3');
        s.at('e_p4', 'e_n2'); s.show('e_p4');
        await s.move('e_p4', ['e_n1'], 1000, a); s.hide('e_p4');
        s.show('e_res'); s.show('e_ok');
        await s.wait(400, a);
        ['e_w1', 'e_w2', 'e_w3', 'e_ns'].forEach(i => s.show(i));
      } },
    { short: 'Users, DBA, parts', kind: 'concept', title: 'Who uses a database, and what is inside a DBMS',
      body: ['**Naive users** just use an app, like a student checking results. **Application programmers** write those apps. **Sophisticated users**, like data analysts, write SQL queries directly. The **database administrator**, or DBA, has central control: they define the schema, grant access, take backups and watch performance.',
        'Inside, a DBMS has two main parts. The **query processor** understands your SQL. Its DDL interpreter records table definitions in the data dictionary, its DML compiler picks the cheapest plan for a query, and its evaluation engine runs that plan. The **storage manager** stores and fetches the data on disk.'],
      blocks: [
        { type: 'table', head: ['User', 'What they do', 'College example'], rows: [
          ['Naive user', 'Uses apps that were written for them', 'A student checks marks on the portal'],
          ['Application programmer', 'Writes those apps', 'The developer who builds the portal'],
          ['Sophisticated user', 'Writes queries or uses analysis tools', 'An analyst finds the topper in each department'],
          ['Specialized user', 'Writes special apps (CAD, audio, video)', 'Rare; one line is enough'],
          ['DBA', 'Has central control of the data and the DBMS', 'Creates tables, gives access, takes backups']],
          caption: 'Silberschatz et al. list four kinds of users plus the DBA (slides 1.32 and 1.33).' },
        { type: 'callout', tone: 'interview', title: 'DBA functions (textbook list)', text: 'Schema definition; storage structure and access-method definition; schema and physical-organization changes; granting authorization for data access; routine maintenance: backups, enough free disk space, and monitoring performance.' },
        { type: 'code', lines: ["SELECT name, sql", 'FROM sqlite_master', "WHERE type = 'table';   -- the data dictionary"], try: true, caption: 'The data dictionary is stored like a table too. In SQLite it is called sqlite_master: every CREATE TABLE you run is recorded here.' },
      ],
      async run(s, a) {
        Object.keys(s.items).forEach(k => { if (!k.includes('.') && !k.startsWith('f_')) s.hide(k); });
        for (const i of [1, 2, 3, 4]) { s.show('f_u' + i); s.show('f_k' + (i - 1)); await s.wait(300, a); }
        s.hl('f_u4');
        s.show('f_area');
        await s.wait(300, a);
        s.show('f_qp'); ['f_q1', 'f_q2', 'f_q3'].forEach(i => s.show(i));
        await s.wait(500, a);
        s.show('f_sm'); ['f_m1', 'f_m2', 'f_m3'].forEach(i => s.show(i));
        await s.wait(400, a);
        s.show('f_kd'); s.show('f_db');
      } },
    { short: 'Interview answer', kind: 'interview', title: 'How to answer "types of DBMS" and "2-tier vs 3-tier"',
      body: ['Start with a one-line definition, name the types, then give one example. For architecture questions, draw the boxes in the air: client, app server, database. Then stop and let the interviewer ask the next question.'],
      blocks: [
        { type: 'say', title: 'Definition', text: 'A data model is a set of concepts for describing the structure of a database: the data, the relationships between data, its meaning and its constraints. The main ones are the relational, ER, object-based and semi-structured models.' },
        { type: 'say', title: '30-second answer: types of DBMS', text: 'DBMSs are usually classified by their data model. The oldest were hierarchical DBMSs, which store data as a tree, like IBM IMS, and network DBMSs, which store it as a graph with many-to-many links. Today the most used are relational DBMSs like MySQL, Oracle and PostgreSQL, which store data in tables and use SQL. There are also object-oriented DBMSs, which store objects, and NoSQL systems like MongoDB, which store documents or key-value pairs. We can also classify them as single-user or multi-user, and centralized or distributed.' },
        { type: 'qa', items: [
          { q: 'What is the difference between 2-tier and 3-tier architecture?', a: 'In 2-tier (client-server), the client app talks directly to the database server, for example through JDBC or ODBC. In 3-tier, an application server sits in between: the client only shows screens, the app server holds the business logic, and only the app server talks to the database. 3-tier is more secure and scales better, which is why web apps use it.' },
          { q: 'What is the difference between the hierarchical and network models?', a: 'Hierarchical: a tree, so each child has exactly one parent (one-to-many). Network: a graph, so a record can have many parents and many-to-many links are possible. Both follow pointers record by record; the relational model replaced them.' },
          { q: 'What is the role of a DBA?', a: 'Central control of the database: defining the schema and storage structures, granting and revoking access, taking backups and planning recovery, monitoring and tuning performance, and managing disk space and upgrades.' },
          { q: 'What are the main components of a DBMS?', a: 'The query processor (DDL interpreter, DML compiler with the query optimizer, query evaluation engine), the storage manager (authorization and integrity manager, transaction manager, file manager, buffer manager) and transaction management. On disk: data files, the data dictionary and indexes.' },
          { q: 'What is an OODBMS?', a: 'An object-oriented DBMS stores data as objects with attributes and methods, the way Java or C++ objects work. Example: ObjectDB. Object-relational DBMSs such as PostgreSQL add object features to tables instead.' },
          { q: 'Which architecture do modern web apps use, and why?', a: '3-tier: browser or mobile app → backend application server → database. The database stays hidden behind the backend, the business rules live in one place, and each tier can be scaled or changed on its own.' },
        ] },
      ],
      async run(s, a) {
        Object.keys(s.items).forEach(k => { if (!k.includes('.') && !k.startsWith('g_')) s.hide(k); });
        s.hide('g_next');
        for (let i = 0; i < 5; i++) { s.show('g_b' + i); s.show('g_t' + i); await s.wait(350, a); }
        s.hl('g_b1'); s.hl('g_b3');
        s.show('g_tip');
      } },
    { short: 'Recap', kind: 'recap', title: 'Recap',
      body: ['A data model describes how data is organised, and the type of a DBMS is named after its data model. Tiers tell you where the programs run, and modern web apps use three tiers. The DBA keeps the whole system healthy. Next, in Lesson 5, we study the relational model in detail.'],
      blocks: [
        { type: 'checklist', items: ['**Data model** = how data is described: the data, its relationships, its meaning and its constraints',
          'Main models: **relational** (tables), **ER** (for design), **object-based**, **semi-structured** (JSON, XML)',
          '**Types of DBMS** (by data model): hierarchical (tree), network (graph), relational, object-oriented, NoSQL',
          '**1-tier** = one machine · **2-tier** = client → database server · **3-tier** = client → app server → database (web apps)',
          'Users: naive, application programmers, sophisticated; the **DBA** controls schema, access and backups. DBMS parts: query processor + storage manager'] },
        { type: 'callout', tone: 'exam', title: 'GATE / Govt corner', text: 'GATE CS does not name this topic in its syllabus, and we found no GATE question on it. UGC NET (Unit 4) does list "Data Models, Schemas, and Instances" and "Centralized and Client/Server Architectures for DBMS"; its past questions here are one-liners: sequential is not a type of DBMS, a network schema allows many-to-many, hierarchical and network models use parent-child links, the hierarchical model uses a tree.' },
      ],
      run(s) {
        Object.keys(s.items).forEach(k => { if (!k.includes('.') && !k.startsWith('g_')) s.hide(k); });
        for (let i = 0; i < 5; i++) { s.show('g_b' + i); s.show('g_t' + i); }
        s.hl('g_b1', false); s.hl('g_b3', false);
        s.hide('g_tip'); s.show('g_next');
      } },
  ],
});
