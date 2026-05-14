import { Document } from '../types/document';
import { motion } from 'motion/react';
import { FileText, Shield, AlertTriangle, Copy, Eye, Trash2, AlertCircle, X, Edit } from 'lucide-react';
import { useState } from 'react';

interface DocumentTableProps {
  documents: Document[];
  onViewDocument: (doc: Document) => void;
  onEditDocument: (doc: Document) => void;
  onDeleteDocument: (id: string) => void;
}

export function DocumentTable({ documents, onViewDocument, onEditDocument, onDeleteDocument }: DocumentTableProps) {
  const [deleteConfirm, setDeleteConfirm] = useState<{ show: boolean; docId: string; docName: string }>({
    show: false,
    docId: '',
    docName: ''
  });

  const getRiskColor = (score: number) => {
    if (score <= 30) return 'text-green-700 bg-green-100';
    if (score <= 60) return 'text-orange-700 bg-orange-100';
    return 'text-red-700 bg-red-100';
  };

  const handleDeleteClick = (doc: Document) => {
    setDeleteConfirm({ show: true, docId: doc.id, docName: doc.name });
  };

  const handleConfirmDelete = () => {
    onDeleteDocument(deleteConfirm.docId);
    setDeleteConfirm({ show: false, docId: '', docName: '' });
  };

  const handleCancelDelete = () => {
    setDeleteConfirm({ show: false, docId: '', docName: '' });
  };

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
    <>
      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Document
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Review Score
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tags
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Upload Date
                </th>
                <th className="px-6 py-4 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {documents.map((doc, index) => (
                <motion.tr
                  key={doc.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.03 }}
                  className="hover:bg-gray-50 transition-colors group cursor-pointer"
                  onClick={() => onViewDocument(doc)}
                >
                  {/* Document Name */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                        <FileText className="w-5 h-5 text-blue-400" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-gray-900 truncate">
                          {doc.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {doc.fileType} • {doc.size}
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Document Type */}
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-700">{doc.documentType}</span>
                  </td>

                  {/* Risk Score */}
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium ${getRiskColor(doc.reviewScore)}`}>
                        {doc.reviewScore}
                      </span>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-6 py-4">
                    <div className="flex flex-col gap-1">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        doc.integrityStatus === 'Verified' && doc.duplicateStatus === 'Unique'
                          ? 'bg-green-100 text-green-700' 
                          : doc.integrityStatus === 'Verified' && doc.duplicateStatus !== 'Unique'
                          ? 'bg-blue-100 text-blue-700'
                          : doc.integrityStatus !== 'Verified' && doc.duplicateStatus === 'Unique'
                          ? 'bg-orange-100 text-orange-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {doc.integrityStatus === 'Verified' ? 'Not Tampered' : 'Tampered'} & {doc.duplicateStatus === 'Unique' ? 'Not Duplicate' : 'Duplicate'}
                      </span>
                    </div>
                  </td>

                  {/* Tags */}
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {doc.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag.id}
                          className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700"
                        >
                          {tag.name}
                        </span>
                      ))}
                      {doc.tags.length > 2 && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-600">
                          +{doc.tags.length - 2}
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Upload Date */}
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">
                      {new Date(doc.uploadDate).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-4 text-right">
                    <div 
                      className="flex items-center justify-end gap-2 transition-opacity"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onViewDocument(doc)}
                        className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-cyan-100 text-gray-600 hover:text-cyan-600 flex items-center justify-center transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onEditDocument(doc)}
                        className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-blue-100 text-gray-600 hover:text-blue-600 flex items-center justify-center transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleDeleteClick(doc)}
                        className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-600 flex items-center justify-center transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteConfirm.show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          {/* Overlay */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 bg-black/20"
            onClick={handleCancelDelete}
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative bg-white rounded-2xl shadow-lg border border-gray-200 p-6 max-w-md w-full mx-4"
          >
            {/* Header */}
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-1">Delete Document</h3>
                <p className="text-sm text-gray-600">
                  Are you sure you want to delete <span className="font-medium text-gray-900">"{deleteConfirm.docName}"</span>? This action cannot be undone.
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 justify-end mt-6">
              <button
                onClick={handleCancelDelete}
                className="px-4 py-2 rounded-lg text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-red-600 hover:bg-red-700 transition-colors"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
}