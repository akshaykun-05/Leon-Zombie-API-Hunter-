import { LayoutDashboard, FileText, Activity, ShieldAlert, Settings, Radical } from 'lucide-react';
import { cn } from '../../lib/utils';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Sidebar = ({ activeTab, onTabChange }: SidebarProps) => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard' },
    { icon: Activity, label: 'Network Log' },
    { icon: ShieldAlert, label: 'Threat Alerts' },
    { icon: FileText, label: 'Intel Reports' },
    { icon: Settings, label: 'System Config' },
  ];

  return (
    <aside className="w-64 h-screen fixed left-0 top-0 border-r border-cyber-border/30 bg-black/60 backdrop-blur-xl z-40 flex flex-col">
      <div className="p-6 flex items-center gap-3 border-b border-cyber-border/50">
        <div className="text-neon-blue drop-shadow-neon-blue">
          <Radical size={32} />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-widest text-white drop-shadow-neon-blue">LEON</h1>
          <p className="text-[10px] text-neon-blue tracking-widest uppercase">Zombie API Def</p>
        </div>
      </div>
      
      <nav className="flex-1 px-4 py-8 space-y-2">
        {navItems.map((item) => {
          const isActive = activeTab === item.label;
          return (
            <button
              key={item.label}
              onClick={() => onTabChange(item.label)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300",
                isActive 
                  ? "bg-neon-blue/10 text-neon-blue shadow-[inset_0_0_20px_rgba(0,247,255,0.1)] border border-neon-blue/30" 
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              <item.icon size={20} className={isActive ? "drop-shadow-neon-blue" : ""} />
              {item.label}
            </button>
          );
        })}
      </nav>
      
      <div className="p-6 border-t border-cyber-border/50">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse-slow"></div>
          <span className="text-xs text-neon-green tracking-wider">SYSTEM ONLINE</span>
        </div>
      </div>
    </aside>
  );
};
