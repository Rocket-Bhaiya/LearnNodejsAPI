const mongoose = require('mongoose');
require('dotenv').config(); // load root .env (app.js भी कर रहा है — सुरक्षित fallback)

const uri = process.env.MONGODB_URI || process.env.DB_URI || process.env.MONGO_URI;
if (!uri) {
  console.error('Missing MongoDB URI. Set MONGODB_URI in your .env file at project root.');
  process.exit(1);
}

mongoose.connect(uri)
  .then(() => console.log('Database connected'))
  .catch(err => {
    console.error('Database connection error:', err);
    process.exit(1);
  });

module.exports = mongoose;