import { DocumentType } from '../types/document';
import { Filter } from 'lucide-react';
import * as React from 'react';

interface DocumentFiltersProps {
  selectedCategory: DocumentType | 'All';
  onCategoryChange: (category: DocumentType | 'All') => void;
  selectedRiskLevel: string;
  onRiskLevelChange: (level: string) => void;
  selectedIntegrityStatus: string;
  onIntegrityStatusChange: (status: string) => void;
  selectedDuplicateStatus: string;
  onDuplicateStatusChange: (status: string) => void;
  selectedKeywordCompliance: string;
  onKeywordComplianceChange: (compliance: string) => void;
}

export function DocumentFilters({
  selectedCategory,
  onCategoryChange,
  selectedRiskLevel,
  onRiskLevelChange,
  selectedIntegrityStatus,
  onIntegrityStatusChange,
  selectedDuplicateStatus,
  onDuplicateStatusChange,
  selectedKeywordCompliance,
  onKeywordComplianceChange,
}: DocumentFiltersProps) {
  const categories: (DocumentType | 'All')[] = [
    'All',
    'Receipt',
    'Contract',
    'Invoice',
    'Identity',
    'Financial Statement',
    'Legal Document',
    'Report',
    'Other',
  ];

  const riskLevels = ['All', 'Low Risk (0-30)', 'Medium Risk (31-60)', 'High Risk (61-100)'];
  const integrityStatuses = ['All', 'Verified', 'Potentially Altered', 'High Risk'];
  const duplicateStatuses = ['All', 'Unique', 'Near Duplicate', 'Exact Duplicate'];
  const keywordCompliances = ['All', 'Fully Matched', 'Partially Matched', 'Missing Keywords'];

  return (
    <div className="bg-white border-b border-border px-8 py-6">
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-muted-foreground" />
        <h3 className="text-sm font-medium">Filters</h3>
      </div>

      {/* Document Categories */}
      <div className="mb-6">
        <label className="text-sm text-muted-foreground mb-2 block">Document Type</label>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              className={`px-4 py-2 rounded-lg text-sm transition-all ${
                selectedCategory === category
                  ? 'text-white shadow-md'
                  : 'bg-muted text-muted-foreground hover:bg-accent'
              }`}
              style={
                selectedCategory === category
                  ? { backgroundColor: '#003057' }
                  : {}
              }
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Advanced Filters */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Risk Level */}
        <div>
          <label className="text-sm text-muted-foreground mb-2 block">Risk Level</label>
          <select
            value={selectedRiskLevel}
            onChange={(e) => onRiskLevelChange(e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {riskLevels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>
        </div>

        {/* Integrity Status */}
        <div>
          <label className="text-sm text-muted-foreground mb-2 block">Integrity Status</label>
          <select
            value={selectedIntegrityStatus}
            onChange={(e) => onIntegrityStatusChange(e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {integrityStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* Duplicate Status */}
        <div>
          <label className="text-sm text-muted-foreground mb-2 block">Duplicate Status</label>
          <select
            value={selectedDuplicateStatus}
            onChange={(e) => onDuplicateStatusChange(e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {duplicateStatuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        {/* Keyword Compliance */}
        <div>
          <label className="text-sm text-muted-foreground mb-2 block">Keyword Compliance</label>
          <select
            value={selectedKeywordCompliance}
            onChange={(e) => onKeywordComplianceChange(e.target.value)}
            className="w-full px-3 py-2 border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {keywordCompliances.map((compliance) => (
              <option key={compliance} value={compliance}>
                {compliance}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
