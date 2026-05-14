import { DocumentType } from '../types/document';
import { motion } from 'motion/react';
import { SlidersHorizontal } from 'lucide-react';
import * as React from 'react';
import { Document } from '../types/document';

interface FiltersProps {
  selectedCategory: DocumentType | 'All';
  onCategoryChange: (category: DocumentType | 'All') => void;
  reviewScore: number;
  onReviewScoreChange: (score: number) => void;
  selectedTag: string;
  onTagChange: (tag: string) => void;
  availableTags: Array<{ id: string; name: string; color: string }>;
  documents: Document[];
  selectedStatus: string;
  onStatusChange: (status: string) => void;
}

export function Filters({
  selectedCategory,
  onCategoryChange,
  reviewScore,
  onReviewScoreChange,
  selectedTag,
  onTagChange,
  availableTags,
  documents,
  selectedStatus,
  onStatusChange,
}: FiltersProps) {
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

  const statusOptions = [
    'All',
    'Not Tampered & Not Duplicate',
    'Not Tampered & Duplicate',
    'Tampered & Not Duplicate',
    'Tampered & Duplicate',
  ];

  // Calculate dynamic min and max review scores from documents
  const minScore = documents.length > 0 ? Math.min(...documents.map(d => d.reviewScore)) : 0;
  const maxScore = documents.length > 0 ? Math.max(...documents.map(d => d.reviewScore)) : 100;
  const scoreRange = maxScore - minScore;

  return (
    <div className="py-6 bg-white border-b border-gray-200">
      <div className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Filter header with range slider */}
        <div className="flex items-center justify-between gap-6 mb-6">
          <div className="flex items-center gap-2 text-gray-600">
            <SlidersHorizontal className="w-5 h-5" />
            <span className="font-medium">Filters</span>
          </div>
          
          {/* Review Score Range - Next to heading */}
          <div className="flex-1 max-w-xs">
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-medium text-gray-600">
                Minimum Review Score Threshold
              </label>
              <span className="text-xs font-bold text-[#3da9e6]">{reviewScore}</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={reviewScore}
              onChange={(e) => onReviewScoreChange(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#3da9e6]"
              style={{
                background: `linear-gradient(to right, #3da9e6 0%, #3da9e6 ${reviewScore}%, #e5e7eb ${reviewScore}%, #e5e7eb 100%)`,
              }}
            />
          </div>
        </div>

        {/* All Filters in One Line */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Document Type Dropdown */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">Document Type</label>
            <select
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value as DocumentType | 'All')}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none bg-white"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">Status</label>
            <select
              value={selectedStatus}
              onChange={(e) => onStatusChange(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none bg-white"
            >
              {statusOptions.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          {/* Tags Filter */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-2">Filter by Tag</label>
            <select
              value={selectedTag}
              onChange={(e) => onTagChange(e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none bg-white"
            >
              <option value="All">All Tags</option>
              {availableTags.map((tag) => (
                <option key={tag.id} value={tag.id}>
                  {tag.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}