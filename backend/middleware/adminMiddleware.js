// Admin-only guard — must be used after protect middleware
const adminOnly = (req, res, next) => {
  if (req.role === 'admin' && req.admin) {
    next();
  } else {
    res.status(403).json({ message: 'Access denied: admins only' });
  }
};

module.exports = { adminOnly };
