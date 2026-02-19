const express = require('express');
const router = express.Router();
const counselorController = require('../controllers/counselorController');

// Main student list for counselor portal
router.get('/students', counselorController.getStudents);

// Specific student details
router.get('/student/:id', counselorController.getStudentDetails);

module.exports = router;