const express = require('express');
const validateEmploye = require('../validation/employeValidation');
const employeController = require('../controller/employeController');
const router = express.Router();



router.post('/', validateEmploye, employeController.createEmploye);
router.get('/', validateEmploye, employeController.getAllEmployes);
router.get('/:id', validateEmploye, employeController.getEmployeById);
router.put('/:id', validateEmploye, employeController.updateEmploye);
router.delete('/:id', validateEmploye, employeController.deleteEmploye);



module.exports = router;