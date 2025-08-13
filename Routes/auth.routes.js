const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { respond } = require('../utils/respond');

const router = express.Router();

router.post('/signup', async (req, res) => {
  try {
    const { name, email, password, role = 'user' } = req.body;
    if (!name || !email || !password) return respond.bad(res, 'name, email, password are required');

    const exists = await User.findOne({ email });
    if (exists) return respond.bad(res, 'Email already in use');

    const user = await User.create({ name, email, password, role });
    const output = user.toObject();
    delete output.password;
    return respond.created(res, output);
  } catch (e) {
    return respond.error(res, e.message);
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return respond.bad(res, 'email and password are required');

    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
      return respond.unauthorized(res, 'Invalid credentials');
    }

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d'
    });

    const safeUser = user.toObject();
    delete safeUser.password;

    return respond.ok(res, { token, user: safeUser });
  } catch (e) {
    return respond.error(res, e.message);
  }
});

module.exports = router;