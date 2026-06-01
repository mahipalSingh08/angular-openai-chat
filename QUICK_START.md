# Quick Start Guide

## Prerequisites
- Node.js v18+ 
- Python 3.8+
- OpenAI API Key

## 5-Minute Setup

### Terminal 1 - Backend (FastAPI)
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
echo "OPENAI_API_KEY=your-key-here" > .env
uvicorn main:app --reload
```
✅ Backend runs on `http://localhost:8000`

### Terminal 2 - Frontend (Angular)
```bash
cd frontend
npm install
npm start
```
✅ Frontend opens at `http://localhost:4200`

## What You Get

### Chat Application Features
- 💬 Real-time messaging with OpenAI
- 📱 Responsive UI (desktop & mobile)
- 🔄 Session management
- ⌨️ Keyboard shortcuts (Enter to send)
- 🎨 Modern gradient UI

### Backend API
- `POST /chat` - Send message
- `GET /history/{session_id}` - Get chat history
- `DELETE /reset/{session_id}` - Reset chat
- `GET /` - Health check

## Development Tips

### Frontend Development
- **Hot Reload**: Changes auto-reload at localhost:4200
- **Debug**: Use Chrome DevTools (F12)
- **Build**: `npm run build` for production

### Backend Development
- **Live Reload**: Uvicorn auto-reloads on code changes
- **API Docs**: Visit http://localhost:8000/docs for Swagger UI
- **Logs**: Check terminal output for API requests

## Common Issues & Fixes

| Issue | Solution |
|-------|----------|
| Backend won't start | Check port 8000 is free, install dependencies |
| Frontend won't connect | Ensure backend is running on :8000 |
| API key error | Check `.env` file has valid OpenAI key |
| Port already in use | Kill process or use different port |

## Docker Setup (Optional)

```bash
docker-compose up
```

Frontend: http://localhost:4200
Backend: http://localhost:8000

## Architecture

```
User (Browser)
    ↓
[Angular Frontend] :4200
    ↓ (HTTP)
[FastAPI Backend] :8000
    ↓ (HTTPS)
[OpenAI API]
```

## Next Steps

1. ✅ Run both servers
2. ✅ Open http://localhost:4200
3. ✅ Start chatting!
4. 📚 Read `../README.md` for detailed docs

---

## if getting version mismatch or proxy error then run below command
```bash
pip install --upgrade openai httpx
```

**Troubleshooting?** Check the main README.md file!
