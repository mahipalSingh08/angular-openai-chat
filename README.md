# Angular Chat Application

<img width="1691" height="917" alt="main" src="https://github.com/user-attachments/assets/8bf20a7a-66c5-45b9-a300-ed796531d563" />

A modern chat application built with **Angular 21** (frontend) and **FastAPI with OpenAI** (backend).

## Project Structure

```
angular-chat/
├── backend/          # FastAPI Python backend
│   ├── main.py       # FastAPI server with OpenAI integration
│   └── requirements.txt
├── frontend/         # Angular 21 frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/chat.component.ts
│   │   │   ├── components/chat.component.html
│   │   │   ├── components/chat.component.css
│   │   │   ├── services/chat.service.ts
│   │   │   ├── models/chat.model.ts
│   │   │   └── ... (other app files)
│   │   └── ... (other frontend files)
│   └── ... (Angular config files)
```

## Quick Start

### Prerequisites

- **Node.js** v18+ (for Angular frontend)
- **Python** 3.8+ (for FastAPI backend)
- **OpenAI API Key** (for chat functionality)

### 1. Backend Setup

1. Navigate to the backend folder:
```bash
cd backend
```

2. Create a Python virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create a `.env` file in the backend folder:
```bash
OPENAI_API_KEY=your-openai-api-key-here
```

5. Run the backend server:
```bash
uvicorn main:app --reload
```

The server will start on `http://localhost:8000`

### 2. Frontend Setup

1. Open a new terminal and navigate to the frontend folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:4200`

## Features

✅ **Real-time Chat Interface**
- Send and receive messages instantly
- Automatic message history management
- Typing indicator animation
- Responsive design for mobile and desktop

✅ **Session Management**
- Unique session IDs for each conversation
- Persistent chat history (in-memory)
- Reset chat functionality

✅ **OpenAI Integration**
- Powered by GPT-4o mini model
- Context-aware responses
- System prompt for helpful assistant behavior

✅ **User-Friendly UI**
- Modern gradient design
- Auto-scrolling messages
- Keyboard support (Enter to send)
- Error handling and feedback

## API Endpoints

### Backend (FastAPI)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/chat` | Send a message and get a reply |
| GET | `/history/{session_id}` | Get chat history for a session |
| DELETE | `/reset/{session_id}` | Clear chat history for a session |
| GET | `/` | Health check |

### Request Example

```bash
curl -X POST http://localhost:8000/chat \
  -H "Content-Type: application/json" \
  -d '{
    "session_id": "user-123",
    "message": "Hello!"
  }'
```

## Technologies Used

### Frontend
- **Angular 21** - Modern frontend framework
- **TypeScript** - Type-safe development
- **Signals API** - Reactive state management
- **RxJS** - Reactive programming
- **HttpClientModule** - HTTP communication

### Backend
- **FastAPI** - Fast async Python web framework
- **OpenAI Python SDK** - ChatGPT integration
- **Pydantic** - Data validation
- **CORS Middleware** - Cross-origin request handling
- **Uvicorn** - ASGI server

## Configuration

### Frontend (`frontend/src/app/services/chat.service.ts`)

The API URL is configured as:
```typescript
private apiUrl = 'http://localhost:8000';
```

To change the backend URL, modify this constant.

### Backend (`backend/main.py`)

CORS is configured to allow requests from Angular dev server:
```python
allow_origins=["http://localhost:4200"]
```

For production, update this to your actual frontend URL.

## Chat Flow

1. User types a message in the Angular frontend
2. Message is sent to FastAPI backend via POST `/chat` endpoint
3. Backend adds user message to session history
4. OpenAI API generates a response
5. Response is added to history and returned to frontend
6. Frontend displays both messages in the chat interface
7. History is persisted in backend memory

## Development

### Project File Structure

**Frontend Key Files:**
- [app.ts](frontend/src/app/app.ts) - Root component
- [app.html](frontend/src/app/app.html) - Root template
- [chat.component.ts](frontend/src/app/components/chat.component.ts) - Chat UI logic
- [chat.service.ts](frontend/src/app/services/chat.service.ts) - API communication
- [chat.model.ts](frontend/src/app/models/chat.model.ts) - TypeScript interfaces

**Backend Key Files:**
- [main.py](backend/main.py) - FastAPI application and routes

### Building for Production

**Frontend:**
```bash
cd frontend
npm run build
```
Output will be in `frontend/dist/`

**Backend:**
Set environment variables and deploy with a production ASGI server (Gunicorn, etc.)

## Troubleshooting

### "Cannot connect to backend" error
- Ensure backend is running: `uvicorn main:app --reload` in the backend folder
- Check CORS settings if backend URL is different
- Verify API endpoint is accessible at `http://localhost:8000`

### API key not working
- Verify your OpenAI API key is correctly set in `.env`
- Check that you have API credits available
- Ensure the API key has chat completion permissions

### Port already in use
- Backend: Change port in backend startup
- Frontend: Use `ng serve --port 4300` for different port

## Future Enhancements

- 📱 Mobile app with React Native
- 💾 Persistent database (PostgreSQL/MongoDB)
- 🔐 User authentication
- 💬 Multiple conversation management
- 🎨 Theme switching
- 📊 Message analytics
- 🔊 Voice input/output

## License

MIT

---

**Happy chatting! 🚀**
