const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const multer = require('multer');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use('/uploads', express.static('uploads'));

// Ensure data directory exists
const DATA_DIR = './data';
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR);
if (!fs.existsSync('./uploads')) fs.mkdirSync('./uploads');

// JSON Database helpers
const db = {
  get: (table) => {
    const file = path.join(DATA_DIR, `${table}.json`);
    if (!fs.existsSync(file)) return [];
    return JSON.parse(fs.readFileSync(file, 'utf8'));
  },
  set: (table, data) => {
    const file = path.join(DATA_DIR, `${table}.json`);
    fs.writeFileSync(file, JSON.stringify(data, null, 2));
  }
};

// Initialize default data
if (db.get('settings').length === 0) {
  db.set('settings', [{
    _id: '1',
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
      tagline: 'Elevate Your Digital Presence'
    },
    seo: {
      title: 'Ultra Premium Landing',
      description: 'Next generation landing page'
    },
    navigation: [
      { label: 'Home', href: '#home', visible: true },
      { label: 'Features', href: '#features', visible: true },
      { label: 'Pricing', href: '#pricing', visible: true },
      { label: 'Contact', href: '#contact', visible: true }
    ],
    social: { twitter: '#', instagram: '#', linkedin: '#', github: '#' }
  }]);
}

if (db.get('users').length === 0) {
  db.set('users', [{
    _id: '1',
    email: 'admin@example.com',
    password: bcrypt.hashSync('admin123', 10),
    role: 'admin'
  }]);
}

if (db.get('content').length === 0) {
  db.set('content', [
    { _id: '1', section: 'hero', order: 0, visible: true, data: { title: 'Welcome', subtitle: 'To The Future', description: 'Create stunning landing pages', buttonText: 'Get Started' }},
    { _id: '2', section: 'features', order: 1, visible: true, data: { title: 'Features', description: 'Everything you need' }}
  ]);
}

// Auth middleware
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: 'No token' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ error: 'Invalid token' });
  }
};

// Routes
app.get('/api/settings', (req, res) => {
  const settings = db.get('settings')[0] || {};
  res.json(settings);
});

app.put('/api/settings', auth, (req, res) => {
  const settings = db.get('settings');
  settings[0] = { ...settings[0], ...req.body, _id: '1' };
  db.set('settings', settings);
  res.json(settings[0]);
});

app.get('/api/content', (req, res) => {
  res.json(db.get('content'));
});

app.post('/api/content', auth, (req, res) => {
  const content = db.get('content');
  const newItem = { ...req.body, _id: Date.now().toString() };
  content.push(newItem);
  db.set('content', content);
  res.json(newItem);
});

app.put('/api/content/:id', auth, (req, res) => {
  let content = db.get('content');
  const idx = content.findIndex(c => c._id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  content[idx] = { ...content[idx], ...req.body };
  db.set('content', content);
  res.json(content[idx]);
});

app.delete('/api/content/:id', auth, (req, res) => {
  let content = db.get('content').filter(c => c._id !== req.params.id);
  db.set('content', content);
  res.json({ message: 'Deleted' });
});

app.get('/api/media', (req, res) => {
  res.json(db.get('media') || []);
});

const upload = multer({ dest: 'uploads/' });
app.post('/api/upload', auth, upload.single('file'), (req, res) => {
  const media = db.get('media') || [];
  const newMedia = {
    _id: Date.now().toString(),
    filename: req.file.filename,
    originalName: req.file.originalname,
    path: `/uploads/${req.file.filename}`,
    type: req.file.mimetype,
    size: req.file.size
  };
  media.push(newMedia);
  db.set('media', media);
  res.json(newMedia);
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;
  const user = db.get('users').find(u => u.email === email);
  if (!user || !await bcrypt.compare(password, user.password)) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  const token = jwt.sign({ userId: user._id, email: user.email }, JWT_SECRET);
  res.json({ token, user: { email: user.email, role: user.role } });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📊 Using JSON database (no MongoDB required)`);
});
