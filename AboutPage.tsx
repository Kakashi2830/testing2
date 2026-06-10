import React from 'react';
import { motion } from 'motion/react';
import { Shield, Target, Award, ArrowRight, Heart } from 'lucide-react';

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  specialty: string;
  avatarSeed: string;
  status: string;
}

const team: TeamMember[] = [
  {
    name: 'Elena Rostova',
    role: 'Co-Founder & VP of Engineering',
    bio: 'Former senior core developer for global cluster kernels, specializing in concurrent Go systems design and resilient distributed databases.',
    specialty: 'Distributed Systems & Go Kernel Syncing',
    avatarSeed: 'elena',
    status: 'ONLINE // MUNICH'
  },
  {
    name: 'Cyril Sterling',
    role: 'Principal Architectural Visionary',
    bio: 'Dedicated cognitive behaviorist and visual engineer who pioneered the Cygnatrix Swan Alignment design philosophy for operator fatigue reduction.',
    specialty: 'Human-Centric UX & Eye-Safe Color Theory',
    avatarSeed: 'cyril',
    status: 'ONLINE // SEATTLE'
  },
  {
    name: 'Dr. Jun-Ho Park',
    role: 'Director of Neural Integrations',
    bio: 'Leads our internal local generative model research team, focusing on offline token validation frameworks and ISO-Isolated model shielding.',
    specialty: 'Private Local LLMs & Cryptographic Inferences',
    avatarSeed: 'junho',
    status: 'STANDBY // SEOUL'
  }
];

export default function AboutPage() {
  return (
    <motion.div
      id="about-page-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full text-zinc-800 font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10"
    >
      {/* OUR STORY SECTION */}
      <div className="bg-white rounded-[32px] border border-slate-200/80 shadow-[0_4px_30px_rgba(0,0,0,0.02)] p-8 sm:p-12 lg:p-14 mb-12 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1a56db] font-sans">
              Our Story
            </h2>
            
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              Cygnatrix was born from a simple yet powerful vision — to deliver reliable, innovative, and affordable IT solutions that truly make a difference. Our journey began in 2023 with just three passionate minds, big dreams, and limited resources. In the early days, we took on projects at very low costs, not for profit alone, but to build trust, experience, and long-term relationships. Every project taught us something new, every challenge made us stronger. Step by step, project by project, we grew. From handling small assignments to confidently delivering large-scale projects, our evolution has been steady and intentional. What never changed was our commitment to quality, transparency, and client satisfaction. Today, Cygnatrix stands as a growing IT solutions company powered by a team of 8 skilled professionals, each sharing the same dedication and purpose. We believe growth is not about numbers alone — it's about impact, integrity, and innovation. This is just the beginning of our story. With every line of code, every solution delivered, and every client partnership, we continue to move forward — building technology that supports dreams and drives success. 🚀
            </p>
            
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans pt-1">
              As a company we have years of experience in custom software and web development as well as design and consulting. Across our diverse team, we have an extensive repository of knowledge and experience, meaning we can deliver the right talent and solutions to our clients efficiently with value-oriented pricing.
            </p>

            <div className="pt-3">
              <a 
                href="#parent-contact" 
                className="inline-flex items-center gap-2 text-[#1a56db] hover:text-blue-800 transition-colors font-bold text-sm sm:text-base group"
                onClick={(e) => {
                  e.preventDefault();
                  const footerForm = document.getElementById('parent-contact');
                  if (footerForm) {
                    footerForm.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
              >
                <span>Travel with us on our journey.</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Right Image Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-[24px] overflow-hidden shadow-xl aspect-[4/3] lg:aspect-auto">
              <img 
                src="/src/assets/images/team_work_1780707681906.png" 
                alt="Cygnatrix team collaborating on laptops around wooden table" 
                className="w-full h-full object-cover rounded-[24px]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 ring-1 ring-black/10 rounded-[24px] pointer-events-none" />
            </div>
          </div>

        </div>
      </div>

      {/* OUR VISION SECTION */}
      <div className="bg-white rounded-[32px] border border-slate-200/80 shadow-[0_4px_30px_rgba(0,0,0,0.02)] p-8 sm:p-12 lg:p-14 mb-16 relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Image Column */}
          <div className="lg:col-span-5 relative order-2 lg:order-1">
            <div className="relative rounded-[24px] overflow-hidden shadow-xl aspect-[4/3] lg:aspect-auto">
              <img 
                src="/src/assets/images/conference_mic_1780707696417.png" 
                alt="Professional conference microphone with spotlight setup" 
                className="w-full h-full object-cover rounded-[24px]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 ring-1 ring-black/10 rounded-[24px] pointer-events-none" />
            </div>
          </div>

          {/* Right Text Column */}
          <div className="lg:col-span-7 space-y-6 text-left order-1 lg:order-2">
            <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1a56db] font-sans">
              Our Vision
            </h2>
            
            <div className="border-l-4 border-blue-600 pl-4 py-1 italic text-slate-700 text-sm sm:text-base leading-relaxed bg-blue-50/40 rounded-r-lg">
              "Our vision is to be the premier software development company, known for delivering innovative and high-quality solutions that exceed our clients' expectations and help them achieve their business goals."
            </div>
            
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              We strive to create an environment where our team can thrive, grow, and continuously learn, and to be a trusted partner for businesses looking to transform their operations through technology. We aim to make a positive impact on the world by using our skills and expertise to build solutions that solve real problems and make people's lives better.
            </p>

            <div className="pt-1">
              <span className="text-slate-500 font-semibold text-xs sm:text-sm font-sans block">
                — Srikrishna Mandal
              </span>
            </div>
          </div>

        </div>
      </div>

      {/* DIRECT DEPLOYMENT LEADERSHIP */}
      <div className="space-y-10">
        <div className="text-center md:text-left space-y-3 max-w-2xl">
          <span className="text-[10px] font-mono tracking-widest text-[#1a56db] uppercase bg-blue-50 border border-blue-100 px-3 py-1 rounded-full font-bold inline-block">
            DIRECT DEPLOYMENT LEADERSHIP
          </span>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-sans">
            Architectural System Directors
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Our directors work directly alongside your development team, maintaining uncompromising standards of technical execution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-[0_4px_25px_rgba(0,0,0,0.01)] hover:shadow-md transition-all duration-300 relative flex flex-col justify-between h-full select-none text-left"
            >
              <div>
                {/* Profile initials representation */}
                <div className="flex justify-between items-start mb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-blue-50 to-indigo-100 border border-indigo-200/50 flex items-center justify-center font-sans text-base text-[#1a56db] font-bold uppercase shadow-inner">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex items-center gap-1.5 font-mono text-[9px] bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full border border-emerald-100 uppercase font-bold">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block animate-pulse" />
                    <span>{member.status}</span>
                  </div>
                </div>

                {/* Member Info */}
                <div className="space-y-2 mb-6">
                  <h4 className="text-slate-900 font-extrabold font-sans text-base tracking-tight leading-tight">
                    {member.name}
                  </h4>
                  <span className="text-[#1a56db] font-mono text-[9px] uppercase tracking-wider block font-bold">
                    {member.role}
                  </span>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed pt-2 font-sans">
                    {member.bio}
                  </p>
                </div>
              </div>

              {/* Core dial specialty */}
              <div className="pt-4 border-t border-slate-100 mt-auto flex flex-col gap-1.5 font-mono">
                <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider">SPECIALTY CORE DIAL:</span>
                <span className="text-[10px] text-blue-700 font-bold uppercase">{member.specialty}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
