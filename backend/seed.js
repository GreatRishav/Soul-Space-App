require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const seedData = async () => {
  try {
    await mongoose.connect(process.env.DATABASE_URL);
    console.log("Connected to DB...");

    // Create a test user
    const newUser = new User({
/* The lines `username: "test_dev", password: "password123",` are creating a new user object with the
username "test_dev" and password "password123". This user object is then saved to the database as a
test user during the seeding process. */
      username: "test_dev",
      password: "password123",
      full_name: "Rishav Test",
      college: "TMSL",
      role: "admin",
      questionnaire_data: { mood: "Testing", status: "Active" }
    });

    await newUser.save();
    console.log("✅ Data added successfully!");
    mongoose.connection.close();
  } catch (err) {
    console.error("❌ Error:", err);
  }
};

seedData();