import { LayoutGrid, List } from 'lucide-react';
import { motion } from 'motion/react';

interface ViewToggleProps {
  view: 'grid' | 'table';
  onViewChange: (view: 'grid' | 'table') => void;
}

export function ViewToggle({ view, onViewChange }: ViewToggleProps) {
  return (
    <div className="flex items-center gap-1 bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onViewChange('table')}
        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${
          view === 'table'
            ? 'bg-[#3da9e6] text-white shadow-sm'
            : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
        }`}
      >
        <List className="w-4 h-4" />
        Table
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => onViewChange('grid')}
        className={`px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${view === 'grid' ? 'bg-[#3da9e6] text-white shadow-sm' : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}`}
      >
        <LayoutGrid className="w-4 h-4" />
        Cards
      </motion.button>
    </div>
  );
}