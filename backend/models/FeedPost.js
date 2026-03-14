const mongoose = require('mongoose');

const feedPostSchema = new mongoose.Schema({
  type:      { type: String, enum: ['event','ride','order','announcement','lost_found','general'], required: true },
  title:     { type: String, required: true, trim: true },
  body:      { type: String, required: true },
  postedBy:  { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  likes:     [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  comments:  [{
    text:        { type: String, required: true },
    commentedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    createdAt:   { type: Date, default: Date.now }
  }],
  meta: {
    eventDate:     { type: String },
    venue:         { type: String },
    seatsLeft:     { type: Number },
    destination:   { type: String },
    rideDate:      { type: String },
    orderDeadline: { type: String },
    restaurant:    { type: String }
  },
  active:    { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('FeedPost', feedPostSchema);
