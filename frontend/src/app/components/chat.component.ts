import { Component, OnInit, signal, computed, ViewChild, ElementRef, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../services/chat.service';
import { ChatMessage } from '../models/chat.model';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chat.component.html',
  styleUrl: './chat.component.css'
})
export class ChatComponent implements OnInit {
  @ViewChild('messagesContainer') messagesContainer!: ElementRef;

  // State management with signals
  messages = signal<ChatMessage[]>([]);
  inputMessage = signal('');
  isLoading = signal(false);
  error = signal<string | null>(null);
  sessionId = signal(this.generateSessionId());

  // Computed signal for empty chat
  hasMessages = computed(() => this.messages().length > 0);

  constructor(private chatService: ChatService) {
    // Auto-scroll to bottom when messages change
    effect(() => {
      this.messages();
      this.scrollToBottom();
    });
  }

  ngOnInit(): void {
    this.loadChatHistory();
    this.checkBackendHealth();
  }

  /**
   * Send message to the backend
   */
  sendMessage(): void {
    const message = this.inputMessage().trim();
    if (!message || this.isLoading()) return;

    this.isLoading.set(true);
    this.error.set(null);

    // Add user message to the UI immediately
    this.messages.update(msgs => [...msgs, { role: 'user', content: message }]);
    this.inputMessage.set('');

    this.chatService.sendMessage(this.sessionId(), message).subscribe({
      next: (response) => {
        // Update messages with the full history from backend
        this.messages.set(response.history);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('Error sending message:', err);
        this.error.set('Failed to send message. Please try again.');
        this.isLoading.set(false);
        // Remove the user message if sending failed
        this.messages.update(msgs => msgs.slice(0, -1));
      }
    });
  }

  /**
   * Load chat history for the current session
   */
  loadChatHistory(): void {
    this.chatService.getHistory(this.sessionId()).subscribe({
      next: (response) => {
        this.messages.set(response.history);
      },
      error: (err) => {
        console.error('Error loading history:', err);
      }
    });
  }

  /**
   * Reset the current chat session
   */
  resetChat(): void {
    if (confirm('Are you sure you want to clear all messages?')) {
      this.chatService.resetSession(this.sessionId()).subscribe({
        next: () => {
          this.messages.set([]);
          this.sessionId.set(this.generateSessionId());
          this.error.set(null);
        },
        error: (err) => {
          console.error('Error resetting chat:', err);
          this.error.set('Failed to reset chat.');
        }
      });
    }
  }

  /**
   * Check if backend is healthy
   */
  checkBackendHealth(): void {
    this.chatService.healthCheck().subscribe({
      next: (response) => {
        console.log('Backend is healthy:', response);
      },
      error: (err) => {
        console.error('Backend health check failed:', err);
        this.error.set('Cannot connect to chat backend. Make sure the server is running on localhost:8000');
      }
    });
  }

  /**
   * Handle Enter key to send message
   */
  onKeyPress(event: KeyboardEvent): void {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      this.sendMessage();
    }
  }

  /**
   * Generate a unique session ID
   */
  private generateSessionId(): string {
    return `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Scroll to the bottom of messages
   */
  private scrollToBottom(): void {
    setTimeout(() => {
      const container = this.messagesContainer?.nativeElement;
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    }, 0);
  }
}
