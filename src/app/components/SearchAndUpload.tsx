import { Search, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface SearchAndUploadProps {
  onUploadClick: () => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
}

export function SearchAndUpload({ onUploadClick, searchQuery, onSearchChange }: SearchAndUploadProps) {
  return (
    <div className="pt-8 pb-6 bg-gray-50">
      <div className="px-8 max-w-7xl mx-auto">
        {/* Search and Actions */}
        <div className="flex items-center gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="flex-1 relative group"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-[#3da9e6] transition-colors" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search documents by name, ID, tags, or status..."
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-2xl text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-[#229aff] focus:ring-4 focus:ring-[#d8e5ff] transition-all shadow-sm"
            />
          </motion.div>

          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onUploadClick}
            className="px-8 py-3 bg-[#3da9e6] text-white rounded-2xl font-medium shadow-sm hover:shadow-md hover:bg-[#2d95cf] transition-all flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5" />
            Upload Documents
          </motion.button>
        </div>
      </div>
    </div>
  );
}