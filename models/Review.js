const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  rating: Number,
  body: String,
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

module.exports = mongoose.model('Review', ReviewSchema);
