const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const genToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

exports.register = async (req, res) => {
  try {
    const { name, email, password, rollNumber, branch, semester } = req.body;
    if (await User.findOne({ email }))
      return res.status(400).json({ message: 'Email already registered' });
    if (await User.findOne({ rollNumber: rollNumber.toUpperCase() }))
      return res.status(400).json({ message: 'Roll number already registered' });
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashed, rollNumber, branch, semester });
    res.status(201).json({ _id: user._id, name: user.name, email: user.email,
      rollNumber: user.rollNumber, branch: user.branch, semester: user.semester,
      reputation: user.reputation, role: user.role, token: genToken(user._id) });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password)))
      return res.status(400).json({ message: 'Invalid credentials' });
    res.json({ _id: user._id, name: user.name, email: user.email,
      rollNumber: user.rollNumber, branch: user.branch, semester: user.semester,
      reputation: user.reputation, role: user.role, token: genToken(user._id) });
  } catch (e) { res.status(500).json({ message: e.message }); }
};

exports.getMe = async (req, res) => {
  res.json(req.user);
};

exports.updateProfile = async (req, res) => {
  try {
    const { bio, skills, semester } = req.body;
    const user = await User.findByIdAndUpdate(req.user._id,
      { bio, skills, semester }, { new: true }).select('-password');
    res.json(user);
  } catch (e) { res.status(500).json({ message: e.message }); }
};
