const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Admin = require('../models/Admin');

// Protect routes — verify JWT and attach user/admin to req
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      if (decoded.role === 'admin') {
        req.admin = await Admin.findById(decoded.id).select('-password');
        req.user = null;
      } else {
        req.user = await User.findById(decoded.id).select('-password');
        req.admin = null;
      }

      req.role = decoded.role;
      next();
    } catch (error) {
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  } else {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// Student-only guard
const studentOnly = (req, res, next) => {
  if (req.role === 'student') {
    next();
  } else {
    res.status(403).json({ message: 'Access denied: students only' });
  }
};

module.exports = { protect, studentOnly };
