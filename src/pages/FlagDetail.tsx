import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FeatureFlag, TargetingRule } from '../../types';
import { flagService } from '../services/flagService';
import { useAuthStore } from '../store/authStore';
import FlagForm from '../components/FlagForm';
import Spinner from '../components/Spinner';

const FlagDetail: React.FC = () => {
  const { key } = useParams<{ key: string }>();
  const navigate = useNavigate();
  const [flag, setFlag] = useState<FeatureFlag | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const hasRole = useAuthStore((state) => state.hasRole);

  useEffect(() => {
    if (!key) return;

    const fetchFlag = async () => {
      try {
        setLoading(true);
        const fetchedFlag = await flagService.getFlag(key);
        setFlag(fetchedFlag);
      } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to fetch flag');
      } finally {
        setLoading(false);
      }
    };

    fetchFlag();
  }, [key]);

  const handleSave = async (data: Partial<FeatureFlag>) => {
    if (!key) return;

    try {
      const updated = await flagService.updateFlag(key, data);
      setFlag(updated);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to update flag');
    }
  };

  const handleActivate = async () => {
    if (!key) return;

    if (!window.confirm('Are you sure you want to activate this flag?')) {
      return;
    }

    try {
      await flagService.activateFlag(key);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to activate flag');
    }
  };

  const handleArchive = async () => {
    if (!key) return;

    if (!window.confirm('Are you sure you want to archive this flag? This action cannot be undone.')) {
      return;
    }

    try {
      await flagService.archiveFlag(key);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to archive flag');
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner />
      </div>
    );
  }

  if (!flag) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary">Flag not found</p>
        <button
          onClick={() => navigate('/')}
          className="mt-4 text-primary hover:underline"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  const canEdit = hasRole('admin') || hasRole('editor');

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-text-main">{flag.name}</h1>
        <div className="flex gap-2">
          {flag.status === 'draft' && canEdit && (
            <button
              onClick={handleActivate}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md"
            >
              Activate
            </button>
          )}
          {flag.status !== 'archived' && canEdit && (
            <button
              onClick={handleArchive}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md"
            >
              Archive
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-200 p-3 rounded">
          {error}
        </div>
      )}

      {canEdit ? (
        <FlagForm flag={flag} onSave={handleSave} />
      ) : (
        <div className="bg-card rounded-lg p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-text-secondary">Key</label>
            <p className="text-text-main">{flag.key}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-text-secondary">Status</label>
            <p className="text-text-main capitalize">{flag.status}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-text-secondary">Enabled</label>
            <p className="text-text-main">{flag.enabled ? 'Yes' : 'No'}</p>
          </div>
          {flag.description && (
            <div>
              <label className="text-sm font-medium text-text-secondary">Description</label>
              <p className="text-text-main">{flag.description}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FlagDetail;

