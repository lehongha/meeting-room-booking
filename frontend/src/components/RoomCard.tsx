import React from 'react';
import { Room } from '../types';
import './RoomCard.css';

interface RoomCardProps {
  room: Room;
  onSelect?: (room: Room) => void;
  isSelected?: boolean;
}

export const RoomCard: React.FC<RoomCardProps> = ({ room, onSelect, isSelected }) => {
  const handleClick = () => {
    if (onSelect) {
      onSelect(room);
    }
  };

  return (
    <div 
      className={`room-card ${isSelected ? 'selected' : ''} ${onSelect ? 'clickable' : ''}`}
      onClick={handleClick}
    >
      <div className="room-name">{room.name}</div>
      <div className="room-details">
        <span className="room-capacity">Capacity: {room.capacity} people</span>
        <br />
        <span className="room-floor">Floor {room.floor}</span>
      </div>
    </div>
  );
};
