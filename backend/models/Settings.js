const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  theme: {
    primaryColor: { type: String, default: '#6366f1' },
    secondaryColor: { type: String, default: '#8b5cf6' },
    accentColor: { type: String, default: '#f59e0b' },
    backgroundColor: { type: String, default: '#0f172a' },
    surfaceColor: { type: String, default: '#1e293b' },
    textColor: { type: String, default: '#f8fafc' },
    fontFamily: { type: String, default: 'Inter' },
    borderRadius: { type: String, default: '16px' },
    glassEffect: { type: Boolean, default: true },
    animations: { type: Boolean, default: true }
  },
  branding: {
    siteName: { type: String, default: 'Ultra Premium' },
    tagline: { type: String, default: 'Elevate Your Digital Presence' },
    logo: { type: String, default: '' },
    favicon: { type: String, default: '' }
  },
  seo: {
    title: { type: String, default: '' },
    description: { type: String, default: '' },
    keywords: { type: String, default: '' },
    ogImage: { type: String, default: '' }
  },
  navigation: [{
    label: String,
    href: String,
    visible: { type: Boolean, default: true }
  }],
  social: {
    twitter: String,
    instagram: String,
    linkedin: String,
    github: String
  },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Settings', settingsSchema);
