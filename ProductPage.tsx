import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Layout, Server, Cpu, Check, Play, Pause, ArrowRight, Star, Globe, TrendingUp } from 'lucide-react';
import ShowcaseCharts from './ShowcaseCharts';

interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  specs: {
    technology: string;
    performance: string;
    capability: string;
    compliance: string;
  };
  liveMetrics: {
    labels: string[];
    dataPoints: number[];
    impactValue: string;
    impactLabel: string;
    color: string;
  };
}

const productsData: ProductItem[] = [
  {
    id: 'sovereign-erp',
    name: 'Sovereign ERP System',
    tagline: 'Reliable, highly available real-time double-entry ledger database systems.',
    description: 'A transaction ledger database designed for multi-region business deployments. Guarantees linearizable consistency, automated auditable transaction logs, and real-time financial tracking for modern operations.',
    features: [
      'Multi-region real-time database synchronization',
      'Tamper-evident transaction tracking and logs',
      'Automated double-ledger verification systems',
      'High-speed disaster recovery in under 200ms'
    ],
    specs: {
      technology: 'SQL Core / TypeSafe API',
      performance: '240,000 queries/sec',
      capability: 'Enterprise Scalability Bounds',
      compliance: 'ISO-27001 / SOC 2 Standard'
    },
    liveMetrics: {
      labels: ['09:00', '11:00', '13:00', '15:00', '17:00', '19:00'],
      dataPoints: [48, 62, 85, 94, 73, 98],
      impactValue: '99.99% Uptime',
      impactLabel: 'Average System Availability',
      color: '#2563eb'
    }
  },
  {
    id: 'swanflow-sync',
    name: 'Flow Telemetry Engine',
    tagline: 'High-speed event processing, queue management, and notification delivery.',
    description: 'An asynchronous telemetry gateway engineered to process massive WebSocket and IoT sensor payloads. Translates high-density streams into structured analytical dashboards with sub-millisecond roundtrip speeds.',
    features: [
      'Multi-protocol message encapsulation (REST, gRPC, WebSockets)',
      'Sub-15ms message dispatch and delivery latency',
      'Fully self-optimizing thread pool allocation',
      'Resilient automatic buffer recovery on node restart'
    ],
    specs: {
      technology: 'Go / Node / Custom Kernels',
      performance: '520,000 messages/sec',
      capability: 'Real-Time Edge Synchronization',
      compliance: 'ISO-9001 / GDPR Aligned'
    },
    liveMetrics: {
      labels: ['09:00', '11:00', '13:00', '15:00', '17:00', '19:00'],
      dataPoints: [120, 150, 310, 480, 240, 510],
      impactValue: '5.2M events/s',
      impactLabel: 'Peak Broadcast Capacity',
      color: '#4f46e5'
    }
  },
  {
    id: 'llm-shield',
    name: 'On-Prem Secure AI Vault',
    tagline: 'Completely private regional intelligence pipelines with zero trace leaks.',
    description: 'A securely sandboxed generative assistant framework deployed within local cluster boundaries. Ensures high compliance and prevents data leakages by providing strict on-prem text summarization and indexing.',
    features: [
      'Strictly offline model running framework',
      'Zero remote analytic telemetry feedback loop',
      'Dynamic output streaming buffer management',
      'Standardized compliance injection prevention checks'
    ],
    specs: {
      technology: 'Python Framework / TS Core',
      performance: '8,400 tokens/sec',
      capability: 'Safe Sandbox Memory Allocation',
      compliance: 'HIPAA & GDPR Compliant'
    },
    liveMetrics: {
      labels: ['09:00', '11:00', '13:00', '15:00', '17:00', '19:00'],
      dataPoints: [23, 44, 41, 56, 82, 88],
      impactValue: '100% Secure',
      impactLabel: 'Zero Remote Pipeline Calls',
      color: '#0d9488'
    }
  }
];

export default function ProductPage() {
  const [selectedProduct, setSelectedProduct] = useState<ProductItem>(productsData[0]);
  const [workloadScale, setWorkloadScale] = useState<'normal' | 'optimized' | 'maximum'>('optimized');
  const [activeTrafficValue, setActiveTrafficValue] = useState<number>(100);
  const [memoryUsage, setMemoryUsage] = useState<number>(34);
  const [simulationRunning, setSimulationRunning] = useState<boolean>(true);

  useEffect(() => {
    if (!simulationRunning) return;

    const interval = setInterval(() => {
      const baseMult = workloadScale === 'normal' ? 0.4 : workloadScale === 'optimized' ? 1.0 : 1.7;
      const randValue = Math.floor((100 + Math.random() * 40) * baseMult);
      const randMem = Math.min(98, Math.max(12, Math.floor((30 + Math.random() * 12) * baseMult)));
      
      setActiveTrafficValue(randValue);
      setMemoryUsage(randMem);
    }, 2000);

    return () => clearInterval(interval);
  }, [workloadScale, selectedProduct, simulationRunning]);

  return (
    <motion.div
      id="product-page"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full text-zinc-800 font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      {/* Page Heading */}
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
        <span className="text-[10px] font-mono tracking-widest text-[#1a56db] uppercase bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full font-bold inline-block">
          OUR ENTERPRISE SOLUTIONS
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-sans">
          Custom software for absolute growth.
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-sans">
          We design and deploy modern, high-performance web applications, reliable APIs, and private databases. Explore our standard product suites and view live simulated throughput diagnostics below.
        </p>
      </div>

      {/* Tabs list (Single row clickable tab system) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        {productsData.map((prod) => {
          const isActive = selectedProduct.id === prod.id;
          return (
            <div
              key={prod.id}
              id={`prod-card-${prod.id}`}
              onClick={() => setSelectedProduct(prod)}
              className={`p-6 rounded-2xl cursor-pointer text-left transition-all duration-300 border ${
                isActive
                  ? 'border-blue-500 bg-white shadow-md ring-1 ring-blue-500/10'
                  : 'bg-white border-slate-200/90 hover:border-slate-350 hover:bg-slate-50/50'
              }`}
            >
              <span className="font-mono text-[9px] text-blue-600 uppercase tracking-widest block mb-1 font-bold">
                SYSTEM MODULE KEY
              </span>
              <h3 className="text-base font-extrabold text-[#111827] tracking-tight font-sans">
                {prod.name}
              </h3>
              <p className="text-slate-500 text-xs mt-2 leading-relaxed line-clamp-2">
                {prod.tagline}
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex justify-between items-center text-[10px] font-mono font-bold text-slate-400">
                <span>KPI STATUS:</span>
                <span className="text-blue-600 font-extrabold font-mono">
                  {prod.liveMetrics.impactValue}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Product breakdown bento details */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Deep Specs info panel (7 cols) */}
        <div className="lg:col-span-7 space-y-8 text-left bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-[0_4px_25px_rgba(0,0,0,0.01)]">
          <div className="space-y-4">
            <span className="text-[10px] font-mono tracking-widest text-[#1a56db] uppercase bg-blue-50 border border-blue-100 px-2.5 py-1 rounded font-bold inline-block">
              MODULE OVERVIEW
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight font-sans">
              {selectedProduct.name}
            </h2>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              {selectedProduct.description}
            </p>
          </div>

          {/* Features checkmark grid */}
          <div className="space-y-4 pt-2">
            <span className="font-mono text-[9px] text-slate-400 font-bold block uppercase tracking-wider">
              INCLUDED SYSTEM FEATURES:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {selectedProduct.features.map((feat, idx) => (
                <div key={idx} className="flex gap-2.5 items-start text-xs text-slate-600">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <span className="font-sans leading-relaxed pt-0.5">{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Specifications metrics boxes */}
          <div className="space-y-4 pt-4 border-t border-slate-100">
            <span className="font-mono text-[9px] text-slate-400 font-bold block uppercase tracking-wider">
              TECHNICAL ARCHITECTURE:
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 font-mono">
                <span className="text-[8px] text-slate-500 uppercase block">TECHNOLOGY</span>
                <span className="text-[#111827] text-xs font-extrabold font-sans mt-1.5 block leading-tight">{selectedProduct.specs.technology}</span>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 font-mono">
                <span className="text-[8px] text-slate-500 uppercase block">PEAK RATIO</span>
                <span className="text-[#111827] text-xs font-extrabold font-sans mt-1.5 block leading-tight">{selectedProduct.specs.performance}</span>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 font-mono">
                <span className="text-[8px] text-slate-500 uppercase block">CAPABILITY CLASS</span>
                <span className="text-[#111827] text-xs font-extrabold font-sans mt-1.5 block leading-tight">{selectedProduct.specs.capability}</span>
              </div>
              <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 font-mono">
                <span className="text-[8px] text-slate-500 uppercase block">COMPLIANCES</span>
                <span className="text-[#111827] text-xs font-extrabold font-sans mt-1.5 block leading-tight">{selectedProduct.specs.compliance}</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <a
              href="#parent-contact"
              onClick={(e) => {
                e.preventDefault();
                const footerForm = document.getElementById('parent-contact');
                if (footerForm) {
                  footerForm.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="inline-flex items-center gap-1.5 font-sans font-bold text-sm text-[#1a56db] hover:text-blue-800 transition-colors"
            >
              <span>Inquire regarding {selectedProduct.name} deployment</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Live diagnostic metrics display console (5 cols) */}
        <div className="lg:col-span-5 h-full">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-[0_4px_25px_rgba(0,0,0,0.01)] flex flex-col justify-between min-h-[440px] text-left">
            
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-2 border-b border-slate-100">
                <span className="text-[9px] font-mono tracking-widest text-[#1a56db] uppercase font-bold">
                  SIMULATION DECK
                </span>
                
                <button
                  onClick={() => setSimulationRunning(!simulationRunning)}
                  className="flex items-center gap-1.5 text-[9px] font-mono font-bold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer bg-slate-50 border border-slate-200/60 px-2 py-1 rounded"
                >
                  {simulationRunning ? (
                    <>
                      <Pause className="w-3 h-3 text-slate-600" />
                      <span>PAUSE FEED</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3 h-3 text-emerald-600" />
                      <span>RUN FEED</span>
                    </>
                  )}
                </button>
              </div>

              {/* Workload control scale buttons */}
              <div className="bg-slate-50 rounded-2xl border border-slate-200/60 p-4 space-y-4">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-mono text-[9px] font-bold uppercase">WORKLOAD LEVEL:</span>
                  <div className="flex gap-1">
                    {(['normal', 'optimized', 'maximum'] as const).map((scale) => (
                      <button
                        key={scale}
                        onClick={() => {
                          setWorkloadScale(scale);
                          if (!simulationRunning) setSimulationRunning(true);
                        }}
                        className={`text-[8px] font-mono font-bold px-2 py-0.5 rounded uppercase transition-colors cursor-pointer border ${
                          workloadScale === scale
                            ? 'bg-blue-600 border-blue-600 text-white shadow-sm'
                            : 'bg-white border-slate-200 text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        {scale}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Simulated live status counters */}
                <div className="grid grid-cols-2 gap-3 pt-1 text-[10px]">
                  <div className="bg-white border border-slate-200/80 p-2.5 rounded-xl">
                    <span className="text-slate-400 text-[8px] font-mono block leading-none">THROUGHPUT RATIO:</span>
                    <span className="text-slate-900 font-extrabold text-sm font-sans mt-1.5 block">
                      {(activeTrafficValue * 1234).toLocaleString()}/s
                    </span>
                  </div>
                  <div className="bg-white border border-slate-200/80 p-2.5 rounded-xl">
                    <span className="text-slate-400 text-[8px] font-mono block leading-none">MEMORY BUFFER:</span>
                    <div className="flex justify-between items-baseline mt-1.5">
                      <span className="text-slate-900 font-extrabold text-sm font-sans block">
                        {memoryUsage}%
                      </span>
                      <span className={`text-[8px] font-mono font-bold ${memoryUsage > 75 ? 'text-amber-600' : 'text-emerald-600'}`}>
                        {memoryUsage > 75 ? 'PEAK' : 'NORMAL'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* High-quality lightweight SVG layout chart */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/60 shadow-inner">
                <ShowcaseCharts 
                  labels={selectedProduct.liveMetrics.labels}
                  dataPoints={selectedProduct.liveMetrics.dataPoints.map(v => 
                    Math.floor(v * (workloadScale === 'normal' ? 0.5 : workloadScale === 'optimized' ? 1.0 : 1.6))
                  )}
                  accentColor={selectedProduct.liveMetrics.color}
                />
              </div>
            </div>

            {/* Performance health status */}
            <div className="pt-4 border-t border-slate-100 flex justify-between items-center text-xs mt-4">
              <div>
                <span className="text-[8px] font-mono text-slate-400 block uppercase leading-none">ASSURED METRIC RANGE:</span>
                <span className="text-[10px] text-slate-700 font-sans font-bold block mt-1 leading-none">{selectedProduct.liveMetrics.impactLabel}</span>
              </div>
              <span className="text-emerald-600 font-mono text-base font-extrabold">
                {selectedProduct.liveMetrics.impactValue}
              </span>
            </div>

          </div>
        </div>

      </div>

      {/* Trust & compliance credentials footer metrics */}
      <div className="bg-blue-50/50 border border-blue-100 rounded-3xl p-8 text-left mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-2">
          <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
            <TrendingUp className="w-5 h-5" />
          </div>
          <h4 className="font-extrabold text-slate-900 font-sans text-sm">Active-Active Redundancy</h4>
          <p className="text-slate-600 text-xs leading-relaxed">
            Data keeps syncing flawlessly across nodes. Avoids server split-brain and ensures sub-millisecond recovery times during unexpected traffic surges.
          </p>
        </div>

        <div className="space-y-2">
          <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
            <Cpu className="w-5 h-5" />
          </div>
          <h4 className="font-extrabold text-slate-900 font-sans text-sm">Rigorous System Safety</h4>
          <p className="text-slate-600 text-xs leading-relaxed">
            We automate comprehensive stress and boundary tests before compiling any software releases, eliminating runtime crashes and stabilizing service delivery.
          </p>
        </div>

        <div className="space-y-2">
          <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
            <Server className="w-5 h-5" />
          </div>
          <h4 className="font-extrabold text-slate-900 font-sans text-sm">Private Secure Infrastructure</h4>
          <p className="text-slate-600 text-xs leading-relaxed">
            Logical namespaces run separate from remote channels, completely protecting proprietary client data assets from unauthorized scraping algorithms.
          </p>
        </div>
      </div>

    </motion.div>
  );
}
