const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema({
  title:       { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  subject:     { type: String, required: true },
  branch:      { type: String, required: true },
  semester:    { type: Number, required: true },
  type:        { type: String, enum: ['notes','assignment','question_paper','syllabus','other'], default: 'notes' },
  fileUrl:     { type: String, required: true },
  fileType:    { type: String, enum: ['pdf','image','drive_link','other'], default: 'drive_link' },
  uploadedBy:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  likes:       [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  downloads:   { type: Number, default: 0 },
  tags:        [{ type: String }],
  createdAt:   { type: Date, default: Date.now }
});

noteSchema.index({ subject: 'text', title: 'text', tags: 'text' });

module.exports = mongoose.model('Note', noteSchema);
