const mongoose = require('mongoose');
require('dotenv').config();

console.log('Testing connection to:', process.env.MONGO_URI ? 'URI loaded from .env' : 'NO URI FOUND');

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('SUCCESS: MongoDB Atlas connected!');
    process.exit(0);
  })
  .catch(err => {
    console.log('FAILED:', err.message);
    process.exit(1);
  });
