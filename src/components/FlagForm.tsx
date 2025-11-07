import React, { useState, useEffect } from 'react';
import { FeatureFlag, TargetingRule } from '../../types';

interface FlagFormProps {
  flag?: FeatureFlag;
  onSave: (data: Partial<FeatureFlag>) => Promise<void>;
}

const FlagForm: React.FC<FlagFormProps> = ({ flag, onSave }) => {
  const [formData, setFormData] = useState<Partial<FeatureFlag>>({
    key: '',
    name: '',
    description: '',
    type: 'boolean',
    enabled: false,
    status: 'draft',
    targetingRules: {
      environment: 'all',
      rolloutPercentage: 100,
    },
    tags: [],
  });
  const [tagInput, setTagInput] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (flag) {
      setFormData({
        key: flag.key,
        name: flag.name,
        description: flag.description || '',
        type: flag.type || 'boolean',
        enabled: flag.enabled,
        status: flag.status,
        targetingRules: flag.targetingRules || {
          environment: 'all',
          rolloutPercentage: 100,
        },
        owner: flag.owner || '',
        tags: flag.tags || [],
        multivariateVariants: flag.multivariateVariants || [],
        defaultVariant: flag.defaultVariant,
      });
    }
  }, [flag]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSaving(true);

    try {
      await onSave(formData);
    } catch (err: any) {
      setError(err.message || 'Failed to save flag');
    } finally {
      setSaving(false);
    }
  };

  const addTag = () => {
    if (tagInput.trim() && !formData.tags?.includes(tagInput.trim())) {
      setFormData({
        ...formData,
        tags: [...(formData.tags || []), tagInput.trim()],
      });
      setTagInput('');
    }
  };

  const removeTag = (tag: string) => {
    setFormData({
      ...formData,
      tags: formData.tags?.filter(t => t !== tag) || [],
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-card rounded-lg p-6 space-y-6">
      {error && (
        <div className="bg-red-500/20 border border-red-500 text-red-200 p-3 rounded">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1">
            Flag Key {!flag && '*'}
          </label>
          <input
            type="text"
            value={formData.key || ''}
            onChange={(e) => setFormData({ ...formData, key: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
            disabled={!!flag}
            className="w-full bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main disabled:opacity-50"
            required
            pattern="[a-z0-9_-]+"
          />
          <p className="text-xs text-text-secondary mt-1">Lowercase letters, numbers, hyphens, and underscores only</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1">
            Name *
          </label>
          <input
            type="text"
            value={formData.name || ''}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-secondary mb-1">
          Description
        </label>
        <textarea
          value={formData.description || ''}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main"
          rows={3}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1">
            Type
          </label>
          <select
            value={formData.type || 'boolean'}
            onChange={(e) => setFormData({ ...formData, type: e.target.value as 'boolean' | 'multivariate' })}
            className="w-full bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main"
          >
            <option value="boolean">Boolean</option>
            <option value="multivariate">Multivariate</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-text-secondary mb-1">
            Owner
          </label>
          <input
            type="text"
            value={formData.owner || ''}
            onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
            className="w-full bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-secondary mb-1">
          Targeting Rules
        </label>
        <div className="bg-background rounded-md p-4 space-y-4">
          <div>
            <label className="block text-xs text-text-secondary mb-1">Environment</label>
            <select
              value={formData.targetingRules?.environment || 'all'}
              onChange={(e) => setFormData({
                ...formData,
                targetingRules: {
                  ...formData.targetingRules,
                  environment: e.target.value as any,
                },
              })}
              className="w-full bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main"
            >
              <option value="all">All</option>
              <option value="dev">Dev</option>
              <option value="stage">Stage</option>
              <option value="prod">Prod</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-text-secondary mb-1">
              Rollout Percentage: {formData.targetingRules?.rolloutPercentage || 100}%
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={formData.targetingRules?.rolloutPercentage || 100}
              onChange={(e) => setFormData({
                ...formData,
                targetingRules: {
                  ...formData.targetingRules,
                  rolloutPercentage: parseInt(e.target.value),
                },
              })}
              className="w-full"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-text-secondary mb-1">
          Tags
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
            placeholder="Add tag..."
            className="flex-1 bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main"
          />
          <button
            type="button"
            onClick={addTag}
            className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-md"
          >
            Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {formData.tags?.map(tag => (
            <span
              key={tag}
              className="bg-primary/20 text-primary px-2 py-1 rounded text-sm flex items-center gap-1"
            >
              {tag}
              <button
                type="button"
                onClick={() => removeTag(tag)}
                className="hover:text-red-400"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <button
          type="submit"
          disabled={saving}
          className="bg-primary hover:bg-primary-hover text-white px-6 py-2 rounded-md disabled:opacity-50"
        >
          {saving ? 'Saving...' : 'Save Flag'}
        </button>
      </div>
    </form>
  );
};

export default FlagForm;

