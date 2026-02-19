const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db.js');

// Route Imports
const authRoutes = require('./routes/authRoutes.js');
const aiRoutes = require('./routes/aiRoutes');
const counselorRoutes = require('./routes/counselorRoutes');
const chatRoutes = require('./routes/chatRoutes');

dotenv.config();
connectDB();

const app = express();
const server = http.createServer(app);

// Initialize Socket.io
const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

// Middleware
app.use(cors());
app.use(express.json()); // CRITICAL: Must be above routes

// Mount Routes
app.use('/api/ai', aiRoutes);
app.use('/api/counselor', counselorRoutes);
app.use('/api/auth', authRoutes); // Routes for signup, login, and all-students
app.use('/api/chat', chatRoutes);

// Socket.io Logic
io.on('connection', (socket) => {
    console.log(`User Connected: ${socket.id}`);

    socket.on('join_room', (userId) => {
        socket.join(userId);
        console.log(`User ${userId} joined room`);
    });

    socket.on('send_message', (data) => {
        const { senderId, receiverId, text, senderName } = data;
        io.to(receiverId).emit('receive_notification', {
            senderId,
            senderName,
            text,
            timestamp: new Date()
        });
    });

    socket.on('disconnect', () => {
        console.log('User Disconnected', socket.id);
    });
});

app.get("/", (req, res) => {
    res.send("Soul Space Server is Running");
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});