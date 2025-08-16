import React from 'react';

interface NotificationProps {
  message: string;
  type: 'info' | 'error' | 'success' | 'warning';
}

const Notification: React.FC<NotificationProps> = ({ message, type }) => {
  const bgColor = {
    info: 'bg-blue-100',
    error: 'bg-red-100',
    success: 'bg-green-100',
    warning: 'bg-yellow-100'
  }[type];

  return (
    <div
      className={`${bgColor} p-4 rounded-lg shadow-md`}
      role="alert"
    >
      {message}
    </div>
  );
};

export default Notification;