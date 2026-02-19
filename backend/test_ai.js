const { GoogleGenerativeAI } = require("@google/generative-ai");
// This line both imports AND runs the config
require('dotenv').config(); 

// 1. Configuration
const api_key = process.env.GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(api_key);

// Optional: It's often better to pass config during the generation call or model init
const generationConfig = { 
  temperature: 0.9, 
  topP: 1, 
  topK: 1, 
  maxOutputTokens: 4096 
};

// 2. Initialise Model
// Note: "gemini-pro" is an older alias; "gemini-1.5-flash" or "gemini-1.5-pro" is recommended for 2026
const model = genAI.getGenerativeModel({ model: "gemini-flash-latest", generationConfig });

// 3. Generate Content
async function generateContent() {
  try {
    const prompt = "Create a Meal plan for today";
    const result = await model.generateContent(prompt);
    const response = await result.response;
    console.log(response.text());
  } catch (error) {
    console.error('Error generating content:', error);
  }
}

// Run the function
generateContent();