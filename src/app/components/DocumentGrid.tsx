import { Document } from '../types/document';
import { motion } from 'motion/react';
import { FileText, Shield, AlertTriangle, Copy, Eye, Trash2 } from 'lucide-react';

interface DocumentCardProps {
  document: Document;
  index: number;
  onView: () => void;
  onDelete: () => void;
}

export function DocumentCard({ document, index, onView, onDelete }: DocumentCardProps) {
  const getRiskColor = (score: number) => {
    if (score <= 30) return { from: 'from-green-300', to: 'to-emerald-300', text: 'text-green-700', bg: 'bg-green-100' };
    if (score <= 60) return { from: 'from-orange-300', to: 'to-amber-300', text: 'text-orange-700', bg: 'bg-orange-100' };
    return { from: 'from-red-300', to: 'to-pink-300', text: 'text-red-700', bg: 'bg-red-100' };
  };

  const riskColor = getRiskColor(document.reviewScore);
  const riskPercentage = document.reviewScore;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.01, y: -2 }}
      className="group relative h-full"
    >
      {/* Glow effect on hover */}
      <div className={`absolute -inset-0.5 bg-gradient-to-r ${riskColor.from} ${riskColor.to} rounded-2xl opacity-0 group-hover:opacity-5 blur transition-opacity`} />
      
      <div className="relative bg-white border border-gray-200 rounded-2xl p-6 hover:border-gray-300 hover:shadow-md transition-all cursor-pointer h-full flex flex-col"
        onClick={onView}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-4 flex-1 min-w-0">
            <div className="w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
              <FileText className="w-7 h-7 text-blue-400" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-gray-900 font-semibold mb-1 truncate">{document.name}</h3>
              <div className="flex items-center gap-2 text-sm text-gray-600 flex-wrap">
                <span className="truncate">{document.documentType}</span>
                <span>•</span>
                <span className="truncate">{document.fileType}</span>
                <span>•</span>
                <span className="truncate">{document.size}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onView}
              className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-cyan-100 text-gray-600 hover:text-cyan-600 flex items-center justify-center transition-colors"
            >
              <Eye className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onDelete}
              className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-600 flex items-center justify-center transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        {/* Tags */}
        {document.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4 overflow-hidden" style={{ maxHeight: '68px' }}>
            {document.tags.slice(0, 3).map((tag) => (
              <span
                key={tag.id}
                className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-100 text-gray-700 truncate"
              >
                {tag.name}
              </span>
            ))}
            {document.tags.length > 3 && (
              <span className="px-3 py-1 rounded-lg text-xs font-medium bg-gray-200 text-gray-600">
                +{document.tags.length - 3}
              </span>
            )}
          </div>
        )}

        {/* Risk Score */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-gray-600">Risk Score</span>
            </div>
            <span className={`text-lg font-bold ${riskColor.text}`}>{riskPercentage}/100</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${riskPercentage}%` }}
              transition={{ delay: index * 0.05 + 0.2, duration: 0.4 }}
              className={`h-full ${riskColor.bg}`}
            />
          </div>
        </div>

        {/* Status Badges */}
        <div className="flex flex-wrap gap-2 mb-4 overflow-hidden" style={{ maxHeight: '60px' }}>
          {/* Integrity Status */}
          <div className={`px-3 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 flex-shrink-0 ${
            document.integrityStatus === 'Verified' 
              ? 'bg-green-100 text-green-700' 
              : document.integrityStatus === 'High Risk'
              ? 'bg-red-100 text-red-700'
              : 'bg-orange-100 text-orange-700'
          }`}>
            {document.integrityStatus === 'Verified' ? (
              <Shield className="w-3 h-3 text-green-500" />
            ) : (
              <AlertTriangle className="w-3 h-3 text-orange-500" />
            )}
            <span className="truncate">{document.integrityStatus}</span>
          </div>

          {/* Duplicate Badge */}
          {document.duplicateStatus !== 'Unique' && (
            <div className="px-3 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 bg-purple-100 text-purple-700 flex-shrink-0">
              <Copy className="w-3 h-3 text-purple-500" />
              <span className="truncate">{document.duplicateStatus}</span>
            </div>
          )}

          {/* Similarity Badge */}
          {document.similarityStatus === 'Similar' && document.similarityPercentage && (
            <div className="px-3 py-1 rounded-lg text-xs font-medium bg-cyan-100 text-cyan-700 flex-shrink-0 truncate">
              {document.similarityPercentage}% Similar
            </div>
          )}

          {/* Evidence Count */}
          {document.evidences.length > 0 && (
            <div className="px-3 py-1 rounded-lg text-xs font-medium bg-pink-100 text-pink-700 flex-shrink-0 truncate">
              {document.evidences.length} Evidence{document.evidences.length !== 1 ? 's' : ''}
            </div>
          )}
        </div>

        {/* Upload Date */}
        <div className="mt-auto pt-4 border-t border-gray-200 text-xs text-gray-500">
          Uploaded {new Date(document.uploadDate).toLocaleDateString('en-US', { 
            month: 'short', 
            day: 'numeric', 
            year: 'numeric' 
          })}
        </div>
      </div>
    </motion.div>
  );
}

interface DocumentGridProps {
  documents: Document[];
  onViewDocument: (doc: Document) => void;
  onDeleteDocument: (id: string) => void;
}

export function DocumentGrid({ documents, onViewDocument, onDeleteDocument }: DocumentGridProps) {
  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-20 h-20 rounded-2xl bg-gray-100 flex items-center justify-center mb-4">
          <FileText className="w-10 h-10 text-gray-400" />
        </div>
        <h3 className="text-xl text-gray-600 mb-2">No documents found</h3>
        <p className="text-sm text-gray-500">Try adjusting your filters or upload new documents</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {documents.map((doc, index) => (
        <DocumentCard
          key={doc.id}
          document={doc}
          index={index}
          onView={() => onViewDocument(doc)}
          onDelete={() => onDeleteDocument(doc.id)}
        />
      ))}
    </div>
  );
}