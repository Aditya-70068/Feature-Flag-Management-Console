
export interface TargetingRule {
  environment?: 'dev' | 'stage' | 'prod' | 'all';
  userSegments?: string[];
  userRoles?: string[];
  userRegions?: string[];
  userPlans?: string[];
  rolloutPercentage?: number;
}

export interface MultivariateVariant {
  key: string;
  value: any;
  weight: number;
}

export interface FeatureFlag {
  _id?: string;
  key: string;
  name: string;
  description?: string;
  type: 'boolean' | 'multivariate';
  enabled: boolean;
  status: 'draft' | 'active' | 'archived';
  targetingRules?: TargetingRule;
  multivariateVariants?: MultivariateVariant[];
  defaultVariant?: any;
  owner?: string;
  tags?: string[];
  metadata?: Record<string, string>;
  createdAt?: string;
  updatedAt?: string;
  archivedAt?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'editor' | 'viewer';
}

export interface AuditLog {
  _id: string;
  flagKey: string;
  action: 'create' | 'update' | 'delete' | 'activate' | 'archive' | 'enable' | 'disable';
  userId: string;
  userName?: string;
  changes?: Record<string, any>;
  oldValue?: any;
  newValue?: any;
  diff?: string;
  timestamp: string;
}

export interface EvaluationContext {
  userId?: string;
  environment?: 'dev' | 'stage' | 'prod';
  userRole?: string;
  userRegion?: string;
  userPlan?: string;
  userSegments?: string[];
}

export interface EvaluationResult {
  enabled: boolean;
  value: any;
  reason: string;
  variant?: any;
}

export type NewFlagData = Omit<FeatureFlag, '_id' | 'createdAt' | 'updatedAt' | 'archivedAt'>;
export type UpdateFlagData = Partial<FeatureFlag>;
