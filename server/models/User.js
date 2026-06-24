const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'College' }],
  fcmToken: { type: String },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);