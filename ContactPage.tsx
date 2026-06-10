import React, { useState, useEffect, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Check, Copy, RefreshCw, Star, Info, Target, Settings, Globe } from 'lucide-react';

export default function ContactPage() {
  const [estimatorScale, setEstimatorScale] = useState<number>(150); // sessions in thousands
  const [estimatorComplexity, setEstimatorComplexity] = useState<number>(3); // Level 1-5
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    organization: '',
    techCategory: 'custom-software',
    details: '',
  });

  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<boolean>(false);
  const [activeLogs, setActiveLogs] = useState<string[]>([
    'Deployment budget profile established.',
    'Calculating estimated infrastructure cluster requirements...'
  ]);

  // Monthly estimate calculation
  const getEstCost = () => {
    const cost = (estimatorScale * 350) + (estimatorComplexity * 45000);
    return cost.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  };

  useEffect(() => {
    const logs = [
      `Scaling target calibrated to ${(estimatorScale * 1000).toLocaleString()} visitors/sec.`,
      `Architectural complexity aligned: Level L${estimatorComplexity} modern framework.`,
      `Required node allocation: appx ${(estimatorScale * 1.5).toFixed(0)} active nodes across zone bounds.`,
      `Profile optimization verified. Infrastructure budget optimized successfully.`
    ];
    setActiveLogs([
      'Deployment budget profile established.',
      'Calculating estimated infrastructure cluster requirements...',
      ...logs
    ]);
  }, [estimatorScale, estimatorComplexity]);

  const handleInputChange = (field: string, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <motion.div
      id="contact-page"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full text-zinc-800 font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      {/* Page Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto mb-12">
        <span className="text-[10px] font-mono tracking-widest text-[#1a56db] uppercase bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full font-bold inline-block">
          BUILD WITH CYGNATRIX
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-sans">
          Let’s discuss your project parameters.
        </h1>
        <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-sans">
          Adjust the slider controls to estimate your scale and system complexity. Our interactive guide calculates estimated ranges instantly and sends customized parameters direct to our engineers.
        </p>
      </div>

      {/* Main Form & Estimator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
        
        {/* Left Side: Interactive Sliders & Inputs (7 cols) */}
        <div className="lg:col-span-7 space-y-8 text-left">
          
          {/* Slider box */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/95 shadow-[0_4px_25px_rgba(0,0,0,0.01)] space-y-6">
            <span className="font-mono text-[9px] text-[#1a56db] font-bold block uppercase border-b border-slate-100 pb-2.5">
              interactive scope controls
            </span>

            {/* Scale Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-baseline font-sans text-xs">
                <span className="text-slate-500 font-bold uppercase tracking-wide">1. ANTICIPATED TRAFFIC TARGETS:</span>
                <span className="text-[#1a56db] font-mono font-extrabold">{(estimatorScale * 1000).toLocaleString()} users / min</span>
              </div>
              <input 
                type="range" 
                min="10" 
                max="1000" 
                step="10" 
                value={estimatorScale}
                onChange={(e) => setEstimatorScale(Number(e.target.value))}
                className="w-full h-1.5 rounded bg-slate-100 appearance-none cursor-ew-resize accent-[#1a56db]"
              />
              <div className="flex justify-between font-mono text-[8px] text-slate-400 font-bold">
                <span>10K USERS</span>
                <span>500K USERS</span>
                <span>1.0M+ USERS</span>
              </div>
            </div>

            {/* Complexity Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-baseline font-sans text-xs">
                <span className="text-slate-500 font-bold uppercase tracking-wide">2. CORE ARCHITECTURAL COMPLEXITY:</span>
                <span className="text-[#1a56db] font-mono font-extrabold">Level {estimatorComplexity} // {
                  estimatorComplexity === 1 ? 'Go/Rust Core API' :
                  estimatorComplexity === 2 ? 'Multi-Region DB Stack' :
                  estimatorComplexity === 3 ? 'AI API Neural Sync' :
                  estimatorComplexity === 4 ? 'Integrated Ledger Admin' :
                  'Global K8s Compute Mesh'
                }</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="5" 
                step="1" 
                value={estimatorComplexity}
                onChange={(e) => setEstimatorComplexity(Number(e.target.value))}
                className="w-full h-1.5 rounded bg-slate-100 appearance-none cursor-ew-resize accent-[#1a56db]"
              />
              <div className="flex justify-between font-mono text-[8px] text-slate-400 font-bold">
                <span>L1: BASIC REST API</span>
                <span>L3: CORE PLATFORM INTEGRATION</span>
                <span>L5: HIGHLY DISTRIBUTED MESH</span>
              </div>
            </div>
          </div>

          {/* Form wrapper */}
          <AnimatePresence mode="wait">
            {!formSubmitted ? (
              <form onSubmit={handleFormSubmit} className="space-y-4 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/95 shadow-[0_4px_25px_rgba(0,0,0,0.01)] text-left">
                <span className="font-mono text-[9px] text-[#1a56db] font-bold block uppercase border-b border-slate-100 pb-2.5 mb-2">
                  Visitor & Company credentials
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-500 uppercase font-sans font-extrabold tracking-wide">Your Full Name</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Elena Rostova" 
                      required
                      value={contactForm.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-xl p-3 text-slate-800 text-xs focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-500 uppercase font-sans font-extrabold tracking-wide">Business Email Address</label>
                    <input 
                      type="email" 
                      placeholder="e.g. contact@business.com" 
                      required
                      value={contactForm.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-xl p-3 text-slate-800 text-xs focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-500 uppercase font-sans font-extrabold tracking-wide">Company / Organization</label>
                    <input 
                      type="text" 
                      placeholder="e.g. StartUp Inc." 
                      value={contactForm.organization}
                      onChange={(e) => handleInputChange('organization', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-xl p-3 text-slate-800 text-xs focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] text-slate-500 uppercase font-sans font-extrabold tracking-wide">Technology Category</label>
                    <select 
                      value={contactForm.techCategory}
                      onChange={(e) => handleInputChange('techCategory', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-xl p-3 text-slate-600 text-xs focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-sans cursor-pointer"
                    >
                      <option value="custom-software">Custom Software & Web Design</option>
                      <option value="api-integration">API Integrations & Pipelines</option>
                      <option value="database-sync">Database Cloud Architecture</option>
                      <option value="mobile-dev">Native Mobile Applications</option>
                      <option value="e-commerce">E-Commerce & Retail Portal</option>
                      <option value="consulting">IT Strategy & Software Design</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] text-slate-500 uppercase font-sans font-extrabold tracking-wide">Brief Project Details</label>
                  <textarea 
                    rows={4} 
                    placeholder="Describe your current software requirements, timelines, or bottlenecks..." 
                    value={contactForm.details}
                    onChange={(e) => handleInputChange('details', e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-xl p-3 text-slate-800 text-xs focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-sans resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 font-bold text-sm text-white shadow-md transition-all duration-300 uppercase cursor-pointer text-center select-none"
                >
                  Submit Project Details
                </button>
              </form>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl p-8 border border-slate-200/95 shadow-lg text-center flex flex-col items-center justify-center min-h-[360px]"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4 select-none">
                  <Check className="w-6 h-6" />
                </div>
                
                <h3 className="text-xl font-extrabold text-slate-900 mb-2 font-sans tracking-tight">PROJECT PARAMETERS RECEIVED</h3>
                <p className="text-slate-600 text-sm max-w-sm leading-relaxed mb-6 font-sans">
                  Thank you! Your requirements have been dynamically submitted. Our engineering coordinators will review your parameters and get back to you shortly.
                </p>

                {/* Simulated Ledger Receipt */}
                <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-5 w-full text-left font-mono text-xs space-y-3 mb-6">
                  <div className="flex justify-between text-[8px] text-slate-400 font-bold border-b border-slate-200 pb-1.5">
                    <span>TRANSMISSION SUMMARY</span>
                    <span>RECEIPT CONFIRMED</span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-slate-400 font-sans text-xs">VISITOR NAME:</span>
                    <span className="text-slate-900 font-sans font-bold">{contactForm.name || 'Anonymous client'}</span>
                  </div>
                  <div className="flex justify-between items-baseline">
                    <span className="text-slate-400 font-sans text-xs">CALCULATED VALUE:</span>
                    <span className="text-blue-600 font-extrabold">L{estimatorComplexity} PROFILE</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-1.5 border-t border-slate-200">
                    <span className="text-slate-500 font-sans text-xs font-bold">ESTIMATED ANNUAL SCOPE:</span>
                    <span className="text-emerald-600 font-extrabold font-sans text-base">{getEstCost()}</span>
                  </div>
                </div>

                {/* Actions ledger */}
                <div className="flex gap-3 w-full">
                  <button
                    onClick={() => {
                      setCopiedKey(true);
                      setTimeout(() => setCopiedKey(false), 2000);
                    }}
                    className="flex-1 py-3 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 transition-colors flex items-center justify-center gap-1.5 font-sans text-xs font-bold cursor-pointer text-slate-700"
                  >
                    <span>{copiedKey ? 'COPIED!' : 'COPY RECEIPT'}</span>
                  </button>
                  
                  <button
                    onClick={() => {
                      setFormSubmitted(false);
                      setContactForm({
                        name: '',
                        email: '',
                        organization: '',
                        techCategory: 'custom-software',
                        details: '',
                      });
                    }}
                    className="py-3 px-5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-colors flex items-center justify-center font-sans text-xs font-bold cursor-pointer text-slate-550"
                  >
                    <RefreshCw className="w-4.5 h-4.5 text-slate-500" />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          
        </div>

        {/* Right Side: Estimated budgeting overview (5 cols) */}
        <div className="lg:col-span-5 h-full">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/95 shadow-[0_4px_25px_rgba(0,0,0,0.01)] text-left flex flex-col justify-between min-h-[440px]">
            
            <div className="space-y-6">
              <span className="text-[9px] font-mono tracking-widest text-[#1a56db] uppercase font-bold border-b border-slate-100 pb-2.5 block">
                BUDGETING CALCULATIONS
              </span>

              {/* Character logs */}
              <div className="space-y-3.5 pr-1 font-mono text-xs text-slate-600">
                {activeLogs.map((log, index) => (
                  <div key={index} className="flex gap-2 items-start leading-relaxed text-zinc-650">
                    <Check className="w-4.5 h-4.5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="font-sans text-xs leading-relaxed text-slate-700">{log}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price block */}
            <div className="pt-6 border-t border-slate-100 mt-6 text-left">
              <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase leading-none">PROJECTED DEPLOYMENT ESTIMATE:</span>
              <div className="flex justify-between items-baseline mt-2">
                <span className="text-slate-900 font-sans font-extrabold text-[#111827] text-base block leading-none">TOTAL SCOPE</span>
                <span className="text-emerald-600 font-sans font-extrabold text-3xl tracking-tight leading-none block select-all">
                  {getEstCost()}
                </span>
              </div>
              <span className="text-[8px] font-mono text-slate-400 block mt-2.5 uppercase leading-none">DETERMINED BASED ON SELECT COMPLEXITY STATS</span>
            </div>

          </div>
        </div>

      </div>

    </motion.div>
  );
}
