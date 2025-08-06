import React, { useState } from 'react';
import { Room, BookingRequest } from '../types';
import './BookingForm.css';

interface BookingFormProps {
  rooms: Room[];
  onSubmit: (booking: BookingRequest) => void;
  loading?: boolean;
}

export const BookingForm: React.FC<BookingFormProps> = ({ rooms, onSubmit, loading = false }) => {
  const [formData, setFormData] = useState<BookingRequest>({
    roomId: 0,
    date: '',
    startTime: '',
    endTime: '',
    userName: '',
    userEmail: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'roomId' ? parseInt(value) || 0 : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.roomId && formData.date && formData.startTime && formData.endTime && formData.userName && formData.userEmail) {
      onSubmit(formData);
      // Reset form
      setFormData({
        roomId: 0,
        date: '',
        startTime: '',
        endTime: '',
        userName: '',
        userEmail: ''
      });
    }
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="booking-form-container">
      <h2>Book a Meeting Room</h2>
      <form onSubmit={handleSubmit} className="booking-form">
        <div className="form-group">
          <label htmlFor="roomId">Select Room:</label>
          <select
            id="roomId"
            name="roomId"
            value={formData.roomId}
            onChange={handleInputChange}
            required
          >
            <option value="">Choose a room...</option>
            {rooms.map(room => (
              <option key={room.id} value={room.id}>
                {room.name} (Capacity: {room.capacity}, Floor {room.floor})
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="date">Date:</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleInputChange}
            min={today}
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="startTime">Start Time:</label>
            <input
              type="time"
              id="startTime"
              name="startTime"
              value={formData.startTime}
              onChange={handleInputChange}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="endTime">End Time:</label>
            <input
              type="time"
              id="endTime"
              name="endTime"
              value={formData.endTime}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="userName">Your Name:</label>
          <input
            type="text"
            id="userName"
            name="userName"
            value={formData.userName}
            onChange={handleInputChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="userEmail">Your Email:</label>
          <input
            type="email"
            id="userEmail"
            name="userEmail"
            value={formData.userEmail}
            onChange={handleInputChange}
            required
          />
        </div>

        <button type="submit" className="btn-submit" disabled={loading}>
          {loading ? 'Booking...' : 'Book Room'}
        </button>
      </form>
    </div>
  );
};
