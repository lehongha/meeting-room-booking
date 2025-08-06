import React, { useState, useEffect } from 'react';
import { Room, Booking, BookingRequest, BookingFilter, MessageType } from './types';
import { roomService, bookingService } from './services/api';
import { BookingForm } from './components/BookingForm';
import { BookingList } from './components/BookingList';
import { RoomCard } from './components/RoomCard';
import { MessageDisplay } from './components/MessageDisplay';
import './App.css';

const App: React.FC = () => {
  const [rooms, setRooms] = useState<Room[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [messages, setMessages] = useState<MessageType[]>([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState<BookingFilter>({});

  // Load initial data
  useEffect(() => {
    loadRooms();
    loadBookings();
  }, []);

  // Reload bookings when filter changes
  useEffect(() => {
    loadBookings();
  }, [filter]);

  const loadRooms = async () => {
    try {
      const roomsData = await roomService.getAllRooms();
      setRooms(roomsData);
    } catch (error) {
      showMessage('Failed to load rooms', 'error');
    }
  };

  const loadBookings = async () => {
    try {
      const bookingsData = await bookingService.getAllBookings(filter);
      setBookings(bookingsData);
    } catch (error) {
      showMessage('Failed to load bookings', 'error');
    }
  };

  const handleBookingSubmit = async (bookingRequest: BookingRequest) => {
    setLoading(true);
    try {
      await bookingService.createBooking(bookingRequest);
      showMessage('Booking created successfully!', 'success');
      loadBookings(); // Refresh bookings list
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to create booking';
      showMessage(errorMessage, 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBooking = async (id: string) => {
    try {
      await bookingService.deleteBooking(id);
      showMessage('Booking cancelled successfully!', 'success');
      loadBookings(); // Refresh bookings list
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to cancel booking';
      showMessage(errorMessage, 'error');
    }
  };

  const showMessage = (text: string, type: MessageType['type']) => {
    const message: MessageType = {
      id: Date.now().toString(),
      text,
      type
    };
    setMessages(prev => [...prev, message]);

    // Auto remove message after 5 seconds
    setTimeout(() => {
      setMessages(prev => prev.filter(m => m.id !== message.id));
    }, 5000);
  };

  const dismissMessage = (id: string) => {
    setMessages(prev => prev.filter(m => m.id !== id));
  };

  const handleFilterChange = (newFilter: Partial<BookingFilter>) => {
    setFilter(prev => ({ ...prev, ...newFilter }));
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>Meeting Room Booking System</h1>
      </header>

      <main className="app-main">
        <div className="main-content">
          <div className="booking-section">
            <BookingForm 
              rooms={rooms} 
              onSubmit={handleBookingSubmit}
              loading={loading}
            />
          </div>

          <div className="rooms-section">
            <h2>Available Meeting Rooms</h2>
            <div className="rooms-grid">
              {rooms.map(room => (
                <RoomCard key={room.id} room={room} />
              ))}
            </div>
          </div>
        </div>

        <div className="bookings-section">
          <div className="filter-controls">
            <div className="filter-group">
              <label htmlFor="filterRoom">Filter by Room:</label>
              <select 
                id="filterRoom"
                value={filter.roomId || ''}
                onChange={(e) => handleFilterChange({ roomId: e.target.value ? parseInt(e.target.value) : undefined })}
              >
                <option value="">All Rooms</option>
                {rooms.map(room => (
                  <option key={room.id} value={room.id}>{room.name}</option>
                ))}
              </select>
            </div>
            <div className="filter-group">
              <label htmlFor="filterDate">Filter by Date:</label>
              <input 
                type="date" 
                id="filterDate"
                value={filter.date || ''}
                onChange={(e) => handleFilterChange({ date: e.target.value || undefined })}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>
          </div>
          
          <BookingList 
            bookings={bookings} 
            rooms={rooms}
            onDeleteBooking={handleDeleteBooking}
          />
        </div>
      </main>

      <MessageDisplay 
        messages={messages}
        onDismiss={dismissMessage}
      />
    </div>
  );
};

export default App;
