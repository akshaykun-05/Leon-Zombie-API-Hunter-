import React from 'react';
import { Cpu, Activity, Search, ShieldCheck } from 'lucide-react';
import { cn } from '../../lib/utils';
import type { AgentStatus } from '../../data/mockData';

export const AgentCard: React.FC<{ agent: AgentStatus }> = ({ agent }) => {
  const getAgentStyles = () => {
    switch (agent.role) {
      case 'Detection': return { color: 'text-neon-blue', border: 'border-neon-blue/30', bg: 'bg-neon-blue/10', icon: Search };
      case 'Attack Sim': return { color: 'text-neon-purple', border: 'border-neon-purple/30', bg: 'bg-neon-purple/10', icon: Activity };
      case 'Honeypot': return { color: 'text-neon-red', border: 'border-neon-red/30', bg: 'bg-neon-red/10', icon: ShieldCheck };
      case 'Prediction': return { color: 'text-neon-green', border: 'border-neon-green/30', bg: 'bg-neon-green/10', icon: Cpu };
      default: return { color: 'text-gray-400', border: 'border-gray-700', bg: 'bg-gray-800', icon: Cpu };
    }
  };

  const { color, border, bg, icon: Icon } = getAgentStyles();

  return (
    <div className={cn("glass-panel p-5 relative overflow-hidden group hover:bg-white/[0.02] transition-colors", border)}>
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div className={cn("p-2 rounded border shrink-0", border, bg, color)}>
            <Icon size={20} />
          </div>
          <div className="min-w-0">
            <h4 className="text-white font-bold truncate">{agent.name}</h4>
            <span className={cn("text-xs font-medium tracking-wider uppercase truncate block", color)}>{agent.role}</span>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0 ml-2">
          <span className={cn("w-2 h-2 rounded-full shrink-0", agent.status === 'active' ? 'bg-neon-green animate-pulse' : agent.status === 'scanning' ? 'bg-neon-blue animate-bounce' : 'bg-gray-500')}></span>
          <span className="text-xs text-gray-400 uppercase whitespace-nowrap">{agent.status}</span>
        </div>
      </div>
      
      <div className="p-3 bg-black/40 rounded border border-white/5 font-mono text-xs text-gray-300 relative flex items-start">
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-cyan-500 to-transparent opacity-50"></div>
        <span className="text-neon-blue mr-2 shrink-0">&gt;</span>
        <span className="break-words flex-1 min-w-0">{agent.activity}</span>
      </div>
    </div>
  );
};
