MITRA — Telugu Voice AI Assistant

A real-time voice-enabled AI assistant that understands speech, processes it using a local LLM, and responds back with natural voice output.

Overview

Mitra is a full-stack AI voice assistant designed to simulate natural conversation in Telugu (and hybrid English when needed). It listens to user speech, processes it through a backend powered by Spring Boot, generates intelligent responses using a locally hosted LLM (Ollama), and speaks the response back using browser-based speech synthesis.

This project demonstrates end-to-end integration of:

Voice recognition
Backend API design
Local AI inference
Real-time conversational UI
⚙️ Architecture
User Speech
   ↓
Browser Speech Recognition
   ↓
React Frontend
   ↓
Spring Boot Backend (REST API)
   ↓
Ollama LLM (Local AI Model)
   ↓
Response Returned
   ↓
Browser Speech Synthesis
   ↓
Voice Output
 Features
 Real-time voice input using browser Speech Recognition API
 AI-powered responses using local LLM (Ollama)
 Full conversational loop (voice → AI → voice)
 REST API backend using Spring Boot
Speech output using browser Speech Synthesis
🇮🇳 Telugu-first conversational design with fallback handling
Fully offline AI processing (no external APIs required)
Tech Stack
Frontend
React.js (Vite)
Web Speech API (Speech Recognition + Speech Synthesis)
JavaScript (ES6+)
Backend
Java 17
Spring Boot
REST APIs
AI Layer
Ollama (Local LLM inference)
Models: LLaMA / Qwen / Gemma (configurable)
📦 Project Structure
Mitra/
├── mitra-ai/          # React frontend
│   ├── src/
│   ├── App.jsx
│   └── ...
│
├── mitra-backend/     # Spring Boot backend
│   ├── src/main/java/
│   ├── ChatController.java
│   └── OllamaService.java
│
└── README.md
🚀 How to Run Locally
1️⃣ Start Ollama (AI Brain)
ollama serve

(Optional model pull)

ollama pull llama3.2:3b
2️⃣ Start Backend
cd mitra-backend
./mvnw spring-boot:run

Backend runs at:

http://localhost:8080
3️⃣ Start Frontend
cd mitra-ai
npm install
npm run dev

Frontend runs at:

http://localhost:5173
🧪 Example Interaction

User:

What is recursion?

Mitra:

Recursion అంటే ఒక function తనని తానే మళ్లీ మళ్లీ call చేసుకోవడం.

Key Learnings
Building full-stack AI applications
Integrating local LLMs with backend systems
Working with speech APIs in browsers
Designing real-time conversational systems
Prompt engineering for multilingual outputs
 Future Improvements
Memory-based conversations
Wake word activation (“Hey Mitra”)
Cloud deployment (Vercel + Render)
Improved Telugu TTS voice models
Emotion-aware responses
Author

Built by Shalom Ath
A full-stack + AI enthusiast exploring real-world conversational systems.

⭐ If you like this project

Give it a star ⭐ and feel free to explore or contribute!
