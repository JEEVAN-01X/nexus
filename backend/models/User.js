const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name:       { type: String, required: true, trim: true },
  email:      { type: String, required: true, unique: true, lowercase: true },
  password:   { type: String, required: true },
  rollNumber: { type: String, required: true, unique: true, uppercase: true },
  branch:     { type: String, required: true, enum: ['CSE','ISE','ECE','ME','Civil','EEE','Other'] },
  semester:   { type: Number, required: true, min: 1, max: 8 },
  bio:        { type: String, default: '' },
  skills:     [{ type: String }],
  reputation: { type: Number, default: 0 },
  role:       { type: String, enum: ['student','admin'], default: 'student' },
  createdAt:  { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
