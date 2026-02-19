const mongoose = require('mongoose');

const AIChatSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  history: [
    {
      role: { type: String, enum: ['user', 'model'], required: true },
      parts: [{ text: { type: String, required: true } }]
    }
  ],
  last_updated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AIChat', AIChatSchema);