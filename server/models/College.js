const mongoose = require('mongoose');

const CollegeSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  location: { 
    city: { type: String, required: true },
    state: { type: String, required: true },
    coordinates: { lat: Number, lng: Number }
  },
  courses: [{
    name: { type: String, required: true },
    department: { type: String }, // New: CSE, IT, etc.
    intake: { type: Number },     // New: 180, 120, etc.
    fees: { type: Number, required: true }, // Per Semester
    duration: { type: String },
    cutoff: { type: Number }, // Required marks/percentage
  }],
  ranking: { type: Number },
  placement: {
    averagePackage: { type: Number },
    highestPackage: { type: Number },
    topRecruiters: [String]
  },
  infrastructure: [String],
  images: [String],
  description: { type: String },
  website: { type: String },
  type: { type: String, enum: ['Government', 'Private'], default: 'Private' },
  admissionStatus: { type: String, enum: ['Open', 'Closed'], default: 'Closed' },
  lastAdmissionAlert: { type: Date },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('College', CollegeSchema);
