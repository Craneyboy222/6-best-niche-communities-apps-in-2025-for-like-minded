import React from 'react';

interface SortProps {
  options: string[];
  onSortChange: (selected: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSortChange }) => {
  return (
    <div className="flex space-x-2">
      {options.map(option => (
        <button
          key={option}
          onClick={() => onSortChange(option)}
          className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md"
          aria-label={`Sort by ${option}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Sort;