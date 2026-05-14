import * as React from 'react';
import { Calendar, Download, Eye, Copy, Check, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { motion } from 'motion/react';

interface LogFile {
  id: string;
  name: string;
  size: string;
  date: string;
}

export function AuditMonitoring() {
  const [startDate, setStartDate] = React.useState('');
  const [endDate, setEndDate] = React.useState('');
  const [selectedLog, setSelectedLog] = React.useState<LogFile | null>(null);
  const [isExpanded, setIsExpanded] = React.useState(true);
  const [copied, setCopied] = React.useState(false);
  const iframeRef = React.useRef<HTMLIFrameElement>(null);

  // Mock log files
  const logFiles: LogFile[] = [
    { id: '1', name: 'server-2026-02-18.log', size: '2.4 MB', date: '2026-02-18' },
    { id: '2', name: 'server-2026-02-17.log', size: '3.1 MB', date: '2026-02-17' },
    { id: '3', name: 'server-2026-02-16.log', size: '2.8 MB', date: '2026-02-16' },
    { id: '4', name: 'server-2026-02-15.log', size: '2.5 MB', date: '2026-02-15' },
    { id: '5', name: 'server-2026-02-14.log', size: '3.3 MB', date: '2026-02-14' },
  ];

  // Mock log content
  const mockLogContent = `[2026-02-18 08:23:15] INFO: Server started successfully
[2026-02-18 08:23:16] INFO: Database connection established
[2026-02-18 08:23:17] INFO: Loading document tampering detection modules
[2026-02-18 08:23:18] INFO: AI analysis engine initialized
[2026-02-18 08:25:42] INFO: Document uploaded - ID: DOC-2026-001
[2026-02-18 08:25:43] INFO: Starting integrity verification for DOC-2026-001
[2026-02-18 08:25:45] INFO: Metadata analysis complete - No anomalies detected
[2026-02-18 08:25:47] INFO: Content analysis complete - Review Score: 85
[2026-02-18 08:25:48] WARN: Potential tampering detected in DOC-2026-001
[2026-02-18 08:25:49] INFO: Evidence collected: Metadata inconsistency
[2026-02-18 08:25:50] INFO: Document processing complete - Status: Flagged
[2026-02-18 08:30:12] INFO: Document uploaded - ID: DOC-2026-002
[2026-02-18 08:30:13] INFO: Starting duplicate detection for DOC-2026-002
[2026-02-18 08:30:15] INFO: Similarity analysis complete - Match found: DOC-2025-876
[2026-02-18 08:30:16] INFO: Similarity percentage: 92%
[2026-02-18 08:30:17] WARN: Near duplicate detected - DOC-2026-002
[2026-02-18 08:35:28] INFO: User authentication successful - UserID: user-admin-001
[2026-02-18 08:35:30] INFO: User accessed document - DOC-2026-001
[2026-02-18 08:40:05] INFO: Keyword compliance check initiated - DOC-2026-003
[2026-02-18 08:40:07] INFO: Matched keywords: [confidential, proprietary, agreement]
[2026-02-18 08:40:08] INFO: Missing keywords: [signature, authorized]
[2026-02-18 08:40:09] WARN: Partial keyword compliance - DOC-2026-003
[2026-02-18 09:15:22] ERROR: Failed to process document - DOC-2026-004
[2026-02-18 09:15:23] ERROR: Exception: Unable to extract text from corrupted file
[2026-02-18 09:15:24] INFO: Document marked as processing failed - DOC-2026-004
[2026-02-18 09:30:45] INFO: Scheduled maintenance started
[2026-02-18 09:30:46] INFO: Database optimization in progress
[2026-02-18 09:35:12] INFO: Database optimization complete
[2026-02-18 09:35:13] INFO: Scheduled maintenance completed
[2026-02-18 10:20:18] INFO: Tenant created - TenantID: tenant-enterprise-042
[2026-02-18 10:20:19] INFO: Tenant configuration applied
[2026-02-18 10:25:33] INFO: User created - UserID: user-editor-156
[2026-02-18 10:25:34] INFO: User assigned to tenant - tenant-enterprise-042
[2026-02-18 11:40:27] INFO: Bulk document upload initiated - Count: 25
[2026-02-18 11:40:29] INFO: Processing documents in batch mode
[2026-02-18 11:45:15] INFO: Batch processing complete - 23 successful, 2 failed
[2026-02-18 12:00:00] INFO: Hourly statistics generated
[2026-02-18 12:00:01] INFO: Total documents processed today: 127
[2026-02-18 12:00:02] INFO: High risk documents: 18
[2026-02-18 12:00:03] INFO: Duplicates detected: 9
[2026-02-18 13:15:44] INFO: System backup initiated
[2026-02-18 13:20:22] INFO: System backup completed successfully
[2026-02-18 14:30:55] INFO: API request received - Endpoint: /api/documents/search
[2026-02-18 14:30:56] INFO: Query executed successfully - Results: 45 documents
[2026-02-18 15:45:10] WARN: High memory usage detected - 85%
[2026-02-18 15:45:11] INFO: Garbage collection triggered
[2026-02-18 15:45:15] INFO: Memory usage normalized - 62%
[2026-02-18 16:20:33] INFO: Document exported - DOC-2026-001
[2026-02-18 16:20:34] INFO: Export format: PDF with metadata report
[2026-02-18 17:00:00] INFO: Daily summary report generated
[2026-02-18 17:00:01] INFO: Total documents: 3,847
[2026-02-18 17:00:02] INFO: Active tenants: 42
[2026-02-18 17:00:03] INFO: Active users: 156`;

  const handleViewLog = () => {
    if (selectedLog) {
      // In a real implementation, this would load the actual log file
      const blob = new Blob([mockLogContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      
      if (iframeRef.current) {
        iframeRef.current.src = url;
      }
    }
  };

  const handleDownloadLog = () => {
    if (selectedLog) {
      const blob = new Blob([mockLogContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = selectedLog.name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const handleCopyLogs = async () => {
    try {
      await navigator.clipboard.writeText(mockLogContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy logs:', err);
    }
  };

  return (
    <div className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8">
      <h2 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-6">Audit & Monitoring</h2>

      {/* Date Range Selector and Actions */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Start Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-2" />
              Start Date
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
            />
          </div>

          {/* End Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <Calendar className="w-4 h-4 inline mr-2" />
              End Date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3da9e6] focus:border-transparent outline-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex items-end gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleViewLog}
              disabled={!selectedLog}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                selectedLog
                  ? 'bg-[#3da9e6] hover:bg-[#2d95cf] text-white'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Eye className="w-4 h-4" />
              View
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleDownloadLog}
              disabled={!selectedLog}
              className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                selectedLog
                  ? 'bg-white border border-gray-300 hover:bg-gray-50 text-gray-700'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed border border-gray-200'
              }`}
            >
              <Download className="w-4 h-4" />
              Download
            </motion.button>
          </div>
        </div>
      </div>

      {/* Log Files Section */}
      <div className="bg-white rounded-xl border border-gray-200 mb-6">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <FileText className="w-5 h-5 text-[#3da9e6]" />
            <h3 className="text-lg font-semibold text-gray-900">Server Log Files</h3>
            <span className="px-2 py-1 rounded-lg text-xs font-medium bg-gray-100 text-gray-700">
              {logFiles.length} files
            </span>
          </div>
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-gray-500" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-500" />
          )}
        </button>

        {isExpanded && (
          <div className="border-t border-gray-200">
            <div className="max-h-80 overflow-y-auto">
              {logFiles.map((log) => (
                <motion.button
                  key={log.id}
                  whileHover={{ backgroundColor: '#f9fafb' }}
                  onClick={() => setSelectedLog(log)}
                  className={`w-full px-6 py-3 flex items-center justify-between border-b border-gray-100 last:border-b-0 transition-colors ${
                    selectedLog?.id === log.id
                      ? 'bg-[#e8f5fc]'
                      : 'bg-white'
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${
                      selectedLog?.id === log.id ? 'bg-[#3da9e6]' : 'bg-gray-300'
                    }`} />
                    <div className="text-left">
                      <div className="text-sm font-medium text-gray-900">{log.name}</div>
                      <div className="text-xs text-gray-500">{log.date}</div>
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">{log.size}</div>
                </motion.button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Log Viewer */}
      {selectedLog && (
        <div className="bg-white rounded-xl border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-[#3da9e6]" />
              <h3 className="text-lg font-semibold text-gray-900">{selectedLog.name}</h3>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCopyLogs}
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors flex items-center gap-2"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-600" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Logs</span>
                </>
              )}
            </motion.button>
          </div>
          <div className="p-6">
            <iframe
              ref={iframeRef}
              title="Server Logs"
              className="w-full h-[600px] border border-gray-200 rounded-lg bg-gray-50 font-mono text-xs"
              sandbox="allow-same-origin"
            />
          </div>
        </div>
      )}

      {!selectedLog && (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Log File Selected</h3>
          <p className="text-sm text-gray-600">
            Select a log file from the list above to view its contents
          </p>
        </div>
      )}
    </div>
  );
}
