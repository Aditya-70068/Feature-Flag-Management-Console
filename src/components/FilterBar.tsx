import React from 'react';

interface FilterBarProps {
  value: string;
  onChange: (value: string) => void;
}

const FilterBar: React.FC<FilterBarProps> = ({ value, onChange }) => {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="bg-background border border-gray-600 rounded-md px-4 py-2 text-text-main focus:outline-none focus:ring-2 focus:ring-primary"
    >
      <option value="all">All Status</option>
      <option value="active">Active</option>
      <option value="draft">Draft</option>
      <option value="archived">Archived</option>
    </select>
  );
};

export default FilterBar;

