/*
 * Course outline (from the research in notes/01_ROADMAP.md).
 * ready: true once lessons/NN-<id>/ exists · q: number of questions in its bank · keys: extra search words.
 * priority: must | imp | aware | gate
 */
const COURSE = {
  intro: 'Learn databases from zero, one topic at a time. Every concept has a step-by-step animation with voice narration, the interview answer to say, and a question bank built from real interview lists and past exam papers (GATE, IBPS SO, UGC NET, ISRO). Practise every query in the built-in SQL Playground.',
  modules: [
    { id: 'foundations', title: 'Foundations', icon: '🧱', lessons: [
      { n: 1, id: 'what-is-a-dbms', title: 'Data, Database and DBMS', priority: 'must', ready: true, q: 51, keys: 'file system advantages rdbms introduction' },
      { n: 2, id: 'three-schema-architecture', title: 'Three-Schema Architecture and Data Independence', priority: 'must', ready: true, q: 67, keys: 'levels of abstraction schema instance view conceptual physical' },
      { n: 3, id: 'database-languages', title: 'Database Languages: DDL, DML, DCL, TCL', priority: 'must', ready: true, q: 69, keys: 'commands sql types' },
      { n: 4, id: 'data-models-architecture', title: 'Data Models, Types of DBMS and 1/2/3-Tier Architecture', priority: 'imp', ready: true, q: 62, keys: 'hierarchical network relational client server dba users' },
    ]},
    { id: 'relational', title: 'Relational Model', icon: '🔑', lessons: [
      { n: 5, id: 'relational-model', title: 'Relational Model: Tables, Tuples, Attributes, Domains', priority: 'must', ready: true, q: 66, keys: 'relation degree cardinality schema' },
      { n: 6, id: 'keys', title: 'Keys: Super, Candidate, Primary, Alternate, Composite', priority: 'must', ready: true, q: 69, keys: 'unique key superkey' },
      { n: 7, id: 'integrity-constraints', title: 'Foreign Keys and Integrity Constraints', priority: 'must', ready: true, q: 70, keys: 'referential integrity cascade set null not null check default' },
    ]},
    { id: 'sql-essentials', title: 'SQL Essentials', icon: '🧮', lessons: [
      { n: 8, id: 'sql-ddl', title: 'SQL DDL: CREATE, ALTER, DROP, TRUNCATE', priority: 'must', ready: true, q: 68, keys: 'delete vs truncate vs drop data types char varchar' },
      { n: 9, id: 'select-where', title: 'SELECT, WHERE, ORDER BY, DISTINCT, LIKE, IN, BETWEEN', priority: 'must', ready: true, q: 67, keys: 'query filter sort wildcard alias' },
      { n: 10, id: 'null-values', title: 'NULL Values and Three-Valued Logic', priority: 'imp', ready: true, q: 66, keys: 'is null coalesce unknown' },
      { n: 11, id: 'group-by-having', title: 'Aggregates, GROUP BY and HAVING', priority: 'must', ready: true, q: 70, keys: 'count sum avg where vs having order of execution' },
      { n: 12, id: 'insert-update-delete', title: 'INSERT, UPDATE, DELETE', priority: 'must', ready: true, q: 70, keys: 'dml modify rows' },
    ]},
    { id: 'joins-subqueries', title: 'Joins and Subqueries', icon: '🔗', lessons: [
      { n: 13, id: 'joins', title: 'Joins: INNER, LEFT, RIGHT, FULL OUTER', priority: 'must', ready: true, q: 70, keys: 'outer join inner join' },
      { n: 14, id: 'self-cross-set-ops', title: 'Self, Cross and Natural Joins, and Set Operations', priority: 'imp', ready: true, q: 70, keys: 'union union all intersect except minus cartesian' },
      { n: 15, id: 'subqueries', title: 'Subqueries: Nested, Correlated, EXISTS, ANY, ALL', priority: 'must', ready: true, q: 64, keys: 'in exists cte with clause' },
      { n: 16, id: 'classic-sql-queries', title: 'Classic SQL Interview Queries', priority: 'must', ready: true, q: 69, keys: 'second highest salary nth duplicates top n' },
    ]},
    { id: 'advanced-sql', title: 'Advanced SQL', icon: '⚙️', lessons: [
      { n: 17, id: 'views', title: 'Views and Materialized Views', priority: 'imp', ready: true, q: 65, keys: 'virtual table' },
      { n: 18, id: 'window-functions', title: 'Window Functions: ROW_NUMBER, RANK, DENSE_RANK', priority: 'imp', keys: 'partition by over lag lead' },
      { n: 19, id: 'procedures-triggers', title: 'Stored Procedures, Functions and Triggers', priority: 'must', keys: 'plsql cursor' },
      { n: 20, id: 'sql-in-applications', title: 'SQL in Applications: GRANT, Prepared Statements, SQL Injection', priority: 'imp', keys: 'dcl revoke jdbc orm security' },
    ]},
    { id: 'er-model', title: 'ER Modelling', icon: '🗺️', lessons: [
      { n: 21, id: 'er-model', title: 'ER Model: Entities, Attributes, Relationships', priority: 'must', keys: 'entity relationship diagram composite multivalued derived' },
      { n: 22, id: 'cardinality-participation', title: 'Cardinality, Participation and Weak Entities', priority: 'must', keys: 'one to many many to many total partial' },
      { n: 23, id: 'extended-er', title: 'Extended ER: Generalization, Specialization, Aggregation', priority: 'imp', keys: 'eer inheritance' },
      { n: 24, id: 'er-to-tables', title: 'ER Diagram to Tables', priority: 'gate', keys: 'mapping minimum number of tables' },
    ]},
    { id: 'normalization', title: 'Normalization', icon: '🧩', lessons: [
      { n: 25, id: 'anomalies', title: 'Redundancy and Anomalies: Why Normalize?', priority: 'must', keys: 'insert update delete anomaly' },
      { n: 26, id: 'functional-dependencies', title: 'Functional Dependencies, Closure and Finding Keys', priority: 'must', keys: 'fd armstrong axioms attribute closure candidate key' },
      { n: 27, id: '1nf-2nf', title: '1NF and 2NF', priority: 'must', keys: 'first normal form second partial dependency atomic' },
      { n: 28, id: '3nf-bcnf', title: '3NF and BCNF', priority: 'must', keys: 'third normal form boyce codd transitive dependency' },
      { n: 29, id: 'decomposition', title: 'Lossless Join, Dependency Preservation, Minimal Cover', priority: 'gate', keys: 'canonical cover decomposition' },
      { n: 30, id: 'higher-nf-denormalization', title: '4NF, 5NF (in brief) and Denormalization', priority: 'aware', keys: 'multivalued dependency join dependency' },
    ]},
    { id: 'algebra', title: 'Relational Algebra and Calculus', icon: '🎯', lessons: [
      { n: 31, id: 'relational-algebra', title: 'Relational Algebra', priority: 'gate', keys: 'selection projection division rename cartesian product' },
      { n: 32, id: 'relational-calculus', title: 'Tuple and Domain Relational Calculus', priority: 'gate', keys: 'trc drc safe expression' },
    ]},
    { id: 'storage-indexing', title: 'Storage and Indexing', icon: '🌲', lessons: [
      { n: 33, id: 'file-organization', title: 'How Data Is Stored: Blocks, Records, File Organization', priority: 'gate', keys: 'heap sorted hashed blocking factor' },
      { n: 34, id: 'indexing', title: 'Indexing: Clustered vs Non-Clustered, Dense vs Sparse', priority: 'must', keys: 'primary secondary multilevel index' },
      { n: 35, id: 'b-plus-trees', title: 'B-Trees and B+ Trees', priority: 'must', keys: 'order fan out insertion' },
      { n: 36, id: 'hashing-explain', title: 'Hashing, Composite Indexes and EXPLAIN', priority: 'imp', keys: 'hash index leftmost prefix query plan' },
    ]},
    { id: 'transactions', title: 'Transactions', icon: '🔁', lessons: [
      { n: 37, id: 'transactions-acid', title: 'Transactions and ACID Properties', priority: 'must', keys: 'atomicity consistency isolation durability states commit rollback savepoint' },
      { n: 38, id: 'serializability', title: 'Schedules and Serializability', priority: 'gate', keys: 'conflict view precedence graph' },
      { n: 39, id: 'recoverability', title: 'Recoverable, Cascadeless and Strict Schedules', priority: 'gate', keys: 'cascading rollback dirty read' },
      { n: 40, id: 'isolation-levels', title: 'Isolation Levels and Read Anomalies', priority: 'imp', keys: 'dirty read non repeatable phantom read committed repeatable serializable' },
    ]},
    { id: 'concurrency-recovery', title: 'Concurrency Control and Recovery', icon: '🔒', lessons: [
      { n: 41, id: 'locking-2pl', title: 'Locks, Two-Phase Locking and Deadlocks', priority: 'must', keys: 'shared exclusive strict rigorous wait die wound wait' },
      { n: 42, id: 'timestamp-mvcc', title: 'Timestamp Ordering, Thomas Write Rule and MVCC', priority: 'gate', keys: 'multiversion' },
      { n: 43, id: 'recovery', title: 'Recovery: Logs, Checkpoints, Shadow Paging', priority: 'imp', keys: 'undo redo wal' },
    ]},
    { id: 'beyond', title: 'Beyond One Database', icon: '🌐', lessons: [
      { n: 44, id: 'nosql', title: 'NoSQL Databases and SQL vs NoSQL', priority: 'imp', keys: 'mongodb document key value graph column' },
      { n: 45, id: 'replication-sharding-cap', title: 'Replication, Sharding and the CAP Theorem', priority: 'imp', keys: 'distributed partitioning base' },
      { n: 46, id: 'data-warehousing', title: 'Data Warehousing, OLAP vs OLTP and Big Data', priority: 'gate', keys: 'etl star schema snowflake fact dimension hadoop' },
      { n: 47, id: 'final-revision', title: 'Final Revision: Top DBMS Interview Q&A', priority: 'must', keys: 'revision cheat sheet' },
    ]},
  ],
};
