const pool = require('../config/db');

// Get all students with pagination and search
const getAllStudents = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || '';
        const offset = (page - 1) * limit;
        const searchPattern = `%${search}%`;

        // Fetch students and count in parallel
        const [studentsResult, countResult] = await Promise.all([
            pool.query(
                'SELECT id, name, email, age, created_at FROM students WHERE name ILIKE $1 OR email ILIKE $1 ORDER BY created_at DESC LIMIT $2 OFFSET $3',
                [searchPattern, limit, offset]
            ),
            pool.query('SELECT COUNT(*) AS total FROM students WHERE name ILIKE $1 OR email ILIKE $1', [searchPattern]),
        ]);

        const total = parseInt(countResult.rows[0].total);
        const totalPages = Math.ceil(total / limit);

        res.status(200).json({
            success: true,
            data: studentsResult.rows,
            pagination: { total, page, limit, totalPages },
        });
    } catch (error) {
        console.error('getAllStudents error:', error.message);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

// Get single student with marks
const getStudentById = async (req, res) => {
    try {
        const { id } = req.params;

        const studentResult = await pool.query(
            'SELECT id, name, email, age, created_at FROM students WHERE id = $1',
            [id]
        );

        if (studentResult.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }

        // Get marks for student
        const marksResult = await pool.query(
            'SELECT id, subject, score FROM marks WHERE student_id = $1 ORDER BY subject',
            [id]
        );

        const student = { ...studentResult.rows[0], marks: marksResult.rows };
        res.status(200).json({ success: true, data: student });
    } catch (error) {
        console.error('getStudentById error:', error.message);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

// Create new student with marks
const createStudent = async (req, res) => {
    const client = await pool.connect();
    try {
        const { name, email, age, marks = [] } = req.body;

        if (!name || !email || !age) {
            return res.status(400).json({ success: false, message: 'Required fields missing' });
        }

        // Start transaction for atomic operation
        await client.query('BEGIN');

        const studentResult = await client.query(
            'INSERT INTO students (name, email, age) VALUES ($1, $2, $3) RETURNING id, name, email, age, created_at',
            [name, email, age]
        );

        const newStudent = studentResult.rows[0];

        // Insert marks if provided
        if (marks.length > 0) {
            for (const mark of marks) {
                await client.query(
                    'INSERT INTO marks (student_id, subject, score) VALUES ($1, $2, $3)',
                    [newStudent.id, mark.subject, mark.score]
                );
            }
        }

        await client.query('COMMIT');
        res.status(201).json({ success: true, message: 'Student created', data: newStudent });
    } catch (error) {
        await client.query('ROLLBACK');
        console.error('createStudent error:', error.message);
        if (error.code === '23505') {
            return res.status(400).json({ success: false, message: 'Email exists' });
        }
        res.status(500).json({ success: false, message: 'Server error' });
    } finally {
        client.release();
    }
};

// Update student information
const updateStudent = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, age } = req.body;

        const existing = await pool.query('SELECT id FROM students WHERE id = $1', [id]);
        if (existing.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }

        const result = await pool.query(
            'UPDATE students SET name = COALESCE($1, name), email = COALESCE($2, email), age = COALESCE($3, age) WHERE id = $4 RETURNING id, name, email, age, created_at',
            [name, email, age, id]
        );

        res.status(200).json({ success: true, message: 'Student updated', data: result.rows[0] });
    } catch (error) {
        console.error('updateStudent error:', error.message);
        if (error.code === '23505') {
            return res.status(400).json({ success: false, message: 'Email exists' });
        }
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

// Delete student and associated marks
const deleteStudent = async (req, res) => {
    try {
        const { id } = req.params;

        const existing = await pool.query('SELECT id FROM students WHERE id = $1', [id]);
        if (existing.rows.length === 0) {
            return res.status(404).json({ success: false, message: 'Student not found' });
        }

        await pool.query('DELETE FROM students WHERE id = $1', [id]);
        res.status(200).json({ success: true, message: 'Student deleted' });
    } catch (error) {
        console.error('deleteStudent error:', error.message);
        res.status(500).json({ success: false, message: 'Server error' });
    }
};

module.exports = { getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent };
