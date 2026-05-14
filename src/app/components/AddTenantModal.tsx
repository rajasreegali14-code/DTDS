import * as React from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Tenant } from '../types/tenant';

interface AddTenantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (tenant: Omit<Tenant, 'id' | 'created' | 'modified'>) => void;
  editTenant?: Tenant | null;
}

export function AddTenantModal({ isOpen, onClose, onSubmit, editTenant }: AddTenantModalProps) {
  const [formData, setFormData] = React.useState({
    name: '',
    description: '',
    status: 'Active' as 'Active' | 'Inactive',
    connectionString: '',
    createdBy: {
      name: '',
      role: '',
    },
    modifiedBy: '',
  });

  React.useEffect(() => {
    if (editTenant) {
      setFormData({
        name: editTenant.name,
        description: editTenant.description,
        status: editTenant.status,
        connectionString: editTenant.connectionString,
        createdBy: editTenant.createdBy,
        modifiedBy: editTenant.modifiedBy,
      });
    } else {
      setFormData({
        name: '',
        description: '',
        status: 'Active',
        connectionString: '',
        createdBy: {
          name: '',
          role: '',
        },
        modifiedBy: '',
      });
    }
  }, [editTenant, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/50"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
            <h2 className="text-xl font-semibold text-gray-900">
              {editTenant ? 'Edit Tenant' : 'Add New Tenant'}
            </h2>
            <button
              onClick={onClose}
              className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="overflow-y-auto max-h-[calc(90vh-140px)]">
            <div className="px-6 py-6 space-y-6">
              {/* Tenant Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tenant Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                  placeholder="Enter tenant name"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none resize-none"
                  placeholder="Enter tenant description"
                />
              </div>

              {/* Status */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Status <span className="text-red-500">*</span>
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData({ ...formData, status: e.target.value as 'Active' | 'Inactive' })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                >
                  <option value="Active">Active</option>
                  <option value="Inactive">Inactive</option>
                </select>
              </div>

              {/* Connection String */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Connection String <span className="text-red-500">*</span>
                </label>
                <textarea
                  required
                  value={formData.connectionString}
                  onChange={(e) => setFormData({ ...formData, connectionString: e.target.value })}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none resize-none font-mono text-sm"
                  placeholder="Server=..., Database=..., Username=..., Trusted=..."
                />
              </div>

              {/* Created By Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Created By (Name) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.createdBy.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      createdBy: { ...formData.createdBy, name: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                  placeholder="Enter creator name"
                />
              </div>

              {/* Created By Role */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Created By (Role) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.createdBy.role}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      createdBy: { ...formData.createdBy, role: e.target.value },
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                  placeholder="Enter creator role"
                />
              </div>

              {/* Modified By */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Modified By (Email) <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.modifiedBy}
                  onChange={(e) => setFormData({ ...formData, modifiedBy: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
                  placeholder="Enter modifier email"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 px-6 py-4 bg-gray-50">
              <div className="flex items-center justify-end gap-3">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onClose}
                  className="px-4 py-2 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 rounded-lg font-medium transition-colors"
                >
                  Cancel
                </motion.button>
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-4 py-2 bg-[#3da9e6] hover:bg-[#2d95cf] text-white rounded-lg font-medium transition-colors"
                >
                  {editTenant ? 'Update Tenant' : 'Add Tenant'}
                </motion.button>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
