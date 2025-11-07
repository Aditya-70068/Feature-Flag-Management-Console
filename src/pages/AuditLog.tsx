import React, { useState, useEffect } from 'react';
import { AuditLog } from '../../types';
import { auditService } from '../services/auditService';
import Spinner from '../components/Spinner';

const AuditLogPage: React.FC = () => {
  const [audits, setAudits] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    flagKey: '',
    action: '',
    limit: 100,
  });

  useEffect(() => {
    fetchAudits();
  }, [filters]);

  const fetchAudits = async () => {
    try {
      setLoading(true);
      const { audits: fetchedAudits } = await auditService.getAuditLogs(filters);
      setAudits(fetchedAudits);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to fetch audit logs');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString();
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-text-main">Audit Log</h1>

      <div className="bg-card rounded-lg p-4 flex gap-4">
        <input
          type="text"
          placeholder="Filter by flag key"
          value={filters.flagKey}
          onChange={(e) => setFilters({ ...filters, flagKey: e.target.value })}
          className="bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main flex-1"
        />
        <select
          value={filters.action}
          onChange={(e) => setFilters({ ...filters, action: e.target.value })}
          className="bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main"
        >
          <option value="">All Actions</option>
          <option value="create">Create</option>
          <option value="update">Update</option>
          <option value="activate">Activate</option>
          <option value="archive">Archive</option>
          <option value="enable">Enable</option>
          <option value="disable">Disable</option>
        </select>
      </div>

      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-200 p-3 rounded">
          {error}
        </div>
      )}

      <div className="bg-card rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-secondary">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Timestamp</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Flag</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Action</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">User</th>
              <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">Changes</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {audits.map((audit) => (
              <tr key={audit._id} className="hover:bg-secondary/50">
                <td className="px-4 py-3 text-sm text-text-main">{formatDate(audit.timestamp)}</td>
                <td className="px-4 py-3 text-sm text-text-main">{audit.flagKey}</td>
                <td className="px-4 py-3 text-sm">
                  <span className="px-2 py-1 bg-primary/20 text-primary rounded capitalize">
                    {audit.action}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-text-main">{audit.userName || audit.userId}</td>
                <td className="px-4 py-3 text-sm text-text-secondary">
                  {audit.diff ? (
                    <details className="cursor-pointer">
                      <summary className="text-primary hover:underline">View Diff</summary>
                      <pre className="mt-2 text-xs bg-background p-2 rounded overflow-auto max-h-32">
                        {audit.diff}
                      </pre>
                    </details>
                  ) : (
                    '-'
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {audits.length === 0 && (
        <div className="text-center py-12 text-text-secondary">
          No audit logs found
        </div>
      )}
    </div>
  );
};

export default AuditLogPage;

