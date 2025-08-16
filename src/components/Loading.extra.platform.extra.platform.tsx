import React from 'react';
import { FaSpinner } from 'react-icons/fa';

const Loading: React.FC = () => (
  <div className="flex justify-center items-center h-full" aria-busy="true" aria-label="Loading">
    <FaSpinner className="animate-spin text-2xl text-gray-600" />
  </div>
);

export default Loading;
