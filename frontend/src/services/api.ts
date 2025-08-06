import axios from 'axios';
import { Room, Booking, BookingRequest, BookingFilter, ApiResponse } from '../types';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const roomService = {
  // Get all rooms
  async getAllRooms(): Promise<Room[]> {
    const response = await api.get<ApiResponse<Room[]>>('/rooms');
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch rooms');
    }
    return response.data.data;
  },

  // Get room by ID
  async getRoomById(id: number): Promise<Room> {
    const response = await api.get<ApiResponse<Room>>(`/rooms/${id}`);
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch room');
    }
    return response.data.data;
  },
};

export const bookingService = {
  // Get all bookings with optional filters
  async getAllBookings(filter?: BookingFilter): Promise<Booking[]> {
    const params = new URLSearchParams();
    if (filter?.roomId) {
      params.append('roomId', filter.roomId.toString());
    }
    if (filter?.date) {
      params.append('date', filter.date);
    }

    const response = await api.get<ApiResponse<Booking[]>>(`/bookings?${params.toString()}`);
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch bookings');
    }
    return response.data.data;
  },

  // Get booking by ID
  async getBookingById(id: string): Promise<Booking> {
    const response = await api.get<ApiResponse<Booking>>(`/bookings/${id}`);
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to fetch booking');
    }
    return response.data.data;
  },

  // Create new booking
  async createBooking(bookingRequest: BookingRequest): Promise<Booking> {
    const response = await api.post<ApiResponse<Booking>>('/bookings', bookingRequest);
    if (!response.data.success || !response.data.data) {
      throw new Error(response.data.error || 'Failed to create booking');
    }
    return response.data.data;
  },

  // Delete booking
  async deleteBooking(id: string): Promise<void> {
    const response = await api.delete<ApiResponse<null>>(`/bookings/${id}`);
    if (!response.data.success) {
      throw new Error(response.data.error || 'Failed to delete booking');
    }
  },
};
