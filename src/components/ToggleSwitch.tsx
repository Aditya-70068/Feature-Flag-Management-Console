import React from 'react';

interface ToggleSwitchProps {
  checked: boolean;
  onChange: () => void;
  onClick?: (e: React.MouseEvent) => void;
}

const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ checked, onChange, onClick }) => {
  return (
    <button
      type="button"
      className={`${
        checked ? 'bg-primary' : 'bg-gray-600'
      } relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-card focus:ring-primary`}
      onClick={(e) => {
        if (onClick) onClick(e);
        onChange();
      }}
    >
      <span
        className={`${
          checked ? 'translate-x-6' : 'translate-x-1'
        } inline-block w-4 h-4 transform bg-white rounded-full transition-transform`}
      />
    </button>
  );
};

export default ToggleSwitch;

