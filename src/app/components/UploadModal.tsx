import { X, Upload, FileText, CheckCircle2, Plus, Tag as TagIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import * as React from 'react';
import { DocumentType, Tag, UploadingFile } from '../types/document';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  availableTags: Tag[];
  onCreateTag: (name: string, color: string) => void;
}

export function UploadModal({ isOpen, onClose, availableTags, onCreateTag }: UploadModalProps) {
  const [uploadingFiles, setUploadingFiles] = React.useState<UploadingFile[]>([]);
  const [isUploading, setIsUploading] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files).map((file) => ({
        file,
        id: Math.random().toString(36).substr(2, 9),
        tags: [],
        progress: 0,
        status: 'Uploading' as const,
      }));
      setUploadingFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files) {
      const newFiles = Array.from(e.dataTransfer.files).map((file) => ({
        file,
        id: Math.random().toString(36).substr(2, 9),
        tags: [],
        progress: 0,
        status: 'Uploading' as const,
      }));
      setUploadingFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const updateFileType = (id: string, type: DocumentType) => {
    setUploadingFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, documentType: type } : f))
    );
  };

  const updateFileTags = (id: string, tags: Tag[]) => {
    setUploadingFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, tags } : f))
    );
  };

  const removeFile = (id: string) => {
    setUploadingFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const handleUpload = async () => {
    setIsUploading(true);

    for (const file of uploadingFiles) {
      const stages: Array<{ status: any; progress: number; delay: number }> = [
        { status: 'Uploading', progress: 25, delay: 500 },
        { status: 'Integrity Analysis', progress: 50, delay: 600 },
        { status: 'Duplicate & Similarity Check', progress: 75, delay: 600 },
        { status: 'Keyword Analysis', progress: 90, delay: 500 },
        { status: 'Completed', progress: 100, delay: 400 },
      ];

      for (const stage of stages) {
        setUploadingFiles((prev) =>
          prev.map((f) =>
            f.id === file.id ? { ...f, status: stage.status, progress: stage.progress } : f
          )
        );
        await new Promise((resolve) => setTimeout(resolve, stage.delay));
      }
    }

    await new Promise((resolve) => setTimeout(resolve, 1000));
    onClose();
    setUploadingFiles([]);
    setIsUploading(false);
  };

  const handleClose = () => {
    if (!isUploading) {
      setUploadingFiles([]);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl max-h-[85vh] bg-white border border-gray-200 rounded-3xl shadow-xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="px-8 py-6 border-b border-gray-200 flex items-center justify-between bg-white">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-1">Upload Documents</h2>
                <p className="text-sm text-gray-600">
                  Add files and configure document types and tags before analysis
                </p>
              </div>
              {!isUploading && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleClose}
                  className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900 flex items-center justify-center transition-colors"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-8 bg-gray-50">
              {uploadingFiles.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="border-2 border-dashed border-gray-300 rounded-2xl p-16 text-center bg-white"
                  onDrop={handleDrop}
                  onDragOver={(e) => e.preventDefault()}
                >
                  <div className="w-20 h-20 rounded-2xl bg-[#3da9e6] mx-auto mb-6 flex items-center justify-center shadow-sm">
                    <Upload className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Drag & Drop Files Here
                  </h3>
                  <p className="text-gray-600 mb-6">or click to browse your files</p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => fileInputRef.current?.click()}
                    className="px-8 py-3 bg-[#3da9e6] text-white rounded-xl font-medium shadow-sm hover:shadow-md hover:bg-[#2d95cf] transition-all"
                  >
                    Choose Files
                  </motion.button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.jpg,.jpeg,.png,.tiff,.doc,.docx"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  <p className="text-xs text-gray-500 mt-6">
                    Supported: PDF, JPG, PNG, TIFF, DOC, DOCX • Max 50MB per file
                  </p>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  {uploadingFiles.map((file, index) => (
                    <FileUploadCard
                      key={file.id}
                      file={file}
                      index={index}
                      availableTags={availableTags}
                      onUpdateType={updateFileType}
                      onUpdateTags={updateFileTags}
                      onRemove={removeFile}
                      isUploading={isUploading}
                      onCreateTag={onCreateTag}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {uploadingFiles.length > 0 && (
              <div className="px-8 py-6 border-t border-gray-200 flex items-center justify-between bg-white">
                <div className="text-sm text-gray-600">
                  {uploadingFiles.length} file{uploadingFiles.length !== 1 ? 's' : ''} ready for upload
                </div>
                <div className="flex gap-3">
                  {!isUploading ? (
                    <>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleClose}
                        className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-medium transition-colors"
                      >
                        Cancel
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleUpload}
                        className="px-8 py-3 bg-[#3da9e6] text-white rounded-xl font-medium shadow-sm hover:shadow-md hover:bg-[#2d95cf] transition-all flex items-center gap-2"
                      >
                        <Upload className="w-5 h-5" />
                        Upload & Analyze
                      </motion.button>
                    </>
                  ) : (
                    <div className="text-cyan-600 font-medium">Processing documents...</div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

interface FileUploadCardProps {
  file: UploadingFile;
  index: number;
  availableTags: Tag[];
  onUpdateType: (id: string, type: DocumentType) => void;
  onUpdateTags: (id: string, tags: Tag[]) => void;
  onRemove: (id: string) => void;
  isUploading: boolean;
  onCreateTag: (name: string, color: string) => void;
}

function FileUploadCard({
  file,
  index,
  availableTags,
  onUpdateType,
  onUpdateTags,
  onRemove,
  isUploading,
  onCreateTag,
}: FileUploadCardProps) {
  const [showTagMenu, setShowTagMenu] = React.useState(false);
  const [showCreateTag, setShowCreateTag] = React.useState(false);
  const [newTagName, setNewTagName] = React.useState('');
  const [newTagColor, setNewTagColor] = React.useState('#3B82F6');

  const documentTypes: DocumentType[] = [
    'Receipt',
    'Contract',
    'Invoice',
    'Identity',
    'Financial Statement',
    'Legal Document',
    'Report',
    'Other',
  ];

  const toggleTag = (tag: Tag) => {
    const hasTag = file.tags.some((t) => t.id === tag.id);
    if (hasTag) {
      onUpdateTags(file.id, file.tags.filter((t) => t.id !== tag.id));
    } else {
      onUpdateTags(file.id, [...file.tags, tag]);
    }
  };

  const handleCreateTag = () => {
    if (newTagName.trim()) {
      onCreateTag(newTagName.trim(), newTagColor);
      setNewTagName('');
      setShowCreateTag(false);
    }
  };

  const isCompleted = file.status === 'Completed';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
    >
      <div className="flex items-start gap-4">
        {/* Icon */}
        <div className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm ${isCompleted ? 'bg-green-600' : 'bg-[#3da9e6]'}`}>
          {isCompleted ? (
            <CheckCircle2 className="w-7 h-7 text-white" />
          ) : (
            <FileText className="w-7 h-7 text-white" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* File name and remove */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1 min-w-0">
              <h4 className="text-gray-900 font-medium truncate mb-1">{file.file.name}</h4>
              <p className="text-sm text-gray-600">
                {(file.file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
            {!isUploading && (
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => onRemove(file.id)}
                className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-600 flex items-center justify-center transition-colors ml-3"
              >
                <X className="w-4 h-4" />
              </motion.button>
            )}
          </div>

          {/* Document Type Selector */}
          {!isUploading && (
            <div className="mb-3">
              <label className="text-xs text-gray-600 uppercase tracking-wider mb-2 block">
                Document Type
              </label>
              <select
                value={file.documentType || ''}
                onChange={(e) => onUpdateType(file.id, e.target.value as DocumentType)}
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-gray-900 text-sm focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100 transition-all"
              >
                <option value="">Select document type...</option>
                {documentTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Tags */}
          {!isUploading && (
            <div className="mb-3">
              <label className="text-xs text-gray-600 uppercase tracking-wider mb-2 block">
                Tags
              </label>
              <div className="flex flex-wrap gap-2">
                {file.tags.map((tag) => (
                  <motion.button
                    key={tag.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => toggleTag(tag)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium text-white flex items-center gap-1.5 shadow-sm"
                    style={{ backgroundColor: tag.color }}
                  >
                    {tag.name}
                    <X className="w-3 h-3" />
                  </motion.button>
                ))}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowTagMenu(!showTagMenu)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200 flex items-center gap-1.5 transition-colors"
                >
                  <Plus className="w-3 h-3" />
                  Add Tag
                </motion.button>
              </div>

              {/* Tag Menu */}
              {showTagMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-3 p-3 bg-gray-50 border border-gray-200 rounded-xl"
                >
                  <div className="flex flex-wrap gap-2 mb-3">
                    {availableTags.map((tag) => {
                      const isSelected = file.tags.some((t) => t.id === tag.id);
                      return (
                        <motion.button
                          key={tag.id}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => toggleTag(tag)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all shadow-sm ${
                            isSelected
                              ? 'text-white'
                              : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
                          }`}
                          style={isSelected ? { backgroundColor: tag.color } : {}}
                        >
                          {tag.name}
                        </motion.button>
                      );
                    })}
                  </div>

                  {!showCreateTag ? (
                    <button
                      onClick={() => setShowCreateTag(true)}
                      className="text-xs text-cyan-600 hover:text-cyan-700 flex items-center gap-1.5 font-medium"
                    >
                      <Plus className="w-3 h-3" />
                      Create new tag
                    </button>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newTagName}
                        onChange={(e) => setNewTagName(e.target.value)}
                        placeholder="Tag name..."
                        className="flex-1 px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-gray-900 text-xs focus:outline-none focus:border-cyan-400"
                      />
                      <input
                        type="color"
                        value={newTagColor}
                        onChange={(e) => setNewTagColor(e.target.value)}
                        className="w-10 h-8 rounded-lg cursor-pointer"
                      />
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleCreateTag}
                        className="px-3 py-1.5 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg text-xs font-medium transition-colors"
                      >
                        Create
                      </motion.button>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          )}

          {/* Progress */}
          {isUploading && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-gray-600">{file.status}</span>
                <span className="text-xs font-medium text-cyan-600">{file.progress}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${file.progress}%` }}
                  className="h-full bg-[#3da9e6] shadow-sm"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}