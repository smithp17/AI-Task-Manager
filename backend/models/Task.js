const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 200
  },
  description: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  completed: {
    type: Boolean,
    default: false
  },
  priority: {
    type: String,
    enum: ['LOW', 'MEDIUM', 'HIGH', 'URGENT'],
    default: 'MEDIUM'
  },
  category: {
    type: String,
    trim: true,
    maxlength: 50
  },
  dueDate: {
    type: Date
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  estimatedTime: {
    type: Number, // in minutes
    min: 0
  },
  actualTime: {
    type: Number, // in minutes
    min: 0
  }
}, {
  timestamps: true
});

// Index for efficient queries
taskSchema.index({ createdBy: 1, completed: 1 });
taskSchema.index({ createdBy: 1, priority: 1 });
taskSchema.index({ createdBy: 1, category: 1 });
taskSchema.index({ createdBy: 1, dueDate: 1 });

// Virtual for overdue tasks
taskSchema.virtual('isOverdue').get(function() {
  if (!this.dueDate || this.completed) return false;
  return this.dueDate < new Date();
});

// Method to toggle completion
taskSchema.methods.toggleComplete = function() {
  this.completed = !this.completed;
  return this.save();
};

// Static method to get user's tasks
taskSchema.statics.getUserTasks = function(userId, filters = {}) {
  const query = { createdBy: userId, ...filters };
  return this.find(query).populate('createdBy').sort({ createdAt: -1 });
};

module.exports = mongoose.model('Task', taskSchema);