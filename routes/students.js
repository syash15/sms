const express = require('express');
const Student = require('../models/Student');
const router = express.Router();

// Fetch all students
router.get('/', async (req, res) => {
  try {
    const students = await Student.find();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Add a student
router.post('/', async (req, res) => {
  const { name, age, course } = req.body;

  try {
    const newStudent = new Student({ name, age, course });
    await newStudent.save();
    res.json(newStudent);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
