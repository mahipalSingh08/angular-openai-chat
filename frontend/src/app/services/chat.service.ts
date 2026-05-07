import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChatRequest, ChatResponse, HistoryResponse, ResetResponse } from '../models/chat.model';

@Injectable({
  providedIn: 'root'
})
export class ChatService {
  private apiUrl = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  /**
   * Send a message to the chat API
   */
  sendMessage(sessionId: string, message: string): Observable<ChatResponse> {
    const request: ChatRequest = {
      session_id: sessionId,
      message
    };
    return this.http.post<ChatResponse>(`${this.apiUrl}/chat`, request);
  }

  /**
   * Get chat history for a session
   */
  getHistory(sessionId: string): Observable<HistoryResponse> {
    return this.http.get<HistoryResponse>(`${this.apiUrl}/history/${sessionId}`);
  }

  /**
   * Reset/clear chat history for a session
   */
  resetSession(sessionId: string): Observable<ResetResponse> {
    return this.http.delete<ResetResponse>(`${this.apiUrl}/reset/${sessionId}`);
  }

  /**
   * Health check
   */
  healthCheck(): Observable<any> {
    return this.http.get(`${this.apiUrl}/`);
  }
}
