const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const AdminUser = require('../models/AdminUser');

const router = express.Router();

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

    const user = await AdminUser.findOne({ email: String(email).toLowerCase().trim() });
    if (!user || !user.isActive) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await user.comparePassword(password);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user._id, email: user.email, role: 'admin' },
      process.env.JWT_SECRET || 'dev_secret_change_me',
      { expiresIn: '7d' }
    );

    res.json({ token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (e) {
    console.error('Login error:', e);
    res.status(500).json({ message: 'Server Error' });
  }
});

// POST /api/auth/bootstrap
// Creates the first admin user from env vars if none exists.
// Safe: it won't overwrite existing admins.
router.post('/bootstrap', async (req, res) => {
  try {
    const existing = await AdminUser.countDocuments();
    if (existing > 0) return res.json({ message: 'Admin already exists' });

    const email = (process.env.ADMIN_EMAIL || '').toLowerCase().trim();
    const password = process.env.ADMIN_PASSWORD || '';
    if (!email || !password) {
      return res.status(400).json({
        message: 'Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env then call /api/auth/bootstrap once.',
      });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);
    const created = await AdminUser.create({ email, passwordHash, role: 'admin', name: 'Admin' });
    res.status(201).json({ message: 'Admin created', admin: { id: created._id, email: created.email } });
  } catch (e) {
    console.error('Bootstrap error:', e);
    res.status(500).json({ message: 'Server Error' });
  }
});

module.exports = router;
