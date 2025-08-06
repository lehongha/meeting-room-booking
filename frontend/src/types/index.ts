export interface Room {
  id: number;
  name: string;
  capacity: number;
  floor: number;
}

export interface Booking {
  id: string;
  roomId: number;
  date: string;
  startTime: string;
  endTime: string;
  userName: string;
  userEmail: string;
  createdAt: string;
}

export interface BookingRequest {
  roomId: number;
  date: string;
  startTime: string;
  endTime: string;
  userName: string;
  userEmail: string;
}

export interface BookingFilter {
  roomId?: number;
  date?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface MessageType {
  id: string;
  text: string;
  type: 'success' | 'error' | 'warning';
}
