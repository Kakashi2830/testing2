import { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  origX: number;
  origY: number;
  origZ: number;
  color: string;
  size: number;
  angle: number;
  radius: number;
  speed: number;
  type: 'core' | 'ring' | 'dust';
}

export default function AICoreScatter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [activePulse, setActivePulse] = useState({ active: false, x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({ width: 600, height: 600 });
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!canvasRef.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      // Normalize mouse between -1 and 1
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      mouseRef.current.targetX = x;
      mouseRef.current.targetY = y;
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  // Set up resize observer
  useEffect(() => {
    if (!containerRef.current) return;
    
    const observer = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width, height } = entry.contentRect;
        const size = Math.max(width, height);
        setDimensions({ width: size, height: size });
      }
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Initialize and run Canvas Simulation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Create particles
    const particles: Particle[] = [];
    const particleCount = 180;
    
    // 1. Core Sphere Particles (3D Sphere)
    for (let i = 0; i < particleCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 90 + Math.random() * 20; // radius
      
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);

      particles.push({
        x, y, z,
        origX: x, origY: y, origZ: z,
        color: Math.random() > 0.4 ? '#3b82f6' : '#06b6d4',
        size: Math.random() * 1.8 + 1,
        angle: Math.random() * Math.PI * 2,
        radius: r,
        speed: 0.002 + Math.random() * 0.003,
        type: 'core'
      });
    }

    // 2. Orbital Ring Particles
    const ringParticlesCount = 60;
    for (let i = 0; i < ringParticlesCount; i++) {
      const angle = (i / ringParticlesCount) * Math.PI * 2;
      const radius = 180 + Math.random() * 15;
      const x = radius * Math.cos(angle);
      const y = (Math.random() - 0.5) * 10; // thin slice
      const z = radius * Math.sin(angle);

      particles.push({
        x, y, z,
        origX: x, origY: y, origZ: z,
        color: '#06b6d4',
        size: Math.random() * 2 + 1.5,
        angle,
        radius,
        speed: 0.005 + Math.random() * 0.004,
        type: 'ring'
      });
    }

    // 3. Ambient Dust
    const dustCount = 40;
    for (let i = 0; i < dustCount; i++) {
      particles.push({
        x: (Math.random() - 0.5) * 500,
        y: (Math.random() - 0.5) * 500,
        z: (Math.random() - 0.5) * 500,
        origX: 0, origY: 0, origZ: 0,
        color: 'rgba(255, 255, 255, 0.4)',
        size: Math.random() * 1.2 + 0.5,
        angle: Math.random() * Math.PI * 2,
        radius: 0,
        speed: 0.2 + Math.random() * 0.5,
        type: 'dust'
      });
    }

    let animationId: number;
    let rotationAngleX = 0;
    let rotationAngleY = 0;
    const center = dimensions.width / 2;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Interpolate mouse coordinates for fluid movement
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Base rotation and mouse parallax combined
      rotationAngleY = (Date.now() * 0.00015) + (mouseRef.current.x * 0.4);
      rotationAngleX = (Date.now() * 0.00008) + (mouseRef.current.y * 0.3);

      const sinY = Math.sin(rotationAngleY);
      const cosY = Math.cos(rotationAngleY);
      const sinX = Math.sin(rotationAngleX);
      const cosX = Math.cos(rotationAngleX);

      // Draw background ambient glow
      const grad = ctx.createRadialGradient(center, center, 20, center, center, 300);
      grad.addColorStop(0, 'rgba(15, 23, 42, 0.25)');
      grad.addColorStop(0.5, 'rgba(3, 7, 18, 0.08)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw central star
      ctx.beginPath();
      ctx.arc(center, center, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#06b6d4';
      ctx.fill();
      ctx.shadowBlur = 0; // reset

      // Sort particles by depth Z after rotation to simulate transparency & depth-of-field
      const rotatedParticles = particles.map(p => {
        let rx = p.x;
        let ry = p.y;
        let rz = p.z;

        if (p.type === 'core') {
          // Dynamic respiration/pulse wave for core particles
          const wave = Math.sin(Date.now() * 0.0015 + p.angle) * 3;
          const localR = p.radius + wave;
          // Recalculate original coordinates with respiration
          const u = p.origX / p.radius;
          const v = p.origY / p.radius;
          const w = p.origZ / p.radius;
          rx = u * localR;
          ry = v * localR;
          rz = w * localR;
        } else if (p.type === 'ring') {
          // Continuous orbit rotation
          p.angle += p.speed;
          rx = p.radius * Math.cos(p.angle);
          rz = p.radius * Math.sin(p.angle);
          ry = p.origY + Math.sin(Date.now() * 0.001 + p.angle) * 12;
        } else if (p.type === 'dust') {
          // Drift upwards
          p.y -= p.speed;
          if (p.y < -250) p.y = 250;
          rx = p.x;
          ry = p.y;
          rz = p.z;
        }

        // Apply 3D rotation on Y axis
        const x1 = rx * cosY - rz * sinY;
        const z1 = rz * cosY + rx * sinY;
        
        // Apply 3D rotation on X axis
        const y2 = ry * cosX - z1 * sinX;
        const z2 = z1 * cosX + ry * sinX;

        return {
          particle: p,
          rx: x1,
          ry: y2,
          rz: z2
        };
      });

      // Sort descending by depth (Z-buffer) so back particles are drawn first
      rotatedParticles.sort((a, b) => b.rz - a.rz);

      // Draw Connection networks within the Core
      const connectionMaxDist = 45;
      const corePoints = rotatedParticles.filter(rp => rp.particle.type === 'core');
      
      ctx.lineWidth = 0.4;
      for (let i = 0; i < corePoints.length; i += 2) {
        const p1 = corePoints[i];
        for (let j = i + 1; j < Math.min(i + 15, corePoints.length); j++) {
          const p2 = corePoints[j];
          const distSqr = Math.pow(p1.rx - p2.rx, 2) + Math.pow(p1.ry - p2.ry, 2);
          if (distSqr < connectionMaxDist * connectionMaxDist) {
            const alpha = (1 - Math.sqrt(distSqr) / connectionMaxDist) * 0.18;
            ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(p1.rx + center, p1.ry + center);
            ctx.lineTo(p2.rx + center, p2.ry + center);
            ctx.stroke();
          }
        }
      }

      // Draw Orbiting Lines
      ctx.beginPath();
      ctx.ellipse(center, center, 180, Math.max(0.1, Math.abs(45 * cosX)), rotationAngleY * 0.02, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.05)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Render Particles
      rotatedParticles.forEach(rp => {
        const { particle, rx, ry, rz } = rp;
        const xPos = rx + center;
        const yPos = ry + center;

        // Size scaling with perspective depth
        const perspective = 400 / (400 + rz);
        const drawSize = particle.size * perspective;

        if (xPos < 0 || xPos > canvas.width || yPos < 0 || yPos > canvas.height) return;

        // Calculate visual properties
        let alpha = 0.75;
        if (particle.type === 'dust') {
          alpha = Math.min(0.3, Math.max(0.05, 1 - (rz + 250) / 500));
        } else {
          alpha = Math.min(0.9, Math.max(0.2, 1 - (rz + 200) / 400));
        }

        // Mouse hover interaction: Calculate distance to mouse
        const rawMouseX = (mouseRef.current.x * (dimensions.width / 2)) + center;
        const rawMouseY = (mouseRef.current.y * (dimensions.height / 2)) + center;
        const distToMouse = Math.hypot(xPos - rawMouseX, yPos - rawMouseY);

        let finalColor = particle.color;
        let finalSize = drawSize;

        if (particle.type !== 'dust' && distToMouse < 40) {
          // Glow and grow
          finalSize = drawSize * 2.2;
          finalColor = '#ffffff';
          alpha = 1.0;

          // Draw laser line to center 'Star'
          ctx.beginPath();
          ctx.moveTo(xPos, yPos);
          ctx.lineTo(center, center);
          ctx.strokeStyle = `rgba(6, 182, 212, ${0.4 - distToMouse/100})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(xPos, yPos, Math.max(0.5, finalSize), 0, Math.PI * 2);
        
        if (particle.type === 'ring') {
          ctx.fillStyle = finalColor;
          ctx.fill();
          if (distToMouse < 50) {
            ctx.shadowBlur = 8;
            ctx.shadowColor = '#06b6d4';
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        } else {
          ctx.fillStyle = `rgba(${particle.color === '#3b82f6' ? '59, 130, 246' : '6, 182, 212'}, ${alpha})`;
          ctx.fill();
        }
      });

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [dimensions]);

  return (
    <div 
      id="ai-core-container"
      ref={containerRef} 
      className="relative w-full aspect-square max-w-[550px] mx-auto select-none overflow-hidden flex items-center justify-center bg-transparent"
    >
      {/* Central Visual Telemetry rings */}
      <div className="absolute inset-0 pointer-events-none rounded-full border border-dashed border-sky-500/10 animate-slow-spin opacity-40 scale-95" />
      <div className="absolute inset-10 pointer-events-none rounded-full border border-sky-500/5 animate-slow-spin-reverse opacity-30 scale-90" style={{ animationDirection: 'reverse', animationDuration: '60s' }} />
      
      {/* Target Crosshairs UI */}
      <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-cyan-500/30 font-mono text-[9px] text-cyan-500/40 pl-1 pt-1 pointer-events-none select-none">
        01//INIT
      </div>
      <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-cyan-500/30 font-mono text-[9px] text-cyan-500/40 pr-1 pt-1 text-right pointer-events-none select-none">
        SEC//FLX
      </div>
      <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-cyan-500/30 font-mono text-[9px] text-cyan-500/40 pl-1 pb-1 flex items-end pointer-events-none select-none">
        M: {(mouseRef.current.x * 100).toFixed(0)}
      </div>
      <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-cyan-500/30 font-mono text-[9px] text-cyan-500/40 pr-1 pb-1 flex items-end justify-end pointer-events-none select-none">
        N: 340+
      </div>

      <canvas 
        id="ai-core-canvas"
        ref={canvasRef} 
        width={dimensions.width} 
        height={dimensions.height} 
        className="w-full h-full block cursor-crosshair drop-shadow-[0_0_50px_rgba(6,182,212,0.15)]"
      />
    </div>
  );
}
