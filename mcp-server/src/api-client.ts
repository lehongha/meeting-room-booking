import axios, { AxiosInstance } from 'axios';
import { Room, Booking, BookingRequest, BookingFilter, ApiResponse } from './types.js';

export class RoomBookingApiClient {
  private api: AxiosInstance;

  constructor(baseUrl: string = 'http://localhost:3001/api') {
    this.api = axios.create({
      baseURL: baseUrl,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000, // 10 second timeout
    });
  }

  /**
   * Get all available meeting rooms
   */
  async getRooms(): Promise<Room[]> {
    try {
      const response = await this.api.get<ApiResponse<Room[]>>('/rooms');
      
      if (!response.data.success || !response.data.data) {
        throw new Error(response.data.error || 'Failed to fetch rooms');
      }
      
      return response.data.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(`API Error: ${error.response?.data?.error || error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get a specific room by ID
   */
  async getRoom(roomId: number): Promise<Room> {
    try {
      const response = await this.api.get<ApiResponse<Room>>(`/rooms/${roomId}`);
      
      if (!response.data.success || !response.data.data) {
        throw new Error(response.data.error || 'Room not found');
      }
      
      return response.data.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(`API Error: ${error.response?.data?.error || error.message}`);
      }
      throw error;
    }
  }

  /**
   * Get all bookings with optional filters
   */
  async getBookings(filter?: BookingFilter): Promise<Booking[]> {
    try {
      const params = new URLSearchParams();
      
      if (filter?.roomId) {
        params.append('roomId', filter.roomId.toString());
      }
      
      if (filter?.date) {
        params.append('date', filter.date);
      }

      const url = `/bookings${params.toString() ? `?${params.toString()}` : ''}`;
      const response = await this.api.get<ApiResponse<Booking[]>>(url);
      
      if (!response.data.success || !response.data.data) {
        throw new Error(response.data.error || 'Failed to fetch bookings');
      }
      
      return response.data.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(`API Error: ${error.response?.data?.error || error.message}`);
      }
      throw error;
    }
  }

  /**
   * Create a new booking
   */
  async createBooking(bookingRequest: BookingRequest): Promise<Booking> {
    try {
      const response = await this.api.post<ApiResponse<Booking>>('/bookings', bookingRequest);
      
      if (!response.data.success || !response.data.data) {
        throw new Error(response.data.error || 'Failed to create booking');
      }
      
      return response.data.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorMessage = error.response?.data?.error || error.message;
        const errorCode = error.response?.data?.errorCode;
        throw new Error(errorCode ? `[${errorCode}] ${errorMessage}` : `API Error: ${errorMessage}`);
      }
      throw error;
    }
  }

  /**
   * Cancel a booking
   */
  async cancelBooking(bookingId: string): Promise<void> {
    try {
      const response = await this.api.delete<ApiResponse<null>>(`/bookings/${bookingId}`);
      
      if (!response.data.success) {
        throw new Error(response.data.error || 'Failed to cancel booking');
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(`API Error: ${error.response?.data?.error || error.message}`);
      }
      throw error;
    }
  }

  /**
   * Check room availability for a specific time slot
   */
  async checkAvailability(roomId: number, date: string, startTime: string, endTime: string): Promise<boolean> {
    try {
      // Get all bookings for the specific room and date
      const bookings = await this.getBookings({ roomId, date });
      
      // Check for conflicts
      const hasConflict = bookings.some(booking => {
        const existingStart = new Date(`2000-01-01T${booking.startTime}`);
        const existingEnd = new Date(`2000-01-01T${booking.endTime}`);
        const newStart = new Date(`2000-01-01T${startTime}`);
        const newEnd = new Date(`2000-01-01T${endTime}`);
        
        // Check if times overlap
        return (newStart < existingEnd && newEnd > existingStart);
      });
      
      return !hasConflict;
    } catch (error) {
      throw new Error(`Failed to check availability: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  /**
   * Get detailed room information with current availability
   */
  async getRoomWithAvailability(roomId: number, date?: string): Promise<Room & { isAvailable: boolean; nextAvailable?: string }> {
    try {
      const room = await this.getRoom(roomId);
      const checkDate = date || new Date().toISOString().split('T')[0];
      
      // Get today's bookings for this room
      const bookings = await this.getBookings({ roomId, date: checkDate });
      
      // Check if room is currently available (simplified - just check if there are any bookings today)
      const isAvailable = bookings.length === 0;
      
      // Find next available slot (simplified)
      let nextAvailable: string | undefined;
      if (!isAvailable && bookings.length > 0) {
        const lastBooking = bookings[bookings.length - 1];
        nextAvailable = lastBooking.endTime;
      }
      
      return {
        ...room,
        isAvailable,
        nextAvailable,
      };
    } catch (error) {
      throw new Error(`Failed to get room availability: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }
}
