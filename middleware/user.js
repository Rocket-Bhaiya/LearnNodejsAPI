// Validation middleware
const validateUserInput = (req, res, next) => {
  const { name, email, password } = req.body;
  
  if (!name || name.trim() === '') {
    return res.status(400).json({ message: 'Name is required' });
  }
  
  if (!email || !email.includes('@')) {
    return res.status(400).json({ message: 'Valid email is required' });
  }
  
  if (!password || password.length < 6) {
    return res.status(400).json({ message: 'Password must be at least 6 characters' });
  }
  
  next();
};

// Logging middleware
const logRequest = (req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl}`);
  next();
};

// Check if user exists middleware
const User = require('../models/user.js');

const checkUserExists = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    req.user = user; // attach user to request
    next();
  } catch (error) {
    res.status(500).json({ message: 'Error checking user', error });
  }
};

module.exports = {
  validateUserInput,
  logRequest,
  checkUserExists
};
