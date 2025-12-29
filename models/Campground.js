const mongoose = require('mongoose');

const CampgroundSchema = new mongoose.Schema({
  title: String,
  price: Number,
  description: String,
  geometry: {
    type: {
      type: String,
      enum: ['Point'],
      required: true
    },
    coordinates: {
      type: [Number],
      required: true
    }
  },
  images: [{ url: String, filename: String }],
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

module.exports = mongoose.model('Campground', CampgroundSchema);
