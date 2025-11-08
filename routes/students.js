const express = require('express');
const router = express.Router();

// Demo student data
const students = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
  { id: 3, name: 'Charlie' }
];

// GET /students → list all students
router.get('/', (req, res) => {
  const names = students.map(student => student.name).join(', ');
  res.send(`Students: ${names}`);
});

// GET /students/:id → get a student by ID
router.get('/:id', (req, res) => {
  const studentId = parseInt(req.params.id);
  const student = students.find(s => s.id === studentId);

  if (student) {
    res.send(`Student: ${student.name}`);
  } else {
    res.send('Student not found');
  }
});

module.exports = router;
