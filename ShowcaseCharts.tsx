import { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface ChartProps {
  labels: string[];
  dataPoints: number[];
  accentColor?: string;
  gridLinesCount?: number;
}

export default function ShowcaseCharts({ 
  labels, 
  dataPoints, 
  accentColor = '#06b6d4', 
  gridLinesCount = 5 
}: ChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedProgress(1);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const width = 500;
  const height = 180;
  const padding = 20;

  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  const maxVal = Math.max(...dataPoints, 1);
  const minVal = Math.min(...dataPoints, 0);
  const valRange = maxVal - minVal;

  // Convert points to SVG space
  const points = dataPoints.map((val, idx) => {
    const x = padding + (idx / (dataPoints.length - 1)) * chartWidth;
    const yScaled = ((val - minVal) / valRange) * chartHeight;
    const y = padding + (chartHeight - yScaled);
    return { x, y, value: val };
  });

  // Create path command
  let pathD = '';
  if (points.length > 0) {
    pathD = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      // Create a smooth cubic curve
      const cpX1 = points[i - 1].x + (points[i].x - points[i - 1].x) / 2;
      const cpY1 = points[i - 1].y;
      const cpX2 = points[i - 1].x + (points[i].x - points[i - 1].x) / 2;
      const cpY2 = points[i].y;
      pathD += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${points[i].x} ${points[i].y}`;
    }
  }

  // Create gradient fill path starting from line coordinates down to the bottom
  const fillPathD = pathD ? `${pathD} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z` : '';

  return (
    <div id="futuristic-chart" className="font-mono text-[10px] text-slate-500 w-full select-none">
      <div className="flex items-center justify-between px-1 mb-2">
        <span className="flex items-center gap-1">
          <span className="h-1.5 w-1.5 rounded-full inline-block" style={{ backgroundColor: accentColor }} />
          NEURAL WORKSPACE FEED
        </span>
        <span className="text-white/60">LIVE STREAMS / CH2</span>
      </div>

      <div className="relative bg-slate-950/90 border border-slate-900 rounded-lg p-2 overflow-hidden shadow-inner">
        {/* Holographic HUD grid overlay lines */}
        <div className="absolute inset-0 futuristic-grid opacity-[0.2] pointer-events-none" />

        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible relative z-10 block">
          <defs>
            <linearGradient id={`gradient-${accentColor.replace('#', '')}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={accentColor} stopOpacity="0.4" />
              <stop offset="100%" stopColor={accentColor} stopOpacity="0.0" />
            </linearGradient>
            <linearGradient id={`lineGrad-${accentColor.replace('#', '')}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#3b82f6" />
              <stop offset="50%" stopColor={accentColor} />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {Array.from({ length: gridLinesCount }).map((_, idx) => {
            const y = padding + (idx / (gridLinesCount - 1)) * chartHeight;
            return (
              <line
                key={idx}
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                stroke="rgba(255,255,255,0.04)"
                strokeWidth="1"
              />
            );
          })}

          {/* Vertical bounds lines */}
          <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          <line x1={width - padding} y1={padding} x2={width - padding} y2={height - padding} stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

          {/* Area under curve (clipping mask animated) */}
          {fillPathD && (
            <path
              d={fillPathD}
              fill={`url(#gradient-${accentColor.replace('#', '')})`}
              className="transition-all duration-1000 ease-out"
              style={{
                opacity: animatedProgress,
                transformOrigin: 'bottom',
              }}
            />
          )}

          {/* Core Curve Path */}
          {pathD && (
            <motion.path
              d={pathD}
              fill="none"
              stroke={`url(#lineGrad-${accentColor.replace('#', '')})`}
              strokeWidth="2.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: animatedProgress }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
          )}

          {/* Interactive Circle Coordinates & Vertical Pointer Line */}
          {points.map((pt, idx) => {
            const isHovered = hoveredIndex === idx;
            return (
              <g 
                key={idx}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="cursor-pointer group"
              >
                {/* Invisible hover trigger column */}
                <rect
                  x={pt.x - 15}
                  y={padding}
                  width={30}
                  height={chartHeight}
                  fill="transparent"
                />

                {/* Vertical hover crosshair marker */}
                {isHovered && (
                  <line
                    x1={pt.x}
                    y1={padding}
                    x2={pt.x}
                    y2={height - padding}
                    stroke="rgba(6, 182, 212, 0.25)"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                )}

                {/* Data Dot node */}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isHovered ? 6 : 3.5}
                  fill={isHovered ? '#ffffff' : accentColor}
                  stroke={isHovered ? accentColor : '#050505'}
                  strokeWidth={2}
                  className="transition-all duration-200"
                />
              </g>
            );
          })}
        </svg>

        {/* Dynamic Tooltip HUD Overlay when a node is hovered */}
        <div className="absolute top-3 left-3 pointer-events-none font-mono text-[9px] bg-slate-900/90 border border-slate-800 rounded px-2 py-1 flex items-center gap-2">
          <span className="text-zinc-500">INDEXER VALUE:</span>
          <span id="tooltip-idx-val" className="text-white font-bold font-mono">
            {hoveredIndex !== null ? dataPoints[hoveredIndex] : dataPoints[dataPoints.length - 1]}
          </span>
          <span className="text-cyan-400 font-bold font-mono">
            {hoveredIndex !== null ? labels[hoveredIndex] : 'LATEST'}
          </span>
        </div>
      </div>
    </div>
  );
}
