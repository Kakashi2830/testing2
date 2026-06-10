import React, { useState, useEffect, useRef, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { 
  servicesData, 
  projectsData, 
  statisticsData, 
  testimonialsData, 
  faqData 
} from './data';
import { ServiceItem, ProjectItem } from './types';
import AICoreScatter from './components/AICoreScatter';
import TechUniverse from './components/TechUniverse';
import ShowcaseCharts from './components/ShowcaseCharts';
import CygnatrixLogo from './components/CygnatrixLogo';
import CygnatrixBlog from './components/CygnatrixBlog';
import AboutPage from './components/AboutPage';
import ServicesPage from './components/ServicesPage';
import ProductPage from './components/ProductPage';
import ContactPage from './components/ContactPage';
import { DottedSurface } from './components/ui/dotted-surface';

// Dynamic icon mapper component
function DynamicIcon({ name, className = 'w-6 h-6' }: { name: string; className?: string }) {
  const IconComponent = (Icons as any)[name];
  if (!IconComponent) return <Icons.Compass className={className} />;
  return <IconComponent className={className} />;
}

export default function App() {
  // Navigation States
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePage, setActivePage] = useState<'all' | 'about' | 'services' | 'product' | 'blog' | 'contact'>('all');

  // Core App States
  const [selectedService, setSelectedService] = useState<ServiceItem>(servicesData[0]);
  const [selectedProject, setSelectedProject] = useState<ProjectItem>(projectsData[0]);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  // Contact Command Sliders
  const [estimatorScale, setEstimatorScale] = useState(150); // raw requests scaled in thousands
  const [estimatorComplexity, setEstimatorComplexity] = useState(3); // 1-5 scale
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    organization: '',
    techCategory: 'ai-solutions',
    details: '',
  });
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    'CYGNATRIX COMPILER v5.20 ONLINE.',
    'ESTABLISHING CYBERNETIC COGNITIVE SYSTEM PERIMETER...',
    'READY FOR OPERATIONAL PARAMETERS INGEST.'
  ]);
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Monitor scroll for header background opacity
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update terminal logs automatically based on estimator parameters
  useEffect(() => {
    const costEstimate = (estimatorScale * 350) + (estimatorComplexity * 45000);
    const codeCompilationLogs = [
      `SYS_INGEST: Scale variable aligned to ${estimatorScale * 1000} sessions/sec.`,
      `SYS_COMPILED: Complexity ratio set to L${estimatorComplexity} microservices.`,
      `ESTIMATED INFRASTRUCTURE PROFILE: $${(costEstimate / 120).toFixed(0)}/node/month.`,
      `COMPILER: Core blueprint optimized. Integrity 100%. Ready to link.`
    ];

    setTerminalLogs(prev => {
      // Keep last 3 original system initialization lines, append dynamic values
      const baseLogs = prev.slice(0, 3);
      return [...baseLogs, ...codeCompilationLogs];
    });
  }, [estimatorScale, estimatorComplexity]);

  // Handle Form Change
  const handleInputChange = (field: string, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
    
    // Highlight update in interactive terminal
    setTerminalLogs(prev => [
      ...prev,
      `BUFFER_UPDATE: Parameter [${field.toUpperCase()}] mapped to "${value.length > 25 ? value.slice(0, 22) + '...' : value}"`
    ]);
  };

  // Submit project console
  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTerminalLogs(prev => [
      ...prev,
      '>> INITIATING PACKET COUPLING OVER SECURE SHUTTLE CORE',
      '>> DEPLOYING TRANSIT SEALS ON PORT 3000',
      '>> TRANSMISSION INGESTED SUCCESSFULLY. WE WILL RETRIEVE CONNECT TO YOUR TEAM.'
    ]);
    setFormSubmitted(true);
  };

  const getEstCost = () => {
    const cost = (estimatorScale * 350) + (estimatorComplexity * 45000);
    return cost.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  };

  // Auto carousel cycling
  useEffect(() => {
    const interval = setInterval(() => {
      setTestimonialIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="root-viewport" className="relative w-full min-h-screen text-slate-800 bg-slate-50 selection:bg-blue-600 selection:text-white">
      
      {/* BACKGROUND ATMOSPHERIC CHIPS - LIGHT MODE PROFESSIONAL DECORATION */}
      <div className="absolute top-0 left-0 w-full h-[1050px] overflow-hidden pointer-events-none select-none z-0">
        <div className="absolute top-[-150px] right-[5%] w-[600px] h-[600px] rounded-full bg-gradient-to-br from-blue-100/30 to-indigo-50/10 blur-[120px]" />
        <div className="absolute top-[200px] left-[-5%] w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-indigo-100/20 to-sky-100/10 blur-[100px]" />
      </div>

      {/* HEADER NAVIGATION: SOLID LUXURY ROUNDED FLOATING PILL */}
      <header 
        id="navbar-header"
        className={`fixed top-4 left-0 w-full z-50 transition-all duration-300 py-2 px-6`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          
          {/* Cygnatrix Cyber-Swan Brand Logo */}
          <button 
            id="brand-logo-link" 
            onClick={() => {
              setActivePage('all');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }} 
            className="flex items-center gap-3 group bg-transparent border-none p-0 cursor-pointer text-left"
          >
            <div className="relative w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-500 p-[1px] flex items-center justify-center transition-transform duration-500 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-550 to-indigo-400 rounded-full blur opacity-20 group-hover:opacity-40 transition-opacity" />
              <div className="relative w-full h-full bg-white rounded-full flex items-center justify-center overflow-hidden">
                <CygnatrixLogo className="w-8 h-8 text-blue-600" />
              </div>
            </div>
            <div>
              <span className="font-sans font-extrabold tracking-tight text-slate-900 text-lg block leading-none">
                Cygnatrix
              </span>
              <span className="font-mono text-[7px] text-blue-600 font-bold tracking-[0.2em] block mt-0.5 leading-none uppercase">
                IT Solutions
              </span>
            </div>
          </button>

          {/* Nav Items - Premium custom horizontal floating toolbar pill matching requested links */}
          <nav id="desktop-routing-nav" className="hidden lg:flex items-center gap-1 bg-white/95 border border-slate-200/80 px-2 py-1.5 rounded-full text-xs font-semibold tracking-wide text-slate-700 shadow-sm backdrop-blur-md animate-fade-in select-none">
            <button 
              id="nav-link-howitworks" 
              onClick={() => {
                setActivePage('all');
                setTimeout(() => {
                  document.getElementById('section-showcase')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }} 
              className={`px-4 py-1.5 hover:text-blue-600 hover:bg-slate-50 transition-all rounded-full font-sans cursor-pointer ${
                activePage === 'all' ? 'bg-slate-100 text-blue-600 font-extrabold ring-1 ring-slate-200/40' : 'text-slate-500'
              }`}
            >
              How it Works
            </button>
            <button 
              id="nav-link-about" 
              onClick={() => {
                setActivePage('about');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }} 
              className={`px-4 py-1.5 hover:text-blue-600 hover:bg-slate-50 transition-all rounded-full font-sans cursor-pointer ${
                activePage === 'about' ? 'bg-slate-100 text-blue-600 font-extrabold ring-1 ring-slate-200/40' : 'text-slate-500'
              }`}
            >
              About
            </button>
            <button 
              id="nav-link-services" 
              onClick={() => {
                setActivePage('services');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }} 
              className={`px-4 py-1.5 hover:text-blue-600 hover:bg-slate-50 transition-all rounded-full font-sans cursor-pointer ${
                activePage === 'services' ? 'bg-slate-100 text-blue-600 font-extrabold ring-1 ring-slate-200/40' : 'text-slate-500'
              }`}
            >
              Services
            </button>
            <button 
              id="nav-link-product" 
              onClick={() => {
                setActivePage('product');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }} 
              className={`px-4 py-1.5 hover:text-blue-600 hover:bg-slate-50 transition-all rounded-full font-sans cursor-pointer ${
                activePage === 'product' ? 'bg-slate-100 text-blue-600 font-extrabold ring-1 ring-slate-200/40' : 'text-slate-500'
              }`}
            >
              Product
            </button>
            <button 
              id="nav-link-blog" 
              onClick={() => {
                setActivePage('blog');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }} 
              className={`px-4 py-1.5 hover:text-blue-600 hover:bg-slate-50 transition-all rounded-full font-sans cursor-pointer ${
                activePage === 'blog' ? 'bg-slate-100 text-blue-600 font-extrabold ring-1 ring-slate-200/40' : 'text-slate-500'
              }`}
            >
              Blog
            </button>
            <button 
              id="nav-link-contact" 
              onClick={() => {
                setActivePage('contact');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }} 
              className={`px-4 py-1.5 hover:text-blue-600 hover:bg-slate-50 transition-all rounded-full font-sans cursor-pointer ${
                activePage === 'contact' ? 'bg-slate-100 text-blue-600 font-extrabold ring-1 ring-slate-200/40' : 'text-slate-500'
              }`}
            >
              Contact
            </button>
          </nav>
          
          {/* Action CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              id="header-cta-button"
              onClick={() => {
                setActivePage('contact');
                window.scrollTo({ top: 0, behavior: 'instant' });
              }} 
              className="bg-blue-600 hover:bg-blue-700 text-white font-sans font-semibold text-xs py-2 px-5 rounded-full transition-all duration-300 shadow-md cursor-pointer border-none"
            >
              Get Started
            </button>
          </div>

          {/* Mobile responsive toggle */}
          <button 
            id="mobile-nav-toggle"
            className="lg:hidden flex items-center text-slate-300 hover:text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <Icons.X className="w-6 h-6" /> : <Icons.Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu panel */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              id="mobile-nav-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-zinc-950/95 border border-zinc-850 rounded-2xl mx-4 mt-2 px-6 py-6 backdrop-blur-xl"
            >
              <div className="flex flex-col gap-4 text-sm font-sans font-medium tracking-wide text-slate-300 text-left select-none">
                <button 
                  id="mob-link-howitworks" 
                  onClick={() => {
                    setActivePage('all');
                    setMobileMenuOpen(false);
                    setTimeout(() => {
                      document.getElementById('section-showcase')?.scrollIntoView({ behavior: 'smooth' });
                    }, 100);
                  }} 
                  className={`py-2 text-left font-sans font-semibold hover:text-[#06b6d4] transition-colors cursor-pointer bg-transparent border-none ${activePage === 'all' ? 'text-cyan-400' : ''}`}
                >
                  How it Works
                </button>
                <button 
                  id="mob-link-about" 
                  onClick={() => {
                    setActivePage('about');
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'instant' });
                  }} 
                  className={`py-2 text-left font-sans font-semibold hover:text-[#06b6d4] transition-colors cursor-pointer bg-transparent border-none ${activePage === 'about' ? 'text-cyan-400' : ''}`}
                >
                  About
                </button>
                <button 
                  id="mob-link-services" 
                  onClick={() => {
                    setActivePage('services');
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'instant' });
                  }} 
                  className={`py-2 text-left font-sans font-semibold hover:text-[#06b6d4] transition-colors cursor-pointer bg-transparent border-none ${activePage === 'services' ? 'text-cyan-400' : ''}`}
                >
                  Services
                </button>
                <button 
                  id="mob-link-product" 
                  onClick={() => {
                    setActivePage('product');
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'instant' });
                  }} 
                  className={`py-2 text-left font-sans font-semibold hover:text-[#06b6d4] transition-colors cursor-pointer bg-transparent border-none ${activePage === 'product' ? 'text-cyan-400' : ''}`}
                >
                  Product
                </button>
                <button 
                  id="mob-link-blog" 
                  onClick={() => {
                    setActivePage('blog');
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'instant' });
                  }} 
                  className={`py-2 text-left font-sans font-semibold hover:text-[#06b6d4] transition-colors cursor-pointer bg-transparent border-none ${activePage === 'blog' ? 'text-cyan-400' : ''}`}
                >
                  Blog
                </button>
                <button 
                  id="mob-link-contact" 
                  onClick={() => {
                    setActivePage('contact');
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'instant' });
                  }} 
                  className={`py-2 text-left font-sans font-semibold hover:text-[#06b6d4] transition-colors cursor-pointer bg-transparent border-none ${activePage === 'contact' ? 'text-cyan-400' : ''}`}
                >
                  Contact
                </button>
                <button 
                  id="mob-cta-button"
                  onClick={() => {
                    setActivePage('contact');
                    setMobileMenuOpen(false);
                    window.scrollTo({ top: 0, behavior: 'instant' });
                  }} 
                  className="mt-2 text-center py-3 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 font-bold text-white tracking-wider text-xs font-sans cursor-pointer"
                >
                  Get Started
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <AnimatePresence mode="wait">
        {activePage === 'all' ? (
          <motion.div
            key="home-sections"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {/* FULL-SCREEN CINEMATIC HERO SECTION MATCHING FLUXORA AESTHETIC */}
            <section 
              id="section-hero" 
              className="relative min-h-screen pt-28 pb-16 px-6 overflow-hidden flex items-center justify-center bg-transparent z-10"
            >
        {/* Full Screen Background Video */}
        <div id="hero-background-video-container" className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none select-none">
          <video 
            id="hero-bg-video"
            src="https://res.cloudinary.com/dprbiozcg/video/upload/v1780636109/Create_an_ultra_realistic_cine.mp4_n8ufmc.mp4" 
            className="w-full h-full object-cover scale-[1.01]"
            autoPlay
            muted
            loop
            playsInline
            poster="/src/assets/images/fluxora_hero_portrait_1780634542232.png"
          />
          {/* Removed dark overlay layers to show the video in full brightness */}
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* LEFT PANEL: Elegant Typography & Premium Actions */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left z-20 font-sans">
            <div className="space-y-6">
              
              {/* Globe network badge from mockup */}
              <div className="inline-flex items-center gap-2.5 bg-zinc-900/75 border border-zinc-800/80 px-4 py-1.5 rounded-full font-sans text-xs tracking-wide text-zinc-300 shadow-xl mx-auto lg:mx-0 backdrop-blur-sm">
                <div className="w-5 h-5 rounded-full bg-orange-950/50 border border-orange-500/20 flex items-center justify-center">
                  <Icons.Globe className="w-3 h-3 text-orange-400" />
                </div>
                <span>Hub support people from all over the world</span>
              </div>
              
              {/* Massive Editorial Luxe Display Heading */}
              <h1 className="text-5xl sm:text-6xl xl:text-7.5xl font-extrabold tracking-tight text-white leading-[1.08] font-sans">
                Technology <br />
                <span className="font-serif italic font-normal tracking-wide text-orange-100 pr-1">
                  Crafted for All
                </span> <br />
                Not <span className="font-serif italic font-normal tracking-wide text-orange-500 underline decoration-orange-500/30 decoration-wavy underline-offset-4">
                  Machines
                </span>
              </h1>
            </div>

            {/* Premium, dense descriptive copy from mockup */}
            <p className="text-zinc-300 text-sm sm:text-base leading-relaxed max-w-lg mx-auto lg:mx-0 font-sans">
              We create clear, intuitive, and accessible digital experiences shaped by real human behavior.
            </p>

            {/* Orange Get Started Pill and Happy Clients overlay from the mockup */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-8">
              {/* Pill Button Container with internal nested Arrow white circle */}
              <button 
                id="hero-cta-button-console"
                onClick={() => {
                  setActivePage('contact');
                  window.scrollTo({ top: 0, behavior: 'instant' });
                }} 
                className="w-full sm:w-auto flex items-center justify-between gap-3 bg-gradient-to-r from-orange-600 to-red-500 hover:brightness-110 font-bold font-sans text-white text-sm py-2 px-2 pl-6 pr-2 rounded-full shadow-2xl shadow-orange-950/20 transition-all duration-300 group cursor-pointer border-none"
              >
                <span>Get started</span>
                {/* White Arrow Icon inside its own perfect white circle */}
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-black shadow transition-transform duration-300 group-hover:translate-x-1">
                  <Icons.ArrowRight className="w-4 h-4 text-black" />
                </div>
              </button>

              {/* Overlapping Client Avatars */}
              <div className="flex items-center gap-3 select-none">
                <div className="flex -space-x-2.5">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&fit=crop&q=80" alt="Client 1" className="w-8 h-8 rounded-full border-2 border-neutral-950 object-cover" />
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&fit=crop&q=80" alt="Client 2" className="w-8 h-8 rounded-full border-2 border-neutral-950 object-cover" />
                  <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&fit=crop&q=80" alt="Client 3" className="w-8 h-8 rounded-full border-2 border-neutral-950 object-cover" />
                </div>
                <div className="text-left font-sans">
                  <span className="text-white text-xs font-bold block leading-tight">10+ Happy Clients</span>
                  <span className="text-zinc-400 text-[10px] tracking-wide block leading-none">Globally Active</span>
                </div>
              </div>
            </div>

            {/* Float Metric Dashboard Cards underneath headline */}
            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto lg:mx-0 pt-4">
              <div className="bg-zinc-900/55 border border-zinc-800/80 p-5 rounded-2xl shadow-xl hover:border-zinc-700/60 transition-all flex flex-col justify-between h-28 relative backdrop-blur-md">
                {/* Visual tiny star ornament in top-right */}
                <span className="absolute top-4 right-4 text-[10px] text-zinc-500 font-mono">*</span>
                <span className="text-white text-3xl font-extrabold tracking-tight font-sans">10+</span>
                <span className="text-zinc-400 text-xs font-medium">Projects delivered</span>
              </div>
              <div className="bg-zinc-900/55 border border-zinc-800/80 p-5 rounded-2xl shadow-xl hover:border-zinc-700/60 transition-all flex flex-col justify-between h-28 relative backdrop-blur-md">
                {/* Visual tiny star ornament in top-right */}
                <span className="absolute top-4 right-4 text-[10px] text-zinc-500 font-mono">*</span>
                <span className="text-white text-3xl font-extrabold tracking-tight font-sans">98%</span>
                <span className="text-zinc-400 text-xs font-medium">Client satisfaction</span>
              </div>
            </div>
          </div>

          {/* RIGHT PANEL: Left entirely clear to showcase the cinematic immersive background video without any overlay clutter */}
          <div className="lg:col-span-6 hidden lg:block self-stretch" />
        </div>

        {/* Partners bottom edge bar */}
        <div className="absolute bottom-4 right-10 left-10 hidden xl:flex items-center justify-between select-none opacity-45 hover:opacity-85 transition-opacity">
          <div>{/* Left spacer or layout alignment */}</div>
          <div className="flex items-center gap-6 text-[11px] font-sans text-zinc-400">
            <span className="text-[10px] text-zinc-500 mr-2">Our Partners</span>
            <span className="flex items-center gap-1 font-semibold font-sans"><Icons.BookOpen className="w-3.5 h-3.5" /> BookStore</span>
            <span className="flex items-center gap-1 font-semibold font-sans"><Icons.Zap className="w-3.5 h-3.5" /> zantic</span>
            <span className="flex items-center gap-1 font-semibold font-sans"><Icons.Feather className="w-3.5 h-3.5" /> Crona</span>
            <span className="flex items-center gap-1 font-semibold font-sans"><Icons.Globe className="w-3.5 h-3.5" /> AR_Mercury</span>
            <span className="flex items-center gap-1 font-semibold font-sans"><Icons.Radio className="w-3.5 h-3.5" /> Wager</span>
          </div>
        </div>

        {/* Scroll bottom indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 select-none pointer-events-none font-mono text-[9px] text-zinc-500">
          <span>SCROLL DIRECTION</span>
          <div className="w-1 h-3 rounded-full bg-zinc-800 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-orange-500 rounded-full animate-bounce" style={{ animationDuration: '2s' }} />
          </div>
        </div>
      </section>

      {/* SERVICES BENTO SECTION - LIGHT NEUTRAL LAB EDITION */}
      <section 
        id="section-services" 
        className="py-24 px-6 md:px-12 max-w-7xl mx-auto my-16 bg-white border border-slate-200/90 rounded-3xl flex flex-col gap-12 relative z-10 shadow-sm overflow-hidden"
      >
        {/* Three.js Interactive Wave Surface underlay */}
        <DottedSurface className="absolute inset-0 z-0 opacity-40 pointer-events-none" />

        {/* Module Header */}
        <div className="text-center md:text-left space-y-4 max-w-2xl relative z-10">
          <span className="text-[10px] font-mono tracking-widest text-[#1a56db] bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full font-bold inline-block uppercase">
            01 // SYSTEM MODULES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
            Cognitive Modules Built for Global Density.
          </h2>
          <p className="text-slate-650 text-sm leading-relaxed font-sans">
            Our technology blocks interlink seamlessly, engineered using native Go/Rust performance alongside fully integrated Gemini neural intelligence pathways.
          </p>
        </div>

        {/* Bento grid and Expanded detail view */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
          
          {/* Services list (Left 7 columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {servicesData.map((service) => {
              const isActive = selectedService.id === service.id;
              return (
                <div
                  key={service.id}
                  id={`service-card-${service.id}`}
                  className={`p-5 rounded-2xl cursor-pointer text-left transition-all duration-300 border ${
                    isActive 
                      ? 'border-blue-500/30 bg-blue-50/20 ring-1 ring-blue-500/10 shadow-sm scale-[1.01]' 
                      : 'bg-white border-slate-200/90 hover:border-slate-350 hover:bg-slate-50/50'
                  }`}
                  onClick={() => setSelectedService(service)}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 border ${
                      isActive ? 'bg-blue-600 border-blue-600 text-white shadow-sm' : 'bg-slate-50 border-slate-200 text-blue-600'
                    }`}>
                      <DynamicIcon name={service.iconName} className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className={`font-extrabold font-sans text-sm tracking-tight leading-tight transition-colors ${isActive ? 'text-slate-900' : 'text-slate-800'}`}>
                        {service.title}
                      </h4>
                      <span className="font-mono text-[9px] text-blue-600 uppercase tracking-widest mt-1 block font-bold">
                        {service.category} SPEC
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 font-sans">
                     {service.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between font-mono text-[9px] text-slate-400 pt-3 border-t border-slate-100">
                    <span className="uppercase tracking-wider">REPLICATION SPEED</span>
                    <span className="text-blue-600 font-extrabold font-mono text-xs">{service.metrics.value}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive HUD Expanded Detail Console (Right 5 columns) */}
          <div className="lg:col-span-5 h-full">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm relative sticky top-28 flex flex-col justify-between min-h-[460px] overflow-hidden">
              {/* Corner metadata indicator */}
              <div className="absolute top-4 right-4 font-mono text-[8px] text-slate-400 bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">
                L: 04//INDEXER
              </div>

              <div>
                {/* Meta details */}
                <div className="flex items-center gap-2 mb-6 bg-blue-50 border border-blue-100 px-3 py-1 rounded-full w-fit">
                  <span className="h-1.5 w-1.5 bg-blue-600 rounded-full inline-block animate-pulse" />
                  <span className="font-mono text-[9px] tracking-wide text-blue-600 uppercase font-bold">
                    ACTIVE TELEMETRY TARGET
                  </span>
                </div>

                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-md shrink-0">
                    <DynamicIcon name={selectedService.iconName} className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight leading-none font-sans">
                      {selectedService.title}
                    </h3>
                    <span className="font-mono text-[9px] text-blue-600 tracking-widest uppercase font-bold mt-1.5 block">
                      SYSTEM COMPONENT OPERATIONAL
                    </span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-650 leading-relaxed mb-6 font-sans">
                  {selectedService.description}
                </p>

                {/* Subsystem bullets */}
                <div className="space-y-3 mb-6">
                  <span className="font-mono text-[9px] text-slate-400 font-bold block uppercase tracking-wider mb-2">
                    FUNCTIONAL ENDPOINTS:
                  </span>
                  {selectedService.details.map((bullet, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-650">
                      <div className="w-4 h-4 rounded-full bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0 mt-0.5 animate-pulse">
                        <Icons.Check className="w-3 h-3 text-emerald-600" />
                      </div>
                      <span className="text-slate-650 font-sans leading-relaxed">{bullet}</span>
                    </div>
                  ))}
                </div>

                {/* Integration Stack tags */}
                <div className="space-y-2.5">
                  <span className="font-mono text-[9px] text-slate-400 font-bold block uppercase tracking-wider mb-2">
                    NATIVE COMPILE STACK:
                  </span>
                  <div id="service-tech-stack" className="flex flex-wrap gap-1.5">
                    {selectedService.techStack.map((tech, idx) => (
                      <span key={idx} className="bg-slate-50 border border-slate-200 text-slate-600 text-[10px] font-mono font-semibold px-2.5 py-1 rounded-md shadow-sm transition-colors">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Console Action and output tracker */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-center justify-between">
                <div className="space-y-0.5">
                  <span className="font-mono text-[8px] text-slate-400 font-bold uppercase tracking-wider block">
                    {selectedService.metrics.label}
                  </span>
                  <span id="service-metric-val" className="text-blue-600 font-mono text-base font-extrabold block">
                    {selectedService.metrics.value}
                  </span>
                </div>
                <a 
                  id="expanded-service-cta"
                  href="#parent-contact" 
                  className="font-sans text-xs font-bold bg-[#1a56db] hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all shadow-sm uppercase tracking-wide cursor-pointer"
                  onClick={() => {
                    handleInputChange('techCategory', selectedService.id);
                  }}
                >
                  PROVISION SYSTEM <Icons.ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* THE 3D INTERACTIVE TECHNOLOGY UNIVERSE */}
      <section 
        id="section-universe" 
        className="py-24 px-6 bg-slate-100 border-t border-b border-slate-200/90 relative overflow-hidden z-10"
      >
        <div className="absolute inset-0 futuristic-grid opacity-[0.03] radial-mask" />
        
        <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
          
          {/* Module Header */}
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-[9px] font-mono tracking-widest text-blue-600 uppercase bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full font-bold inline-block">
              02 // ORBITAL SYNAPSE
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
              Interactive technology universe
            </h2>
            <p className="text-slate-650 text-sm leading-relaxed font-sans">
              Hover over circulating satellite nodes to establish a diagnostic telemetry pipeline. Real-time connections synchronize microservice states across a globally partitioned ledger.
            </p>
          </div>

          {/* Interactive Universe Workspace Component */}
          <TechUniverse />

        </div>
      </section>

      {/* STORYTELLING AND SHOWCASE TIMELINE */}
      <section 
        id="section-showcase" 
        className="py-24 px-6 max-w-7xl mx-auto flex flex-col gap-20 relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Timeline and Story Copy (5 columns) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4 text-center md:text-left">
              <span className="text-[9px] font-mono tracking-widest text-[#1a56db] uppercase bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full font-bold inline-block">
                03 // SHOWCASE STORYLINE
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
                Engineering flow mapped in real-time
              </h2>
              <p className="text-slate-650 text-sm leading-relaxed font-sans">
                We bridge high-end engineering with clean visual transparency, ensuring that corporate assets are compiled, tested, and synchronized across scalable cloud runtimes.
              </p>
            </div>

            {/* Narrative timeline cards */}
            <div id="narrative-stepper" className="space-y-4">
              
              <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm relative flex gap-4 text-left">
                <div className="w-7 h-7 bg-blue-50 text-blue-600 border border-blue-100 rounded-full flex items-center justify-center font-mono text-[10px] shrink-0 font-bold mt-1">
                  01
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold font-sans text-xs mb-1">COGNITIVE SYNC DISCOVERY</h4>
                  <p className="text-slate-650 text-xs leading-relaxed font-sans">
                    Senior architects scan client data schema shapes, identifying integration points with cognitive LLM arrays and double ledgers.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm relative flex gap-4 text-left">
                <div className="w-7 h-7 bg-blue-50 text-blue-600 border border-blue-100 rounded-full flex items-center justify-center font-mono text-[10px] shrink-0 font-bold mt-1">
                  02
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold font-sans text-xs mb-1">COMPILING ROBUST PIPELINES</h4>
                  <p className="text-slate-650 text-xs leading-relaxed font-sans">
                    Systems are written in concurrent Go and Rust microservices running inside multi-zone active-active Kubernetes.
                  </p>
                </div>
              </div>

              <div className="bg-white rounded-3xl p-5 border border-blue-300/35 bg-blue-50/15 relative flex gap-4 text-left">
                <div className="w-7 h-7 bg-blue-600 text-white rounded-full flex items-center justify-center font-mono text-[10px] shrink-0 font-bold mt-1">
                  03
                </div>
                <div>
                  <h4 className="text-slate-900 font-bold font-sans text-xs mb-1">REAL-TIME WORKSPACE DELIVERY</h4>
                  <p className="text-slate-650 text-xs leading-relaxed font-sans">
                    Client consoles populate with live metrics showing sensor coordinates, database replication health, and telemetry outputs.
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Interactive Simulated Dashboard HUD Display (7 columns) */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm relative overflow-hidden font-mono select-none">
              
              {/* Fake dashboard headers */}
              <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 mb-4 text-[9px] text-slate-400">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-sans font-bold text-slate-700">CYGNATRIX BEHAVIORAL CYBER SYSTEM // ACTIVE</span>
                </div>
                <span className="font-bold text-blue-600">NODE-ID: 7c-481</span>
              </div>

              {/* Dynamic Mock Chart panel with high density */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <span className="text-[9px] text-slate-400 font-bold block mb-2 text-left uppercase">INTEGRATION REPLICATION FLOW</span>
                  <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 h-32 flex flex-col justify-between text-left">
                    <div className="flex justify-between items-baseline">
                      <span className="text-2xl font-extrabold font-sans text-slate-900 tracking-tight">4,810/s</span>
                      <span className="text-emerald-600 text-[9px] font-sans font-extrabold">+18.4%</span>
                    </div>
                    {/* SVG mini chart decoration */}
                    <svg viewBox="0 0 100 30" className="w-full h-12 overflow-visible">
                      <path d="M0 25 Q15 10 30 20 T60 5 T90 15 L100 15" fill="none" stroke="#2563eb" strokeWidth="2.5" />
                      <path d="M0 25 Q15 10 30 20 T60 5 T90 15 L100 15 L100 30 L0 30 Z" fill="rgba(37, 99, 235, 0.05)" />
                    </svg>
                    <span className="text-[7px] text-slate-400 font-bold uppercase block tracking-wider font-sans">LATEST DB STREAM REPLICATION CYCLE</span>
                  </div>
                </div>

                <div>
                  <span className="text-[9px] text-slate-400 font-bold block mb-2 text-left uppercase">NEURAL CORE INFERENCE LATENCY</span>
                  <div className="bg-slate-50 rounded-2xl border border-slate-200 p-4 h-32 flex flex-col justify-between text-left">
                    <div className="flex justify-between items-baseline">
                      <span className="text-2xl font-extrabold font-sans text-slate-900 tracking-tight">0.038ms</span>
                      <span className="text-blue-600 text-[9px] font-extrabold">STABLE</span>
                    </div>
                    {/* SVG mini chart decoration */}
                    <svg viewBox="0 0 100 30" className="w-full h-12 overflow-visible">
                      <path d="M0 15 T20 18 T40 14 T60 15 T80 16 L100 15" fill="none" stroke="#0891b2" strokeWidth="2.5" />
                      <path d="M0 15 T20 18 T40 14 T60 15 T80 16 L100 15 L100 30 L0 30 Z" fill="rgba(8, 145, 178, 0.05)" />
                    </svg>
                    <span className="text-[7px] text-slate-400 font-bold uppercase block tracking-wider font-sans">TOTAL SHUTTLE QUANTUM DEVIATION</span>
                  </div>
                </div>
              </div>

              {/* Fake Terminal logs stack under charts */}
              <div className="mt-4 bg-slate-50 rounded-2xl border border-slate-200/80 p-4 text-[10px] font-mono text-slate-600 space-y-1 text-left">
                <span className="text-[8px] text-slate-400 font-bold block border-b border-slate-200 pb-1.5 mb-1.5">REAL-TIME CONSOLE TELEMETRY STREAM FEED:</span>
                <div id="live-telemetry-feed" className="space-y-1">
                  <div className="flex justify-between">
                    <span className="text-blue-600">PING sys.cygnatrix-it.com</span>
                    <span className="text-emerald-600 font-bold">SUCCESS [0.04ms]</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-sans">SYS_THREAD: db_ingest_broker.go</span>
                    <span className="text-slate-800 font-bold font-sans">LISTEN: PORT 3000 (TLS SEAL)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-sans">NEURAL_MATRIX_EVALUATE:</span>
                    <span className="text-amber-600 font-bold font-sans">INDEXER SYNCING... [128 NEURAL CORES]</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* PORTFOLIO SECTION CONSOLE WITH LIVE GRAPHS */}
      <section 
        id="section-portfolio" 
        className="py-24 px-6 bg-white border-t border-b border-slate-200/90 relative overflow-hidden z-10"
      >
        <div className="absolute inset-0 futuristic-grid opacity-[0.03] radial-mask" />
        
        <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
          
          {/* Module Header */}
          <div className="text-center md:text-left space-y-4 max-w-2xl">
            <span className="text-[9px] font-mono tracking-widest text-[#1a56db] uppercase bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full font-bold inline-block">
              04 // PORTFOLIO CASES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
              Critical Deployments, Engineered to Endure.
            </h2>
            <p className="text-slate-650 text-sm leading-relaxed font-sans">
              Scan below to review our verified case studies. Click any card to load its dynamic historical performance matrices inside the telemetry charting bay.
            </p>
          </div>

          {/* Interactive Layout of Projects & Diagnostic Charting */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Projects list selection column (7 columns) */}
            <div className="lg:col-span-7 space-y-4">
              {projectsData.map((project) => {
                const isActive = selectedProject.id === project.id;
                return (
                  <div
                    key={project.id}
                    id={`project-card-${project.id}`}
                    className={`bg-white p-6 rounded-2xl cursor-pointer text-left transition-all duration-300 relative border ${
                      isActive 
                        ? 'border-blue-600/30 bg-blue-50/15 shadow-sm' 
                        : 'border-slate-200/90 hover:border-slate-350 hover:bg-slate-50/50 shadow-sm'
                    }`}
                    onClick={() => setSelectedProject(project)}
                  >
                    {/* Glowing highlight sidebar */}
                    {isActive && (
                      <div className="absolute top-0 left-0 w-1 h-full rounded-l-2xl" style={{ backgroundColor: project.color }} />
                    )}

                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-3">
                      <div>
                        <span className="text-[10px] font-mono tracking-wider space-x-2 text-slate-400 uppercase block font-bold">
                          CLIENT: {project.client} // {project.category}
                        </span>
                        <h4 className="text-lg font-bold font-sans text-slate-900 tracking-tight mt-1">
                          {project.title}
                        </h4>
                      </div>
                      
                      {/* Metric marker */}
                      <div className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl flex items-center gap-2">
                        <Icons.TrendingUp className="w-3.5 h-3.5 text-emerald-600" />
                        <div>
                          <span className="font-mono text-[8px] text-slate-400 block leading-none font-bold">IMPACT</span>
                          <span className="font-mono text-xs font-bold text-slate-900 leading-none block mt-0.5">{project.metrics.value}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-slate-650 text-xs leading-relaxed mb-4 line-clamp-3 font-sans">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div id="project-tags" className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag, idx) => (
                        <span key={idx} className="bg-slate-50 border border-slate-200 text-[9px] font-mono text-slate-600 px-2.5 py-1 rounded shadow-sm font-semibold">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Simulated Real-Time Control Center showing active stats (5 columns) */}
            <div className="lg:col-span-5 h-full">
              <div className="bg-white rounded-3xl p-6 border border-slate-200/90 shadow-sm relative sticky top-28 flex flex-col justify-between min-h-[440px]">
                
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[9px] font-mono tracking-widest text-blue-600 uppercase bg-blue-50 px-2 py-0.5 rounded border border-blue-100 font-bold">
                      TELEMETRY CHARTING BAY
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 font-bold">CORE STATS SECURE</span>
                  </div>

                  {/* Active project core details */}
                  <div className="space-y-4 mb-6">
                    <div className="space-y-1 text-left">
                      <span className="font-mono text-[9px] text-slate-400 uppercase block leading-none font-bold">DEPLOYED PROJECT STRUCTURE:</span>
                      <h4 className="text-lg font-bold font-sans tracking-tight text-slate-900 leading-tight">
                        {selectedProject.title}
                      </h4>
                    </div>

                    <p className="text-slate-650 text-xs leading-relaxed text-left font-sans">
                      {selectedProject.longDescription}
                    </p>
                  </div>

                  {/* CUSTOM DYNAMIC SVG CHARTING ENGINE */}
                  <div id="portfolio-telemetry-chart" className="mb-6">
                    <ShowcaseCharts 
                      labels={selectedProject.dashboardSnapshot.labels}
                      dataPoints={selectedProject.dashboardSnapshot.data}
                      accentColor={selectedProject.color}
                    />
                  </div>
                </div>

                {/* Performance stats summary */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between font-mono">
                  <div className="text-left">
                    <span className="text-[8px] text-slate-400 block uppercase leading-none font-bold">VERIFIED IMPACT KPI:</span>
                    <span id="project-metric-label" className="text-[10px] text-slate-600 block mt-1 font-sans">{selectedProject.metrics.label}</span>
                  </div>
                  <span id="project-metric-value" className="text-emerald-600 text-xl font-bold font-mono">
                    {selectedProject.metrics.value}
                  </span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* STATISTICS MODULE GRID */}
      <section 
        id="section-statistics" 
        className="py-20 px-6 max-w-7xl mx-auto flex flex-col gap-12 relative z-10"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 select-none">
          {statisticsData.map((stat) => (
            <div 
              key={stat.id} 
              id={`stat-widget-${stat.id}`}
              className="bg-white rounded-3xl p-6 border border-slate-200/90 text-left hover:border-slate-350 transition-all shadow-sm relative overflow-hidden"
            >
              {/* Soft visual glow mask */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent pointer-events-none" />
              
              <div className="flex justify-between items-start mb-3">
                <span className="font-mono text-[9px] tracking-widest text-slate-400 font-bold uppercase">
                  METRIC // DEPLOYED
                </span>
                <span className="font-mono text-[9px] tracking-wider text-emerald-700 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-100 font-bold">
                  {stat.trend}
                </span>
              </div>

              {/* Incremental visual digits */}
              <div className="flex items-baseline gap-1 mt-2 mb-2 font-mono">
                <span className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  {stat.prefix}{stat.value}
                </span>
                <span className="text-blue-600 text-xl font-extrabold">
                  {stat.suffix}
                </span>
              </div>

              <h4 className="text-slate-800 font-extrabold font-sans text-xs tracking-tight mb-2 uppercase">
                {stat.label}
              </h4>

              <p className="text-[11px] text-slate-600 leading-normal font-sans">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US COGNITIVE ASSURANCE */}
      <section 
        id="section-why" 
        className="py-24 px-6 max-w-7xl mx-auto flex flex-col gap-16 relative z-10"
      >
        {/* Module Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <span className="text-[9px] font-mono tracking-widest text-blue-600 uppercase bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full font-bold inline-block">
            05 // COGNITIVE ASSURANCE
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
            Sovereign engineering. Designed for trust.
          </h2>
          <p className="text-slate-650 text-sm leading-relaxed font-sans">
            We deliver highly robust, low-latency codebases tailored specifically for global businesses that demand strict security and lightning-fast execution.
          </p>
        </div>

        {/* Diagonal feature grid cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div id="assurance-card-offline" className="glass-card-hover bg-white border border-slate-200/90 shadow-sm rounded-3xl p-6 relative text-left">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-105/10 flex items-center justify-center text-blue-600 mb-6 shadow-sm">
              <Icons.Shield className="w-5 h-5" />
            </div>
            <h4 className="text-slate-900 font-bold font-sans text-sm tracking-tight mb-2">
              ISO-ISOLATION EMBEDDING
            </h4>
            <p className="text-slate-650 text-xs leading-relaxed mb-4 font-sans">
              We deploy models and cognitive pipelines on-premises or within isolated local cluster architectures to prevent external data scraping or exfiltration.
            </p>
            <span className="font-mono text-[9px] text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded font-bold">
              SECURE BLUEPRINT LEVEL L5
            </span>
          </div>

          <div id="assurance-card-concurrent" className="glass-card-hover bg-white border border-slate-200/90 shadow-sm rounded-3xl p-6 relative text-left">
            <div className="w-10 h-10 rounded-xl bg-cyan-50 border border-cyan-105/10 flex items-center justify-center text-cyan-600 mb-6 shadow-sm">
              <Icons.Zap className="w-5 h-5" />
            </div>
            <h4 className="text-slate-900 font-bold font-sans text-sm tracking-tight mb-2">
              BLISTERING CONCURRENCY GO/RUST
            </h4>
            <p className="text-slate-650 text-xs leading-relaxed mb-4 font-sans">
              Our core microservices process tens of thousands of requests per second. Our custom setups utilize low memory to ensure maximum speed.
            </p>
            <span className="font-mono text-[9px] text-cyan-600 bg-cyan-50 border border-cyan-100 px-2 py-0.5 rounded font-bold">
              AVG SPEED &lt; 14 MS
            </span>
          </div>

          <div id="assurance-card-sovereign" className="glass-card-hover bg-white border border-slate-200/90 shadow-sm rounded-3xl p-6 relative text-left">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-105/10 flex items-center justify-center text-indigo-600 mb-6 shadow-sm">
              <Icons.Server className="w-5 h-5" />
            </div>
            <h4 className="text-slate-900 font-bold font-sans text-sm tracking-tight mb-2">
              TOTAL SOVEREIGNTY MESHES
            </h4>
            <p className="text-slate-650 text-xs leading-relaxed mb-4 font-sans">
              Deploy automatic active-active horizontal scaling clusters across multi-zone containers with fully cryptographically logged administrative logs.
            </p>
            <span className="font-mono text-[9px] text-indigo-600 bg-indigo-50 border border-indigo-100 px-2 py-0.5 rounded font-bold">
              99.999% SLA COMMITMENT
            </span>
          </div>

        </div>
      </section>

      {/* TESTIMONIAL CAROUSEL SECTION */}
      <section 
        id="section-testimonials" 
        className="py-24 px-6 bg-slate-50 border-t border-b border-slate-200/90 relative overflow-hidden z-10"
      >
        <div className="absolute inset-0 futuristic-grid opacity-[0.03] radial-mask" />
        
        <div className="max-w-4xl mx-auto relative z-10 text-center flex flex-col items-center gap-10 select-none">
          
          <div className="space-y-4">
            <span className="text-[9px] font-mono tracking-widest text-blue-600 uppercase bg-blue-50 px-3 py-1.5 rounded-full font-bold inline-block">
              TRUSTED REPLICATIONS
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-sans">
              Valid remarks from verified enterprises.
            </h2>
          </div>

          {/* Testimonial card slider with transition */}
          <div className="w-full relative min-h-[220px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={testimonialIndex}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="bg-white rounded-3xl p-8 border border-slate-200/90 max-w-2xl relative shadow-sm"
              >
                {/* Visual quote icon */}
                <Icons.Quote className="absolute top-4 left-4 w-12 h-12 text-slate-200/30 pointer-events-none" />

                <p className="text-slate-800 text-sm sm:text-base leading-relaxed md:leading-loose italic mb-6 text-center select-text font-serif">
                  "{testimonialsData[testimonialIndex].quote}"
                </p>

                {/* Author Credentials */}
                <div id="testimonial-author" className="flex flex-col sm:flex-row items-center justify-center gap-3 font-mono">
                  <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-extrabold text-xs">
                    {testimonialsData[testimonialIndex].author[0]}
                  </div>
                  <div className="text-center sm:text-left">
                    <span className="text-slate-900 font-bold block text-xs">{testimonialsData[testimonialIndex].author}</span>
                    <span className="text-slate-400 text-[10px] block mt-0.5 uppercase tracking-wider font-bold">
                      {testimonialsData[testimonialIndex].role} // {testimonialsData[testimonialIndex].company}
                    </span>
                  </div>
                  
                  <span className="hidden sm:inline-block text-slate-300">|</span>
                  
                  {/* Verified Impact details */}
                  <span className="text-emerald-700 text-[10px] tracking-wider uppercase font-bold bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 rounded shadow-sm">
                    {testimonialsData[testimonialIndex].impactMetric}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation dots */}
          <div id="testimonial-indexer-dots" className="flex items-center gap-2">
            {testimonialsData.map((_, idx) => (
              <button
                key={idx}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  testimonialIndex === idx ? 'w-6 bg-blue-600' : 'w-2 bg-slate-200'
                }`}
                onClick={() => setTestimonialIndex(idx)}
              />
            ))}
          </div>

        </div>
      </section>

      {/* SOVEREIGN PERSPECTIVES INSIGHTS & BLOG */}
      <section 
        id="section-blog" 
        className="py-24 px-6 border-t border-b border-slate-200/90 relative overflow-hidden z-10 bg-white"
      >
        <div className="absolute inset-0 futuristic-grid opacity-[0.03] radial-mask pointer-events-none" />
        
        <div className="max-w-7xl mx-auto flex flex-col gap-12 relative z-10">
          
          {/* Module Header */}
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <span className="text-[9px] font-mono tracking-widest text-blue-600 uppercase bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full font-bold inline-block">
              06 // INSIGHTS & PERSPECTIVES
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
              Decrypted insights from our engineering desk.
            </h2>
            <p className="text-slate-650 text-sm leading-relaxed font-sans">
              Read theoretical analyses on low-latency compilations, cognitive user layouts, and robust local AI model isolations.
            </p>
          </div>

          {/* Interactive Blog Component */}
          <CygnatrixBlog />

        </div>
      </section>

      {/* PROFESSIONAL BUDGET ESTIMATOR & CONTACT FORM SECTION (LIGHT SUITE) */}
      <section 
        id="section-contact" 
        className="py-24 px-6 max-w-7xl mx-auto relative z-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Estimator System sliders & Command Form (7 columns) */}
          <div className="lg:col-span-7 space-y-8" id="parent-contact">
            
            <div className="space-y-4 text-center md:text-left">
              <span className="text-[9px] font-mono tracking-widest text-[#1a56db] uppercase bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full font-bold inline-block">
                07 // PROJECT ESTIMATOR & INGEST
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 font-sans">
                Calculate your custom parameters.
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed font-sans">
                Tune the traffic and complexity parameters below. Our responsive calculator evaluates resource profiles and estimates node budgets in real time.
              </p>
            </div>

            {/* Config Sliders panel */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/95 shadow-sm space-y-6">
              <span className="font-mono text-[9px] text-blue-600 font-bold block uppercase border-b border-slate-100 pb-2.5">
                interactive scale variables:
              </span>

              {/* Slider 1: Estimated traffic volume */}
              <div className="space-y-3">
                <div className="flex justify-between items-baseline font-sans text-xs">
                  <span className="text-slate-500 font-bold uppercase tracking-wide">1. ANTICIPATED TRAFFIC:</span>
                  <span className="text-[#1a56db] font-mono font-extrabold">{(estimatorScale * 1000).toLocaleString()} users / min</span>
                </div>
                <input 
                  id="slider-shuttle-scale"
                  type="range" 
                  min="10" 
                  max="1000" 
                  step="10"
                  value={estimatorScale} 
                  onChange={(e) => setEstimatorScale(Number(e.target.value))}
                  className="w-full h-1.5 rounded-lg bg-slate-100 appearance-none cursor-ew-resize accent-[#1a56db]" 
                />
                <div className="flex justify-between font-mono text-[8px] text-slate-400 font-bold">
                  <span>10K Users</span>
                  <span>500K Users</span>
                  <span>1.0M+ Users</span>
                </div>
              </div>

              {/* Slider 2: Operational Complexity Layer mapping */}
              <div className="space-y-3">
                <div className="flex justify-between items-baseline font-sans text-xs">
                  <span className="text-slate-500 font-bold uppercase tracking-wide">2. INFRASTRUCTURE & API LAYER LEVEL:</span>
                  <span className="text-[#1a56db] font-mono font-extrabold">Level {estimatorComplexity} // {
                    estimatorComplexity === 1 ? 'Go/Rust Core API' :
                    estimatorComplexity === 2 ? 'Multi-Region DB Stack' :
                    estimatorComplexity === 3 ? 'AI API Neural Sync' :
                    estimatorComplexity === 4 ? 'Integrated Ledger Admin' :
                    'Global K8s Compute Mesh'
                  }</span>
                </div>
                <input 
                  id="slider-shuttle-complexity"
                  type="range" 
                  min="1" 
                  max="5" 
                  step="1"
                  value={estimatorComplexity} 
                  onChange={(e) => setEstimatorComplexity(Number(e.target.value))}
                  className="w-full h-1.5 rounded-lg bg-slate-100 appearance-none cursor-ew-resize accent-[#1a56db]" 
                />
                <div className="flex justify-between font-mono text-[8px] text-slate-400 font-bold">
                  <span>L1: BASIC REST API</span>
                  <span>L3: CORE PLATFORM INTEGRATION</span>
                  <span>L5: HIGHLY DISTRIBUTED MESH</span>
                </div>
              </div>
            </div>

            {/* FORM FIELD BLOCKS */}
            {!formSubmitted ? (
              <form id="command-center-proposal-form" onSubmit={handleFormSubmit} className="space-y-4 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/95 shadow-sm text-left">
                <span className="font-mono text-[9px] text-[#1a56db] font-bold block uppercase border-b border-slate-100 pb-2.5 mb-2">
                  Visitor & Company credentials
                </span>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label id="lbl-cli-name" className="text-[10px] text-slate-500 uppercase font-sans font-extrabold tracking-wide">Your Full Name</label>
                    <input 
                      id="input-name"
                      type="text" 
                      placeholder="e.g. Elena Rostova" 
                      required
                      value={contactForm.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-xl p-3 text-slate-800 text-xs focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label id="lbl-cli-email" className="text-[10px] text-slate-500 uppercase font-sans font-extrabold tracking-wide font-mono">Business Email</label>
                    <input 
                      id="input-email"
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
                    <label id="lbl-cli-org" className="text-[10px] text-slate-500 uppercase font-sans font-extrabold tracking-wide">Company / Organization</label>
                    <input 
                      id="input-org"
                      type="text" 
                      placeholder="e.g. StartUp Inc." 
                      value={contactForm.organization}
                      onChange={(e) => handleInputChange('organization', e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200/90 rounded-xl p-3 text-slate-800 text-xs focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label id="lbl-cli-tech" className="text-[10px] text-slate-500 uppercase font-sans font-extrabold tracking-wide">Core Domain Interest</label>
                    <select 
                      id="select-category"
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
                  <label id="lbl-cli-desc" className="text-[10px] text-slate-500 uppercase font-sans font-extrabold tracking-wide">Brief Project Requirements</label>
                  <textarea 
                    id="input-details"
                    rows={4} 
                    placeholder="Describe your current software requirements, timelines, or bottlenecks..." 
                    value={contactForm.details}
                    onChange={(e) => handleInputChange('details', e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200/90 rounded-xl p-3 text-slate-800 text-xs focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-sans resize-none"
                  />
                </div>

                <button 
                  id="btn-proposal-submit"
                  type="submit" 
                  className="w-full py-4 rounded-xl bg-blue-600 hover:bg-blue-700 font-bold text-sm text-white shadow-md transition-all duration-300 uppercase cursor-pointer text-center select-none"
                >
                  Submit Project Details
                </button>
              </form>
            ) : (
              <motion.div 
                id="proposal-confirmation"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl p-8 border border-slate-200/95 shadow-lg text-center flex flex-col items-center justify-center min-h-[300px]"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4 select-none">
                  <Icons.Check className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-2 font-sans tracking-tight">PROJECT PARAMETERS RECEIVED</h3>
                <p className="text-slate-600 text-sm max-w-sm leading-relaxed mb-6 font-sans">
                  Thank you! Your requirements have been dynamically submitted. Our engineering coordinators will review your parameters and get back to you shortly.
                </p>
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
                <button
                  id="btn-rec-compiler"
                  className="px-6 py-2 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 text-slate-600 transition-colors"
                  onClick={() => setFormSubmitted(false)}
                >
                  Edit parameters
                </button>
              </motion.div>
            )}

          </div>

          {/* RIGHT: Live Script Telemetry Command Console (5 columns) */}
          <div className="lg:col-span-5 h-full">
            <div className="bg-white rounded-3xl border border-slate-200/95 shadow-sm p-6 sm:p-8 text-left select-none flex flex-col justify-between min-h-[440px]">
              
              <div className="space-y-6">
                <span className="text-[9px] font-mono tracking-widest text-[#1a56db] uppercase font-bold border-b border-slate-100 pb-2.5 block">
                  DEPLOYMENT METRICS FEED
                </span>

                {/* Simulated live node values */}
                <div className="space-y-3.5 pr-1 font-mono text-xs text-slate-600">
                  <div className="flex gap-2 items-start text-zinc-650">
                    <Icons.Check className="w-4.5 h-4.5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="font-sans text-xs leading-relaxed text-slate-700">Calibrating traffic scaling targets to users speed range...</span>
                  </div>
                  <div className="flex gap-2 items-start text-zinc-650">
                    <Icons.Check className="w-4.5 h-4.5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="font-sans text-xs leading-relaxed text-slate-700">Matching software compilation specs to active deployment.</span>
                  </div>
                  <div className="flex gap-2 items-start text-zinc-650">
                    <Icons.Check className="w-4.5 h-4.5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="font-sans text-xs leading-relaxed text-slate-700">Required container scale: appx {(estimatorScale * 1.5).toFixed(0)} virtual nodes.</span>
                  </div>
                  <div className="flex gap-2 items-start text-zinc-650">
                    <Icons.Check className="w-4.5 h-4.5 text-blue-600 shrink-0 mt-0.5" />
                    <span className="font-sans text-xs leading-relaxed text-slate-700">Budgets and load limits optimized perfectly. Ready.</span>
                  </div>
                </div>
              </div>

              {/* Price block */}
              <div className="pt-6 border-t border-slate-100 mt-6 text-left">
                <span className="text-[9px] font-mono text-slate-400 font-bold block uppercase leading-none">PROJECTED DEPLOYMENT ESTIMATE:</span>
                <div className="flex justify-between items-baseline mt-2">
                  <span className="text-slate-900 font-sans font-extrabold text-[#111827] text-base block leading-none">TOTAL SCOPE</span>
                  <span className="text-emerald-600 font-sans font-extrabold text-2xl tracking-tight leading-none block select-all">
                    {getEstCost()}
                  </span>
                </div>
                <span className="text-[8px] font-mono text-slate-400 block mt-2.5 uppercase leading-none">DETERMINED BASED ON CONFIG SENSORS</span>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* DETAILED FAQ KNOWLEDGE COLLAPSIBLE MODULE */}
      <section 
        id="section-faq" 
        className="py-24 px-6 border-t border-slate-200 max-w-4xl mx-auto relative z-10"
      >
        <div className="space-y-8">
          
          <div className="text-center space-y-4 max-w-xl mx-auto">
            <span className="text-[9px] font-mono tracking-widest text-[#1a56db] uppercase bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full font-bold inline-block">
              FAQ DECK
            </span>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-sans">
              Frequently Queried Specifications
            </h2>
          </div>

          <div className="space-y-4">
            {faqData.map((faq) => (
              <div 
                key={faq.id} 
                id={`faq-block-${faq.id}`}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm text-left hover:border-slate-300 hover:shadow-md transition-all duration-300"
              >
                <h4 className="text-sm font-extrabold font-sans text-slate-900 mb-2 tracking-tight">
                  {faq.question}
                </h4>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>
          </motion.div>
        ) : (
          <motion.div
            key="sub-page-container"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="pt-24 pb-16 min-h-screen text-slate-800"
          >
            {activePage === 'about' && (
              <AboutPage />
            )}
            {activePage === 'services' && (
              <ServicesPage />
            )}
            {activePage === 'product' && (
              <ProductPage />
            )}
            {activePage === 'blog' && (
              <div className="max-w-7xl mx-auto px-6 text-left py-12">
                <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
                  <span className="text-[10px] font-mono tracking-widest text-[#1a56db] uppercase bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full font-bold inline-block">
                    CYGNATRIX BLOGPERSPECTIVES
                  </span>
                  <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 font-sans mt-2">
                    Theoretical analyses & specifications.
                  </h1>
                  <p className="text-slate-600 text-sm leading-relaxed max-w-xl mx-auto font-sans">
                    Read the latest technical updates, architecture perspectives, and software insights straight from our senior engineering desk.
                  </p>
                </div>
                <CygnatrixBlog />
              </div>
            )}
            {activePage === 'contact' && (
              <ContactPage />
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <footer 
        id="viewport-footer"
        className="py-16 px-6 relative z-10"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-6 md:grid-cols-12 gap-12 text-[#334155] text-sm">
          
          {/* Column 1: Brand details (col-span font details from mockup) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="sm:col-span-6 md:col-span-4 space-y-6"
          >
            <button 
              id="footer-logo-link" 
              onClick={() => {
                setActivePage('all');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }} 
              className="flex items-center gap-3 bg-transparent border-none p-0 cursor-pointer text-left focus:outline-none focus:ring-0"
            >
              <CygnatrixLogo className="w-10 h-10 shrink-0" />
              <div>
                <span className="font-sans font-extrabold text-[#08182f] text-lg block leading-none tracking-wide">
                  CYGNATRIX
                </span>
                <span className="font-sans text-[9px] text-[#0ea5e9] font-bold tracking-widest block mt-1.5 leading-none uppercase">
                  IT SOLUTIONS
                </span>
              </div>
            </button>
            
            <p className="text-slate-600 text-[13.5px] leading-relaxed max-w-sm">
              Building smart digital solutions for the future. Empowering businesses through innovation, expertise, and dedication.
            </p>

            {/* Social icons centered in elegant white rounded card containers with premium spring hover states */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { icon: 'Facebook', id: 'fb' },
                { icon: 'Twitter', id: 'tw' },
                { icon: 'Linkedin', id: 'li' },
                { icon: 'Instagram', id: 'ig' }
              ].map((social) => {
                const IconComponent = (Icons as any)[social.icon];
                return (
                  <motion.a 
                    key={social.id}
                    href="#" 
                    whileHover={{ y: -4, scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                    className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 shadow-sm flex items-center justify-center text-slate-700 hover:text-[#0ea5e9] hover:border-[#0ea5e9]/30 transition-colors duration-300"
                  >
                    {IconComponent && <IconComponent className="w-4.5 h-4.5" />}
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Column 2: Quick Links (col-span 2) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="sm:col-span-3 md:col-span-2 space-y-4"
          >
            <div className="relative pb-2">
              <h4 className="text-base font-extrabold text-[#08182f] font-sans">Quick Links</h4>
              <div className="absolute bottom-0 left-0 w-8 h-[2.5px] bg-[#0ea5e9] rounded-full" />
            </div>
            <div className="flex flex-col gap-3 font-sans text-[13.5px] text-slate-600 font-medium">
              {[
                { name: 'Home', action: () => { setActivePage('all'); window.scrollTo({ top: 0, behavior: 'smooth' }); } },
                { name: 'About Us', action: () => { setActivePage('about'); window.scrollTo({ top: 0, behavior: 'instant' }); } },
                { name: 'Services', action: () => { setActivePage('services'); window.scrollTo({ top: 0, behavior: 'instant' }); } },
                { name: 'Portfolio', action: () => { setActivePage('product'); window.scrollTo({ top: 0, behavior: 'instant' }); } },
                { name: 'Contact', action: () => { setActivePage('contact'); window.scrollTo({ top: 0, behavior: 'instant' }); } }
              ].map((link, idx) => (
                <motion.button 
                  key={idx}
                  id={`footer-nav-item-${idx}`}
                  whileHover={{ x: 6, color: '#0284c7' }}
                  transition={{ type: 'spring', stiffness: 350, damping: 18 }}
                  onClick={link.action} 
                  className="text-[#475569] text-left cursor-pointer bg-transparent border-none p-0 transition-colors font-medium outline-none"
                >
                  {link.name}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Column 3: Our Services (col-span 3) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="sm:col-span-3 md:col-span-3 space-y-4"
          >
            <div className="relative pb-2">
              <h4 className="text-base font-extrabold text-[#08182f] font-sans">Our Services</h4>
              <div className="absolute bottom-0 left-0 w-8 h-[2.5px] bg-[#0ea5e9] rounded-full" />
            </div>
            <div className="flex flex-col gap-3 font-sans text-[13.5px] text-slate-650 font-medium">
              {[
                'Web Development',
                'Mobile App Development',
                'UI/UX Design',
                'Cloud Solutions',
                'Azure Devops',
                'Maintenance & Support'
              ].map((srv, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ x: 6 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 18 }}
                  className="flex items-center gap-2.5 cursor-default group"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0ea5e9] shrink-0 group-hover:scale-130 transition-transform duration-200" />
                  <span className="text-[#475569] group-hover:text-[#0284c7] transition-colors">{srv}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Column 4: Contact Us (col-span 3) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="sm:col-span-6 md:col-span-3 space-y-4"
          >
            <div className="relative pb-2">
              <h4 className="text-base font-extrabold text-[#08182f] font-sans">Contact Us</h4>
              <div className="absolute bottom-0 left-0 w-8 h-[2.5px] bg-[#0ea5e9] rounded-full" />
            </div>
            <div className="flex flex-col gap-4 font-sans text-[13.5px] text-slate-650 font-medium">
              <motion.div whileHover={{ x: 3 }} className="flex items-start gap-3">
                <Icons.MapPin className="w-5 h-5 text-[#0ea5e9] shrink-0 mt-0.5" />
                <span className="leading-relaxed text-[#475569]">57E Tech Street, Kolkata Sector-5, India</span>
              </motion.div>
              <motion.div whileHover={{ x: 3 }} className="flex items-center gap-3">
                <Icons.Phone className="w-5 h-5 text-[#0ea5e9] shrink-0" />
                <span className="text-[#475569]">+91 (892) 789-1273</span>
              </motion.div>
              <motion.div whileHover={{ x: 3 }} className="flex items-center gap-3">
                <Icons.Mail className="w-5 h-5 text-[#0ea5e9] shrink-0" />
                <span className="text-[#475569]">support@cygnatrix.com</span>
              </motion.div>
            </div>
          </motion.div>

        </div>

        {/* Outer credit line */}
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#d1edf7] flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 font-sans gap-4 select-none">
          <span>
            © 2026 Cygnatrix IT Solutions. All rights reserved.
          </span>
          <div className="flex gap-6 font-semibold text-[#475569]">
            <a href="#" className="hover:text-[#0284c7] transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-[#0284c7] transition-colors duration-200">Terms of Service</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
