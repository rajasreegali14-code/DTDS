import { Upload, Download } from 'lucide-react';
import { Button } from './ui/Button';
import { SearchBar } from './ui/SearchBar';

interface DocumentsHeaderProps {
  onUpload: () => void;
  onExport: () => void;
  onSearch: (query: string) => void;
  searchQuery: string;
  selectedCount: number;
}

export function DocumentsHeader({
  onUpload,
  onExport,
  onSearch,
  searchQuery,
  selectedCount,
}: DocumentsHeaderProps) {
  return (
    <div className="border-b border-border bg-white px-8 py-6">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h1 className="text-3xl tracking-tight mb-2" style={{ color: '#003057' }}>
            Documents
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            AI-powered document integrity platform with real-time risk detection, tampering
            analysis, similarity comparison, and compliance monitoring
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={onExport}
            disabled={selectedCount === 0}
            className="gap-2"
          >
            <Download className="w-4 h-4" />
            Export Selected {selectedCount > 0 && `(${selectedCount})`}
          </Button>
          <Button
            onClick={onUpload}
            className="gap-2"
            style={{ backgroundColor: '#003057' }}
          >
            <Upload className="w-4 h-4" />
            Upload Documents
          </Button>
        </div>
      </div>
      <SearchBar value={searchQuery} onChange={onSearch} />
    </div>
  );
}
