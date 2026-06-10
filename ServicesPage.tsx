import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Check, ChevronRight, Layers, RotateCcw } from 'lucide-react';
import { servicesData } from '../data';
import { ServiceItem } from '../types';

export default function ServicesPage() {
  const [selectedService, setSelectedService] = useState<ServiceItem>(servicesData[0]);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  
  // Interactive Connection Sandbox state
  const [sandboxConcurrency, setSandboxConcurrency] = useState<number>(32);
  const [sandboxIsolation, setSandboxIsolation] = useState<'Standard' | 'Secure Virtual' | 'ISO-Isolated Crypt'>('Secure Virtual');
  const [sandboxHealth, setSandboxHealth] = useState<'STABLE' | 'OPTIMIZING' | 'MEASURING'>('STABLE');
  const [sandboxLogs, setSandboxLogs] = useState<string[]>([
    'SYS_SANDBOX_INITIALIZED: Listening on local system thread pool [127.0.0.1]',
    'SECURE_ROUTE: Established stable TLS pipeline connection with main active nodes.'
  ]);
  const [latencyCurve, setLatencyCurve] = useState<number>(0.038);

  const categories = ['all', 'core', 'ai', 'data', 'security', 'devops'];

  // Match categorizations
  const filteredServices = servicesData.filter(service => {
    if (activeCategory === 'all') return true;
    return service.category.toLowerCase() === activeCategory;
  });

  // Simulator loop updates on parameter change
  useEffect(() => {
    setSandboxHealth('OPTIMIZING');
    
    const baseLatency = 0.015;
    const concurrencyOverhead = (sandboxConcurrency / 128) * 0.04;
    const isolationSurcharge = 
      sandboxIsolation === 'Standard' ? 0.005 :
      sandboxIsolation === 'Secure Virtual' ? 0.022 : 0.054;
    
    const newLatency = Number((baseLatency + concurrencyOverhead + isolationSurcharge).toFixed(3));
    
    const logLine = `CALIBRATION: Thread concurrency set to ${sandboxConcurrency} active logical cores. Barrier Isolation raised to [${sandboxIsolation.toUpperCase()}]. Latency calibrated to ${newLatency}ms.`;
    
    setSandboxLogs(prev => [...prev.slice(-3), logLine]);

    const timer = setTimeout(() => {
      setLatencyCurve(newLatency);
      setSandboxHealth('STABLE');
    }, 500);

    return () => clearTimeout(timer);
  }, [sandboxConcurrency, sandboxIsolation, selectedService]);

  return (
    <motion.div
      id="services-page"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full text-slate-800 font-sans"
    >
      {/* Page Header */}
      <div className="relative py-12 text-center space-y-4 max-w-3xl mx-auto">
        <span className="text-[10px] font-mono tracking-widest text-[#1a56db] uppercase bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full font-bold inline-block">
          CYGNATRIX SOLUTIONS CATALOGUE
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-sans mt-2">
          High-performance IT services.
        </h1>
        <p className="text-slate-600 text-sm leading-relaxed max-w-2xl mx-auto font-sans">
          We construct specialized business modules engineered to scale securely. Integrated seamlessly with your core systems to deliver optimal longevity.
        </p>
      </div>

      {/* Category Selection Filter */}
      <div className="max-w-7xl mx-auto flex flex-wrap justify-center gap-2 mb-10 select-none px-6">
        {categories.map((cat) => (
          <button
            key={cat}
            id={`filter-btn-${cat}`}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 rounded-full font-sans text-xs uppercase tracking-wider border transition-all cursor-pointer ${
              activeCategory === cat
                ? 'bg-blue-600 text-white border-blue-600 font-bold shadow-sm'
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-950 hover:border-slate-350'
            }`}
          >
            {cat === 'all' ? 'Show All Services' : `${cat} modules`}
          </button>
        ))}
      </div>

      {/* Main Grid: Bento list left, Detail panel right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-7xl mx-auto px-6 mb-24">
        
        {/* Bento Service Cells List (Left 7 Columns) */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => {
              const isActive = selectedService.id === service.id;
              return (
                <motion.div
                  key={service.id}
                  id={`service-page-item-${service.id}`}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2, delay: idx * 0.03 }}
                  className={`p-6 rounded-3xl cursor-pointer text-left transition-all duration-300 relative border ${
                    isActive 
                      ? 'border-blue-600 bg-blue-50/25 shadow-sm' 
                      : 'bg-white border-slate-200/90 shadow-[0_2px_15px_rgba(0,0,0,0.01)] hover:border-slate-300 hover:shadow-sm'
                  }`}
                  onClick={() => setSelectedService(service)}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors border ${
                      isActive ? 'bg-blue-600 border-blue-600 text-white' : 'bg-slate-50 border-slate-200 text-blue-600'
                    }`}>
                      <Layers className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-slate-900 font-extrabold font-sans text-xs tracking-tight leading-tight">
                        {service.title}
                      </h4>
                      <span className="font-mono text-[8px] text-slate-400 uppercase tracking-widest mt-0.5 block font-bold">
                        {service.category} Specs
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-600 text-xs leading-normal line-clamp-3 font-sans">
                    {service.description}
                  </p>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-[9px] text-slate-400 font-mono">
                    <span>SECURITY VERIFICATION</span>
                    <span className="text-blue-600 font-bold">L4 MAXIMUM</span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* HUD Interactive Explorer Detail (Right 5 Columns) */}
        <div id="service-page-console" className="lg:col-span-5 h-full">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/95 shadow-sm relative flex flex-col justify-between min-h-[440px] text-left">
            <div>
              {/* Telemetry target notification */}
              <div className="flex items-center gap-2 mb-4 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit select-none">
                <span className="h-1.5 w-1.5 bg-blue-600 rounded-full inline-block animate-pulse" />
                <span className="font-mono text-[9px] tracking-wide text-blue-700 uppercase font-bold">
                  Active Service Overview
                </span>
              </div>

              {/* Title & Icon Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-md">
                  <Cpu className="w-6 h-6 shrink-0" />
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    {selectedService.title}
                  </h3>
                  <span className="font-mono text-[10px] text-slate-400 tracking-wider">
                    MODULE: {selectedService.id.toUpperCase()} // DEPLOYED
                  </span>
                </div>
              </div>

              {/* Service Detailed Narrative Description */}
              <p className="text-slate-650 text-xs sm:text-sm leading-relaxed mb-6 select-text font-sans">
                {selectedService.description}
              </p>

              {/* Functional endpoints details bullets */}
              <div className="space-y-2 mb-6">
                <span className="font-mono text-[9px] text-slate-400 block uppercase tracking-wider mb-2 font-bold">
                  Service Capabilities:
                </span>
                {selectedService.details.map((bullet, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                    <Check className="w-4 h-4 text-blue-600 shrink-0 mt-0.5 animate-pulse" />
                    <span className="select-text font-sans">{bullet}</span>
                  </div>
                ))}
              </div>

              {/* Stack items */}
              <div className="space-y-2">
                <span className="font-mono text-[9px] text-slate-400 block uppercase tracking-wider mb-2 font-bold">
                  Technologies Utilized:
                </span>
                <div className="flex flex-wrap gap-1.5 select-none">
                  {selectedService.techStack.map((tech, idx) => (
                    <span key={idx} className="bg-slate-50 border border-slate-200 text-[9px] font-mono text-slate-600 px-2.5 py-1 rounded-lg">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Ingress metric parameters */}
            <div className="mt-8 pt-5 border-t border-slate-100 flex justify-between items-center font-mono">
              <div>
                <span className="text-[8px] text-slate-400 block uppercase leading-none font-bold">{selectedService.metrics.label}</span>
                <span className="text-slate-800 text-xs font-bold font-mono mt-1 block">{selectedService.metrics.value}</span>
              </div>
              <a 
                href="#services-interactive-sandbox"
                className="font-sans text-xs font-bold text-blue-600 flex items-center gap-1 hover:gap-1.5 transition-all text-right uppercase"
              >
                Tune calibration parameters <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Interactive Subsystem Connection Sandbox section */}
      <div 
        id="services-interactive-sandbox" 
        className="py-20 bg-slate-50/50 border-t border-b border-slate-200/90 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          {/* Controls Panel Left (5 columns) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-[9px] font-mono tracking-widest text-blue-700 uppercase bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full font-bold inline-block">
                INTERACTIVE PERFORMANCE TESTBED
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-snug font-sans">
                Calibrate active service parameters
              </h3>
              <p className="text-slate-600 text-xs leading-relaxed font-sans">
                Adjust simulated system settings. See how modifying concurrency thread levels and upgrading active structural security layers dynamically impacts latency and operational speeds.
              </p>
            </div>

            {/* Live Sliders inside testing workspace */}
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm space-y-5">
              
              {/* Concurrency slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-baseline font-sans text-xs text-slate-600">
                  <span className="font-bold">SYSTEM THREAD CAPACITY:</span>
                  <span className="text-blue-600 font-mono font-extrabold">{sandboxConcurrency} active pools</span>
                </div>
                <input 
                  id="sandbox-concurrency-range"
                  type="range" 
                  min="8" 
                  max="128" 
                  step="8" 
                  value={sandboxConcurrency}
                  onChange={(e) => setSandboxConcurrency(Number(e.target.value))}
                  className="w-full h-1.5 rounded bg-slate-100 appearance-none cursor-ew-resize accent-blue-600"
                />
                <div className="flex justify-between font-mono text-[7px] text-slate-400 font-bold">
                  <span>8 THREADS</span>
                  <span>64 THREADS</span>
                  <span>128 THREADS</span>
                </div>
              </div>

              {/* Memory Isolation Selector radio */}
              <div className="space-y-2 font-sans">
                <span className="text-xs text-slate-600 block font-bold">CONTAINMENT ISOLATION MODE:</span>
                <div className="grid grid-cols-3 gap-2">
                  {(['Standard', 'Secure Virtual', 'ISO-Isolated Crypt'] as const).map((iso) => (
                    <button
                      key={iso}
                      id={`iso-selector-btn-${iso.replace(/ /g, '-')}`}
                      onClick={() => setSandboxIsolation(iso)}
                      className={`text-[8px] py-2 rounded-xl font-bold border uppercase tracking-wider text-center transition-colors cursor-pointer ${
                        sandboxIsolation === iso
                          ? 'bg-blue-50 border-blue-500 text-blue-700'
                          : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800 hover:border-slate-350'
                      }`}
                    >
                      {iso}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Graphical output feedback and status panel right (7 columns) */}
          <div className="lg:col-span-7 flex flex-col justify-between h-full">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm flex-grow flex flex-col justify-between min-h-[320px] font-sans">
              
              <div className="flex justify-between items-center text-[10px] text-slate-400 pb-3 border-b border-slate-100 mb-6 font-mono font-bold">
                <div className="flex items-center gap-1.5">
                  <span className={`h-2 w-2 rounded-full ${sandboxHealth === 'STABLE' ? 'bg-emerald-500' : 'bg-amber-400 animate-ping'} inline-block`} />
                  <span>CALIBRATOR TELEMETRY: {sandboxHealth}</span>
                </div>
                <span>INSTANCE ID: CY-781B</span>
              </div>

              {/* Graphic active display: custom real-time coordinate plotting */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                
                {/* Simulated Oscilloscope Waveform showing performance delay */}
                <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200 h-40 flex flex-col justify-between relative overflow-hidden text-left">
                  <span className="text-[8px] text-slate-400 block uppercase font-mono font-bold">Real-time simulated latency delay:</span>
                  
                  {/* Waveform graphic overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-70 pointer-events-none px-4">
                    <svg viewBox="0 0 200 40" className="w-full h-16 overflow-visible">
                      <path 
                        d={`M0 20 Q30 ${10 - latencyCurve * 50} 60 ${30 + latencyCurve * 50} T120 20 T180 20 L200 20`} 
                        fill="none" 
                        stroke="#1a56db" 
                        strokeWidth="2.5" 
                        className="animate-pulse"
                      />
                      {/* Subgrid line indicators */}
                      <line x1="0" y1="20" x2="200" y2="20" stroke="rgba(0,0,0,0.06)" strokeDasharray="3,3" />
                      <line x1="100" y1="0" x2="100" y2="40" stroke="rgba(0,0,0,0.06)" strokeDasharray="3,3" />
                    </svg>
                  </div>

                  <div className="flex justify-between items-baseline relative z-10 font-sans">
                    <span className="text-[9px] text-slate-400 font-mono font-bold">ESTIMATED DELAY</span>
                    <span className="text-3xl font-extrabold text-slate-900 tracking-tight">{latencyCurve} ms</span>
                  </div>
                </div>

                {/* Simulated log telemetry lines character block */}
                <div className="bg-slate-50 text-slate-600 rounded-2xl p-4 border border-slate-200 h-40 flex flex-col justify-between text-[10px] text-left">
                  <span className="text-[8px] text-slate-400 border-b border-slate-150 pb-1 mb-2 uppercase block font-mono font-bold">Active Parameter Log updates:</span>
                  <div className="space-y-1.5 flex-grow font-mono text-[9px] text-slate-500 select-text leading-relaxed">
                    {sandboxLogs.map((log, lIdx) => (
                      <p key={lIdx} className="line-clamp-2">
                        &gt; {log}
                      </p>
                    ))}
                  </div>
                </div>

              </div>

              {/* Status footer with connection button code */}
              <div className="pt-5 border-t border-slate-100 mt-6 flex justify-between items-center text-[10px] text-slate-400 flex-wrap gap-4 font-mono font-bold">
                <span className="uppercase">COMPLIANCE CODE: CYGNATRIX SECURE V-9</span>
                <button 
                  id="sandbox-reset-btn"
                  onClick={() => {
                    setSandboxConcurrency(32);
                    setSandboxIsolation('Secure Virtual');
                    setSandboxLogs([
                      'RESET_CMD: Sandbox configurations calibrated to secure default base.',
                      'SYS_SANDBOX_INITIALIZED: Listening on local system thread pool [127.0.0.1]'
                    ]);
                  }}
                  className="flex items-center gap-1 text-blue-600 hover:text-blue-800 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>RESET TERMINAL</span>
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
      
    </motion.div>
  );
}
