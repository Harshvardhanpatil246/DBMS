/* Lesson 5: Relational Model: Tables, Tuples, Attributes, Domains.
 * Sources for facts (all opened during the research, Dec 2026):
 * - Silberschatz, Korth & Sudarshan, Database System Concepts 7e, official slides ch. 2 (db-book.com): 2.3 attributes = columns,
 *   tuples = rows; 2.5 "The set of allowed values for each attribute is called the domain", values "(normally) required to be
 *   atomic", "The special value null is a member of every domain"; 2.6 "Order of tuples is irrelevant"; 2.7 schema vs instance;
 *   2.15 "relations are sets"; 2.17 Cartesian product pairs every tuple of one relation with every tuple of the other.
 *   Ch. 3 slide 3.14: "SQL allows duplicates in relations as well as in query results."
 * - Elmasri & Navathe, Fundamentals of Database Systems, ch. 5 slides (Purdue CS448 copy): informal vs formal terms (table =
 *   relation, column header = attribute, row = tuple, all possible column values = domain, table definition = schema, populated
 *   table = state); schema R(A1, ..., An); n-tuple; tuples not ordered; values within a tuple ordered in the main definition but
 *   "a more general alternative definition of relation does not require this ordering"; values atomic; null = "unknown or
 *   inapplicable"; Codd 1970.
 * - University of Waterloo CS338 slides "The Relational Data Model" (from Elmasri): "Degree (or arity) of a relation: Number of
 *   attributes n in its relation schema"; relation = set of n-tuples, "Unordered, no duplicates"; "Attribute names do not repeat
 *   within relation schema, but domains can repeat"; three interpretations of NULL.
 * - PostgreSQL docs 2.2 Concepts: "Relation is essentially a mathematical term for table"; "columns have a fixed order in each
 *   row"; "SQL does not guarantee the order of the rows within the table in any way".
 * - Wikipedia "Relational model": degree/arity = number of attributes; cardinality = number of tuples; an SQL table "may contain
 *   both duplicate rows and duplicate columns, and a table's columns are explicitly ordered"; SQL's Null "has no analog in the
 *   relational model" (this disagrees with the textbooks, see step 2).
 * - Tpoint Tech "Relational Model in DBMS": cardinality = total number of rows. GeeksforGeeks "Introduction of Relational Model"
 *   (23 Jul 2025) instead uses cardinality for the number of distinct values in a column (see step 4).
 * - GATE CSE 2023 Q6 (GATE Overflow): degree (arity) = number of attributes of its relation schema.
 * Interview and exam wordings: see questions.js (each with its source). Degree 6 / cardinality 10 / 9 distinct cities were run
 * on the sample database in the Playground (SQLite).
 */
DBMS.lesson({
  id: 'relational-model',
  summary: 'What a relation, tuple, attribute and domain are, schema vs instance, how to find degree and cardinality, the rules every relation follows, and where real SQL tables differ.',
  minutes: 12,
  askedAs: [
    { q: '"What is a degree of Relation?"', src: 'Tpoint Tech DBMS interview questions Q13; PrepInsta DBMS list' },
    { q: '"Which one of the options given below refers to the degree (or arity) of a relation in relational database systems?"', src: 'GATE CSE 2023 Q6 (GATE Overflow)' },
    { q: '"What are tables and fields in the database?"', src: 'Tpoint Tech SQL Q9; also Guru99 SQL Q5, Edureka SQL Q21, DataCamp SQL Q14' },
    { q: '"What is a relation in DBMS?"', src: 'GeeksforGeeks DBMS interview questions Q5' },
    { q: '"Define a Relation Schema and a Relation."', src: 'Tpoint Tech DBMS interview questions Q12' },
    { q: '"What is the name for a relation\'s rows?"', src: 'Tech Mahindra Computer Science test, sample Q9 (PrepInsta)' },
  ],
  goals: [
    { text: 'What a relation, a tuple and an attribute are', step: 1 },
    { text: 'What a domain is, and what NULL means', step: 2 },
    { text: 'Relation schema vs relation instance', step: 3 },
    { text: 'How to find the degree and the cardinality', step: 4 },
    { text: 'The rules every relation follows, and how SQL tables differ', step: 5 },
    { text: 'The interview answer and the exam traps', step: 6 },
  ],
  build(s) {
    // step 1: a relation is a table
    s.grid('stu1', 370, 150, { title: 'Student (a relation)', cols: ['roll_no', 'name', 'dept_id', 'city', 'cgpa', 'year'], w: [76, 130, 70, 100, 60, 54],
      rows: [[101, 'Aarav Sharma', 10, 'Pune', 8.7, 4], [102, 'Diya Patel', 10, 'Ahmedabad', 9.1, 4], [103, 'Rohan Iyer', 20, 'Chennai', 7.4, 3], [104, 'Sneha Kulkarni', 10, 'Pune', 6.9, 3]] });
    s.tag('a1', 266, 88, 'attribute = column', 'note');
    s.link('a1k', [266, 103], [266, 148]);
    s.tag('t1', 712, 230, 'tuple = row', 'note');
    s.link('t1k', [660, 230], [618, 230]);
    s.tag('r1', 370, 350, 'relation = the whole table: a set of tuples', 'good');
    s.tag('c1', 400, 425, 'The relational model: proposed by E. F. Codd (IBM) in 1970', 'plain');
    s.tag('c2', 400, 460, 'MySQL, PostgreSQL, Oracle, SQL Server and SQLite all store relations', 'plain');
    // step 2: domains + NULL
    s.tag('h2', 400, 48, 'Each attribute takes its values from a domain', 'title');
    const doms = [['roll_no', 'whole numbers, like 101, 102'], ['name', 'text, up to 40 characters'], ['dept_id', 'whole numbers, like 10, 20, 30'],
      ['city', 'text, up to 30 characters'], ['cgpa', 'decimals from 0.0 to 10.0'], ['year', 'only 1, 2, 3 or 4']];
    doms.forEach(([at, d], i) => {
      const y = 100 + i * 48;
      s.bar('ab' + i, 160, y, 150, 34, at, '#334f8a');
      s.link('al' + i, [237, y], [392, y]);
      s.tag('ad' + i, 520, y, d, '');
    });
    s.tag('bad2', 400, 388, 'cgpa = 11.5  →  not allowed: outside the domain of cgpa', 'bad');
    s.grid('nul2', 400, 445, { title: 'Arjun Das has no department yet', cols: ['roll_no', 'name', 'dept_id', 'city'], w: [76, 120, 80, 100], rows: [[109, 'Arjun Das', 'NULL', 'Kolkata']] });
    s.tag('n2', 400, 534, 'NULL = value unknown or not applicable (not 0, not blank)', 'note');
    // step 3: schema vs instance
    s.bar('sch3', 400, 72, 640, 46, 'Schema:  Department(dept_id, dept_name, building, budget)', '#334f8a');
    s.tag('sch3t', 400, 120, 'The design: relation name + attributes (and their domains). It rarely changes.', 'plain');
    const dcols = ['dept_id', 'dept_name', 'building', 'budget'], dw = [64, 130, 74, 74];
    const drows = [[10, 'Computer Science', 'A Block', 900000], [20, 'Electronics', 'B Block', 650000], [30, 'Mechanical', 'C Block', 500000], [40, 'Civil', 'C Block', 420000]];
    s.grid('in3a', 205, 200, { title: 'Instance on 1 July', cols: dcols, w: dw, rows: drows.slice(0, 3) });
    s.grid('in3b', 595, 200, { title: 'Instance on 2 July', cols: dcols, w: dw, rows: drows, hide: [3] });
    s.link('ar3', [380, 264], [421, 264]);
    s.tag('ins3t', 400, 405, 'Instance (state) = the set of tuples stored at one moment', 'good');
    s.tag('ins3u', 400, 447, 'INSERT, UPDATE and DELETE change the instance, not the schema', 'note');
    s.tag('les3', 400, 497, 'Lesson 2 said the same for a whole database: schema = design, instance = snapshot', 'plain');
    // step 4: degree and cardinality
    s.grid('stu4', 315, 80, { title: 'Student', cols: ['roll_no', 'name', 'dept_id', 'city', 'cgpa', 'year'], w: [68, 124, 64, 96, 52, 46], rh: 30, hide: [10],
      rows: [[101, 'Aarav Sharma', 10, 'Pune', 8.7, 4], [102, 'Diya Patel', 10, 'Ahmedabad', 9.1, 4], [103, 'Rohan Iyer', 20, 'Chennai', 7.4, 3],
        [104, 'Sneha Kulkarni', 10, 'Pune', 6.9, 3], [105, 'Kabir Singh', 30, 'Lucknow', 7.8, 2], [106, 'Ananya Reddy', 20, 'Hyderabad', 8.2, 4],
        [107, 'Vihaan Gupta', 40, 'Delhi', 6.5, 1], [108, 'Meera Nair', 10, 'Kochi', 9.4, 2], [109, 'Arjun Das', 'NULL', 'Kolkata', 7.1, 1],
        [110, 'Ishita Joshi', 30, 'Nagpur', '8.0', 3], [111, 'Riya Menon', 20, 'Mysuru', 8.4, 1]] });
    s.tag('deg4', 672, 130, 'degree = 6', 'big');
    s.tag('deg4s', 672, 166, 'count the attributes (columns)', 'plain');
    s.tag('card4', 672, 262, 'cardinality = 10', 'big');
    s.tag('card4s', 672, 298, 'count the tuples (rows)', 'plain');
    s.tag('ins4', 400, 488, 'One INSERT: cardinality 10 → 11, degree stays 6', 'good');
    s.tag('alt4', 400, 530, 'Degree changes only when the schema changes (ALTER TABLE … ADD COLUMN)', 'plain');
    // step 5: properties of a relation
    const d5 = [[10, 'Computer Science'], [20, 'Electronics'], [30, 'Mechanical'], [40, 'Civil']];
    s.grid('p5a', 135, 80, { title: 'Department', cols: ['dept_id', 'dept_name'], w: [70, 140], rows: d5 });
    s.grid('p5b', 400, 80, { title: 'Rows reordered', cols: ['dept_id', 'dept_name'], w: [70, 140], rows: [d5[2], d5[0], d5[3], d5[1]] });
    s.grid('p5c', 665, 80, { title: 'Columns swapped', cols: ['dept_name', 'dept_id'], w: [140, 70], rows: d5.map(([a, b]) => [b, a]) });
    s.tag('eq5a', 267, 160, '=', 'big'); s.tag('eq5b', 532, 160, '=', 'big');
    s.tag('same5', 400, 276, 'One relation: the order of rows and columns carries no meaning', 'good');
    s.grid('dup5', 200, 345, { title: 'The same tuple twice', cols: ['dept_id', 'dept_name'], w: [70, 140], rows: [[20, 'Electronics'], [20, 'Electronics']] });
    s.tag('dup5t', 200, 476, '✗ not allowed: a relation is a set', 'bad');
    s.grid('atm5', 590, 345, { title: 'Two values in one cell', cols: ['roll_no', 'name', 'city'], w: [70, 120, 130], rows: [[101, 'Aarav Sharma', 'Pune, Mumbai']] });
    s.tag('atm5t', 590, 442, '✗ not atomic: one value per cell', 'bad');
    s.tag('sql5', 400, 526, 'Real SQL tables can store the same row twice if they have no key', 'note');
    // step 6 + 8: summary bars
    const terms = [['Relation', 'a table: a set of tuples', '#1d4ed8'], ['Tuple', 'one row', '#0f766e'], ['Attribute', 'one named column', '#0f766e'],
      ['Domain', 'the allowed values of an attribute', '#475569'], ['Degree', 'number of attributes (columns)', '#6d28d9'], ['Cardinality', 'number of tuples (rows)', '#6d28d9']];
    terms.forEach(([t, m, c], i) => { s.bar('w' + i, 170, 80 + i * 72, 230, 50, t, c); s.tag('m' + i, 540, 80 + i * 72, m, ''); });
    s.tag('sum8', 400, 520, 'Next: Lesson 6, keys that tell one tuple from another', 'good');
    // step 7: exam traps
    s.grid('ex7', 230, 110, { title: 'R(A, B, C, D): 5 rows written down', cols: ['A', 'B', 'C', 'D'], w: [60, 60, 60, 60],
      rows: [[1, 'p', 10, 'x'], [2, 'q', 20, 'y'], [1, 'p', 10, 'x'], [3, 'r', 30, 'z'], [4, 's', 40, 'w']] });
    s.tag('e7a', 590, 128, 'degree = 4', 'big');
    s.tag('e7b', 590, 192, 'cardinality = 4 as a relation', 'good');
    s.tag('e7c', 590, 236, 'the repeated row counts once (a set)', 'plain');
    s.tag('e7d', 590, 290, 'SQL COUNT(*) = 5 if the table has no key', 'note');
    s.tag('e7e', 400, 375, 'degree 5, cardinality 20 → INSERT 3 rows → degree 5, cardinality 23', 'code');
    s.tag('e7f', 400, 425, 'ALTER TABLE … ADD COLUMN → degree 6, cardinality still 23', 'code');
    s.tag('e7g', 400, 490, 'Degree of an ER relationship = number of entity sets it links (ER lessons)', 'plain');
  },
  steps: [
    { short: 'Relation = table', kind: 'concept', title: 'The relational model keeps data in relations (tables)',
      body: ['In Lesson 4 you met data models. The **relational model**, proposed by E. F. Codd at IBM in 1970, stores all data in one simple shape: tables. Its strength is a formal base in the mathematics of sets and relations, so every query has an exact meaning.',
        'A table is called a **relation**. Each row is a **tuple**, and each column is an **attribute**. In SQL books you will also hear *record* for a row and *field* for a column.'],
      blocks: [{ type: 'table', head: ['Everyday word', 'Formal term', 'Also called'], rows: [['Table', 'Relation', ''], ['Row', 'Tuple', 'Record'], ['Column (header)', 'Attribute', 'Field'], ['All values a column may hold', 'Domain', 'step 2'], ['Table definition', 'Relation schema', 'step 3'], ['Rows stored right now', 'Relation instance', 'Relation state']], caption: 'The informal and formal terms, as in Elmasri & Navathe, ch. 5. A row with n values is called an n-tuple: a Student row is a 6-tuple.' },
        { type: 'callout', tone: 'insight', text: 'Why the name? "Relation is essentially a mathematical term for table" (PostgreSQL documentation, section 2.2). Every RDBMS, such as MySQL, PostgreSQL and Oracle, is built on this model.' }],
      async run(s, a) {
        s.show('stu1');
        await s.wait(500, a);
        s.col('stu1', 1, 'hl'); s.show('a1'); s.show('a1k');
        await s.wait(600, a);
        s.mark('stu1.1', 'hl'); s.show('t1'); s.show('t1k');
        await s.wait(600, a);
        s.show('r1');
        await s.wait(400, a);
        s.show('c1'); s.show('c2');
      } },
    { short: 'Domain & NULL', kind: 'concept', title: 'Every attribute has a domain of allowed values',
      body: ['Every attribute has a **domain**: the set of values it is allowed to take. The domain of `year` is just 1, 2, 3 and 4. The domain of `cgpa` is decimals from 0 to 10, so a CGPA of 11.5 is not allowed.',
        'Two attributes can share a domain: `name` and `city` are both short text. In SQL you give the domain through the column\'s data type, and you can narrow it with a CHECK rule, which comes in Lesson 7.',
        'When a value is unknown or does not apply, the database stores a special marker called **NULL**. Arjun Das has no department yet, so his department number is NULL.'],
      blocks: [{ type: 'callout', tone: 'note', title: 'NULL in one minute', text: 'Textbooks treat NULL as a special value that belongs to every domain (Silberschatz). It can mean "value unknown", "value exists but is not available yet", or "does not apply to this row" (Elmasri). NULL is **not** zero and **not** a blank space. How NULL behaves in comparisons and counts is Lesson 10. Sources differ: the Wikipedia article on the relational model says SQL\'s NULL has no place in the pure model; exam books include it, so follow them in exams.' },
        { type: 'code', lines: ['SELECT roll_no, name, dept_id', 'FROM Student', 'WHERE dept_id IS NULL;   -- 109, Arjun Das, NULL'], try: true, caption: 'IS NULL is how SQL finds missing values (more in Lesson 10).' }],
      async run(s, a) {
        ['stu1', 'a1', 'a1k', 't1', 't1k', 'r1', 'c1', 'c2'].forEach(i => s.hide(i));
        s.show('h2');
        for (let i = 0; i < 6; i++) { await s.wait(260, a); s.show('ab' + i); s.show('al' + i); s.show('ad' + i); }
        await s.wait(400, a);
        s.hl('ab4'); s.show('bad2');
        await s.wait(600, a);
        s.hl('ab4', false); s.show('nul2'); s.col('nul2', 2, 'hl');
        await s.wait(400, a);
        s.show('n2');
      } },
    { short: 'Schema vs instance', kind: 'concept', title: 'Relation schema vs relation instance',
      body: ['A relation has two sides. The **relation schema** is its design: the relation name and its list of attributes, like Department with its id, name, building and budget. It is decided once and rarely changes.',
        'The **relation instance**, also called the relation state, is the set of tuples stored at one moment. On 1 July the Department relation had three tuples. On 2 July a new department was added, so the instance changed, but the schema did not. This is Lesson 2\'s schema versus instance, for one table.'],
      blocks: [{ type: 'formula', text: 'Schema:  R(A1, A2, …, An)        Instance:  r(R) = { t1, t2, …, tm }', note: 'R is the relation name, A1 … An its attributes, and each t is a tuple (notation from Elmasri & Navathe, ch. 5).' },
        { type: 'compare', left: { title: 'Relation schema', items: ['The design: name + attributes (+ domains)', 'Department(dept_id, dept_name, building, budget)', 'Changes rarely (ALTER TABLE)', 'Fixes the degree'] }, right: { title: 'Relation instance (state)', items: ['The data: the set of tuples right now', 'The 4 departments stored today', 'Changes with every INSERT, UPDATE, DELETE', 'Gives the cardinality'] } }],
      async run(s, a) {
        ['h2', 'bad2', 'nul2', 'n2'].forEach(i => s.hide(i));
        for (let i = 0; i < 6; i++) { s.hide('ab' + i); s.hide('al' + i); s.hide('ad' + i); }
        s.show('sch3'); s.show('sch3t');
        await s.wait(600, a);
        s.show('in3a');
        await s.wait(600, a);
        s.show('ar3'); s.show('in3b');
        await s.wait(400, a);
        s.show('in3b.3'); s.mark('in3b.3', 'new');
        await s.wait(400, a);
        s.show('ins3t'); s.show('ins3u'); s.show('les3');
      } },
    { short: 'Degree & cardinality', kind: 'how', title: 'Degree counts attributes, cardinality counts tuples',
      body: ['Two numbers describe a relation. The **degree**, also called arity, is the number of attributes. The **cardinality** is the number of tuples.',
        'The Student relation has 6 attributes and 10 tuples, so its degree is 6 and its cardinality is 10. Insert one more student and the cardinality becomes 11, but the degree stays 6. The degree changes only when the schema changes, for example when a column is added.'],
      blocks: [{ type: 'formula', text: 'degree = number of attributes (columns)      cardinality = number of tuples (rows)', note: 'GATE CSE 2023 Q6 asked exactly this: degree (arity) = "Number of attributes of its relation schema".' },
        { type: 'code', lines: ['SELECT COUNT(*) AS cardinality FROM Student;                  -- 10', "SELECT COUNT(*) AS degree FROM pragma_table_info('Student');  -- 6"], try: true, caption: 'The second line works in SQLite only; other products list the columns in their own catalog tables.' },
        { type: 'callout', tone: 'warning', title: 'Do not mix these words up', text: 'Two popular interview lists (Tpoint Tech Q13 and PrepInsta) say a degree of relation "is also known as Cardinality". That is wrong: the degree counts attributes and the cardinality counts tuples. "Cardinality" also has two other meanings you will meet later: mapping cardinality in ER diagrams (1:1, 1:N, M:N, Lesson 22), and the number of distinct values in one column, used for indexes (GeeksforGeeks\' relational-model page uses this meaning). And the degree of an ER relationship is the number of entity sets it links.' }],
      async run(s, a) {
        ['sch3', 'sch3t', 'in3a', 'in3b', 'ar3', 'ins3t', 'ins3u', 'les3'].forEach(i => s.hide(i));
        s.setText('card4', 'cardinality = 10');
        s.show('stu4');
        await s.wait(400, a);
        for (let c = 0; c < 6; c++) { s.col('stu4', c, 'hl'); await s.wait(170, a); }
        s.show('deg4'); s.show('deg4s');
        await s.wait(500, a);
        for (let c = 0; c < 6; c++) s.col('stu4', c, null);
        for (let r = 0; r < 10; r++) { s.mark('stu4.' + r, 'hl'); await s.wait(110, a); }
        s.show('card4'); s.show('card4s');
        await s.wait(700, a);
        for (let r = 0; r < 10; r++) s.mark('stu4.' + r, null);
        s.show('stu4.10'); s.mark('stu4.10', 'new'); s.setText('card4', 'cardinality = 11');
        await s.wait(400, a);
        s.show('ins4'); s.show('alt4');
      } },
    { short: 'Rules of a relation', kind: 'compare', title: 'The rules of a relation, and where SQL tables differ',
      body: ['Because a relation is a **set** of tuples, a few rules follow. No two tuples can be exactly the same. The order of the tuples carries no meaning, and neither does the order of the attributes, because each value is found by its attribute name. Every cell holds one **atomic** value from its domain, and no two attributes share a name.',
        'Real SQL tables bend these rules. A table without a primary key can store the same row twice, and a query result can repeat rows unless you write DISTINCT. SQL also does not promise any row order unless you use ORDER BY, and its columns keep the order in which they were created.'],
      blocks: [{ type: 'compare', left: { title: 'Relation (the model)', items: ['A set of tuples: no duplicate tuples', 'Order of tuples does not matter', 'Attributes are found by name, not position', 'One atomic value per cell, from the domain', 'Attribute names are unique in a relation'] },
        right: { title: 'SQL table (real products)', items: ['Duplicate rows allowed if there is no primary key or UNIQUE rule', 'Query results can repeat rows: use DISTINCT', 'Row order not guaranteed: use ORDER BY', 'Columns have a fixed order (SELECT * shows it)', 'NULL marks missing values'] } },
        { type: 'code', lines: ['DROP TABLE IF EXISTS Visit;', 'CREATE TABLE Visit (roll_no INTEGER, city VARCHAR(30));  -- no key', "INSERT INTO Visit VALUES (101, 'Pune'), (101, 'Pune');   -- same row twice", 'SELECT * FROM Visit;            -- 2 identical rows: SQL allows this', 'SELECT DISTINCT * FROM Visit;   -- 1 row: what a pure relation keeps'], try: true, caption: 'Silberschatz: "SQL allows duplicates in relations as well as in query results." Lesson 6 shows how a primary key stops this.' },
        { type: 'callout', tone: 'note', title: 'Books differ on column order', text: 'Elmasri & Navathe first write a tuple as an ordered list of values, so there the attribute order is fixed; they add that a more general definition (a tuple as attribute–value pairs) needs no order. Wikipedia\'s Relation article and most exam answers treat both rows and columns as unordered. Everyone agrees that the order of rows does not matter.' }],
      async run(s, a) {
        ['stu4', 'deg4', 'deg4s', 'card4', 'card4s', 'ins4', 'alt4'].forEach(i => s.hide(i));
        s.show('p5a');
        await s.wait(500, a);
        s.show('eq5a'); s.show('p5b');
        await s.wait(500, a);
        s.show('eq5b'); s.show('p5c');
        await s.wait(400, a);
        s.show('same5');
        await s.wait(600, a);
        s.show('dup5'); s.mark('dup5.1', 'bad'); s.show('dup5t');
        await s.wait(600, a);
        s.show('atm5'); s.mark('atm5.0', 'bad'); s.show('atm5t');
        await s.wait(500, a);
        s.show('sql5');
      } },
    { short: 'Interview answer', kind: 'interview', title: 'How to answer "What is a relation? What is degree?"',
      body: ['Interviewers usually ask for the terms first, then degree versus cardinality. Define the terms with one example table, give the two numbers, and stop.'],
      blocks: [
        { type: 'say', title: 'Definition', text: 'The relational model, proposed by E. F. Codd in 1970, stores data in relations, which are tables. A row is a tuple, a column is an attribute, and the set of values an attribute may take is its domain.' },
        { type: 'say', title: '30-second answer', text: 'In the relational model all data is kept in relations, which we draw as tables. Each row is a tuple, each column is an attribute, and each attribute takes atomic values from its domain; a missing value is stored as NULL. The relation schema is the design, like Student with roll number, name and CGPA, and the instance is the set of rows stored right now. The degree is the number of attributes and the cardinality is the number of tuples, so a Student table with 6 columns and 10 rows has degree 6 and cardinality 10. A pure relation has no duplicate rows and no row order, but SQL tables can hold duplicates when there is no key.' },
        { type: 'qa', items: [
          { q: 'What is a relation?', a: 'A table of rows and columns. Formally, a set of tuples that all have the same attributes, each value taken from that attribute\'s domain.' },
          { q: 'What are tuples, attributes, records and fields?', a: 'Tuple = row = record (one student). Attribute = column = field (one property, like city).' },
          { q: 'What is the degree of a relation? How is it different from cardinality?', a: 'Degree = number of attributes (columns); cardinality = number of tuples (rows). Inserting rows changes only the cardinality.' },
          { q: 'What is a domain?', a: 'The set of allowed (atomic) values of an attribute, for example year ∈ {1, 2, 3, 4}.' },
          { q: 'Relation schema vs relation instance?', a: 'Schema = the design: name + attributes, e.g. Department(dept_id, dept_name, building, budget). Instance = the set of tuples stored at a given moment.' },
          { q: 'What does NULL represent? Is it zero or blank?', a: 'A value that is unknown, not available, or not applicable. It is not zero and not a blank space.' },
        ] },
      ],
      async run(s, a) {
        ['p5a', 'p5b', 'p5c', 'eq5a', 'eq5b', 'same5', 'dup5', 'dup5t', 'atm5', 'atm5t', 'sql5'].forEach(i => s.hide(i));
        for (let i = 0; i < 6; i++) { s.show('w' + i); s.show('m' + i); await s.wait(300, a); }
        s.hl('w4'); s.hl('w5');
      } },
    { short: 'Exam corner', kind: 'exam', title: 'GATE and govt exams: one-mark questions and their traps',
      body: ['In GATE and government exams this topic comes as quick one-mark questions. GATE 2023 asked what the degree of a relation is, and UGC NET asked the same in January 2025.',
        'Watch for three traps. Degree counts attributes and cardinality counts tuples. Inserting or deleting rows changes only the cardinality. And in the pure model a repeated row counts once, so five written rows with one repeat give a cardinality of four.'],
      blocks: [{ type: 'table', head: ['Exam', 'Asked', 'Answer'], rows: [
          ['GATE CSE 2023 Q6', 'Degree (or arity) of a relation?', 'Number of attributes of its relation schema'],
          ['UGC NET CS, 6 Jan 2025', 'The degree of a relation is…', 'The number of attributes'],
          ['HTET PGT CS 2016', 'The number of rows in a relation is called…', 'Cardinality'],
          ['CIL 2026 (System) Q33', 'Each row in a relational table represents…', 'A tuple'],
          ['NIELIT Scientist B, Dec 2021', 'Logical design vs snapshot at one instant', 'Schema, instance'],
          ['IBPS SO IT Mains, 2023 cycle', 'A missing, unknown or unavailable attribute value is…', 'A NULL value']],
        caption: 'Full questions and sources: question bank, section E. GATE and NET labels from GATE Overflow and Testbook; the IBPS paper is memory-based (Adda247).' },
        { type: 'callout', tone: 'exam', title: 'A preview from Lesson 31', text: 'Degree and cardinality also appear with the Cartesian product R × S, which pairs every tuple of R with every tuple of S. So degree(R × S) = degree(R) + degree(S), and cardinality(R × S) = cardinality(R) × cardinality(S). Example: 3 + 2 = 5 attributes and 4 × 5 = 20 tuples.' }],
      async run(s, a) {
        for (let i = 0; i < 6; i++) { s.hide('w' + i); s.hide('m' + i); }
        s.hl('w4', false); s.hl('w5', false);
        s.show('ex7');
        await s.wait(500, a);
        s.mark('ex7.2', 'bad');
        await s.wait(400, a);
        s.show('e7a');
        await s.wait(400, a);
        s.show('e7b'); s.show('e7c');
        await s.wait(500, a);
        s.show('e7d');
        await s.wait(500, a);
        s.show('e7e');
        await s.wait(400, a);
        s.show('e7f');
        await s.wait(400, a);
        s.show('e7g');
      } },
    { short: 'Recap', kind: 'recap', title: 'Recap',
      body: ['A relation is a table: tuples are rows, attributes are columns, and each attribute takes atomic values from its domain, with NULL for unknown. The schema is the design and the instance is the data right now. Degree counts attributes and cardinality counts tuples. Next, Lesson 6 shows the keys that tell one tuple from another.'],
      blocks: [{ type: 'checklist', items: ['**Relation** = table; **tuple** = row (record); **attribute** = column (field)', '**Domain** = allowed atomic values of an attribute; **NULL** = unknown or not applicable, not 0 or blank', '**Schema** = design R(A1, …, An); **instance** = tuples stored now', '**Degree** = number of attributes; **cardinality** = number of tuples; INSERT changes only cardinality', 'A relation has no duplicate tuples and no row order; SQL tables can hold duplicates without a key'] }],
      run(s) {
        ['ex7', 'e7a', 'e7b', 'e7c', 'e7d', 'e7e', 'e7f', 'e7g'].forEach(i => s.hide(i));
        for (let i = 0; i < 6; i++) { s.show('w' + i); s.show('m' + i); }
        s.show('sum8');
      } },
  ],
});
