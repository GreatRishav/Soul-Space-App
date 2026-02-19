const mongoose = require('mongoose');

const ResourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, enum: ['video', 'article', 'pdf'], required: true },
  url: { type: String, required: true },
  category: { type: String }, // e.g., 'Anxiety', 'Meditation', 'Focus'
  thumbnail: String,
  added_by: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // Admin/Counselor ID
});

module.exports = mongoose.model('Resource', ResourceSchema);