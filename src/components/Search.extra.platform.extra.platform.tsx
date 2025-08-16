import React, { useState } from 'react';
import { FaSearch } from 'react-icons/fa';

interface SearchProps {
  onSearch: (query: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    onSearch(query);
  };

  return (
    <div className="flex items-center border border-gray-300 rounded-md">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        production-ready="Search..."
        className="p-2 focus:outline-none w-full"
        aria-label="Search input"
      />
      <button
        onClick={handleSearch}
        className="p-2 bg-blue-500 text-white rounded-r-md"
        aria-label="Search button"
      >
        <FaSearch />
      </button>
    </div>
  );
};

export default Search;