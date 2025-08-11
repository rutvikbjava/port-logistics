import { io, Socket } from 'socket.io-client';

class SocketService {
  private socket: Socket | null = null;

  connect(token: string) {
    this.socket = io(import.meta.env.VITE_API_URL || 'http://localhost:3001', {
      auth: { token }
    });

    this.socket.on('connect', () => {
      console.log('Connected to server');
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from server');
    });
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  joinVesselUpdates(vesselId: string) {
    this.socket?.emit('join-vessel-updates', vesselId);
  }

  onVesselUpdate(callback: (data: any) => void) {
    this.socket?.on('vessel-update', callback);
  }

  onCargoUpdate(callback: (data: any) => void) {
    this.socket?.on('cargo-update', callback);
  }

  onActivityUpdate(callback: (data: any) => void) {
    this.socket?.on('activity-update', callback);
  }
}

export const socketService = new SocketService(); 