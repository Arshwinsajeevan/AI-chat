# Spur – AI Live Chat Support Agent

This project is a small AI-powered customer support chat application built as part of the **Spur Founding Engineer take-home assignment**.

It simulates a live chat widget where users can ask common support questions (shipping, returns, support hours), and an AI agent responds using a real LLM API.

The goal was to build a **simple, realistic, production-style system**, not a demo toy.

---

## Tech Stack

### Backend
- Node.js
- TypeScript
- Express
- Prisma ORM
- SQLite (local, file-based DB)
- OpenAI API

### Frontend
- React (Vite)
- TypeScript
- Plain CSS (no UI frameworks)

---


## How to Run Locally


```bash
1. Clone the repository
git clone https://github.com/Arshwinsajeevan/AI-chat.git
cd AI-chat


-- Backend Setup
2. Install backend dependencies
cd backend
npm install

3. Environment variables

Create a .env file inside the backend folder:

PORT=4000
OPENAI_API_KEY=openai_api_key_here

Note:
If the API key is missing or has no quota, the app will still work and return a friendly fallback message instead of crashing.

4. Set up the database (Prisma)

Run Prisma migration to create the SQLite database:
npx prisma migrate dev

This will:
Create dev.db

Set up Conversation and Message tables

Generate Prisma client

(Optional) You can inspect data using:
npx prisma studio

5. Start the backend server
npm run dev

Backend runs at:
http://localhost:4000



-- Frontend Setup

6. Install frontend dependencies
cd ../frontend
npm install

7. Start the frontend
npm run dev

Frontend runs at:
http://localhost:5173

Open this URL in your browser to use the chat UI.



-- Application Flow (High Level)

User opens the chat UI and sends a message
Frontend sends the message to the backend
Backend:
    Validates input
    Creates or reuses a conversation session
    Stores user and AI messages in the database
    Calls the LLM with conversation history + FAQ context
AI response is returned and shown in the UI
Session continues across messages using sessionId



-- Backend Architecture Overview

Backend is structured with clear separation of concerns:

src/
├── routes/        # API routes
├── services/      # Business logic (LLM, chat handling)
├── db/            # Prisma client
├── utils/         # Validation & constants
├── types/         # API contracts


Routes handle HTTP only
Services contain logic
LLM integration is fully encapsulated
Easy to extend to WhatsApp / Instagram later


-- LLM Integration Notes

Provider: OpenAI
Model: gpt-4o-mini
Integration: Wrapped inside generateReply() service
Prompting strategy:
    System prompt defines the AI as a support agent
    Includes store FAQ (shipping, returns, support hours)
    Conversation history is passed for context
Guardrails:
    Token limit set to control cost
    Conversation history capped to last 10 messages
    All LLM errors (invalid key, rate limit, quota) are caught and handled gracefully

If the LLM API fails, users receive a friendly fallback message instead of an error.



--FAQ / Domain Knowledge

Basic store knowledge is embedded directly in the system prompt:

    Shipping policy
    Return & refund policy
    Support hours

This ensures consistent and reliable answers without relying on the model to guess or hallucinate.



-- Trade-offs & Future Improvements

Trade-offs made:

FAQs are hardcoded instead of stored in DB for simplicity
No authentication (not required for the assignment)
No external integrations (Shopify, WhatsApp, etc.)


If I had more time:

Move FAQs to a database with an admin UI
Add streaming responses for better UX
Add basic analytics (response time, message count)
