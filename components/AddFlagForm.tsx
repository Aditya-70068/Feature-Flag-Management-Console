
import React, { useState } from 'react';
import PlusIcon from './icons/PlusIcon';

interface AddFlagFormProps {
  onAddFlag: (name: string, description: string) => Promise<void>;
}

const AddFlagForm: React.FC<AddFlagFormProps> = ({ onAddFlag }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      alert('Flag name is required.');
      return;
    }
    setIsSubmitting(true);
    await onAddFlag(name, description);
    setName('');
    setDescription('');
    setIsSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="flag-name" className="block text-sm font-medium text-text-secondary mb-1">
          Flag Name
        </label>
        <input
          id="flag-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., New-Checkout-Flow"
          className="w-full bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main focus:outline-none focus:ring-2 focus:ring-primary"
          required
        />
      </div>
      <div>
        <label htmlFor="flag-description" className="block text-sm font-medium text-text-secondary mb-1">
          Description (Optional)
        </label>
        <textarea
          id="flag-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="A short description of what this flag controls."
          rows={3}
          className="w-full bg-background border border-gray-600 rounded-md px-3 py-2 text-text-main focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isSubmitting || !name}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary hover:bg-primary-hover focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          <PlusIcon className="w-5 h-5 mr-2" />
          {isSubmitting ? 'Adding...' : 'Add Flag'}
        </button>
      </div>
    </form>
  );
};

export default AddFlagForm;
