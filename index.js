const express = require('express');
const app = express();

const studentRouter = require('./routes/students');
const courseRouter = require('./routes/course');

// Middleware to parse JSON
app.use(express.json());

//Home route
app.get('/', (req, res) => {
  res.send('Welcome to the Student & Course Portal API!');
});

//Use modular routers
app.use('/students', studentRouter);
app.use('/courses', courseRouter);

//Custom 404 handler
app.use((req, res) => {
  res.status(404).send('Page not found');
});



app.listen(3000, () => {
  console.log(`Server running on http://localhost:3000`);
});
