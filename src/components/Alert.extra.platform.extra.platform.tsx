import React from 'react';
import classNames from 'classnames';

interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  onClose?: () => void;
}

const Alert: React.FC<AlertProps> = ({ type, message, onClose }) => {
  return (
    <div
      role="alert"
      className={classNames(
        'px-4 py-3 rounded relative',
        {
          'bg-green-100 text-green-700': type === 'success',
          'bg-red-100 text-red-700': type === 'error',
          'bg-yellow-100 text-yellow-700': type === 'warning',
          'bg-blue-100 text-blue-700': type === 'info'
        }
      )}
    >
      <span className="block sm:inline">{message}</span>
      {onClose && (
        <button
          onClick={onClose}
          className="absolute top-0 bottom-0 right-0 px-4 py-3"
          aria-label="Close"
        >
          <span aria-hidden="true">&times;</span>
        </button>
      )}
    </div>
  );
};

export default Alert;