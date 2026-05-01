const mongoose = require('mongoose');
require('dotenv').config();

const mongoURI = process.env.MONGO_URL || 'mongodb+srv://emmattyaaron_db_user%40admin:aaron@cluster0.lkiw7ll.mongodb.net/userManagement?retryWrites=true&w=majority';

console.log('Attempting to connect to:', mongoURI);
console.log('---');

mongoose.connect(mongoURI)
  .then(() => {
    console.log('✓ Successfully connected to MongoDB!');
    console.log('Connection details:');
    console.log('  Host:', mongoose.connection.host);
    console.log('  Port:', mongoose.connection.port);
    console.log('  Database:', mongoose.connection.name);
    mongoose.connection.close();
  })
  .catch(err => {
    console.error('✗ Connection failed!');
    console.error('Error:', err.message);
    process.exit(1);
  });
