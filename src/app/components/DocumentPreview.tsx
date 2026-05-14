import { X, FileText, Shield, AlertTriangle, Copy, Hash, Eye, TrendingUp, Brain, FileSearch, ChevronDown, Clock, User, Upload, Check, XCircle, AlertCircle, Edit, Plus } from 'lucide-react';
import { Document } from '../types/document';
import { motion, AnimatePresence } from 'motion/react';
import * as React from 'react';

interface DocumentPreviewProps {
  document: Document | null;
  onClose: () => void;
  initialMode?: 'view' | 'edit';
  onSave?: (documentId: string, updates: { documentType: string; tags: Array<{ id: string; name: string }>; description: string }) => void;
}

export function DocumentPreview({ document, onClose, initialMode = 'view', onSave }: DocumentPreviewProps) {
  const [activeTab, setActiveTab] = React.useState<'overview' | 'evidence' | 'comparison' | 'audit-logs' | 'keywords'>('overview');
  const [mode, setMode] = React.useState<'view' | 'edit'>(initialMode);

  // Edit form states
  const [editDocType, setEditDocType] = React.useState('');
  const [editTags, setEditTags] = React.useState<Array<{ id: string; name: string }>>([]);
  const [editDescription, setEditDescription] = React.useState('');
  const [newTagInput, setNewTagInput] = React.useState('');
  const [showTagDropdown, setShowTagDropdown] = React.useState(false);

  // Initialize edit form when document changes or mode changes to edit
  React.useEffect(() => {
    if (document) {
      setEditDocType(document.documentType);
      setEditTags([...document.tags]);
      setEditDescription(document.description || '');
    }
  }, [document]);

  // Reset to view mode when initialMode changes
  React.useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  const handleSave = () => {
    // TODO: Implement save logic
    console.log('Saving:', { editDocType, editTags, editDescription });
    if (document && onSave) {
      onSave(document.id, { documentType: editDocType, tags: editTags, description: editDescription });
    }
    setMode('view');
  };

  const handleCancel = () => {
    // Reset form to original values
    if (document) {
      setEditDocType(document.documentType);
      setEditTags([...document.tags]);
      setEditDescription(document.description || '');
    }
    setMode('view');
  };

  const handleRemoveTag = (tagId: string) => {
    setEditTags(editTags.filter(tag => tag.id !== tagId));
  };

  const handleAddExistingTag = (tag: { id: string; name: string }) => {
    setEditTags([...editTags, tag]);
    setShowTagDropdown(false);
  };

  const handleAddNewTag = () => {
    if (newTagInput.trim()) {
      const newTag = {
        id: `tag-${Date.now()}`,
        name: newTagInput.trim(),
      };
      setEditTags([...editTags, newTag]);
      setNewTagInput('');
      setShowTagDropdown(false);
    }
  };

  // Sample existing tags for autocomplete
  const existingTags = [
    { id: 'tag-1', name: 'Financial' },
    { id: 'tag-2', name: 'Legal' },
    { id: 'tag-3', name: 'Contract' },
    { id: 'tag-4', name: 'Invoice' },
    { id: 'tag-5', name: 'Report' },
    { id: 'tag-6', name: 'Medical' },
    { id: 'tag-7', name: 'Confidential' },
  ];

  const availableTags = existingTags.filter(
    existingTag => !editTags.some(tag => tag.id === existingTag.id)
  );

  return (
    <AnimatePresence>
      {document && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 35, stiffness: 250 }}
          className="fixed right-0 top-16 bottom-0 w-full max-w-3xl bg-white border-l border-gray-200 shadow-xl z-30 overflow-y-auto"
        >
          {/* Header */}
          <div className="sticky top-0 bg-white/95 backdrop-blur-xl border-b border-gray-200 px-4 py-3 z-10">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-start gap-3 flex-1 pr-4">
                <div className="w-9 h-9 rounded-lg bg-[#3da9e6]/10 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-4 h-4 text-[#3da9e6]" />
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="text-sm font-semibold text-gray-900 mb-0.5 truncate">
                    {document.name}
                  </h2>
                  <div className="flex flex-wrap gap-1.5 text-[10px] text-gray-600">
                    <span>{document.documentType}</span>
                    <span>•</span>
                    <span>{document.fileType}</span>
                    <span>•</span>
                    <span>{document.size}</span>
                  </div>
                </div>

                {/* View / Edit Buttons */}
                <div className="flex gap-2 ml-auto">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setMode('view')}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 bg-white ${
                      mode === 'view'
                        ? 'border-2 border-[#3da9e6] text-[#3da9e6]'
                        : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    View
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setMode('edit')}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 bg-white ${
                      mode === 'edit'
                        ? 'border-2 border-[#3da9e6] text-[#3da9e6]'
                        : 'border border-gray-200 text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <Edit className="w-3.5 h-3.5" />
                    Edit
                  </motion.button>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onClose}
                className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Risk Score */}
            <DocumentStatusDisplay document={document} />

            {/* Sub-tabs (only visible in View mode) */}
            {mode === 'view' && (
              <div className="flex gap-1.5 mt-[10px]">
                {[
                  { id: 'overview', label: 'Overview', icon: Eye },
                  { id: 'evidence', label: 'Evidences', icon: AlertTriangle, count: document.evidences.length },
                  { id: 'comparison', label: 'Comparison', icon: Copy },
                  { id: 'audit-logs', label: 'Audit & Logs', icon: FileSearch },
                  { id: 'keywords', label: 'Keywords', icon: Hash },
                ].map((tab) => (
                  <motion.button
                    key={tab.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex-1 px-2 py-1.5 rounded-lg text-[10px] font-medium transition-all flex items-center justify-center gap-1 ${
                      activeTab === tab.id
                        ? 'bg-[#3da9e6] text-white shadow-md'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                    }`}
                  >
                    <tab.icon className="w-3 h-3" />
                    {tab.label}
                    {tab.count !== undefined && tab.count > 0 && (
                      <span className="ml-0.5 px-1 py-0.5 rounded-full bg-white/20 text-[9px]">
                        {tab.count}
                      </span>
                    )}
                  </motion.button>
                ))}
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-4">
            {mode === 'view' && (
              <>
                {activeTab === 'overview' && <OverviewTab document={document} />}
                {activeTab === 'evidence' && <EvidenceTab document={document} />}
                {activeTab === 'comparison' && <ComparisonTab document={document} />}
                {activeTab === 'audit-logs' && <AuditLogsTab document={document} />}
                {activeTab === 'keywords' && <KeywordsTab document={document} />}
              </>
            )}

            {mode === 'edit' && (
              <div className="space-y-6">
                <h3 className="text-base font-semibold text-gray-900">Edit Document Details</h3>

                {/* Doc Type Dropdown */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">
                    Document Type
                  </label>
                  <select
                    value={editDocType}
                    onChange={(e) => setEditDocType(e.target.value)}
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent"
                  >
                    <option value="Invoice">Invoice</option>
                    <option value="Receipt">Receipt</option>
                    <option value="Contract">Contract</option>
                    <option value="Report">Report</option>
                    <option value="Healthcare Claim">Healthcare Claim</option>
                    <option value="Warranty Claim">Warranty Claim</option>
                    <option value="Legal Document">Legal Document</option>
                    <option value="Financial Statement">Financial Statement</option>
                  </select>
                </div>

                {/* Tags Multi-Select */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">
                    Tags
                  </label>
                  
                  {/* Selected Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {editTags.map((tag) => (
                      <span
                        key={tag.id}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#3da9e6]/10 text-[#3da9e6] border border-[#3da9e6]/20"
                      >
                        {tag.name}
                        <button
                          onClick={() => handleRemoveTag(tag.id)}
                          className="hover:bg-[#3da9e6]/20 rounded-full p-0.5 transition-colors"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>

                  {/* Add Tag Button */}
                  <div className="relative">
                    <button
                      onClick={() => setShowTagDropdown(!showTagDropdown)}
                      className="px-3 py-2 rounded-lg text-xs font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors flex items-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      Add Tag
                    </button>

                    {/* Tag Dropdown */}
                    {showTagDropdown && (
                      <div className="absolute left-0 top-full mt-2 w-full max-w-xs bg-white border border-gray-200 rounded-lg shadow-xl z-20">
                        {/* New Tag Input */}
                        <div className="p-3 border-b border-gray-200">
                          <input
                            type="text"
                            value={newTagInput}
                            onChange={(e) => setNewTagInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleAddNewTag()}
                            placeholder="Create new tag..."
                            className="w-full px-3 py-2 text-xs border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent"
                          />
                          {newTagInput.trim() && (
                            <button
                              onClick={handleAddNewTag}
                              className="mt-2 w-full px-3 py-1.5 rounded-lg text-xs font-medium bg-[#3da9e6] text-white hover:bg-[#2d95cf] transition-colors"
                            >
                              Create "{newTagInput}"
                            </button>
                          )}
                        </div>

                        {/* Existing Tags */}
                        {availableTags.length > 0 && (
                          <div className="p-2 max-h-48 overflow-y-auto">
                            <div className="text-[10px] font-medium text-gray-500 uppercase tracking-wider px-2 py-1">
                              Existing Tags
                            </div>
                            {availableTags.map((tag) => (
                              <button
                                key={tag.id}
                                onClick={() => handleAddExistingTag(tag)}
                                className="w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                              >
                                {tag.name}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Description Textarea */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    rows={6}
                    placeholder="Enter document description..."
                    className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent resize-y"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCancel}
                    className="px-4 py-2 rounded-lg text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                  >
                    Cancel
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleSave}
                    className="px-4 py-2 rounded-lg text-sm font-medium bg-[#3da9e6] text-white hover:bg-[#2d95cf] transition-colors shadow-sm"
                  >
                    Save Changes
                  </motion.button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function DocumentStatusDisplay({ document }: { document: Document }) {
  const getRiskColor = (score: number) => {
    if (score <= 30) return { text: 'text-green-700', bg: 'bg-green-100', label: 'Low Risk' };
    if (score <= 60) return { text: 'text-orange-700', bg: 'bg-orange-100', label: 'Medium Risk' };
    return { text: 'text-red-700', bg: 'bg-red-100', label: 'High Risk' };
  };

  const getIntegrityColor = (status: string) => {
    if (status === 'Verified') return { text: 'text-green-700', bg: 'bg-green-100' };
    if (status === 'Potentially Altered') return { text: 'text-orange-700', bg: 'bg-orange-100' };
    return { text: 'text-red-700', bg: 'bg-red-100' };
  };

  const getDuplicateColor = (status: string) => {
    if (status === 'Unique') return { text: 'text-green-700', bg: 'bg-green-100' };
    if (status === 'Near Duplicate') return { text: 'text-orange-700', bg: 'bg-orange-100' };
    return { text: 'text-red-700', bg: 'bg-red-100' };
  };

  const risk = getRiskColor(document.reviewScore);
  const integrity = getIntegrityColor(document.integrityStatus);
  const duplicate = getDuplicateColor(document.duplicateStatus);

  return (
    <div className="grid grid-cols-3 gap-2">
      {/* Risk Level */}
      <div className={`${risk.bg} rounded-lg p-2 text-center`}>
        <div className="text-[10px] text-gray-600 mb-0.5">Review Score</div>
        <div className={`text-sm font-bold ${risk.text}`}>{document.reviewScore}</div>
      </div>

      {/* Integrity Status */}
      <div className={`${integrity.bg} rounded-lg p-2 text-center`}>
        <div className="text-[10px] text-gray-600 mb-0.5">Tampered / Not</div>
        <div className={`text-sm font-bold ${integrity.text}`}>
          {document.integrityStatus === 'Verified' ? 'Not Tampered' : 'Tampered'}
        </div>
      </div>

      {/* Duplicate Status */}
      <div className={`${duplicate.bg} rounded-lg p-2 text-center`}>
        <div className="text-[10px] text-gray-600 mb-0.5">Duplicate / Not</div>
        <div className={`text-sm font-bold ${duplicate.text}`}>
          {document.duplicateStatus === 'Unique' ? 'Not Duplicate' : 'Duplicate'}
        </div>
      </div>
    </div>
  );
}

function OverviewTab({ document }: { document: Document }) {
  return (
    <div className="space-y-4">
      {/* Tags */}
      {document.tags.length > 0 && (
        <div>
          <h3 className="text-xs font-medium text-gray-700 mb-2">Tags</h3>
          <div className="flex flex-wrap gap-1.5">
            {document.tags.map((tag) => (
              <span
                key={tag.id}
                className="px-2 py-1 rounded-lg text-[10px] font-medium bg-gray-100 text-gray-700"
              >
                {tag.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Preview */}
      <div>
        <h3 className="text-xs font-medium text-gray-700 mb-2">Document Preview</h3>
        <div className="aspect-[8.5/11] bg-gray-50 border border-gray-200 rounded-xl flex items-center justify-center">
          <div className="text-center">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <p className="text-xs text-gray-500">Preview</p>
          </div>
        </div>
      </div>

      {/* Analysis Results */}
      <div>
        <h3 className="text-xs font-medium text-gray-700 mb-2">Analysis Results</h3>
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="text-[10px] text-gray-500 mb-1">Analysis Started</div>
              <div className="text-xs text-gray-900 font-medium">Feb 16, 2026, 12:48:28 PM GMT+5:30</div>
            </div>
            <div>
              <div className="text-[10px] text-gray-500 mb-1">Analysis Completed</div>
              <div className="text-xs text-gray-900 font-medium">Feb 16, 2026, 12:48:54 PM GMT+5:30</div>
            </div>
          </div>
          
          <div className="pt-3 border-t border-gray-200 grid grid-cols-3 gap-3">
            <div>
              <div className="text-[10px] text-gray-500 mb-1">Processing Time</div>
              <div className="text-sm text-gray-900 font-bold">25 seconds</div>
            </div>
            <div>
              <div className="text-[10px] text-gray-500 mb-1">Review Score</div>
              <div className="text-sm text-[#3da9e6] font-bold">3.0</div>
            </div>
            <div>
              <div className="text-[10px] text-gray-500 mb-1">Tampered</div>
              <div className="text-sm text-red-600 font-bold">Yes</div>
            </div>
          </div>
        </div>
      </div>

      {/* Details */}
      <div>
        <h3 className="text-xs font-medium text-gray-700 mb-2">Details</h3>
        <div className="space-y-1.5">
          <DetailRow label="Document ID" value={document.id} />
          <DetailRow label="Upload Date" value={new Date(document.uploadDate).toLocaleDateString()} />
          <DetailRow label="Integrity Status" value={document.integrityStatus} />
          <DetailRow label="Duplicate Status" value={document.duplicateStatus} />
          <DetailRow label="Keyword Compliance" value={document.keywordCompliance} />
        </div>
      </div>

      {/* Description */}
      {document.description && (
        <div>
          <h3 className="text-xs font-medium text-gray-700 mb-2">Description</h3>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
            <p className="text-xs text-gray-700 whitespace-pre-wrap">{document.description}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-1.5 border-b border-gray-200">
      <span className="text-xs text-gray-600">{label}</span>
      <span className="text-xs text-gray-900 font-medium">{value}</span>
    </div>
  );
}

function EvidenceTab({ document }: { document: Document }) {
  const [expandedId, setExpandedId] = React.useState<string | null>(null);

  const toggleEvidence = (id: string) => {
    setExpandedId(prev => prev === id ? null : id);
  };

  if (document.evidences.length === 0) {
    return (
      <div className="text-center py-12">
        <Shield className="w-12 h-12 text-green-500 mx-auto mb-3 opacity-50" />
        <h3 className="text-sm font-medium text-gray-900 mb-1">No Evidence Found</h3>
        <p className="text-xs text-gray-600">This document appears authentic</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {document.evidences.map((evidence, index) => {
        const isExpanded = expandedId === evidence.id;
        
        return (
          <motion.div
            key={evidence.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white border border-gray-200 rounded-lg overflow-hidden"
          >
            {/* Accordion Header */}
            <button
              onClick={() => toggleEvidence(evidence.id)}
              className="w-full bg-gray-50 hover:bg-gray-100 transition-colors p-3 text-left"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-2 flex-1">
                  <div className="w-8 h-8 rounded-lg bg-red-100 flex items-center justify-center flex-shrink-0">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xs font-medium text-gray-900 mb-0.5">{evidence.type}</h4>
                    <p className="text-[10px] text-gray-600">{evidence.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-xs font-bold text-[#3da9e6]">{evidence.confidence}%</div>
                    <div className="text-[9px] text-gray-500">Confidence</div>
                  </div>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-4 h-4 text-gray-400" />
                  </motion.div>
                </div>
              </div>
            </button>

            {/* Accordion Content */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="p-3 border-t border-gray-200 space-y-3">
                    {/* Description */}
                    <div>
                      <h5 className="text-[10px] font-medium text-gray-700 mb-1">Description</h5>
                      <p className="text-xs text-gray-700">{evidence.description}</p>
                    </div>

                    {/* Evidence Preview with Red Rectangles */}
                    <div>
                      <h5 className="text-[10px] font-medium text-gray-700 mb-2">Evidence Preview</h5>
                      <div className="aspect-[8.5/11] bg-gray-50 border border-gray-200 rounded-lg relative overflow-hidden">
                        {/* Mock document background */}
                        <div className="absolute inset-0 p-4 text-[8px] text-gray-400 leading-relaxed">
                          <div className="space-y-2">
                            <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                            <div className="h-2 bg-gray-300 rounded w-full"></div>
                            <div className="h-2 bg-gray-300 rounded w-5/6"></div>
                            <div className="h-2 bg-gray-300 rounded w-full"></div>
                            <div className="h-2 bg-gray-300 rounded w-2/3"></div>
                            <div className="mt-4 h-2 bg-gray-300 rounded w-4/5"></div>
                            <div className="h-2 bg-gray-300 rounded w-full"></div>
                            <div className="h-2 bg-gray-300 rounded w-3/4"></div>
                            <div className="h-2 bg-gray-300 rounded w-full"></div>
                            <div className="h-2 bg-gray-300 rounded w-5/6"></div>
                          </div>
                        </div>

                        {/* Red rectangles marking high-risk areas - positioned dynamically based on evidence location */}
                        {evidence.location.includes('Page 1') && (
                          <div className="absolute top-6 left-4 right-4 h-12 border-2 border-red-500 rounded bg-red-500/5 animate-pulse"></div>
                        )}
                        {evidence.location.includes('Header') && (
                          <div className="absolute top-4 left-4 right-4 h-8 border-2 border-red-500 rounded bg-red-500/5 animate-pulse"></div>
                        )}
                        {evidence.location.includes('Signature') && (
                          <div className="absolute bottom-8 left-4 w-32 h-16 border-2 border-red-500 rounded bg-red-500/5 animate-pulse"></div>
                        )}
                        {evidence.location.includes('Metadata') && (
                          <div className="absolute top-1/3 left-4 right-4 h-16 border-2 border-red-500 rounded bg-red-500/5 animate-pulse"></div>
                        )}
                        {!evidence.location.includes('Page') && !evidence.location.includes('Header') && !evidence.location.includes('Signature') && !evidence.location.includes('Metadata') && (
                          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-20 border-2 border-red-500 rounded bg-red-500/5 animate-pulse"></div>
                        )}

                        {/* Risk indicator overlay */}
                        <div className="absolute bottom-2 right-2 px-2 py-1 rounded bg-red-600 text-white text-[9px] font-medium shadow-lg">
                          High Risk Area
                        </div>
                      </div>
                    </div>

                    {/* Additional Details */}
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-200">
                      <div>
                        <div className="text-[9px] text-gray-500 mb-0.5">Evidence Type</div>
                        <div className="text-xs text-gray-900 font-medium">{evidence.type}</div>
                      </div>
                      <div>
                        <div className="text-[9px] text-gray-500 mb-0.5">Location</div>
                        <div className="text-xs text-gray-900 font-medium">{evidence.location}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

function ComparisonTab({ document }: { document: Document }) {
  return (
    <div className="space-y-4">
      {/* Analysis Header */}
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2 py-1 rounded-lg text-xs font-medium bg-red-100 text-red-700">
                Severity: 3
              </span>
              <span className="text-xs text-gray-600">DUPLICATE_CHECKSUM</span>
            </div>
            <h3 className="text-sm font-semibold text-gray-900 mb-1">DUPLICATE_CHECKSUM</h3>
            <p className="text-xs text-gray-600">
              Created At: Feb 16, 2026, 12:48:35 PM GMT+5:30
            </p>
          </div>
        </div>
        
        <div className="mt-3 pt-3 border-t border-red-200">
          <p className="text-xs text-gray-700 mb-3">
            <span className="font-medium">Description:</span> Checksum is digital fingerprint of a document. Multiple documents with the same checksum indicate duplicate content.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="text-[10px] text-gray-500 mb-0.5">Severity Score</div>
              <div className="text-lg font-bold text-red-600">3</div>
            </div>
            <div>
              <div className="text-[10px] text-gray-500 mb-0.5">Related Documents</div>
              <div className="text-lg font-bold text-[#3da9e6]">3</div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Documents */}
      <div>
        <h3 className="text-xs font-medium text-gray-700 mb-2">Related Documents (3)</h3>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-lg p-3 flex items-start gap-3 hover:shadow-md transition-shadow">
              <div className="flex-shrink-0 w-6 h-6 rounded bg-red-100 flex items-center justify-center text-xs font-medium text-red-700">
                {i}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-xs text-gray-900 font-medium mb-0.5">
                  Cignitgi - Code of Business Conduct and Ethics.pdf
                </div>
                <div className="text-[10px] text-gray-600">Duplicate detected via checksum analysis</div>
              </div>
              <FileText className="w-5 h-5 text-[#3da9e6] flex-shrink-0" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AuditLogsTab({ document }: { document: Document }) {
  const auditLogs = [
    {
      id: '1',
      timestamp: 'Feb 16, 2026, 12:48:28 PM',
      action: 'Document Uploaded',
      user: 'root',
      status: 'success',
      details: 'Document successfully uploaded to system',
      icon: Upload,
    },
    {
      id: '2',
      timestamp: 'Feb 16, 2026, 12:48:30 PM',
      action: 'Analysis Started',
      user: 'System',
      status: 'info',
      details: 'Automated integrity analysis initiated',
      icon: Brain,
    },
    {
      id: '3',
      timestamp: 'Feb 16, 2026, 12:48:35 PM',
      action: 'Duplicate Check Completed',
      user: 'System',
      status: 'warning',
      details: 'DUPLICATE_CHECKSUM detected - 3 related documents found',
      icon: Copy,
    },
    {
      id: '4',
      timestamp: 'Feb 16, 2026, 12:48:42 PM',
      action: 'Evidence Detection',
      user: 'System',
      status: 'error',
      details: `${document.evidences.length} evidence(s) of tampering detected`,
      icon: AlertTriangle,
    },
    {
      id: '5',
      timestamp: 'Feb 16, 2026, 12:48:48 PM',
      action: 'Keyword Analysis',
      user: 'System',
      status: 'success',
      details: 'Keyword compliance check completed',
      icon: Hash,
    },
    {
      id: '6',
      timestamp: 'Feb 16, 2026, 12:48:54 PM',
      action: 'Analysis Completed',
      user: 'System',
      status: 'info',
      details: 'Full document analysis completed with Review Score: 3.0',
      icon: Check,
    },
    {
      id: '7',
      timestamp: 'Feb 16, 2026, 12:49:12 PM',
      action: 'Document Viewed',
      user: 'root',
      status: 'info',
      details: 'Document preview accessed',
      icon: Eye,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return { bg: 'bg-green-50', border: 'border-green-200', icon: 'text-green-600', text: 'text-green-700' };
      case 'error':
        return { bg: 'bg-red-50', border: 'border-red-200', icon: 'text-red-600', text: 'text-red-700' };
      case 'warning':
        return { bg: 'bg-orange-50', border: 'border-orange-200', icon: 'text-orange-600', text: 'text-orange-700' };
      default:
        return { bg: 'bg-blue-50', border: 'border-blue-200', icon: 'text-blue-600', text: 'text-blue-700' };
    }
  };

  return (
    <div className="space-y-4">
      {/* Status Header */}
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-medium text-gray-900">Audit Logs Status</h3>
          <span className={`px-2 py-1 rounded-lg text-[10px] font-medium ${
            document.auditLogsStatus === 'Passed'
              ? 'bg-green-100 text-green-700'
              : document.auditLogsStatus === 'Warning'
              ? 'bg-orange-100 text-orange-700'
              : 'bg-red-100 text-red-700'
          }`}>
            {document.auditLogsStatus}
          </span>
        </div>
      </div>

      {/* Audit Logs Timeline */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-medium text-gray-700">Activity Timeline</h3>
          <span className="text-[10px] text-gray-500">{auditLogs.length} events</span>
        </div>
        
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[15px] top-2 bottom-2 w-0.5 bg-gray-200"></div>
          
          {/* Timeline items */}
          <div className="space-y-3">
            {auditLogs.map((log, index) => {
              const colors = getStatusColor(log.status);
              const Icon = log.icon;
              
              return (
                <motion.div
                  key={log.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="relative pl-10"
                >
                  {/* Timeline dot */}
                  <div className={`absolute left-0 w-8 h-8 rounded-full ${colors.bg} border-2 ${colors.border} flex items-center justify-center`}>
                    <Icon className={`w-4 h-4 ${colors.icon}`} />
                  </div>
                  
                  {/* Log card */}
                  <div className={`${colors.bg} border ${colors.border} rounded-lg p-3`}>
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="text-xs font-semibold text-gray-900">{log.action}</h4>
                      <span className="text-[10px] text-gray-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {log.timestamp}
                      </span>
                    </div>
                    
                    <p className="text-xs text-gray-700 mb-2">{log.details}</p>
                    
                    <div className="flex items-center gap-2 text-[10px] text-gray-600">
                      <User className="w-3 h-3" />
                      <span>{log.user}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Additional Details */}
      {document.auditLogsDetails && document.auditLogsDetails.length > 0 && (
        <div>
          <h3 className="text-xs font-medium text-gray-700 mb-2">Additional Details</h3>
          <div className="flex flex-wrap gap-1.5">
            {document.auditLogsDetails.map((detail, i) => (
              <span key={i} className="px-2 py-1 rounded-lg text-[10px] font-medium bg-gray-100 text-gray-700 border border-gray-200">
                {detail}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function KeywordsTab({ document }: { document: Document }) {
  return (
    <div className="space-y-4">
      <div className="bg-gray-50 border border-gray-200 rounded-lg p-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-medium text-gray-900">Compliance Status</h3>
          <span className={`px-2 py-1 rounded-lg text-[10px] font-medium ${
            document.keywordCompliance === 'Fully Matched'
              ? 'bg-green-100 text-green-700'
              : document.keywordCompliance === 'Partially Matched'
              ? 'bg-orange-100 text-orange-700'
              : 'bg-red-100 text-red-700'
          }`}>
            {document.keywordCompliance}
          </span>
        </div>
      </div>

      {document.matchedKeywords && document.matchedKeywords.length > 0 && (
        <div>
          <h3 className="text-xs font-medium text-green-700 mb-2 flex items-center gap-1.5">
            <Shield className="w-3 h-3 text-green-500" />
            Matched Keywords ({document.matchedKeywords.length})
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {document.matchedKeywords.map((keyword, i) => (
              <span key={i} className="px-2 py-1 rounded-lg text-[10px] font-medium bg-green-100 text-green-700 border border-green-200">
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}

      {document.missingKeywords && document.missingKeywords.length > 0 && (
        <div>
          <h3 className="text-xs font-medium text-red-700 mb-2 flex items-center gap-1.5">
            <AlertTriangle className="w-3 h-3 text-red-500" />
            Missing Keywords ({document.missingKeywords.length})
          </h3>
          <div className="flex flex-wrap gap-1.5">
            {document.missingKeywords.map((keyword, i) => (
              <span key={i} className="px-2 py-1 rounded-lg text-[10px] font-medium bg-red-100 text-red-700 border border-red-200">
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}