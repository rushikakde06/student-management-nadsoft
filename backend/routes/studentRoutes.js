const express = require('express');
const router = express.Router();
const { getAllStudents, getStudentById, createStudent, updateStudent, deleteStudent } = require('../controllers/studentController');

// GET all, POST new student
router.route('/')
    .get(getAllStudents)
    .post(createStudent);

// GET one, PUT update, DELETE student
router.route('/:id')
    .get(getStudentById)
    .put(updateStudent)
    .delete(deleteStudent);

module.exports = router;
