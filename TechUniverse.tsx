import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Cpu, Database, Network, Shield, Zap, Sparkles, Server } from 'lucide-react';
import { techUniverseNodes } from '../data';
import { TechnologyNode } from '../types';

export default function TechUniverse() {
  const [nodes, setNodes] = useState<TechnologyNode[]>(techUniverseNodes);
  const [activeNode, setActiveNode] = useState<TechnologyNode | null>(techUniverseNodes[0]);
  const [isRotating, setIsRotating] = useState<boolean>(true);
  const [sizeMultiplier, setSizeMultiplier] = useState(0.72);
  const requestRef = useRef<number | null>(null);

  // Monitor screen width for responsive orbital range
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 400) {
        setSizeMultiplier(0.38);
      } else if (window.innerWidth < 480) {
        setSizeMultiplier(0.44);
      } else if (window.innerWidth < 640) {
        setSizeMultiplier(0.55);
      } else {
        setSizeMultiplier(0.72);
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Animation loop for orbiting
  useEffect(() => {
    if (!isRotating) {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      return;
    }

    const updateOrbits = () => {
      setNodes((prevNodes) =>
        prevNodes.map((node) => {
          // Calculate new angle based on its individual speed
          const nextAngle = (node.angle + node.speed) % (Math.PI * 2);
          return {
            ...node,
            angle: nextAngle,
          };
        })
      );
      requestRef.current = requestAnimationFrame(updateOrbits);
    };

    requestRef.current = requestAnimationFrame(updateOrbits);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isRotating]);

  // Map category to a gorgeous neon icon
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Intelligence': return <Brain className="w-5 h-5" />;
      case 'Runtime': return <Zap className="w-5 h-5" />;
      case 'Data': return <Database className="w-5 h-5" />;
      case 'Hardware': return <Cpu className="w-5 h-5" />;
      case 'Infra': return <Server className="w-5 h-5" />;
      case 'Semantic': return <Sparkles className="w-5 h-5" />;
      case 'Realtime': return <Network className="w-5 h-5 text-cyan-400" />;
      default: return <Shield className="w-5 h-5" />;
    }
  };

  return (
    <div id="tech-universe-container" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-6 min-h-fit lg:min-h-[500px]">
      
      {/* LEFT COLUMN: Orbital Map (7 columns) */}
      <div className="lg:col-span-7 flex justify-center items-center relative aspect-square w-full max-w-[500px] mx-auto min-h-[300px] sm:min-h-[380px] md:min-h-[420px] lg:min-h-[500px]">
        {/* Background Atmosphere */}
        <div className="absolute w-[300px] h-[300px] rounded-full bg-blue-500/5 blur-3xl pointer-events-none select-none" />
        <div className="absolute w-[180px] h-[180px] rounded-full bg-cyan-500/5 blur-2xl pointer-events-none select-none" />

        {/* Orbit Tracks - Rescaled proportionally along with nodes */}
        <div 
          className="absolute rounded-full border border-slate-500/10 pointer-events-none select-none transition-all duration-300" 
          style={{ width: `${140 * sizeMultiplier / 0.72}px`, height: `${140 * sizeMultiplier / 0.72}px` }}
        />
        <div 
          className="absolute rounded-full border border-slate-500/10 pointer-events-none select-none transition-all duration-300" 
          style={{ width: `${200 * sizeMultiplier / 0.72}px`, height: `${200 * sizeMultiplier / 0.72}px` }}
        />
        <div 
          className="absolute rounded-full border border-dashed border-cyan-500/15 pointer-events-none select-none transition-all duration-300" 
          style={{ width: `${200 * 1.3 * sizeMultiplier / 0.72}px`, height: `${200 * 1.3 * sizeMultiplier / 0.72}px` }}
        />
        <div 
          className="absolute rounded-full border border-slate-500/5 pointer-events-none select-none transition-all duration-300" 
          style={{ width: `${320 * sizeMultiplier / 0.72}px`, height: `${320 * sizeMultiplier / 0.72}px` }}
        />

        {/* Center Pulser Core */}
        <div 
          className="absolute z-10 w-20 h-20 rounded-full flex flex-col items-center justify-center cursor-pointer transition-all duration-500"
          onClick={() => {
            setIsRotating(!isRotating);
            setActiveNode(null);
          }}
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.3) 0%, rgba(15,23,42,0.85) 70%)',
            border: isRotating ? '1px solid rgba(6,182,212,0.4)' : '1px solid rgba(239,68,68,0.4)',
            boxShadow: isRotating ? '0 0 30px rgba(6,182,212,0.25)' : '0 0 30px rgba(239,68,68,0.2)'
          }}
        >
          <motion.div 
            animate={{ scale: isRotating ? [1, 1.08, 1] : [1, 1.03, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="flex flex-col items-center gap-0.5"
          >
            <Cpu className={`w-6 h-6 ${isRotating ? 'text-cyan-400' : 'text-rose-400'}`} />
            <span className="font-mono text-[8px] text-white/50 tracking-wider">
              {isRotating ? 'SYNCED' : 'PAUSED'}
            </span>
          </motion.div>
        </div>

        {/* Orbit Spheres */}
        {nodes.map((node) => {
          // Adjust distance slightly for responsiveness
          const scaledDistance = node.distance * sizeMultiplier;
          
          // Orbital physics positioning
          const x = Math.cos(node.angle) * scaledDistance;
          const y = Math.sin(node.angle) * scaledDistance;
          const isActive = activeNode?.id === node.id;

          return (
            <div
              key={node.id}
              className="absolute transition-transform duration-75 cursor-pointer z-10"
              style={{
                transform: `translate(${x}px, ${y}px)`,
              }}
              onMouseEnter={() => {
                setIsRotating(false);
                setActiveNode(node);
              }}
              onMouseLeave={() => {
                setIsRotating(true);
              }}
            >
              {/* Laser Connector lines when hovered */}
              {isActive && (
                <svg className="absolute overflow-visible pointer-events-none z-0" style={{ transform: 'translate(-50%, -50%)', top: '50%', left: '50%' }}>
                  <line
                    x1={-x}
                    y1={-y}
                    x2={0}
                    y2={0}
                    stroke="rgba(6,182,212,0.7)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    className="animate-pulse"
                  />
                  <circle cx="0" cy="0" r="4" fill="#06b6d4" className="animate-ping" />
                </svg>
              )}

              {/* Sphere Node Button */}
              <div id={`node-btn-${node.id}`} className="relative flex items-center justify-center group">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isActive 
                      ? 'bg-cyan-500 text-black scale-125' 
                      : 'bg-black/80 border border-slate-700 hover:border-cyan-400 hover:scale-110 text-white/80'
                  }`}
                  style={{
                    boxShadow: isActive ? `0 0 20px ${node.color}` : 'none'
                  }}
                >
                  {getCategoryIcon(node.category)}
                </div>

                {/* Micro tooltip HUD */}
                <div className="absolute opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-300 bottom-10 bg-slate-900 border border-slate-800 rounded px-2 py-1 pointers-event-none pointer-events-none select-none">
                  <span className="font-mono text-[10px] text-zinc-300 whitespace-nowrap block">
                    {node.label}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* RIGHT COLUMN: Holographic Diagnostic Console (5 columns) */}
      <div className="lg:col-span-5">
        <AnimatePresence mode="wait">
          {activeNode ? (
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="glass-card rounded-xl p-5 border border-cyan-500/20 shadow-cyan-950/20 shadow-2xl relative"
            >
              {/* Corner crosshairs strictly matching Stripe & Linear */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5">
                <span className="flex h-2 w-2 relative">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    activeNode.status === 'active' ? 'bg-emerald-400' : 'bg-cyan-450'
                  }`} />
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${
                    activeNode.status === 'active' ? 'bg-emerald-500' : 'bg-cyan-500'
                  }`} />
                </span>
                <span className="font-mono text-[9px] tracking-wider text-white/50 uppercase">
                  {activeNode.status}
                </span>
              </div>

              {/* Tag / Category */}
              <span className="inline-block text-[9px] font-mono tracking-widest text-cyan-400 uppercase bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/30 mb-3">
                {activeNode.category} COMPONENT
              </span>

              {/* Title & Description */}
              <h4 className="text-xl font-bold font-sans tracking-tight text-white mb-2 flex items-center gap-2">
                {activeNode.label}
              </h4>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                {activeNode.details}
              </p>

              {/* Diagnostic Parameters Panel */}
              <div className="bg-slate-950/80 rounded border border-slate-800/80 p-3 mb-4 font-mono select-none">
                <span className="text-[10px] text-zinc-500 block border-b border-slate-900 pb-1.5 mb-2">
                  TELEMETRY SHUTTLE LOG:
                </span>
                <div id="tech-telemetry-panel" className="space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Node Sync Speed:</span>
                    <span className="text-cyan-400">{(activeNode.speed * 1000).toFixed(2)} Hz</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Sovereign Layer:</span>
                    <span className="text-white">L{activeNode.id.split('-')[1]} Indexer</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Latency Profile:</span>
                    <span className="text-emerald-400">&lt; 0.04ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">Virtual Distance:</span>
                    <span className="text-amber-500">{activeNode.distance} LY</span>
                  </div>
                </div>
              </div>

              {/* Real-time pulse trigger details */}
              <span className="text-[11px] text-slate-500 block leading-relaxed italic">
                *Hover or drag orbital nodes to isolate stream pipelines. Connected nodes automatically coordinate state synchronization via active WebRTC mesh clusters.
              </span>
            </motion.div>
          ) : (
            <div className="glass-card rounded-xl p-6 text-center flex flex-col items-center justify-center border border-slate-800/80 min-h-[290px] select-none">
              <Cpu className="w-10 h-10 text-slate-600 animate-pulse mb-3" />
              <h4 className="text-slate-400 font-bold mb-1">System Standby</h4>
              <p className="text-xs text-slate-500 max-w-[280px]">
                Hover over orbital technology domains to establish telemetry channels to the neural coordinate console.
              </p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
