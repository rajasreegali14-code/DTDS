import { X, FileText, ShieldCheck, AlertTriangle, Copy, Eye, Hash } from 'lucide-react';
import { Document } from '../types/document';
import { Button } from './ui/Button';
import { RiskGauge } from './RiskGauge';
import * as React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface DocumentPreviewDrawerProps {
  document: Document | null;
  onClose: () => void;
}

export function DocumentPreviewDrawer({ document, onClose }: DocumentPreviewDrawerProps) {
  const [activeTab, setActiveTab] = React.useState<'preview' | 'evidence' | 'comparison' | 'keywords'>('preview');

  if (!document) return null;

  return (
    <AnimatePresence>
      {document && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-4xl bg-white shadow-2xl z-50 overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-white border-b border-border px-6 py-4 flex items-center justify-between z-10">
              <div className="flex items-center gap-4 flex-1">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: '#E6F0F7' }}
                >
                  <FileText className="w-6 h-6" style={{ color: '#003057' }} />
                </div>
                <div className="flex-1">
                  <h2 className="text-lg font-semibold">{document.name}</h2>
                  <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                    <span>{document.documentType}</span>
                    <span>•</span>
                    <span>{document.fileType}</span>
                    <span>•</span>
                    <span>{document.size}</span>
                    <span>•</span>
                    <span>{new Date(document.uploadDate).toLocaleDateString()}</span>
                  </div>
                </div>
                <RiskGauge score={document.reviewScore} size="md" showLabel={true} />
              </div>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            {/* Tabs */}
            <div className="border-b border-border px-6">
              <div className="flex gap-1">
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
                    activeTab === 'preview'
                      ? 'border-current'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                  style={activeTab === 'preview' ? { color: '#003057' } : {}}
                >
                  <Eye className="w-4 h-4 inline mr-2" />
                  Preview & Details
                </button>
                <button
                  onClick={() => setActiveTab('evidence')}
                  className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
                    activeTab === 'evidence'
                      ? 'border-current'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                  style={activeTab === 'evidence' ? { color: '#003057' } : {}}
                >
                  <AlertTriangle className="w-4 h-4 inline mr-2" />
                  Evidence ({document.evidences.length})
                </button>
                <button
                  onClick={() => setActiveTab('comparison')}
                  className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
                    activeTab === 'comparison'
                      ? 'border-current'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                  style={activeTab === 'comparison' ? { color: '#003057' } : {}}
                >
                  <Copy className="w-4 h-4 inline mr-2" />
                  Comparison
                </button>
                <button
                  onClick={() => setActiveTab('keywords')}
                  className={`px-4 py-3 text-sm font-medium transition-colors border-b-2 ${
                    activeTab === 'keywords'
                      ? 'border-current'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`}
                  style={activeTab === 'keywords' ? { color: '#003057' } : {}}
                >
                  <Hash className="w-4 h-4 inline mr-2" />
                  Keywords
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {activeTab === 'preview' && <PreviewTab document={document} />}
              {activeTab === 'evidence' && <EvidenceTab document={document} />}
              {activeTab === 'comparison' && <ComparisonTab document={document} />}
              {activeTab === 'keywords' && <KeywordsTab document={document} />}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function PreviewTab({ document }: { document: Document }) {
  return (
    <div className="space-y-6">
      {/* Document Preview */}
      <div className="border border-border rounded-xl p-8 bg-muted/10">
        <div className="aspect-[8.5/11] bg-white border border-border rounded-lg shadow-sm flex items-center justify-center">
          <div className="text-center text-muted-foreground">
            <FileText className="w-16 h-16 mx-auto mb-4 opacity-40" />
            <p className="text-sm">Document Preview</p>
            <p className="text-xs mt-1">{document.name}</p>
          </div>
        </div>
      </div>

      {/* Document Metadata */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 border border-border rounded-lg">
          <div className="text-sm text-muted-foreground mb-1">Document ID</div>
          <div className="font-medium">{document.id}</div>
        </div>
        <div className="p-4 border border-border rounded-lg">
          <div className="text-sm text-muted-foreground mb-1">Integrity Status</div>
          <div className="font-medium flex items-center gap-2">
            {document.integrityStatus === 'Verified' && (
              <ShieldCheck className="w-4 h-4 text-green-600" />
            )}
            {document.integrityStatus === 'High Risk' && (
              <AlertTriangle className="w-4 h-4 text-red-600" />
            )}
            {document.integrityStatus}
          </div>
        </div>
        <div className="p-4 border border-border rounded-lg">
          <div className="text-sm text-muted-foreground mb-1">Duplicate Status</div>
          <div className="font-medium">{document.duplicateStatus}</div>
        </div>
        <div className="p-4 border border-border rounded-lg">
          <div className="text-sm text-muted-foreground mb-1">Processing Status</div>
          <div className="font-medium text-green-600">{document.processingStatus}</div>
        </div>
      </div>
    </div>
  );
}

function EvidenceTab({ document }: { document: Document }) {
  if (document.evidences.length === 0) {
    return (
      <div className="text-center py-16">
        <ShieldCheck className="w-16 h-16 mx-auto mb-4 text-green-600 opacity-40" />
        <h3 className="text-lg font-medium mb-2">No Evidence Found</h3>
        <p className="text-muted-foreground">
          This document appears to be authentic with no signs of tampering.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-medium">Tampering Evidence</h3>
          <p className="text-sm text-muted-foreground mt-1">
            AI has identified {document.evidences.length} potential issue
            {document.evidences.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div
          className="px-4 py-2 rounded-lg text-sm font-medium"
          style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}
        >
          High Risk
        </div>
      </div>

      {document.evidences.map((evidence, index) => (
        <motion.div
          key={evidence.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="border border-border rounded-lg p-5 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: '#FEE2E2' }}
              >
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <h4 className="font-medium">{evidence.type}</h4>
                <p className="text-sm text-muted-foreground mt-0.5">{evidence.location}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm font-medium" style={{ color: '#003057' }}>
                {evidence.confidence}% Confidence
              </div>
              <div className="w-24 h-2 bg-muted rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${evidence.confidence}%`,
                    backgroundColor: '#003057',
                  }}
                />
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">{evidence.description}</p>
        </motion.div>
      ))}
    </div>
  );
}

function ComparisonTab({ document }: { document: Document }) {
  if (document.similarityStatus === 'Not Similar') {
    return (
      <div className="text-center py-16">
        <Copy className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-40" />
        <h3 className="text-lg font-medium mb-2">No Similar Documents</h3>
        <p className="text-muted-foreground">
          This document is unique with no similar matches found.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">Similar Documents Found</h3>
          <p className="text-sm text-muted-foreground mt-1">
            {document.matchedDocumentsCount} document
            {document.matchedDocumentsCount !== 1 ? 's' : ''} with {document.similarityPercentage}%
            similarity
          </p>
        </div>
      </div>

      {/* Side-by-side comparison */}
      <div className="grid grid-cols-2 gap-4">
        <div className="border border-border rounded-lg p-4">
          <div className="text-sm font-medium mb-3">Current Document</div>
          <div className="aspect-[8.5/11] bg-muted/30 rounded-lg flex items-center justify-center">
            <FileText className="w-12 h-12 text-muted-foreground opacity-40" />
          </div>
          <div className="mt-3 text-sm">{document.name}</div>
        </div>
        <div className="border border-border rounded-lg p-4">
          <div className="text-sm font-medium mb-3">Similar Document</div>
          <div className="aspect-[8.5/11] bg-muted/30 rounded-lg flex items-center justify-center relative">
            <FileText className="w-12 h-12 text-muted-foreground opacity-40" />
            <div
              className="absolute top-2 right-2 px-2 py-1 rounded text-xs font-medium"
              style={{ backgroundColor: '#E6F0F7', color: '#003057' }}
            >
              {document.similarityPercentage}% Match
            </div>
          </div>
          <div className="mt-3 text-sm text-muted-foreground">Similar_Document_Example.pdf</div>
        </div>
      </div>

      {/* Similarity breakdown */}
      <div className="border border-border rounded-lg p-5">
        <h4 className="font-medium mb-4">Similarity Analysis</h4>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">Content Similarity</span>
            <span className="text-sm font-medium" style={{ color: '#003057' }}>
              92%
            </span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{ width: '92%', backgroundColor: '#003057' }}
            />
          </div>

          <div className="flex items-center justify-between mt-4">
            <span className="text-sm">Structure Similarity</span>
            <span className="text-sm font-medium" style={{ color: '#003057' }}>
              85%
            </span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{ width: '85%', backgroundColor: '#003057' }}
            />
          </div>

          <div className="flex items-center justify-between mt-4">
            <span className="text-sm">Metadata Similarity</span>
            <span className="text-sm font-medium" style={{ color: '#003057' }}>
              78%
            </span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{ width: '78%', backgroundColor: '#003057' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function KeywordsTab({ document }: { document: Document }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">Keyword Compliance Analysis</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Whitelist keyword matching results
          </p>
        </div>
        <div
          className="px-4 py-2 rounded-lg text-sm font-medium"
          style={
            document.keywordCompliance === 'Fully Matched'
              ? { backgroundColor: '#DCFCE7', color: '#16A34A' }
              : document.keywordCompliance === 'Partially Matched'
              ? { backgroundColor: '#FFEDD5', color: '#EA580C' }
              : { backgroundColor: '#FEE2E2', color: '#DC2626' }
          }
        >
          {document.keywordCompliance}
        </div>
      </div>

      {/* Matched Keywords */}
      {document.matchedKeywords && document.matchedKeywords.length > 0 && (
        <div>
          <h4 className="font-medium mb-3 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-green-600" />
            Matched Keywords ({document.matchedKeywords.length})
          </h4>
          <div className="flex flex-wrap gap-2">
            {document.matchedKeywords.map((keyword, index) => (
              <div
                key={index}
                className="px-3 py-1.5 rounded-lg text-sm"
                style={{ backgroundColor: '#DCFCE7', color: '#16A34A' }}
              >
                {keyword}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Missing Keywords */}
      {document.missingKeywords && document.missingKeywords.length > 0 && (
        <div>
          <h4 className="font-medium mb-3 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            Missing Keywords ({document.missingKeywords.length})
          </h4>
          <div className="flex flex-wrap gap-2">
            {document.missingKeywords.map((keyword, index) => (
              <div
                key={index}
                className="px-3 py-1.5 rounded-lg text-sm"
                style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}
              >
                {keyword}
              </div>
            ))}
          </div>
          <div
            className="mt-4 p-4 rounded-lg border"
            style={{ backgroundColor: '#FEF2F2', borderColor: '#FCA5A5' }}
          >
            <p className="text-sm text-red-800">
              <strong>Compliance Warning:</strong> This document is missing required keywords. Review
              may be needed to ensure completeness and regulatory compliance.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
