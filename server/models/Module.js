const mongoose = require('mongoose');

const ModuleSchema = new mongoose.Schema({
  type: { 
    type: String, 
    required: true, 
    enum: ['admission', 'syllabus', 'fees', 'scholarship', 'infrastructure', 'alumni', 'document'] 
  },
  title: { type: String, required: true },
  description: { type: String },
  fileUrl: { type: String },
  content: { type: Object },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Module', ModuleSchema);