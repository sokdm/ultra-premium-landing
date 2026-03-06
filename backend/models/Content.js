const mongoose = require('mongoose');

const contentSchema = new mongoose.Schema({
  section: { type: String, required: true }, // hero, features, pricing, etc.
  order: { type: Number, default: 0 },
  visible: { type: Boolean, default: true },
  data: {
    title: String,
    subtitle: String,
    description: String,
    buttonText: String,
    buttonLink: String,
    image: String,
    video: String,
    items: [{
      title: String,
      description: String,
      icon: String,
      image: String
    }],
    pricing: [{
      name: String,
      price: String,
      period: String,
      features: [String],
      highlighted: Boolean,
      buttonText: String
    }]
  },
  styles: {
    padding: String,
    background: String,
    textAlign: String
  },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Content', contentSchema);
