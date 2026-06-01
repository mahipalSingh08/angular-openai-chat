from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv
import os
import sys

load_dotenv()

# Validate OpenAI API Key
api_key = os.getenv("OPENAI_API_KEY")
if not api_key:
    print("❌ ERROR: OPENAI_API_KEY is not set!")
    print("Please add OPENAI_API_KEY to your .env file")
    sys.exit(1)
else: 
    print("✅ OPENAI_API_KEY found in environment variables")

app = FastAPI(title="Simple Chat API")

# ── CORS: allow Angular dev server ──────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

try:
    client = OpenAI(api_key=api_key)
    print("✅ OpenAI client initialized successfully")
except Exception as e:
    print(f"❌ ERROR initializing OpenAI client: {e}")
    print("Make sure your API key is valid and you have internet connection")
    sys.exit(1)

# ──If you want In-memory chat history (mirrors your chat.py logic from https://github.com/mahipalSingh08/simple-chat-cli) ─────────────────────
# Key: session_id (string), Value: list of message dicts
chat_sessions: dict[str, list[dict]] = {}

SYSTEM_PROMPT = {
    "role": "system",
    "content": "You are a helpful assistant. Answer clearly and concisely."
}


# ── Pydantic models ──────────────────────────────────────────────────────────
class ChatRequest(BaseModel):
    session_id: str
    message: str

class ChatResponse(BaseModel):
    session_id: str
    reply: str
    history: list[dict]


# ── Routes ───────────────────────────────────────────────────────────────────

@app.get("/")
def root():
    return {"status": "Chat API is running 🚀"}


@app.post("/chat", response_model=ChatResponse)
def chat(req: ChatRequest):
    """Send a message and get a reply. History is kept in memory per session."""

    # Initialize session if new
    if req.session_id not in chat_sessions:
        chat_sessions[req.session_id] = [SYSTEM_PROMPT]

    history = chat_sessions[req.session_id]

    # Append user message
    history.append({"role": "user", "content": req.message})

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=history,
        )
        reply = response.choices[0].message.content

        # Append assistant reply to memory
        history.append({"role": "assistant", "content": reply})

        return ChatResponse(
            session_id=req.session_id,
            reply=reply,
            history=[m for m in history if m["role"] != "system"],  # hide system prompt from frontend
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/history/{session_id}")
def get_history(session_id: str):
    """Get full chat history for a session."""
    if session_id not in chat_sessions:
        return {"session_id": session_id, "history": []}
    history = [m for m in chat_sessions[session_id] if m["role"] != "system"]
    return {"session_id": session_id, "history": history}


@app.delete("/reset/{session_id}")
def reset_session(session_id: str):
    """Clear chat history for a session."""
    if session_id in chat_sessions:
        del chat_sessions[session_id]
    return {"session_id": session_id, "status": "reset"}


@app.get("/sessions")
def list_sessions():
    """List all active session IDs."""
    return {"sessions": list(chat_sessions.keys())}
