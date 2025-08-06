import React from 'react';
import { Booking, Room } from '../types';
import './BookingList.css';

interface BookingListProps {
  bookings: Booking[];
  rooms: Room[];
  onDeleteBooking?: (id: string) => void;
}

export const BookingList: React.FC<BookingListProps> = ({ bookings, rooms, onDeleteBooking }) => {
  const getRoomName = (roomId: number): string => {
    const room = rooms.find(r => r.id === roomId);
    return room ? room.name : `Room ${roomId}`;
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString + 'T00:00:00');
    const options: Intl.DateTimeFormatOptions = { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  const formatTime = (timeString: string): string => {
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  if (bookings.length === 0) {
    return (
      <div className="bookings-container">
        <h2>Upcoming Bookings</h2>
        <p className="no-bookings">No upcoming bookings found.</p>
      </div>
    );
  }

  return (
    <div className="bookings-container">
      <h2>Upcoming Bookings</h2>
      <div className="bookings-list">
        {bookings.map(booking => (
          <div key={booking.id} className="booking-item">
            <div className="booking-header">
              <div className="booking-room">{getRoomName(booking.roomId)}</div>
              <div className="booking-date">{formatDate(booking.date)}</div>
            </div>
            <div className="booking-details">
              <div className="booking-time">
                {formatTime(booking.startTime)} - {formatTime(booking.endTime)}
              </div>
              <div className="booking-user">
                {booking.userName} ({booking.userEmail})
              </div>
            </div>
            {onDeleteBooking && (
              <div className="booking-actions">
                <button 
                  onClick={() => onDeleteBooking(booking.id)}
                  className="btn-delete"
                >
                  Cancel Booking
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
