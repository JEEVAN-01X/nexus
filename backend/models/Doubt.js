const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({
  text:        { type: String, required: true },
  answeredBy:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  upvotes:     [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  isAccepted:  { type: Boolean, default: false },
  createdAt:   { type: Date, default: Date.now }
});

const doubtSchema = new mongoose.Schema({
  title:     { type: String, required: true, trim: true },
  body:      { type: String, required: true },
  subject:   { type: String, required: true },
  branch:    { type: String, required: true },
  semester:  { type: Number, required: true },
  tags:      [{ type: String }],
  askedBy:   { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  answers:   [answerSchema],
  solved:    { type: Boolean, default: false },
  views:     { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

doubtSchema.index({ title: 'text', body: 'text', subject: 'text' });

module.exports = mongoose.model('Doubt', doubtSchema);
