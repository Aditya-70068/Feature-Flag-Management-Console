import React from 'react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Search flags..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="flex-1 bg-background border border-gray-600 rounded-md px-4 py-2 text-text-main focus:outline-none focus:ring-2 focus:ring-primary"
    />
  );
};

export default SearchBar;

