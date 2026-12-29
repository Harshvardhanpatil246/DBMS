/*
 * The course's own sample database (original data, written for this course; free to reuse).
 * Used by the Playground (SQLite via sql.js) and as the example tables in the lessons.
 * Tables: Department, Student, Instructor, Course, Enrollment (college) · Employee (salaries, self-join) · Account (transactions)
 */
const SAMPLE_DB = `
PRAGMA foreign_keys = ON;

CREATE TABLE Department (
  dept_id    INTEGER PRIMARY KEY,
  dept_name  VARCHAR(40) NOT NULL UNIQUE,
  building   VARCHAR(20),
  budget     INTEGER CHECK (budget > 0)
);
INSERT INTO Department VALUES
  (10, 'Computer Science', 'A Block', 900000),
  (20, 'Electronics',      'B Block', 650000),
  (30, 'Mechanical',       'C Block', 500000),
  (40, 'Civil',            'C Block', 420000);

CREATE TABLE Student (
  roll_no  INTEGER PRIMARY KEY,
  name     VARCHAR(40) NOT NULL,
  dept_id  INTEGER REFERENCES Department(dept_id) ON DELETE SET NULL,
  city     VARCHAR(30),
  cgpa     DECIMAL(3,1) CHECK (cgpa BETWEEN 0 AND 10),
  year     INTEGER CHECK (year BETWEEN 1 AND 4)
);
INSERT INTO Student VALUES
  (101, 'Aarav Sharma',   10, 'Pune',      8.7, 4),
  (102, 'Diya Patel',     10, 'Ahmedabad', 9.1, 4),
  (103, 'Rohan Iyer',     20, 'Chennai',   7.4, 3),
  (104, 'Sneha Kulkarni', 10, 'Pune',      6.9, 3),
  (105, 'Kabir Singh',    30, 'Lucknow',   7.8, 2),
  (106, 'Ananya Reddy',   20, 'Hyderabad', 8.2, 4),
  (107, 'Vihaan Gupta',   40, 'Delhi',     6.5, 1),
  (108, 'Meera Nair',     10, 'Kochi',     9.4, 2),
  (109, 'Arjun Das',      NULL, 'Kolkata', 7.1, 1),
  (110, 'Ishita Joshi',   30, 'Nagpur',    8.0, 3);

CREATE TABLE Instructor (
  inst_id  INTEGER PRIMARY KEY,
  name     VARCHAR(40) NOT NULL,
  dept_id  INTEGER REFERENCES Department(dept_id),
  salary   INTEGER CHECK (salary > 0)
);
INSERT INTO Instructor VALUES
  (1, 'Dr. Kavita Rao',      10, 120000),
  (2, 'Dr. Suresh Menon',    10,  98000),
  (3, 'Prof. Anil Verma',    20,  91000),
  (4, 'Dr. Farah Khan',      30,  87000),
  (5, 'Prof. Rajesh Pillai', 40,  80000),
  (6, 'Dr. Neha Bose',       20, 105000);

CREATE TABLE Course (
  course_id  VARCHAR(8) PRIMARY KEY,
  title      VARCHAR(50) NOT NULL,
  dept_id    INTEGER REFERENCES Department(dept_id),
  credits    INTEGER CHECK (credits BETWEEN 1 AND 5),
  inst_id    INTEGER REFERENCES Instructor(inst_id)
);
INSERT INTO Course VALUES
  ('CS201', 'Database Management Systems', 10, 4, 1),
  ('CS202', 'Operating Systems',           10, 4, 2),
  ('CS203', 'Computer Networks',           10, 3, 2),
  ('EC201', 'Digital Electronics',         20, 4, 3),
  ('EC202', 'Signals and Systems',         20, 3, 6),
  ('ME201', 'Thermodynamics',              30, 4, 4),
  ('CE201', 'Structural Analysis',         40, 3, 5),
  ('HS101', 'Professional Communication',  NULL, 2, NULL);

CREATE TABLE Enrollment (
  roll_no    INTEGER REFERENCES Student(roll_no) ON DELETE CASCADE,
  course_id  VARCHAR(8) REFERENCES Course(course_id),
  semester   VARCHAR(10),
  grade      CHAR(2),
  PRIMARY KEY (roll_no, course_id, semester)
);
INSERT INTO Enrollment VALUES
  (101, 'CS201', '2026-ODD', 'A'),  (101, 'CS202', '2026-ODD', 'B'),  (101, 'HS101', '2025-EVEN', 'A'),
  (102, 'CS201', '2026-ODD', 'O'),  (102, 'CS203', '2026-ODD', 'A'),
  (103, 'EC201', '2026-ODD', 'B'),  (103, 'CS201', '2026-ODD', 'C'),
  (104, 'CS201', '2026-ODD', 'B'),  (104, 'CS202', '2026-ODD', NULL),
  (105, 'ME201', '2026-ODD', 'A'),
  (106, 'EC202', '2026-ODD', 'A'),  (106, 'EC201', '2025-EVEN', 'B'),
  (108, 'CS201', '2026-ODD', 'O'),  (108, 'CS203', '2026-ODD', 'O'),  (108, 'HS101', '2025-EVEN', 'B'),
  (110, 'ME201', '2026-ODD', 'B');

CREATE TABLE Employee (
  emp_id      INTEGER PRIMARY KEY,
  name        VARCHAR(40) NOT NULL,
  dept        VARCHAR(20),
  salary      INTEGER,
  manager_id  INTEGER REFERENCES Employee(emp_id)
);
INSERT INTO Employee VALUES
  (1, 'Priya Menon',  'Management', 150000, NULL),
  (2, 'Rahul Verma',  'IT',          90000, 1),
  (3, 'Sana Shaikh',  'IT',          75000, 2),
  (4, 'Vikram Rao',   'IT',          75000, 2),
  (5, 'Neha Joshi',   'HR',          60000, 1),
  (6, 'Amit Kumar',   'HR',          48000, 5),
  (7, 'Pooja Iyer',   'Sales',       82000, 1),
  (8, 'Karan Mehta',  'Sales',       55000, 7),
  (9, 'Lakshmi Nair', 'Sales',       55000, 7),
  (10,'Deepak Singh', 'IT',          NULL,  2);

CREATE TABLE Account (
  acc_no   INTEGER PRIMARY KEY,
  holder   VARCHAR(40) NOT NULL,
  balance  INTEGER NOT NULL CHECK (balance >= 0)
);
INSERT INTO Account VALUES (5001, 'Aarav Sharma', 25000), (5002, 'Diya Patel', 12000), (5003, 'Rohan Iyer', 3000);
`;

/* Example queries shown in the Playground menu */
const SAMPLE_QUERIES = [
  ['All students', 'SELECT * FROM Student;'],
  ['Filter and sort', "SELECT name, city, cgpa\nFROM Student\nWHERE cgpa >= 8\nORDER BY cgpa DESC;"],
  ['Count per department (GROUP BY)', 'SELECT dept_id, COUNT(*) AS students, ROUND(AVG(cgpa), 2) AS avg_cgpa\nFROM Student\nGROUP BY dept_id\nHAVING COUNT(*) >= 2;'],
  ['INNER JOIN', 'SELECT s.name, d.dept_name\nFROM Student s\nJOIN Department d ON s.dept_id = d.dept_id;'],
  ['LEFT JOIN (keeps students with no department)', 'SELECT s.name, d.dept_name\nFROM Student s\nLEFT JOIN Department d ON s.dept_id = d.dept_id;'],
  ['Second highest salary (subquery)', 'SELECT MAX(salary) AS second_highest\nFROM Employee\nWHERE salary < (SELECT MAX(salary) FROM Employee);'],
  ['Nth highest with DENSE_RANK', 'SELECT name, salary\nFROM (SELECT name, salary, DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk\n      FROM Employee WHERE salary IS NOT NULL)\nWHERE rnk = 3;'],
  ['Self join: employee and manager', 'SELECT e.name AS employee, m.name AS manager\nFROM Employee e\nLEFT JOIN Employee m ON e.manager_id = m.emp_id;'],
  ['Find duplicate salaries', 'SELECT salary, COUNT(*) AS how_many\nFROM Employee\nGROUP BY salary\nHAVING COUNT(*) > 1;'],
  ['Transaction: transfer money', "BEGIN;\nUPDATE Account SET balance = balance - 2000 WHERE acc_no = 5001;\nUPDATE Account SET balance = balance + 2000 WHERE acc_no = 5002;\nCOMMIT;\nSELECT * FROM Account;"],
  ['Foreign key in action (this fails)', 'INSERT INTO Student VALUES (111, \'Test Student\', 99, \'Mumbai\', 8.0, 1);  -- dept 99 does not exist'],
];
