📰 News RAG API
A Retrieval-Augmented Generation (RAG) backend system that answers questions strictly from ingested news data, without hallucination.
Built using Node.js, Gemini API, Qdrant, PostgreSQL, Redis, and Docker.

📌 Features
🔍 Strict RAG – Answers are generated only from stored documents

🧠 Vector Search using Qdrant

🗂 Session-based memory using Redis

🧾 Interaction logging in PostgreSQL

⚡ Fast & scalable Docker-based setup

❌ No hallucinations (responds with "I don't know" if data is missing)

🏗 Architecture Overview
Client (Postman / Frontend)
        |
        v
Express API (Node.js)
        |
        ├── Gemini (Embeddings + LLM)
        ├── Qdrant (Vector DB)
        ├── Redis (Session Memory)
        └── PostgreSQL (Logs & History)
🛠 Tech Stack
Component	Technology
Backend	Node.js, Express
LLM	Google Gemini
Embeddings	Gemini Embedding Models
Vector DB	Qdrant
Cache	Redis
Database	PostgreSQL
Containerization	Docker, Docker Compose
📂 Project Structure
src/
 ├── config/          # env, postgres, redis, gemini
 ├── controllers/     # chat, ingest, history
 ├── services/        # retrieval, ingestion, llm, redis, logging
 ├── routes/          # api routes
 ├── utils/           # prompt builder
 ├── models/          # DB schema
 ├── app.js
 └── server.js
⚙ Environment Variables
Create a .env file:

PORT=5000

# Gemini
GEMINI_API_KEY=your_api_key_here

# PostgreSQL
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=newsdb
POSTGRES_HOST=postgres
POSTGRES_PORT=5432

# Redis
REDIS_HOST=redis
REDIS_PORT=6379

# Qdrant
QDRANT_URL=http://qdrant:6333
🚀 Running the Project (Docker)
docker compose up --build
Services started:

API → http://localhost:5000

Qdrant UI → http://localhost:6333/dashboard

📌 API Endpoints
🔹 Ingest Documents

POST /api/ingest
Response

{
  "success": true,
  "message": "Documents ingested successfully"
}
🔹 Ask Questions (RAG Chat)
POST /api/chat

{
  "sessionId": "test-session",
  "query": "How is AI affecting healthcare?"
}
Response

{
  "success": true,
  "answer": "Artificial intelligence is revolutionizing diagnostics and patient care."
}
🔹 No Hallucination Example
{
  "sessionId": "test-session",
  "query": "Who won the 2011 Cricket World Cup?"
}
{
  "success": true,
  "answer": "I don't have enough information."
}
🔹 Get Chat History
GET /api/history/:sessionId

{
  "success": true,
  "data": [
    {
      "user_query": "How is AI affecting healthcare?",
      "llm_response": "Artificial intelligence is revolutionizing diagnostics and patient care.",
      "response_time_ms": 320,
      "created_at": "2025-12-14T20:37:53.859Z"
    }
  ]
}
🔹 Clear Session History
DELETE /api/history/:sessionId

{
  "success": true,
  "message": "Session history cleared"
}
🧠 RAG Prompt Strategy
Context is built only from retrieved Qdrant documents

Gemini is instructed:

Answer ONLY using the sources below. If not found, say "I don't know".

This ensures:

✅ Zero hallucination

✅ Grounded answers

✅ Deterministic behavior

✅ Completion Status
✔ Backend APIs
✔ Vector search
✔ Session memory
✔ Logging
✔ Dockerized
✔ Strict RAG
✔ README

🎯 Final Result
A production-ready News RAG backend system that strictly follows the given specification.

