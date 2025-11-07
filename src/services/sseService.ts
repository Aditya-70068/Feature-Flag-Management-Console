import { flagService } from './flagService';
import { FeatureFlag } from '../../types';

type FlagUpdateCallback = (flag: FeatureFlag) => void;

class SSEService {
  private eventSource: EventSource | null = null;
  private callbacks: FlagUpdateCallback[] = [];

  connect() {
    const token = localStorage.getItem('token');
    if (!token) return;

    // Note: EventSource doesn't support custom headers, so we'll pass token as query param
    // In production, consider using WebSockets or a library that supports headers
    const url = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/stream?token=${token}`;
    this.eventSource = new EventSource(url);

    this.eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        if (data.type === 'flag-update') {
          this.notifyCallbacks(data.data);
        } else if (data.type === 'connected') {
          console.log('SSE connected');
        } else if (data.type === 'error') {
          console.error('SSE error:', data.message);
        }
      } catch (error) {
        console.error('Error parsing SSE message:', error);
      }
    };

    this.eventSource.onerror = (error) => {
      console.error('SSE connection error:', error);
      // Attempt to reconnect after 5 seconds
      setTimeout(() => {
        if (this.eventSource?.readyState === EventSource.CLOSED) {
          this.connect();
        }
      }, 5000);
    };
  }

  disconnect() {
    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
    }
  }

  onFlagUpdate(callback: FlagUpdateCallback) {
    this.callbacks.push(callback);
    return () => {
      this.callbacks = this.callbacks.filter(cb => cb !== callback);
    };
  }

  private notifyCallbacks(flagData: FeatureFlag) {
    this.callbacks.forEach(callback => callback(flagData));
  }
}

export const sseService = new SSEService();

