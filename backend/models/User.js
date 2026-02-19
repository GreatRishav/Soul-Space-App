const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'counselor', 'admin'], default: 'user' },
  full_name: { type: String, required: true },
  college: String,
  age: Number,
  email: { type: String, required:false },
  // Stores survey answers as an object
  questionnaire_data: { type: Object, default: {} },
  // Tracks game scores or progress
  game_stats: {
    highest_score: { type: Number, default: 0 },
    last_played: Date
  },
  created_at: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);