import { AlertTriangle, CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export type RiskLevel = 'low' | 'medium' | 'high' | 'critical';

interface RiskBadgeProps {
  level: RiskLevel;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const riskConfig = {
  low: {
    label: 'Low Risk',
    icon: CheckCircle,
    className: 'risk-low',
  },
  medium: {
    label: 'Medium Risk',
    icon: AlertCircle,
    className: 'risk-medium',
  },
  high: {
    label: 'High Risk',
    icon: AlertTriangle,
    className: 'risk-high',
  },
  critical: {
    label: 'Critical',
    icon: XCircle,
    className: 'risk-critical',
  },
};

const sizeClasses = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-3 py-1',
  lg: 'text-base px-4 py-1.5',
};

export function RiskBadge({ level, showIcon = true, size = 'md' }: RiskBadgeProps) {
  const config = riskConfig[level];
  const Icon = config.icon;

  return (
    <span className={cn('risk-badge', config.className, sizeClasses[size])}>
      {showIcon && <Icon className="w-4 h-4" />}
      {config.label}
    </span>
  );
}
