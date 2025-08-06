import { z } from 'zod';

// Room interface
export const RoomSchema = z.object({
  id: z.number(),
  name: z.string(),
  capacity: z.number(),
  floor: z.number(),
});

export type Room = z.infer<typeof RoomSchema>;

// Booking interface
export const BookingSchema = z.object({
  id: z.string(),
  roomId: z.number(),
  date: z.string(),
  startTime: z.string(),
  endTime: z.string(),
  userName: z.string(),
  userEmail: z.string().email(),
  createdAt: z.string(),
});

export type Booking = z.infer<typeof BookingSchema>;

// Booking request interface
export const BookingRequestSchema = z.object({
  roomId: z.number().min(1, "Room ID must be provided"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, "Start time must be in HH:MM format"),
  endTime: z.string().regex(/^\d{2}:\d{2}$/, "End time must be in HH:MM format"),
  userName: z.string().min(1, "User name is required"),
  userEmail: z.string().email("Valid email is required"),
});

export type BookingRequest = z.infer<typeof BookingRequestSchema>;

// Booking filter interface
export const BookingFilterSchema = z.object({
  roomId: z.number().optional(),
  date: z.string().optional(),
});

export type BookingFilter = z.infer<typeof BookingFilterSchema>;

// API response interface
export const ApiResponseSchema = z.object({
  success: z.boolean(),
  data: z.any().optional(),
  message: z.string().optional(),
  error: z.string().optional(),
  errorCode: z.string().optional(),
});

export type ApiResponse<T = any> = {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  errorCode?: string;
};

// MCP tool argument schemas
export const ListRoomsArgsSchema = z.object({});

export const GetRoomArgsSchema = z.object({
  roomId: z.number().min(1, "Room ID must be a positive number"),
});

export const BookRoomArgsSchema = BookingRequestSchema;

export const ListBookingsArgsSchema = z.object({
  roomId: z.number().optional(),
  date: z.string().optional(),
});

export const CancelBookingArgsSchema = z.object({
  bookingId: z.string().min(1, "Booking ID is required"),
});

export const CheckAvailabilityArgsSchema = z.object({
  roomId: z.number().min(1, "Room ID must be provided"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Date must be in YYYY-MM-DD format"),
  startTime: z.string().regex(/^\d{2}:\d{2}$/, "Start time must be in HH:MM format"),
  endTime: z.string().regex(/^\d{2}:\d{2}$/, "End time must be in HH:MM format"),
});
