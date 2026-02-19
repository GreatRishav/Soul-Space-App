const express = require('express');
const router = express.Router();
const User = require('../models/User'); // Ensure path is correct

// --- SIGNUP ROUTE ---
router.post('/signup', async (req, res) => {
  try {
    const { username, password, full_name, college, questionnaire_data, role } = req.body;
    const newUser = new User({
      username: username.toLowerCase().trim(),
      password, 
      full_name,
      college,
      questionnaire_data,
      role: role || 'user'
    });
    await newUser.save();
    res.status(201).json({ message: "Data added successfully!" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// --- LOGIN ROUTE ---
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const user = await User.findOne({ 
      username: username.toLowerCase().trim(), 
      password: password 
    });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });
    
    res.status(200).json({
      message: "Login successful",
      user: { id: user._id, username: user.username, role: user.role }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- GET ALL STUDENTS (For Counselor Dashboard) ---
// This fixes the "Cannot GET" and "Unexpected <" errors
router.get('/all-students', async (req, res) => {
  try {
    const students = await User.find({ role: 'user' }).select('-password');
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch student database." });
  }
});

// --- ADMIN: ADD STAFF ---
router.post('/admin/add-staff', async (req, res) => {
  try {
    const { username, password, full_name, role, creatorAdminId } = req.body;
    const creator = await User.findById(creatorAdminId);
    if (!creator || creator.role !== 'admin') {
      return res.status(403).json({ message: "Access denied" });
    }
    const newStaff = new User({
      username: username.toLowerCase().trim(),
      password,
      full_name,
      role,
      college: creator.college
    });
    await newStaff.save();
    res.status(201).json({ message: `${role} added successfully!` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


router.get('/users/role/counselor', async (req, res) => {
    try {
        const counselors = await User.find({ role: 'counselor' }).select('-password');
        res.json(counselors);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// --- GET LATEST STUDENT WHO MESSAGED THIS COUNSELOR ---
router.get('/latest-chat-user/:counselorId', async (req, res) => {
  try {
    const { counselorId } = req.params;
    // We import the Chat model to look at message history
    const Chat = require('../models/Chat'); 

    // 1. Find the single most recent message where this counselor is the receiver
    const lastMessage = await Chat.findOne({ receiverId: counselorId })
      .sort({ timestamp: -1 }); // Sort by newest first

    if (!lastMessage) {
      return res.status(200).json(null); // No messages yet
    }

    // 2. Get the student details (the sender of that last message)
    const student = await User.findById(lastMessage.senderId).select('-password');
    
    res.status(200).json(student);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch latest interaction." });
  }
});

module.exports = router;