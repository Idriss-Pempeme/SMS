const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Basic test route
app.get('/api', (req, res) => {
    res.json({ message: 'Welcome to the Student Management System API' });
});

// Future routes will be imported here
// const authRoutes = require('./routes/auth');
// const studentRoutes = require('./routes/students');
// const teacherRoutes = require('./routes/teachers');
// const dashboardRoutes = require('./routes/dashboard');

// app.use('/api/auth', authRoutes);
// app.use('/api/students', studentRoutes);
// app.use('/api/teachers', teacherRoutes);
// app.use('/api/dashboard', dashboardRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
