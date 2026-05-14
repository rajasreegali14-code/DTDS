interface RiskGaugeProps {
  score: number; // 0-100
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export function RiskGauge({ score, size = 'md', showLabel = true }: RiskGaugeProps) {
  const getRiskLevel = (score: number) => {
    if (score <= 30) return { label: 'Low Risk', color: '#16A34A', bgColor: '#DCFCE7' };
    if (score <= 60) return { label: 'Medium Risk', color: '#EA580C', bgColor: '#FFEDD5' };
    return { label: 'High Risk', color: '#DC2626', bgColor: '#FEE2E2' };
  };

  const risk = getRiskLevel(score);

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
  };

  const textSizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <div className="flex items-center gap-3">
      <div className="relative" style={{ width: 'fit-content' }}>
        {/* Background Circle */}
        <svg className={sizeClasses[size]} viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={risk.bgColor}
            strokeWidth="10"
          />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={risk.color}
            strokeWidth="10"
            strokeDasharray={`${(score / 100) * 283} 283`}
            strokeLinecap="round"
            transform="rotate(-90 50 50)"
            style={{ transition: 'stroke-dasharray 0.6s ease' }}
          />
        </svg>
        <div
          className={`absolute inset-0 flex items-center justify-center ${textSizeClasses[size]} font-semibold`}
          style={{ color: risk.color }}
        >
          {score}
        </div>
      </div>
      {showLabel && (
        <div>
          <div className={`${textSizeClasses[size]} font-medium`} style={{ color: risk.color }}>
            {risk.label}
          </div>
          <div className="text-xs text-muted-foreground">Review Score</div>
        </div>
      )}
    </div>
  );
}
