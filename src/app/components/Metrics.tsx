import { FileText, Shield, AlertTriangle, Copy, CheckCircle2, Activity, TrendingUp, TrendingDown } from 'lucide-react';
import { motion } from 'motion/react';

interface StatsCardProps {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  delay: number;
  color: string;
  trend?: { value: number; isUp: boolean };
  sparkline?: number[];
}

function StatsCard({ icon, label, value, delay, color, trend, sparkline }: StatsCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={{ scale: 1.02, y: -2 }}
      className="group relative"
    >
      <div 
        className="relative bg-white rounded-2xl p-6 group-hover:shadow-lg transition-all border-l-4 overflow-hidden"
        style={{ borderLeftColor: color }}
      >
        {/* Background accent */}
        <div 
          className="absolute top-0 right-0 w-32 h-32 opacity-5 rounded-full blur-2xl"
          style={{ backgroundColor: color }}
        />
        
        <div className="relative z-10">
          {/* Header with icon and trend */}
          <div className="flex items-start justify-between mb-4">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center shadow-sm"
              style={{ backgroundColor: color }}
            >
              {icon}
            </div>
            {trend && (
              <div className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold ${
                trend.isUp ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
              }`}>
                {trend.isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {Math.abs(trend.value)}%
              </div>
            )}
          </div>
          
          {/* Value */}
          <div className="text-4xl font-bold text-gray-900 mb-2">{value}</div>
          
          {/* Label */}
          <div className="text-sm font-medium text-gray-600 mb-3">{label}</div>
          
          {/* Mini sparkline */}
          {sparkline && (
            <div className="flex items-end gap-0.5 h-8">
              {sparkline.map((height, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ delay: delay + (i * 0.02), duration: 0.3 }}
                  className="flex-1 rounded-t"
                  style={{ 
                    backgroundColor: color,
                    opacity: 0.6,
                    minHeight: '4px'
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

interface MetricsProps {
  totalDocuments: number;
  analyzed: number;
  highRisk: number;
  duplicates: number;
  verified: number;
  avgReviewScore: number;
}

export function Metrics({ totalDocuments, analyzed, highRisk, duplicates, verified, avgReviewScore }: MetricsProps) {
  return (
    <div className="py-6 sm:py-8 bg-gray-50">
      <div className="px-4 sm:px-6 lg:px-8">
        {/* Metrics cards removed */}
      </div>
    </div>
  );
}