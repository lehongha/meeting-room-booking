import express, { Request, Response } from 'express';
import { BookingService } from '../services/BookingService';
import { BookingRequest, BookingFilter, ApiResponse } from '../types';

const router = express.Router();
const bookingService = new BookingService();

// Get all rooms
router.get('/rooms', (req: Request, res: Response) => {
  try {
    const rooms = bookingService.getAllRooms();
    const response: ApiResponse<typeof rooms> = {
      success: true,
      data: rooms
    };
    res.json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to fetch rooms'
    };
    res.status(500).json(response);
  }
});

// Get room by ID
router.get('/rooms/:id', (req: Request, res: Response) => {
  try {
    const roomId = parseInt(req.params.id);
    const room = bookingService.getRoomById(roomId);
    
    if (!room) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Room not found'
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse<typeof room> = {
      success: true,
      data: room
    };
    res.json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to fetch room'
    };
    res.status(500).json(response);
  }
});

// Get all bookings with optional filters
router.get('/bookings', (req: Request, res: Response) => {
  try {
    const filter: BookingFilter = {};
    
    if (req.query.roomId) {
      filter.roomId = parseInt(req.query.roomId as string);
    }
    
    if (req.query.date) {
      filter.date = req.query.date as string;
    }

    const bookings = bookingService.getAllBookings(filter);
    const response: ApiResponse<typeof bookings> = {
      success: true,
      data: bookings
    };
    res.json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to fetch bookings'
    };
    res.status(500).json(response);
  }
});

// Get booking by ID
router.get('/bookings/:id', (req: Request, res: Response) => {
  try {
    const booking = bookingService.getBookingById(req.params.id);
    
    if (!booking) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Booking not found'
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse<typeof booking> = {
      success: true,
      data: booking
    };
    res.json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to fetch booking'
    };
    res.status(500).json(response);
  }
});

// Create new booking
router.post('/bookings', (req: Request, res: Response) => {
  try {
    const bookingRequest: BookingRequest = req.body;
    const result = bookingService.createBooking(bookingRequest);
    
    if (!result.success) {
      const response: ApiResponse<null> = {
        success: false,
        error: result.error
      };
      return res.status(400).json(response);
    }

    const response: ApiResponse<typeof result.booking> = {
      success: true,
      data: result.booking,
      message: 'Booking created successfully'
    };
    res.status(201).json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to create booking'
    };
    res.status(500).json(response);
  }
});

// Delete booking
router.delete('/bookings/:id', (req: Request, res: Response) => {
  try {
    const result = bookingService.deleteBooking(req.params.id);
    
    if (!result.success) {
      const response: ApiResponse<null> = {
        success: false,
        error: result.error
      };
      return res.status(404).json(response);
    }

    const response: ApiResponse<null> = {
      success: true,
      message: 'Booking deleted successfully'
    };
    res.json(response);
  } catch (error) {
    const response: ApiResponse<null> = {
      success: false,
      error: 'Failed to delete booking'
    };
    res.status(500).json(response);
  }
});

export default router;
