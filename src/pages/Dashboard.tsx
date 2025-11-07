import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FeatureFlag } from '../../types';
import { flagService } from '../services/flagService';
import { sseService } from '../services/sseService';
import FlagCard from '../components/FlagCard';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import Spinner from '../components/Spinner';

const Dashboard: React.FC = () => {
  const [flags, setFlags] = useState<FeatureFlag[]>([]);
  const [filteredFlags, setFilteredFlags] = useState<FeatureFlag[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const navigate = useNavigate();

  const fetchFlags = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const fetchedFlags = await flagService.getFlags({ status: statusFilter === 'all' ? undefined : statusFilter });
      setFlags(fetchedFlags);
      setFilteredFlags(fetchedFlags);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to fetch flags');
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => {
    fetchFlags();

    // Setup SSE for real-time updates
    sseService.connect();
    const unsubscribe = sseService.onFlagUpdate((updatedFlag) => {
      setFlags((prev) => {
        const index = prev.findIndex(f => f.key === updatedFlag.key);
        if (index >= 0) {
          const newFlags = [...prev];
          newFlags[index] = updatedFlag;
          return newFlags;
        }
        return prev;
      });
    });

    return () => {
      unsubscribe();
      sseService.disconnect();
    };
  }, [fetchFlags]);

  useEffect(() => {
    // Filter flags based on search
    if (!search.trim()) {
      setFilteredFlags(flags);
      return;
    }

    const filtered = flags.filter(flag =>
      flag.name.toLowerCase().includes(search.toLowerCase()) ||
      flag.key.toLowerCase().includes(search.toLowerCase()) ||
      flag.description?.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredFlags(filtered);
  }, [search, flags]);

  const handleToggle = async (key: string) => {
    try {
      await flagService.toggleFlag(key);
      await fetchFlags();
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to toggle flag');
    }
  };

  if (loading && flags.length === 0) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-text-main">Feature Flags</h1>
        <button
          onClick={() => navigate('/flags/new')}
          className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-md"
        >
          + New Flag
        </button>
      </div>

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-200 p-3 rounded">
          {error}
        </div>
      )}

      <div className="flex gap-4">
        <SearchBar value={search} onChange={setSearch} />
        <FilterBar value={statusFilter} onChange={setStatusFilter} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredFlags.map(flag => (
          <FlagCard
            key={flag.key}
            flag={flag}
            onToggle={handleToggle}
            onClick={() => navigate(`/flags/${flag.key}`)}
          />
        ))}
      </div>

      {filteredFlags.length === 0 && !loading && (
        <div className="text-center py-12 text-text-secondary">
          {search ? 'No flags match your search' : 'No flags found'}
        </div>
      )}
    </div>
  );
};

export default Dashboard;

