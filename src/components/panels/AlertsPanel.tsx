import { AlertTriangle, ShieldAlert, AlertCircle } from 'lucide-react';
import { mockVulnerabilities } from '../../data/mockData';
import { cn } from '../../lib/utils';

export const AlertsPanel = () => {
  return (
    <div className="glass-panel border-neon-red/20 shadow-[0_0_30px_rgba(255,0,60,0.05)] h-full flex flex-col">
      <div className="p-5 border-b border-cyber-border/30 flex items-center justify-between">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <ShieldAlert className="text-neon-red" size={20} />
          ACTIVE THREATS
        </h3>
        <span className="bg-neon-red/20 text-neon-red px-2 py-0.5 rounded text-xs font-bold border border-neon-red/30">
          {mockVulnerabilities.length} NEW
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-2 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-neon-red/5 to-transparent pointer-events-none"></div>
        {mockVulnerabilities.map((vuln) => (
          <div key={vuln.id} className="p-4 rounded border border-cyber-border/20 bg-black/40 hover:bg-black/60 transition-colors group">
            <div className="flex justify-between items-start mb-2">
              <span className={cn(
                "text-xs font-mono px-2 py-1 rounded flex items-center gap-1",
                vuln.severity === 'critical' ? 'bg-neon-red/20 text-neon-red border border-neon-red/40' :
                vuln.severity === 'high' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40' :
                'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40'
              )}>
                {vuln.severity === 'critical' ? <AlertTriangle size={12} /> : <AlertCircle size={12} />}
                {vuln.type}
              </span>
              <span className="text-[10px] text-gray-500 uppercase font-mono">Just Now</span>
            </div>
            <p className="text-sm text-gray-300 font-medium mb-1 truncate">{vuln.apiName}</p>
            <p className="text-xs text-gray-500">{vuln.description}</p>
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t border-cyber-border/30">
        <button className="w-full py-2 bg-neon-red/10 hover:bg-neon-red/20 text-neon-red border border-neon-red/50 rounded transition-all text-sm font-bold tracking-widest uppercase hover:shadow-[0_0_15px_rgba(255,0,60,0.3)]">
          Initiate Quarantine
        </button>
      </div>
    </div>
  );
};
