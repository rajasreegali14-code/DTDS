export type DocumentType =
  | 'Receipt'
  | 'Contract'
  | 'Invoice'
  | 'Identity'
  | 'Financial Statement'
  | 'Legal Document'
  | 'Report'
  | 'Other';

export type FileType = 'PDF' | 'JPG' | 'PNG' | 'TIFF' | 'DOC' | 'DOCX';

export type IntegrityStatus = 'Verified' | 'Potentially Altered' | 'High Risk';

export type SimilarityStatus = 'Similar' | 'Not Similar' | 'Pending';

export type DuplicateStatus = 'Exact Duplicate' | 'Near Duplicate' | 'Unique';

export type KeywordCompliance = 'Fully Matched' | 'Partially Matched' | 'Missing Keywords';

export type AiAnalysisStatus = 'Passed' | 'Warning' | 'Failed';

export type AuditLogsStatus = 'Passed' | 'Warning' | 'Failed';

export type ProcessingStatus =
  | 'Uploading'
  | 'Integrity Analysis'
  | 'Duplicate & Similarity Check'
  | 'Keyword Analysis'
  | 'Completed';

export interface Evidence {
  id: string;
  type: string;
  description: string;
  confidence: number;
  location: string;
}

export interface Tag {
  id: string;
  name: string;
  color: string;
}

export interface Document {
  id: string;
  name: string;
  documentType: DocumentType;
  fileType: FileType;
  size: string;
  uploadDate: string;
  reviewScore: number; // 0-100, higher = higher risk
  integrityStatus: IntegrityStatus;
  similarityStatus: SimilarityStatus;
  similarityPercentage?: number;
  matchedDocumentsCount?: number;
  duplicateStatus: DuplicateStatus;
  duplicateCount?: number;
  keywordCompliance: KeywordCompliance;
  matchedKeywords?: string[];
  missingKeywords?: string[];
  aiAnalysisStatus: AiAnalysisStatus;
  aiAnalysisDetails?: string[];
  auditLogsStatus: AuditLogsStatus;
  auditLogsDetails?: string[];
  processingStatus: ProcessingStatus;
  evidences: Evidence[];
  thumbnailUrl?: string;
  tags: Tag[];
}

export interface UploadingFile {
  file: File;
  id: string;
  documentType?: DocumentType;
  tags: Tag[];
  progress: number;
  status: ProcessingStatus;
}