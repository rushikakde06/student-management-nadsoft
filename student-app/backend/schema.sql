-- ============================================================
-- FILE: schema.sql
-- PURPOSE: Create normalized PostgreSQL tables for student data
-- NORMALIZATION: 3NF - each table has one purpose, no redundancy
-- ============================================================

-- Drop tables if they already exist (for clean re-runs)
-- Drop 'marks' first because it depends on 'students' (foreign key)
DROP TABLE IF EXISTS marks;
DROP TABLE IF EXISTS students;

-- ============================================================
-- TABLE: students
-- Stores basic personal information about each student
-- Primary key: id (auto-incremented)
-- ============================================================
CREATE TABLE students (
    id          SERIAL PRIMARY KEY,                -- Auto-incremented unique ID
    name        VARCHAR(100)    NOT NULL,          -- Student's full name
    email       VARCHAR(150)    UNIQUE NOT NULL,   -- Email must be unique
    age         INT             NOT NULL,          -- Age in years
    created_at  TIMESTAMP       DEFAULT NOW()      -- Auto-set when record is created
);

-- ============================================================
-- TABLE: marks
-- Stores subject-wise marks for each student
-- Linked to students via student_id (Foreign Key)
-- One student can have MANY marks (One-to-Many relationship)
-- ============================================================
CREATE TABLE marks (
    id          SERIAL PRIMARY KEY,                -- Auto-incremented unique ID
    student_id  INT             NOT NULL,          -- Links to students.id
    subject     VARCHAR(100)    NOT NULL,          -- Subject name (e.g., Math, Science)
    score       NUMERIC(5, 2)   NOT NULL,          -- Score with 2 decimal places (e.g., 87.50)
    created_at  TIMESTAMP       DEFAULT NOW(),     -- Auto-set when record is created

    -- Foreign Key: if a student is deleted, their marks are also deleted (CASCADE)
    CONSTRAINT fk_student
        FOREIGN KEY (student_id)
        REFERENCES students(id)
        ON DELETE CASCADE
);

-- ============================================================
-- SEED DATA: Insert sample students and marks for testing
-- ============================================================
INSERT INTO students (name, email, age) VALUES
    ('Rushi Sharma',    'rushi@example.com',    22),
    ('Priya Patel',     'priya@example.com',    21),
    ('Amit Desai',      'amit@example.com',     23),
    ('Sneha Joshi',     'sneha@example.com',    20);

INSERT INTO marks (student_id, subject, score) VALUES
    (1, 'Mathematics',  88.50),
    (1, 'Science',      76.00),
    (1, 'English',      91.00),
    (2, 'Mathematics',  72.00),
    (2, 'Science',      85.50),
    (3, 'Mathematics',  95.00),
    (3, 'English',      88.00),
    (4, 'Science',      79.50),
    (4, 'English',      83.00);
