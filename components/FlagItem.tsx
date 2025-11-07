
import React from 'react';
import { FeatureFlag } from '../types';
import ToggleSwitch from './ToggleSwitch';

interface FlagItemProps {
  flag: FeatureFlag;
  onToggle: (id: string, currentEnabledStatus: boolean) => void;
}

const FlagItem: React.FC<FlagItemProps> = ({ flag, onToggle }) => {
  const handleToggle = () => {
    onToggle(flag._id, flag.enabled);
  };
  
  const timeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    return "just now";
  }

  return (
    <div className="bg-background p-4 rounded-lg border border-gray-700 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all hover:border-primary">
      <div className="flex-1">
        <div className="flex items-center gap-3">
          <span
            className={`px-3 py-1 text-xs font-semibold rounded-full ${
              flag.enabled ? 'bg-green-500/20 text-green-400' : 'bg-gray-600/30 text-gray-400'
            }`}
          >
            {flag.enabled ? 'Enabled' : 'Disabled'}
          </span>
          <h3 className="text-lg font-semibold text-text-main">{flag.name}</h3>
        </div>
        <p className="text-sm text-text-secondary mt-2">{flag.description}</p>
        <p className="text-xs text-gray-500 mt-3">Created: {timeAgo(flag.createdAt)}</p>
      </div>
      <div className="flex-shrink-0">
        <ToggleSwitch enabled={flag.enabled} onChange={handleToggle} />
      </div>
    </div>
  );
};

export default FlagItem;
