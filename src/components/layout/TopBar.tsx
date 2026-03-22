import { Bell, Search, User } from 'lucide-react';

export const TopBar = () => {
  return (
    <header className="h-20 ml-64 flex items-center justify-between px-8 border-b border-cyber-border/30 bg-black/40 backdrop-blur-md sticky top-0 z-30">
      <div className="flex items-center gap-4 flex-1">
        <div className="relative w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Search API endpoints, vulnerabilities..." 
            className="w-full bg-cyber-panel border border-cyber-border/30 text-sm rounded-full py-2 pl-10 pr-4 focus:outline-none focus:border-neon-blue/50 focus:ring-1 focus:ring-neon-blue/50 transition-all text-white placeholder-gray-500"
          />
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-neon-red/30 bg-neon-red/5">
          <span className="w-2 h-2 rounded-full bg-neon-red animate-pulse"></span>
          <span className="text-xs text-neon-red font-medium tracking-wider">3 CRITICAL</span>
        </div>

        <button className="relative p-2 text-gray-400 hover:text-neon-blue transition-colors group">
          <Bell size={20} className="group-hover:drop-shadow-neon-blue" />
          <span className="absolute top-1 right-2 w-2 h-2 bg-neon-blue rounded-full border border-cyber-bg"></span>
        </button>

        <div className="flex items-center gap-3 pl-6 border-l border-cyber-border/30">
          <div className="text-right hidden md:block">
            <p className="text-sm font-medium text-white">Cmdr. Redfield</p>
            <p className="text-xs text-neon-blue">Security Ops</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-cyber-panel border border-neon-blue/40 flex items-center justify-center text-neon-blue shadow-[0_0_15px_rgba(0,247,255,0.2)]">
            <User size={20} />
          </div>
        </div>
      </div>
    </header>
  );
};
