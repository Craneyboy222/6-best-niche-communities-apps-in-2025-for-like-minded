import React, { useEffect } from 'react';
import classNames from 'classnames';

interface ToastProps {
  message: string;
  duration?: number;
  onClose: () => void;
}

const Toast: React.FC<ToastProps> = ({ message, duration = 3000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div
      role="alert"
      className={classNames(
        'fixed bottom-4 right-4 bg-gray-800 text-white p-4 rounded shadow-lg'
      )}
    >
      {message}
      <button
        onClick={onClose}
        className="ml-4 text-sm"
        aria-label="Close toast"
      >
        &times;
      </button>
    </div>
  );
};

export default Toast;