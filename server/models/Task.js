const mongoose = require('mongoose');

// Mongoose Schema for Task
const TaskSchema = new mongoose.Schema({
  taskId: {
    type: String,
    required: true,
  },
  employeeName: {
    type: String,
    required: true,
  },
  taskTitle: {
    type: String,
    required: true,
    enum: ['Task 1', 'Task 2', 'Task 3']
  },
  completed: {
    type: Boolean,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Task', TaskSchema);
