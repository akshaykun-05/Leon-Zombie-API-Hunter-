import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { activityData } from '../../data/mockData';

export const ActivityChart = () => {
  return (
    <div className="glass-panel p-6 h-full flex flex-col">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-white tracking-wide">API Activity Heatmap</h3>
          <p className="text-xs text-gray-400">Traffic analysis last 24h</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded bg-neon-green"></span> SAFE</div>
          <div className="flex items-center gap-2"><span className="w-2 h-2 rounded bg-neon-red shadow-[0_0_10px_#ff003c]"></span> ZOMBIE</div>
        </div>
      </div>
      
      <div className="flex-1 w-full min-h-[250px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorSafe" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00ff88" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="#00ff88" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorZombie" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ff003c" stopOpacity={0.5}/>
                <stop offset="95%" stopColor="#ff003c" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" vertical={false} />
            <XAxis dataKey="time" stroke="#4b5563" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#4b5563" fontSize={11} tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'rgba(10, 20, 35, 0.9)', border: '1px solid rgba(0, 247, 255, 0.2)', borderRadius: '8px' }}
              itemStyle={{ color: '#fff', fontSize: '13px' }}
              labelStyle={{ color: '#00f7ff', marginBottom: '5px' }}
            />
            <Area type="monotone" dataKey="safeCount" name="Safe Traffic" stroke="#00ff88" fillOpacity={1} fill="url(#colorSafe)" strokeWidth={2} />
            <Area type="monotone" dataKey="zombieTraffic" name="Zombie Hits" stroke="#ff003c" fillOpacity={1} fill="url(#colorZombie)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
