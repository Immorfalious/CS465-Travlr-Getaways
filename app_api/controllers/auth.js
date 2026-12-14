const crypto = require('node:crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/user');
const secret = () => process.env.JWT_SECRET;
// Store a salted hash rather than the actual account password.
const hashPassword = password => new Promise((resolve, reject) => {
  const salt = crypto.randomBytes(16).toString('hex');
  crypto.scrypt(password, salt, 64, (err, key) => err ? reject(err) : resolve(`${salt}:${key.toString('hex')}`));
});
// Rebuild the password hash using its stored salt before comparing.
const checkPassword = (password, stored) => new Promise((resolve, reject) => {
  const [salt, hex] = (stored || '').split(':');
  if (!salt || !hex || hex.length !== 128) return resolve(false);
  crypto.scrypt(password, salt, 64, (err, key) => {
    if (err) return reject(err);
    resolve(crypto.timingSafeEqual(key, Buffer.from(hex, 'hex')));
  });
});
// The sign-in token expires after two hours.
const makeToken = user => jwt.sign({ sub: String(user._id), role: user.role }, secret(), { expiresIn: '2h' });
const register = async (req, res) => {
  if (!secret()) return res.status(503).json({ message: 'JWT_SECRET is not configured.' });
  const { name, email, password, setupKey } = req.body || {};
  if (!name?.trim() || !email?.trim() || typeof password !== 'string' || password.length < 12)
    return res.status(400).json({ message: 'Name, email, and a password of at least 12 characters are required.' });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Enter a valid email address.' });
  if (setupKey && (!process.env.ADMIN_SETUP_KEY || setupKey !== process.env.ADMIN_SETUP_KEY))
    return res.status(403).json({ message: 'Invalid admin setup key.' });
  try {
    const user = await User.create({ name: name.trim(), email: email.toLowerCase().trim(), passwordHash: await hashPassword(password), role: setupKey ? 'admin' : 'customer' });
    return res.status(201).json({ token: makeToken(user), user: { name: user.name, email: user.email, role: user.role } });
  } catch (err) {
    return res.status(err.code === 11000 ? 409 : 400).json({ message: err.code === 11000 ? 'Email already registered.' : 'Could not create account.' });
  }
};
const login = async (req, res) => {
  if (!secret()) return res.status(503).json({ message: 'JWT_SECRET is not configured.' });
  const email = String(req.body?.email || '').toLowerCase().trim();
  const password = String(req.body?.password || '');
  try {
    const user = await User.findOne({ email }).select('+passwordHash').exec();
    if (!user || !(await checkPassword(password, user.passwordHash)))
      return res.status(401).json({ message: 'Incorrect email or password.' });
    return res.json({ token: makeToken(user), user: { name: user.name, email: user.email, role: user.role } });
  } catch (err) { return res.status(500).json({ message: 'Could not sign in.' }); }
};
module.exports = { register, login };
