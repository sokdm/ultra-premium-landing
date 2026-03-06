const mongoose = require('mongoose');

const mediaSchema = new mongoose.Schema({
  filename: String,
  originalName: String,
  path: String,
  type: String,
  size: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Media', mediaSchema);
