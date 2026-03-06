db = db.getSiblingDB('landing_cms');

db.createCollection('settings');
db.createCollection('content');
db.createCollection('media');
db.createCollection('users');

// Default admin user
db.users.insertOne({
  email: 'admin@example.com',
  password: '$2a$10$YourHashedPasswordHere', // Will be set by backend
  role: 'admin',
  createdAt: new Date()
});

// Default settings template
db.settings.insertOne({
  theme: {
    primaryColor: '#6366f1',
    secondaryColor: '#8b5cf6',
    accentColor: '#f59e0b',
    backgroundColor: '#0f172a',
    surfaceColor: '#1e293b',
    textColor: '#f8fafc',
    fontFamily: 'Inter',
    borderRadius: '16px',
    glassEffect: true,
    animations: true
  },
  branding: {
    siteName: 'Ultra Premium',
    tagline: 'Elevate Your Digital Presence',
    logo: '/uploads/default-logo.svg',
    favicon: '/uploads/default-favicon.ico'
  },
  seo: {
    title: 'Ultra Premium - Next Gen Landing Pages',
    description: 'Create stunning landing pages with our premium CMS',
    keywords: 'landing page, cms, premium, react',
    ogImage: '/uploads/default-og.jpg'
  },
  navigation: [
    { label: 'Home', href: '#home', visible: true },
    { label: 'Features', href: '#features', visible: true },
    { label: 'Pricing', href: '#pricing', visible: true },
    { label: 'Contact', href: '#contact', visible: true }
  ],
  social: {
    twitter: '#',
    instagram: '#',
    linkedin: '#',
    github: '#'
  },
  updatedAt: new Date()
});

print('Database initialized with default settings');
