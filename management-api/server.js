const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

let students = [];

app.post('/api/students', async (req, res) => {
    const { name, age, year, course } = req.body;
    const id = Date.now().toString();
    students.push({ id, name, age, year, course });
    res.status(201).json({ message: 'Student added successfully', id });

    const newStudent = {
        id : Date.now().toString(),
        name,
        age,
        year,
        course,
        status: 'active'
    };
    // Here you would typically save the new student to the database
    res.status(201).json(newStudent);
});

app.get('/api/students', async (req, res) => {
    res.json(students);
});

app.get('/api/students/:id', async (req, res) => {
    const found = students.find(s => s.id === req.params.id);
    if (!found) return res.status(404).json({ message: 'Student not found' });
    res.json(found);
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});

app.get('/', (req, res) => {
    res.send('Student Management API is running');
}   );