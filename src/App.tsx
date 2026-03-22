import { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { StatCard } from './components/ui/StatCard';
import { AgentCard } from './components/ui/AgentCard';
import { NetworkGraph } from './components/visualizations/NetworkGraph';
import { ActivityChart } from './components/visualizations/ActivityChart';
import { AlertsPanel } from './components/panels/AlertsPanel';
import { mockAgents, mockAPIs, mockVulnerabilities } from './data/mockData';
import { motion, AnimatePresence } from 'framer-motion';
import { BloodPatches } from './components/visualizations/BloodPatches';

function App() {
  const [activeTab, setActiveTab] = useState('Dashboard');
  
  const safeCount = mockAPIs.filter(a => a.status === 'safe').length;
  const riskCount = mockAPIs.filter(a => a.status === 'risk').length;
  const zombieCount = mockAPIs.filter(a => a.status === 'zombie').length;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } },
    exit: { opacity: 0, transition: { duration: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: 'spring', bounce: 0.4 } }
  };

  const renderContent = () => {
    switch(activeTab) {
      case 'Dashboard':
        return (
          <motion.div 
            key="dashboard"
            variants={containerVariants} 
            initial="hidden" animate="show" exit="exit"
            className="max-w-7xl mx-auto space-y-6 pb-20"
          >
            <motion.div variants={itemVariants} className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-3xl font-extrabold text-white mb-2 drop-shadow-neon-blue flex items-center gap-3">
                  SYSTEM OVERVIEW
                  <span className="bg-neon-blue/10 text-neon-blue text-xs px-2 py-1 rounded border border-neon-blue/50 uppercase tracking-widest font-mono shadow-[0_0_10px_rgba(0,247,255,0.2)]">Live Data</span>
                </h2>
                <p className="text-gray-400">Real-time threat detection and AI defense orchestration.</p>
              </div>
              <div className="text-right">
                <div className="text-5xl font-mono font-bold text-neon-green drop-shadow-[0_0_15px_rgba(0,255,136,0.5)]">98<span className="text-2xl text-gray-500">/100</span></div>
                <p className="text-xs text-neon-green uppercase tracking-widest mt-1">Global Health Index</p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
              <StatCard title="Alive Endpoints" value={safeCount} type="safe" trend="+12%" />
              <StatCard title="Risky APIs" value={riskCount} type="risk" trend="-2%" />
              <StatCard title="Zombie APIs" value={zombieCount} type="zombie" trend="CRITICAL" className="animate-pulse shadow-[0_0_20px_rgba(183,66,255,0.2)]" />
              <StatCard title="Total Threats" value={mockVulnerabilities.length} type="critical" className="border-neon-red/50 bg-neon-red/5" />
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[400px]">
              <div className="lg:col-span-2"><NetworkGraph /></div>
              <div className="lg:col-span-1 h-full"><AlertsPanel /></div>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 h-[350px]"><ActivityChart /></div>
              
              <div className="lg:col-span-1 glass-panel p-6 overflow-hidden flex flex-col">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2 tracking-wide uppercase">
                  AI Agents Status
                </h3>
                <div className="space-y-4 flex-1 overflow-y-auto pr-2 custom-scrollbar">
                  {mockAgents.map(agent => <AgentCard key={agent.id} agent={agent} />)}
                </div>
              </div>
            </motion.div>
          </motion.div>
        );
      case 'Network Log':
        return (
          <motion.div key="network-log" variants={containerVariants} initial="hidden" animate="show" exit="exit" className="h-full flex flex-col space-y-6">
            <h2 className="text-2xl font-bold text-white mb-2 drop-shadow-neon-blue">NETWORK ACTIVITY LOG</h2>
            <div className="flex-1 min-h-[500px]"><ActivityChart /></div>
            <div className="glass-panel p-6 flex-1 overflow-y-auto">
              {mockAPIs.map(api => (
                 <div key={api.id} className="flex justify-between items-center border-b border-cyber-border/30 py-3 text-sm">
                   <span className="font-mono text-neon-blue">{api.name}</span>
                   <span className="text-gray-400">Calls: {api.calls}</span>
                   <span className={"font-bold uppercase " + (api.status === 'safe' ? 'text-neon-green' : api.status === 'risk' ? 'text-yellow-400' : 'text-neon-red')}>{api.status}</span>
                 </div>
              ))}
            </div>
          </motion.div>
        );
      case 'Intel Reports':
        return (
          <motion.div key="intel-reports" variants={containerVariants} initial="hidden" animate="show" exit="exit" className="flex flex-col h-full space-y-6">
            <h2 className="text-2xl font-bold text-white mb-2 drop-shadow-neon-blue">THREAT INTEL REPORTS</h2>
            <div className="glass-panel p-2 flex-1 flex flex-col items-center justify-center overflow-hidden border-neon-blue/40 shadow-[0_0_20px_rgba(0,247,255,0.1)] relative group">
              <div className="absolute top-4 left-4 flex gap-2">
                 <span className="w-3 h-3 rounded-full bg-red-500"></span>
                 <span className="w-3 h-3 rounded-full bg-yellow-400"></span>
                 <span className="w-3 h-3 rounded-full bg-green-500"></span>
              </div>
              <img 
                src="/intel-screenshot.png" 
                alt="Intel Screenshot" 
                className="max-h-full max-w-full rounded border border-cyber-border object-contain mt-4 group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </motion.div>
        );
      case 'Threat Alerts':
        return (
          <motion.div key="threat-alerts" variants={containerVariants} initial="hidden" animate="show" exit="exit" className="max-w-5xl mx-auto h-[80vh]">
            <h2 className="text-2xl font-bold text-white mb-6 drop-shadow-neon-blue">CRITICAL THREAT DASHBOARD</h2>
            <AlertsPanel />
          </motion.div>
        );
      default:
        return (
          <motion.div key="coming-soon" variants={containerVariants} initial="hidden" animate="show" exit="exit" className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-24 h-24 rounded border border-neon-blue/30 flex items-center justify-center mb-6 animate-pulse shadow-[0_0_30px_rgba(0,247,255,0.2)]">
              <span className="text-4xl text-neon-blue font-mono font-bold">?</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white mb-4">{activeTab.toUpperCase()}</h2>
            <p className="text-neon-blue bg-neon-blue/10 px-4 py-2 border border-neon-blue/30 rounded uppercase tracking-widest text-sm">Module initializing... Access Restricted</p>
          </motion.div>
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-transparent text-gray-200 overflow-hidden font-sans relative">
      <BloodPatches />
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 ml-64 flex flex-col h-screen overflow-hidden relative">
        <TopBar />
        <div className="flex-1 overflow-y-auto p-8 scrollbar-hide relative z-10">
          <AnimatePresence mode="wait">
            {renderContent()}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}

export default App;
