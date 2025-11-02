const jwt = require('jsonwebtoken');
require('dotenv').config();

const ENABLE_AUTH = process.env.ENABLE_AUTH === 'true';

function requireAuth(req, res, next) {
  if (!ENABLE_AUTH) return next();

  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' });
  const token = auth.slice(7);

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid token' });
  }
}

module.exports = requireAuth;