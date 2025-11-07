import React, { useState, useEffect } from 'react';
import { FeatureFlag, EvaluationContext, EvaluationResult } from '../../types';
import { flagService } from '../services/flagService';
import Spinner from '../components/Spinner';

const Simulate: React.FC = () => {
  const [flags, setFlags] = useState<FeatureFlag[]>([]);
  const [selectedFlags, setSelectedFlags] = useState<string[]>([]);
  const [results, setResults] = useState<Record<string, EvaluationResult>>({});
  const [loading, setLoading] = useState(false);
  const [context, setContext] = useState<EvaluationContext>({
    userId: 'user-123',
    environment: 'prod',
    userRole: 'user',
    userRegion: 'us-east',
    userPlan: 'premium',
  });

  useEffect(() => {
    fetchFlags();
  }, []);

  const fetchFlags = async () => {
    try {
      const fetchedFlags = await flagService.getFlags({ status: 'active' });
      setFlags(fetchedFlags);
    } catch (err) {
      console.error('Failed to fetch flags:', err);
    }
  };

  const handleEvaluate = async () => {
    if (selectedFlags.length === 0) return;

    setLoading(true);
    try {
      const evaluationResults = await flagService.evaluateFlags(selectedFlags, context);
      setResults(evaluationResults);
    } catch (err: any) {
      console.error('Evaluation failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-text-main">Simulate Evaluation</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-semibold text-text-main">Context</h2>
          
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">User ID</label>
            <input
              type="text"
              value={context.userId || ''}
              onChange={(e) => setContext({ ...context, userId: e.target.value })}
              className="w-full bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">Environment</label>
            <select
              value={context.environment || 'prod'}
              onChange={(e) => setContext({ ...context, environment: e.target.value as any })}
              className="w-full bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main"
            >
              <option value="dev">Dev</option>
              <option value="stage">Stage</option>
              <option value="prod">Prod</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">User Role</label>
            <input
              type="text"
              value={context.userRole || ''}
              onChange={(e) => setContext({ ...context, userRole: e.target.value })}
              className="w-full bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">User Region</label>
            <input
              type="text"
              value={context.userRegion || ''}
              onChange={(e) => setContext({ ...context, userRegion: e.target.value })}
              className="w-full bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1">User Plan</label>
            <input
              type="text"
              value={context.userPlan || ''}
              onChange={(e) => setContext({ ...context, userPlan: e.target.value })}
              className="w-full bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main"
            />
          </div>
        </div>

        <div className="bg-card rounded-lg p-6 space-y-4">
          <h2 className="text-xl font-semibold text-text-main">Select Flags</h2>
          
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {flags.map(flag => (
              <label key={flag.key} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedFlags.includes(flag.key)}
                  onChange={(e) => {
                    if (e.target.checked) {
                      setSelectedFlags([...selectedFlags, flag.key]);
                    } else {
                      setSelectedFlags(selectedFlags.filter(k => k !== flag.key));
                    }
                  }}
                  className="rounded"
                />
                <span className="text-text-main">{flag.name} ({flag.key})</span>
              </label>
            ))}
          </div>

          <button
            onClick={handleEvaluate}
            disabled={loading || selectedFlags.length === 0}
            className="w-full bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-md disabled:opacity-50"
          >
            {loading ? 'Evaluating...' : 'Evaluate Flags'}
          </button>
        </div>
      </div>

      {Object.keys(results).length > 0 && (
        <div className="bg-card rounded-lg p-6">
          <h2 className="text-xl font-semibold text-text-main mb-4">Results</h2>
          <div className="space-y-3">
            {Object.entries(results).map(([key, result]) => (
              <div key={key} className="bg-background rounded p-4">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-medium text-text-main">{key}</span>
                  <span className={`px-2 py-1 rounded text-sm ${
                    result.enabled 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-red-500/20 text-red-400'
                  }`}>
                    {result.enabled ? 'Enabled' : 'Disabled'}
                  </span>
                </div>
                <div className="text-sm text-text-secondary space-y-1">
                  <div>Value: <code className="bg-secondary px-2 py-1 rounded">{JSON.stringify(result.value)}</code></div>
                  <div>Reason: {result.reason}</div>
                  {result.variant && <div>Variant: {JSON.stringify(result.variant)}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Simulate;

