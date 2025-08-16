import React from 'react';

interface FilterProps {
  options: string[];
  onFilterChange: (selected: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilterChange }) => {
  return (
    <div className="flex space-x-2">
      {options.map(option => (
        <button
          key={option}
          onClick={() => onFilterChange(option)}
          className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-md"
          aria-label={`Filter by ${option}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default Filter;