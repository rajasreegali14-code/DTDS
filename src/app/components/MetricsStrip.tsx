import { FileText, ShieldCheck, AlertTriangle, Copy, CheckCircle2, TrendingUp } from 'lucide-react';

interface MetricCard {
  label: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

interface MetricsStripProps {
  totalDocuments: number;
  analyzed: number;
  highRisk: number;
  duplicates: number;
  verified: number;
  avgReviewScore: number;
}

export function MetricsStrip({
  totalDocuments,
  analyzed,
  highRisk,
  duplicates,
  verified,
  avgReviewScore,
}: MetricsStripProps) {
  const metrics: MetricCard[] = [
    {
      label: 'Total Documents',
      value: totalDocuments,
      icon: <FileText className="w-5 h-5" />,
      color: '#003057',
      bgColor: '#E6F0F7',
    },
    {
      label: 'Documents Analyzed',
      value: analyzed,
      icon: <TrendingUp className="w-5 h-5" />,
      color: '#0066CC',
      bgColor: '#E6F2FF',
    },
    {
      label: 'High-Risk Documents',
      value: highRisk,
      icon: <AlertTriangle className="w-5 h-5" />,
      color: '#DC2626',
      bgColor: '#FEE2E2',
    },
    {
      label: 'Duplicate / Similar',
      value: duplicates,
      icon: <Copy className="w-5 h-5" />,
      color: '#EA580C',
      bgColor: '#FFEDD5',
    },
    {
      label: 'Verified / Safe',
      value: verified,
      icon: <CheckCircle2 className="w-5 h-5" />,
      color: '#16A34A',
      bgColor: '#DCFCE7',
    },
    {
      label: 'Avg Review Score',
      value: avgReviewScore.toFixed(1),
      icon: <ShieldCheck className="w-5 h-5" />,
      color: avgReviewScore > 60 ? '#DC2626' : avgReviewScore > 30 ? '#EA580C' : '#16A34A',
      bgColor: avgReviewScore > 60 ? '#FEE2E2' : avgReviewScore > 30 ? '#FFEDD5' : '#DCFCE7',
    },
  ];

  return (
    <div className="bg-white border-b border-border px-8 py-6">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {metrics.map((metric, index) => (
          <div
            key={index}
            className="p-4 rounded-xl border border-border/50 transition-all hover:shadow-md"
            style={{ backgroundColor: metric.bgColor }}
          >
            <div className="flex items-center gap-3 mb-2">
              <div
                className="p-2 rounded-lg"
                style={{ backgroundColor: 'rgba(255, 255, 255, 0.7)' }}
              >
                <div style={{ color: metric.color }}>{metric.icon}</div>
              </div>
            </div>
            <div className="text-2xl font-semibold" style={{ color: metric.color }}>
              {metric.value}
            </div>
            <div className="text-sm mt-1" style={{ color: metric.color, opacity: 0.8 }}>
              {metric.label}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
