import { useEffect, useState } from 'react';

export const BloodPatches = () => {
  const [patches, setPatches] = useState<Array<{ id: number; left: number; top: number; rotate: number; scale: number; opacity: number }>>([]);
  
  useEffect(() => {
    // Generate organic blood patches mapped randomly
    const newPatches = Array.from({ length: 4 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      rotate: Math.random() * 360,
      scale: 0.8 + Math.random() * 2,
      opacity: 0.15 + Math.random() * 0.4
    }));
    setPatches(newPatches);
  }, []);
  
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden mix-blend-multiply opacity-90 transition-opacity duration-1000">
      <div className="absolute inset-0 bg-red-900/10 mix-blend-overlay"></div>
      
      {patches.map(patch => (
        <img 
          key={patch.id}
          src="/blood-splatter.png"
          alt=""
          className="absolute max-w-none transition-all duration-[10000ms] ease-in-out will-change-transform"
          style={{
            left: `${patch.left}%`,
            top: `${patch.top}%`,
            width: '400px',
            transform: `translate(-50%, -50%) rotate(${patch.rotate}deg) scale(${patch.scale})`,
            opacity: patch.opacity,
            filter: 'contrast(1.2) brightness(0.6) saturate(1.5)',
          }}
        />
      ))}
      
      {/* dynamic pulsating ambient blood overlay */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_50%_50%,_rgba(0,0,0,0)_0%,_rgba(255,0,0,0.15)_100%)] animate-pulse-slow"></div>
    </div>
  );
};
