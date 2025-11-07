
import React from 'react';
import { FeatureFlag } from '../types';
import FlagItem from './FlagItem';

interface FlagListProps {
  flags: FeatureFlag[];
  onToggleFlag: (id: string, currentEnabledStatus: boolean) => void;
}

const FlagList: React.FC<FlagListProps> = ({ flags, onToggleFlag }) => {
  if (flags.length === 0) {
    return <p className="text-text-secondary text-center py-8">No feature flags have been created yet.</p>;
  }

  return (
    <div className="space-y-4">
      {flags.map(flag => (
        <FlagItem key={flag._id} flag={flag} onToggle={onToggleFlag} />
      ))}
    </div>
  );
};

export default FlagList;
