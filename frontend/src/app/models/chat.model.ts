export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ChatRequest {
  session_id: string;
  message: string;
}

export interface ChatResponse {
  session_id: string;
  reply: string;
  history: ChatMessage[];
}

export interface HistoryResponse {
  session_id: string;
  history: ChatMessage[];
}

export interface ResetResponse {
  session_id: string;
  status: string;
}
