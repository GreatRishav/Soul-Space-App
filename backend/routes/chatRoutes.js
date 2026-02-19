const express = require('express');
const router = express.Router();
const Message = require('../models/Message');
const User = require('../models/User');

// 1. Get all students (for the Counselor's chat list)
router.get('/users', async (req, res) => {
    try {
        const students = await User.find({ role: 'user' }).select('full_name username');
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ error: "Could not fetch users" });
    }
});

// 2. Send a message (Used for non-socket fallback or initial message)
router.post('/send', async (req, res) => {
    try {
        const { senderId, receiverId, text } = req.body;
        const newMessage = new Message({ senderId, receiverId, text });
        await newMessage.save();

        // Optional: Trigger a socket emit here if you want to mix REST and Sockets
        const io = req.app.get('socketio');
        io.to(receiverId).emit('receive_notification', {
            senderId,
            text,
            timestamp: new Date()
        });

        res.status(200).json(newMessage);
    } catch (error) {
        res.status(500).json({ error: "Could not send message" });
    }
});

// 3. Fetch conversation history (Your existing logic is perfect)
router.get('/history/:userId/:otherId', async (req, res) => {
    try {
        const { userId, otherId } = req.params;
        const messages = await Message.find({
            $or: [
                { senderId: userId, receiverId: otherId },
                { senderId: otherId, receiverId: userId }
            ]
        }).sort({ createdAt: 1 });
        res.json(messages);
    } catch (error) {
        res.status(500).json({ error: "Could not fetch history" });
    }
});

module.exports = router;