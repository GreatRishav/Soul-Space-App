const express = require('express');
const router = express.Router();
const { GoogleGenerativeAI } = require("@google/generative-ai");

// Initialize with your API Key
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const generationConfig = { 
  temperature: 0.9, 
  topP: 1, 
  topK: 1, 
  maxOutputTokens: 4096 
};

router.post('/chat', async (req, res) => {
    try {
        const { message, language } = req.body;

        if (!message) {
            return res.status(400).json({ error: "Message is required" });
        }

        // Try 'gemini-1.5-flash' - this is the current stable standard
        // If 1.5-flash continues to 404, the fallback is 'gemini-pro'
        const model = genAI.getGenerativeModel({ model: "gemini-flash-latest", generationConfig });

        // Multilingual System Instruction
        const promptInstruction = `
            Your name is Durga AI. You are a supportive mental health assistant.
            The user wants to speak in: ${language || 'English'}.
            You MUST respond only in ${language || 'English'}.
            Keep responses empathetic, brief, and helpful for a college student.
        `;

        const result = await model.generateContent([
            promptInstruction,
            `User says: ${message}`
        ]);

        const response = await result.response;
        const text = response.text();

        res.json({ reply: text });

    } catch (error) {
        console.error("Gemini Error:", error.message);
        
        // Detailed error for you to see in the terminal
        if (error.message.includes("404")) {
            console.error("TIP: Try changing the model name to 'gemini-pro' or 'gemini-1.5-pro'");
        }

        res.status(500).json({ error: "Durga AI is taking a short break. Try again!" });
    }
});

module.exports = router;