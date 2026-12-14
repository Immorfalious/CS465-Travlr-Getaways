const jwt = require('jsonwebtoken');
const User = require('../models/user');
// Every admin request needs a valid token.
const requireAdmin = async (req, res, next) => {
  const header = req.headers.authorization || '';
  const token = /^Bearer (.+)$/i.exec(header)?.[1];
  if (!token || !process.env.JWT_SECRET) return res.status(401).json({ message: 'Please sign in.' });
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
    const user = await User.findById(payload.sub).exec();
    // Check that the account still has admin access, not just a valid token.
    if (!user || user.role !== 'admin') return res.status(403).json({ message: 'Administrator access required.' });
    req.user = user;
    next();
  } catch (err) { return res.status(401).json({ message: 'Session expired or invalid. Please sign in again.' }); }
};
module.exports = { requireAdmin };
