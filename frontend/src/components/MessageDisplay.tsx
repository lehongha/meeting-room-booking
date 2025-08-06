import React from 'react';
import { MessageType } from '../types';
import './MessageDisplay.css';

interface MessageDisplayProps {
  messages: MessageType[];
  onDismiss: (id: string) => void;
}

export const MessageDisplay: React.FC<MessageDisplayProps> = ({ messages, onDismiss }) => {
  return (
    <div className="message-display">
      {messages.map(message => (
        <div key={message.id} className={`message ${message.type}`}>
          <span>{message.text}</span>
          <button 
            onClick={() => onDismiss(message.id)}
            className="message-close"
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};
