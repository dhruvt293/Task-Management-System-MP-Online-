const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data store for tasks (replaces MongoDB)
let tasks = [];

// API Routes

// POST /api/tasks
app.post('/api/tasks', (req, res) => {
  try {
    const { taskId, employeeName, taskTitle, completed } = req.body;

    // Validation
    if (!taskId || !employeeName || !taskTitle || completed === undefined) {
      return res.status(400).json({ message: 'All fields are required.' });
    }

    const newTask = {
      _id: Date.now().toString(), // Generate a mock unique ID
      taskId,
      employeeName,
      taskTitle,
      completed,
      createdAt: new Date()
    };

    // Add new task to the beginning of the array so newest is first
    tasks.unshift(newTask); 
    
    res.status(201).json(newTask);
  } catch (error) {
    console.error('Error saving task:', error);
    res.status(500).json({ message: 'Server error while saving task.' });
  }
});

// GET /api/tasks
app.get('/api/tasks', (req, res) => {
  try {
    res.status(200).json(tasks);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ message: 'Server error while fetching tasks.' });
  }
});

// Root endpoint for health check
app.get('/', (req, res) => {
  res.send('Task Management API is running (In-Memory Mode)');
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} with in-memory storage`);
});

// Export for Vercel Serverless Functions
module.exports = app;
