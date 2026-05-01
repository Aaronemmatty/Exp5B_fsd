const mongoose = require('mongoose');
const User = require('./models/User');
require('dotenv').config();

async function seedData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://emmattyaaron_db_user:test123@ac-5be8ovv-shard-00-00.lkiw7ll.mongodb.net:27017,ac-5be8ovv-shard-00-01.lkiw7ll.mongodb.net:27017,ac-5be8ovv-shard-00-02.lkiw7ll.mongodb.net:27017/?ssl=true&replicaSet=atlas-10xi7e-shard-0&authSource=admin&appName=Cluster0');

    const users = [
      {
        name: 'John Doe',
        email: 'john@example.com',
        age: 25,
        hobbies: ['reading', 'gaming'],
        bio: 'A passionate developer who loves coding and hiking.'
      },
      {
        name: 'Jane Smith',
        email: 'jane@example.com',
        age: 30,
        hobbies: ['cooking', 'traveling'],
        bio: 'Chef and traveler exploring the world one dish at a time.'
      },
      {
        name: 'Bob Johnson',
        email: 'bob@example.com',
        age: 22,
        hobbies: ['music', 'sports'],
        bio: 'Musician and athlete with a love for rock and soccer.'
      }
    ];

    await User.insertMany(users);
    console.log('Sample data inserted successfully');
  } catch (error) {
    console.error('Error inserting data:', error);
  } finally {
    mongoose.connection.close();
  }
}

seedData();