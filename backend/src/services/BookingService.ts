import { Room, Booking, BookingRequest, BookingFilter } from '../types';
import { v4 as uuidv4 } from 'uuid';

export class BookingService {
  private rooms: Room[] = [
    { id: 1, name: "Room A", capacity: 10, floor: 1 },
    { id: 2, name: "Room B", capacity: 5, floor: 1 },
    { id: 3, name: "Room C", capacity: 15, floor: 2 },
    { id: 4, name: "Room D", capacity: 8, floor: 2 },
    { id: 5, name: "Room E", capacity: 20, floor: 3 }
  ];

  private bookings: Booking[] = [];

  constructor() {
    this.addSampleBookings();
  }

  // Room methods
  getAllRooms(): Room[] {
    return this.rooms;
  }

  getRoomById(id: number): Room | undefined {
    return this.rooms.find(room => room.id === id);
  }

  // Booking methods
  getAllBookings(filter?: BookingFilter): Booking[] {
    let filteredBookings = this.bookings;

    if (filter?.roomId) {
      filteredBookings = filteredBookings.filter(booking => booking.roomId === filter.roomId);
    }

    if (filter?.date) {
      filteredBookings = filteredBookings.filter(booking => booking.date === filter.date);
    }

    // Only return future bookings
    const now = new Date();
    filteredBookings = filteredBookings.filter(booking => {
      const bookingDateTime = new Date(`${booking.date}T${booking.startTime}`);
      return bookingDateTime > now;
    });

    // Sort by date and time
    return filteredBookings.sort((a, b) => {
      const dateA = new Date(`${a.date}T${a.startTime}`);
      const dateB = new Date(`${b.date}T${b.startTime}`);
      return dateA.getTime() - dateB.getTime();
    });
  }

  getBookingById(id: string): Booking | undefined {
    return this.bookings.find(booking => booking.id === id);
  }

  createBooking(bookingRequest: BookingRequest): { success: boolean; booking?: Booking; error?: string } {
    // Validate the booking
    const validationResult = this.validateBooking(bookingRequest);
    if (!validationResult.success) {
      return { success: false, error: validationResult.error };
    }

    // Check for conflicts
    const conflictResult = this.checkBookingConflicts(bookingRequest);
    if (!conflictResult.success) {
      return { success: false, error: conflictResult.error };
    }

    // Create the booking
    const booking: Booking = {
      id: uuidv4(),
      ...bookingRequest,
      createdAt: new Date().toISOString()
    };

    this.bookings.push(booking);
    return { success: true, booking };
  }

  deleteBooking(id: string): { success: boolean; error?: string } {
    const index = this.bookings.findIndex(booking => booking.id === id);
    if (index === -1) {
      return { success: false, error: 'Booking not found' };
    }

    this.bookings.splice(index, 1);
    return { success: true };
  }

  private validateBooking(booking: BookingRequest): { success: boolean; error?: string } {
    // Check if room exists
    const room = this.getRoomById(booking.roomId);
    if (!room) {
      return { success: false, error: 'Room not found' };
    }

    // Check if all required fields are present
    if (!booking.roomId || !booking.date || !booking.startTime || !booking.endTime || !booking.userName || !booking.userEmail) {
      return { success: false, error: 'All fields are required' };
    }

    // Check if start time is before end time
    if (booking.startTime >= booking.endTime) {
      return { success: false, error: 'End time must be after start time' };
    }

    // Check if booking is in the past
    const bookingDateTime = new Date(`${booking.date}T${booking.startTime}`);
    const now = new Date();
    if (bookingDateTime <= now) {
      return { success: false, error: 'Cannot book rooms in the past' };
    }

    // Check minimum booking duration (30 minutes)
    const startTime = new Date(`2000-01-01T${booking.startTime}`);
    const endTime = new Date(`2000-01-01T${booking.endTime}`);
    const duration = (endTime.getTime() - startTime.getTime()) / (1000 * 60); // minutes
    if (duration < 30) {
      return { success: false, error: 'Minimum booking duration is 30 minutes' };
    }

    // Check maximum booking duration (8 hours)
    if (duration > 480) {
      return { success: false, error: 'Maximum booking duration is 8 hours' };
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(booking.userEmail)) {
      return { success: false, error: 'Invalid email format' };
    }

    return { success: true };
  }

  private checkBookingConflicts(newBooking: BookingRequest): { success: boolean; error?: string } {
    const conflicts = this.bookings.filter(booking => {
      // Same room and same date
      if (booking.roomId !== newBooking.roomId || booking.date !== newBooking.date) {
        return false;
      }

      // Check for time overlap
      const existingStart = new Date(`2000-01-01T${booking.startTime}`);
      const existingEnd = new Date(`2000-01-01T${booking.endTime}`);
      const newStart = new Date(`2000-01-01T${newBooking.startTime}`);
      const newEnd = new Date(`2000-01-01T${newBooking.endTime}`);

      // Check if times overlap
      return (newStart < existingEnd && newEnd > existingStart);
    });

    if (conflicts.length > 0) {
      const room = this.getRoomById(newBooking.roomId);
      return {
        success: false,
        error: `${room?.name} is already booked during this time. Please choose a different time slot.`
      };
    }

    return { success: true };
  }

  private addSampleBookings(): void {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowString = tomorrow.toISOString().split('T')[0];

    const dayAfter = new Date();
    dayAfter.setDate(dayAfter.getDate() + 2);
    const dayAfterString = dayAfter.toISOString().split('T')[0];

    const sampleBookings: Booking[] = [
      {
        id: uuidv4(),
        roomId: 1,
        date: tomorrowString,
        startTime: '09:00',
        endTime: '10:30',
        userName: 'John Doe',
        userEmail: 'john.doe@example.com',
        createdAt: new Date().toISOString()
      },
      {
        id: uuidv4(),
        roomId: 3,
        date: dayAfterString,
        startTime: '14:00',
        endTime: '16:00',
        userName: 'Jane Smith',
        userEmail: 'jane.smith@example.com',
        createdAt: new Date().toISOString()
      }
    ];

    this.bookings.push(...sampleBookings);
  }
}
