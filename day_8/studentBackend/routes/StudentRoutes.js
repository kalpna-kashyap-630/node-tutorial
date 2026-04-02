const express = require('express');
const router = express.Router();
const studentController = require('../controller/StudentController');
const validateStudent = require('../middleware/studentValidation');

router.post('/', validateStudent, studentController.createStudent);
router.get('/', validateStudent, studentController.getAllStudents);
router.get('/:id', validateStudent, studentController.getStudentById);
router.put('/:id', validateStudent, studentController.updateStudent);
router.delete('/:id', validateStudent, studentController.deleteStudent);



module.exports = router;