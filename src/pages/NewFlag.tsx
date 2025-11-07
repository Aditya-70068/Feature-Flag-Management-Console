import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FeatureFlag } from '../../types';
import { flagService } from '../services/flagService';
import FlagForm from '../components/FlagForm';

const NewFlag: React.FC = () => {
  const navigate = useNavigate();

  const handleSave = async (data: Partial<FeatureFlag>) => {
    try {
      await flagService.createFlag(data as any);
      navigate('/');
    } catch (err: any) {
      throw new Error(err.response?.data?.error || 'Failed to create flag');
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-text-main">Create New Flag</h1>
      <FlagForm onSave={handleSave} />
    </div>
  );
};

export default NewFlag;

