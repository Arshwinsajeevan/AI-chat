# AI Live Chat Support Agent

This project is a small AI-powered customer support chat application.

It simulates a real live-chat widget where users can ask common support questions (shipping, returns, support hours), and an AI agent responds using a real LLM API.

The goal was to build a **simple, realistic, production-style system** with clean architecture, persistence, and graceful failure handling — not a demo toy.

---

## Live Demo

Frontend & Backend are deployed and live:

- **Backend API**:  
  https://ai-chat-ymrz.onrender.com

- **Frontend**:  
  https://ai-chat-eight-beryl.vercel.app/
---

## Tech Stack

### Backend
- Node.js
- TypeScript
- Express
- Prisma ORM
- SQLite (file-based DB)
- Groq LLM API

### Frontend
- React (Vite)
- TypeScript
- Plain CSS (no UI framework)

---

## How to Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/Arshwinsajeevan/AI-chat.git
cd AI-chat


 -- Backend Setup

2. Install backend dependencies
cd backend
npm install

3. Environment variables
Create a .env file inside the backend folder:

PORT=4000
GROQ_API_KEY=your_groq_api_key_here


Note
If the API key is missing or has no quota, the app does not crash.
The backend returns a friendly fallback message instead.

4. Set up the database (Prisma)
This project uses Prisma + SQLite with schema-driven setup.

Run:
npx prisma generate
npx prisma db push

This will:

Create dev.db
Create Conversation and Message tables
Generate Prisma client

(Optional) Inspect data:
npx prisma studio

5. Start the backend
npm run dev

Backend runs at:
http://localhost:4000



 -- Frontend Setup

6. Install frontend dependencies
cd ../frontend
npm install

7. Environment variables

Create a .env file inside frontend:
VITE_API_URL=http://localhost:4000

8. Start the frontend
npm run dev

Frontend runs at:
http://localhost:5173



 -- Application Flow (High-Level)

User opens the chat UI
User sends a message
Frontend calls backend API with message + sessionId
Backend:
    Validates input
    Creates or reuses a conversation
    Persists user & AI messages
    Calls the LLM with:
        System prompt
        FAQ context
        Conversation history
    AI response is returned and rendered
    Session continues across reloads using sessionId


 -- Backend Architecture Overview

Clear separation of concerns:

src/
├── routes/        # HTTP endpoints
├── services/      # Chat logic & LLM integration
├── db/            # Prisma client
├── utils/         # Validation & constants
├── types/         # API contracts


Routes handle HTTP only
Services contain business logic
LLM integration is fully encapsulated
Easy to extend to WhatsApp / Instagram later


 -- LLM Integration Notes

Provider: Groq
Model: LLaMA-based (Groq supported)
Integration: Wrapped inside generateReply()


--Prompting Strategy

System prompt defines the AI as a helpful e-commerce support agent
Store FAQ is injected for reliable answers
Conversation history is passed for context


--Guardrails

Token limit to control cost
Conversation history capped
All LLM errors handled gracefully:
    Invalid key
    Rate limit
    Quota exceeded

If the LLM fails, users see:

“Sorry, I’m having trouble responding right now. Please try again shortly.”


 -- FAQ / Domain Knowledge

The agent is seeded with basic store knowledge:
Shipping policy
Return & refund policy
Support hours

FAQs are embedded in the system prompt to ensure:
Consistent answers
No hallucinations
Predictable behavior


 -- Session Persistence

Each chat session has a unique sessionId
Messages are persisted in SQLite
Sessions survive page reloads
User can reset and start a new chat manually


 -- Trade-offs & Future Improvements

Trade-offs

FAQs are hardcoded instead of DB-driven (kept simple)
No authentication (not required)
No external platform integrations

If I Had More Time

Store FAQs in DB with admin UI
Add streaming responses
Add basic analytics (response time, usage)


 -- Summary

This project demonstrates:

Clean full-stack architecture
Real LLM integration
Persistence & session handling
Production debugging & deployment
Graceful error handling
Built with a focus on clarity, robustness, and extensibility, closely matching what a founding engineer would work on at Spur.

```