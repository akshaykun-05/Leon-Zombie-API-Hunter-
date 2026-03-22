import React from 'react';
import { cn } from '../../lib/utils';
import { Shield, Zap, Skull, AlertOctagon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  type: 'safe' | 'risk' | 'zombie' | 'critical';
  trend?: string;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, type, trend, className }) => {
  const config = {
    safe: { icon: Shield, color: 'text-neon-green', border: 'border-neon-green/30', shadow: 'shadow-neon-green/10' },
    risk: { icon: Zap, color: 'text-[yellow]', border: 'border-[yellow]/30', shadow: 'shadow-[yellow]/10' },
    zombie: { icon: Skull, color: 'text-neon-purple', border: 'border-neon-purple/30', shadow: 'shadow-neon-purple/10' },
    critical: { icon: AlertOctagon, color: 'text-neon-red', border: 'border-neon-red/30', shadow: 'shadow-neon-red/10' },
  };

  const { icon: Icon, color, border, shadow } = config[type];

  return (
    <div className={cn('glass-panel p-6 flex items-start justify-between relative overflow-hidden group', border, shadow, className)}>
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/5 to-transparent rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-110 transition-transform duration-500"></div>
      
      <div>
        <h3 className="text-gray-400 text-sm font-medium uppercase tracking-wider mb-2">{title}</h3>
        <div className="flex items-baseline gap-2">
          <span className={cn('text-4xl font-bold drop-shadow-md', color)}>{value}</span>
          {trend && <span className={cn('text-sm', color)}>{trend}</span>}
        </div>
      </div>
      
      <div className={cn('p-3 rounded-lg bg-black/40 border border-white/5', color)}>
        <Icon size={24} />
      </div>
    </div>
  );
};
