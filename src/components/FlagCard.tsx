import React from 'react';
import { FeatureFlag } from '../../types';
import ToggleSwitch from './ToggleSwitch';

interface FlagCardProps {
  flag: FeatureFlag;
  onToggle: (key: string) => void;
  onClick: () => void;
}

const FlagCard: React.FC<FlagCardProps> = ({ flag, onToggle, onClick }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500/20 text-green-400';
      case 'draft':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'archived':
        return 'bg-gray-500/20 text-gray-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div
      className="bg-card rounded-lg p-4 hover:shadow-lg transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-text-main">{flag.name}</h3>
          <p className="text-sm text-text-secondary mt-1">{flag.key}</p>
        </div>
        <span className={`px-2 py-1 rounded text-xs capitalize ${getStatusColor(flag.status)}`}>
          {flag.status}
        </span>
      </div>

      {flag.description && (
        <p className="text-sm text-text-secondary mb-3 line-clamp-2">{flag.description}</p>
      )}

      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="text-sm text-text-secondary">Enabled:</span>
          <ToggleSwitch
            checked={flag.enabled}
            onChange={() => onToggle(flag.key)}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
        {flag.tags && flag.tags.length > 0 && (
          <div className="flex gap-1 flex-wrap">
            {flag.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FlagCard;

