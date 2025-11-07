import api from '../config/api';
import { FeatureFlag, NewFlagData, UpdateFlagData, EvaluationContext, EvaluationResult } from '../../types';

export const flagService = {
  async getFlags(filters?: { status?: string; search?: string; tag?: string }): Promise<FeatureFlag[]> {
    const params = new URLSearchParams();
    if (filters?.status) params.append('status', filters.status);
    if (filters?.search) params.append('search', filters.search);
    if (filters?.tag) params.append('tag', filters.tag);
    
    const response = await api.get(`/flags?${params.toString()}`);
    return response.data;
  },

  async getFlag(key: string): Promise<FeatureFlag> {
    const response = await api.get(`/flags/${key}`);
    return response.data;
  },

  async createFlag(data: NewFlagData): Promise<FeatureFlag> {
    const response = await api.post('/flags', data);
    return response.data;
  },

  async updateFlag(key: string, data: UpdateFlagData): Promise<FeatureFlag> {
    const response = await api.put(`/flags/${key}`, data);
    return response.data;
  },

  async activateFlag(key: string): Promise<FeatureFlag> {
    const response = await api.post(`/flags/${key}/activate`);
    return response.data;
  },

  async archiveFlag(key: string): Promise<FeatureFlag> {
    const response = await api.post(`/flags/${key}/archive`);
    return response.data;
  },

  async toggleFlag(key: string): Promise<FeatureFlag> {
    const response = await api.post(`/flags/${key}/toggle`);
    return response.data;
  },

  async evaluateFlag(flagKey: string, context: EvaluationContext): Promise<EvaluationResult> {
    const response = await api.post('/evaluate', { flagKey, context });
    return response.data;
  },

  async evaluateFlags(flagKeys: string[], context: EvaluationContext): Promise<Record<string, EvaluationResult>> {
    const response = await api.post('/evaluate/batch', { flagKeys, context });
    return response.data;
  },
};

