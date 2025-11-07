import api from '../config/api';
import { AuditLog } from '../../types';

export const auditService = {
  async getAuditLogs(filters?: {
    flagKey?: string;
    userId?: string;
    action?: string;
    startDate?: string;
    endDate?: string;
    limit?: number;
    skip?: number;
  }): Promise<{ audits: AuditLog[]; total: number }> {
    const params = new URLSearchParams();
    if (filters?.flagKey) params.append('flagKey', filters.flagKey);
    if (filters?.userId) params.append('userId', filters.userId);
    if (filters?.action) params.append('action', filters.action);
    if (filters?.startDate) params.append('startDate', filters.startDate);
    if (filters?.endDate) params.append('endDate', filters.endDate);
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.skip) params.append('skip', filters.skip.toString());

    const response = await api.get(`/audit?${params.toString()}`);
    return response.data;
  },
};

