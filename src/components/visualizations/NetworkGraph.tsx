import { useEffect, useState } from 'react';
import { mockAPIs } from '../../data/mockData';
import { cn } from '../../lib/utils';
import { Activity } from 'lucide-react';

interface Node {
  id: string;
  x: number;
  y: number;
  status: string;
}

export const NetworkGraph = () => {
  const [nodes, setNodes] = useState<Node[]>([]);
  
  useEffect(() => {
    // Generate pseudo-random positions for nodes
    const generated: Node[] = mockAPIs.map((api) => ({
      id: api.id,
      x: 20 + Math.random() * 60,
      y: 20 + Math.random() * 60,
      status: api.status,
    }));
    
    // Add central core node
    generated.push({ id: 'core', x: 50, y: 50, status: 'core' });
    setNodes(generated);
  }, []);

  return (
    <div className="glass-panel p-6 h-full flex flex-col relative overflow-hidden group">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-neon-blue/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="flex items-center justify-between mb-4 z-10 relative">
        <h3 className="text-lg font-bold text-white flex items-center gap-2">
          <Activity className="text-neon-blue" size={20} />
          Threat Topology
        </h3>
        <div className="px-3 py-1 bg-cyber-bg border border-neon-blue/30 text-neon-blue text-xs font-mono rounded-full animate-pulse-slow shadow-[0_0_10px_rgba(0,247,255,0.2)]">
          SCANNING CORE
        </div>
      </div>
      
      <div className="flex-1 w-full bg-cyber-bg/50 rounded-xl border border-white/5 relative border-grid grid grid-cols-6 grid-rows-6">
         {/* Simple Grid Background */}
        {Array.from({ length: 36 }).map((_, i) => (
          <div key={i} className="border-r border-b border-white/[0.02]"></div>
        ))}
        
        {/* Draw edges to core */}
        <svg className="absolute inset-0 w-full h-full z-0 pointer-events-none">
          {nodes.filter(n => n.id !== 'core').map((node, i) => (
            <line 
              key={`line-${i}`}
              x1="50%" 
              y1="50%" 
              x2={`${node.x}%`} 
              y2={`${node.y}%`}
              stroke={node.status === 'zombie' ? 'rgba(255, 0, 60, 0.4)' : node.status === 'risk' ? 'rgba(255, 255, 0, 0.3)' : 'rgba(0, 255, 136, 0.2)'}
              strokeWidth={node.status === 'zombie' ? "2" : "1"}
              strokeDasharray={node.status === 'zombie' ? "4 4" : "none"}
              className={node.status === 'zombie' ? 'animate-[dash_20s_linear_infinite]' : ''}
            />
          ))}
        </svg>

        {/* Nodes */}
        {nodes.map((node) => {
          const isCore = node.id === 'core';
          const size = isCore ? 'w-16 h-16' : 'w-4 h-4';
          const bg = isCore ? 'bg-black border-2 border-neon-blue' :
                     node.status === 'zombie' ? 'bg-neon-red shadow-[0_0_15px_#ff003c]' :
                     node.status === 'risk' ? 'bg-yellow-400 shadow-[0_0_10px_yellow]' : 'bg-neon-green shadow-[0_0_10px_#00ff88]';
          
          return (
            <div 
              key={node.id}
              className="absolute group/node z-10 hover:z-20 -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${node.x}%`, top: `${node.y}%` }}
            >
              {isCore && (
                <div className="absolute inset-0 bg-neon-blue rounded-full opacity-20 animate-ping"></div>
              )}
              <div className={cn("rounded-full flex items-center justify-center transition-transform hover:scale-150 cursor-pointer", size, bg)}>
                {isCore && <span className="font-bold text-neon-blue text-xs drop-shadow-md">LEON</span>}
              </div>
              
              {/* Tooltip on hover */}
              {!isCore && (
                <div className="absolute left-6 top-0 hidden group-hover/node:block bg-black/90 border border-cyber-border text-white text-[10px] whitespace-nowrap p-2 rounded shadow-xl z-30">
                  <p className="font-bold text-neon-blue mb-1">{mockAPIs.find(a => a.id === node.id)?.name}</p>
                  <p className="text-gray-400">Status: <span className="uppercase text-white">{node.status}</span></p>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  );
};
