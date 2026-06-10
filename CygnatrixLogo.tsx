import React from 'react';

export default function CygnatrixLogo({ className = 'w-10 h-10', outlineOnly = false }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 500 500" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      referrerPolicy="no-referrer"
    >
      <defs>
        {/* Gradients to replicate the beautiful glowing cyber shades of cyan and deep blues */}
        <linearGradient id="cyberCyan" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00f0ff" />
          <stop offset="50%" stopColor="#0ea5e9" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        
        <linearGradient id="cyberBlue" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#075985" />
          <stop offset="60%" stopColor="#1e3a8a" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>

        <linearGradient id="cyberGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#ca8a04" />
        </linearGradient>

        <linearGradient id="cyberGreen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#22c55e" />
          <stop offset="100%" stopColor="#84cc16" />
        </linearGradient>

        {/* Glow filters for futuristic cybernetic feel */}
        <filter id="neonGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* SWEEPING OUTER ORBTALS WITH NODES */}
      <g opacity="0.95">
        {/* Outer Orbit Swooshes */}
        <path 
          d="M 80,270 C 80,390 190,430 330,340 C 440,270 410,180 390,150" 
          stroke="url(#cyberCyan)" 
          strokeWidth="12" 
          strokeLinecap="round"
          className="animate-pulse"
        />
        <path 
          d="M 90,320 C 130,400 240,450 350,390 C 420,350 435,260 410,210" 
          stroke="url(#cyberCyan)" 
          strokeWidth="6" 
          strokeLinecap="round" 
          strokeDasharray="4,8"
        />
        <path 
          d="M 120,400 C 180,450 310,480 380,380" 
          stroke="url(#cyberCyan)" 
          strokeWidth="8" 
          strokeLinecap="round" 
        />
        <path 
          d="M 170,430 C 230,470 330,450 360,400" 
          stroke="url(#cyberGreen)" 
          strokeWidth="4" 
          strokeLinecap="round" 
        />
      </g>

      {/* DETAILED CYBERNETIC WINGS */}
      <g>
        {/* Outer Wing Feather */}
        <path 
          d="M 70,128 C 95,240 220,330 255,270 C 195,240 100,180 70,128 Z" 
          fill="url(#cyberCyan)" 
          opacity="0.9"
        />
        
        {/* Mid Wing Feather (Circuit-themed) */}
        <path 
          d="M 74,180 C 105,270 205,320 230,285 C 170,265 105,220 74,180 Z" 
          fill="url(#cyberBlue)" 
          stroke="url(#cyberCyan)" 
          strokeWidth="3.5"
        />
        
        {/* Inner Wing Feather */}
        <path 
          d="M 100,238 C 130,300 185,320 208,295 C 160,280 120,255 100,238 Z" 
          fill="url(#cyberBlue)" 
          opacity="0.8"
        />

        {/* Wing Circuit Traces */}
        <path 
          d="M 85,160 Q 140,230 190,260" 
          stroke="#00f0ff" 
          strokeWidth="3.5" 
          strokeLinecap="round" 
        />
        <path 
          d="M 105,210 Q 150,260 170,270" 
          stroke="#00f0ff" 
          strokeWidth="3.5" 
          strokeLinecap="round" 
        />
        
        {/* Wing Circuit Nodes */}
        <circle cx="106" cy="210" r="7" fill="#00f0ff" stroke="#050505" strokeWidth="2" />
        <circle cx="130" cy="223" r="7" fill="#00f0ff" stroke="#050505" strokeWidth="2" />
        <circle cx="127" cy="115" r="9" fill="#00f0ff" filter="url(#neonGlow)" />
        <circle cx="127" cy="115" r="5" fill="#ffffff" />
      </g>

      {/* SWAN HEAD & NECK - S-CURVE */}
      <g>
        {/* Main Neck Path */}
        <path 
          d="M 270,195 C 240,140 220,85 295,85 C 340,85 355,125 353,130 C 330,123 310,105 296,118 C 290,124 300,135 308,140 C 330,154 300,175 285,190 C 260,215 300,280 340,250 C 300,290 280,210 270,195 Z" 
          fill="url(#cyberBlue)" 
        />
        
        <path 
          d="M 270,180 C 220,90 280,85 330,110 C 285,120 240,115 255,180 C 265,225 315,260 338,252 C 298,285 280,225 270,180 Z" 
          fill="url(#cyberCyan)" 
          opacity="0.85"
        />

        {/* Neck Circuit Boards Patterns */}
        <path 
          d="M 245,145 Q 260,180 285,210 T 320,245" 
          stroke="#00f0ff" 
          strokeWidth="4" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
        />
        <path 
          d="M 235,115 Q 235,130 250,140" 
          stroke="#00f0ff" 
          strokeWidth="3.5" 
          strokeLinecap="round" 
        />
        <path 
          d="M 305,230 Q 320,240 325,248" 
          stroke="#84cc16" 
          strokeWidth="3" 
          strokeLinecap="round" 
        />

        {/* Neck Circuit Nodes */}
        <circle cx="235" cy="115" r="7.5" fill="#00f0ff" stroke="#050505" strokeWidth="2" filter="url(#neonGlow)" />
        <circle cx="235" cy="115" r="3.5" fill="#ffffff" />

        <circle cx="250" cy="140" r="7.5" fill="#00f0ff" stroke="#050505" strokeWidth="2" />
        <circle cx="250" cy="140" r="3" fill="#ffffff" />

        <circle cx="264" cy="180" r="8" fill="#ffffff" stroke="#075985" strokeWidth="2" />
        <circle cx="264" cy="180" r="4.5" fill="#00f0ff" />

        <circle cx="282" cy="205" r="6" fill="#00f0ff" stroke="#050505" strokeWidth="1.5" />
        <circle cx="316" cy="245" r="10" fill="#22c55e" stroke="#050505" strokeWidth="2" filter="url(#neonGlow)" />
        <circle cx="316" cy="245" r="5" fill="#ffffff" />
      </g>

      {/* GOLD BEAK (Distinctive Cyber-Swan signature shape) */}
      <g>
        <path 
          d="M 319,139 L 350,180 L 333,148 Z" 
          fill="url(#cyberGold)" 
          filter="url(#neonGlow)"
        />
        <path 
          d="M 319,139 L 350,180 L 333,148 Z" 
          fill="url(#cyberGold)" 
          stroke="#fbbf24" 
          strokeWidth="1.5"
        />
      </g>

      {/* SCATTERED CIRCUIT SENSORS / DOTS */}
      <g>
        <circle cx="370" cy="115" r="5.5" fill="#00f0ff" opacity="0.7" />
        <circle cx="385" cy="130" r="7" fill="#00f0ff" filter="url(#neonGlow)" opacity="0.6" />
        <circle cx="373" cy="184" r="11" fill="#00f0ff" stroke="#050505" strokeWidth="2" />
        <circle cx="373" cy="184" r="5" fill="#ffffff" />
        
        <circle cx="425" cy="192" r="8.5" fill="#00f0ff" filter="url(#neonGlow)" />
        <circle cx="425" cy="192" r="4" fill="#ffffff" />

        <circle cx="410" cy="225" r="6" fill="#00f0ff" opacity="0.8" />
        
        {/* Lower green elements */}
        <circle cx="413" cy="256" r="6" fill="#84cc16" />
        <circle cx="390" cy="260" r="9" fill="#22c55e" filter="url(#neonGlow)" />
        <circle cx="390" cy="260" r="4.5" fill="#ffffff" />
        
        {/* Left side ambient nodes */}
        <circle cx="162" cy="358" r="9" fill="#00f0ff" filter="url(#neonGlow)" />
        <circle cx="162" cy="358" r="4" fill="#ffffff" />
        
        <circle cx="180" cy="395" r="8" fill="#22c55e" opacity="0.7" />
        <circle cx="158" cy="412" r="5" fill="#00f0ff" opacity="0.9" />
      </g>
    </svg>
  );
}
