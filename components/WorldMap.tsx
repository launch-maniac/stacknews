import React from 'react';

const WorldMap: React.FC = () => {
  return (
    <div className="w-full h-full flex items-center justify-center p-4 relative opacity-80">
      <svg
        viewBox="0 0 1000 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full text-cyan-900"
      >
        <g stroke="currentColor" strokeWidth="1.5" fill="rgba(6, 182, 212, 0.1)">
           {/* Simplified abstract world map paths */}
           <path d="M250 150 L280 140 L300 160 L290 200 L240 220 L220 180 Z" /> {/* North America-ish */}
           <path d="M300 250 L340 240 L360 300 L320 350 L290 300 Z" /> {/* South America-ish */}
           <path d="M450 150 L500 140 L520 180 L500 250 L460 260 L440 200 Z" /> {/* Europe/Africa-ish */}
           <path d="M550 140 L650 130 L700 180 L680 220 L600 230 Z" /> {/* Asia-ish */}
           <path d="M750 300 L800 290 L820 330 L780 340 Z" /> {/* Australia-ish */}
        </g>
        
        {/* Connection Lines */}
        <path d="M280 150 Q 400 50 480 160" stroke="#06b6d4" strokeWidth="1" strokeDasharray="5,5" className="animate-[dash_10s_linear_infinite]">
            <animate attributeName="stroke-dashoffset" from="100" to="0" dur="2s" repeatCount="indefinite" />
        </path>
        <path d="M340 260 Q 450 350 500 250" stroke="#06b6d4" strokeWidth="1" strokeDasharray="5,5" className="animate-[dash_10s_linear_infinite]">
             <animate attributeName="stroke-dashoffset" from="100" to="0" dur="3s" repeatCount="indefinite" />
        </path>
         <path d="M600 200 Q 700 150 780 310" stroke="#06b6d4" strokeWidth="1" strokeDasharray="5,5" className="animate-[dash_10s_linear_infinite]">
             <animate attributeName="stroke-dashoffset" from="100" to="0" dur="4s" repeatCount="indefinite" />
        </path>

        {/* Target Reticles */}
        <circle cx="280" cy="150" r="4" stroke="#22d3ee" strokeWidth="2" fill="none" className="animate-ping" />
        <circle cx="480" cy="160" r="4" stroke="#22d3ee" strokeWidth="2" fill="none" className="animate-ping" style={{animationDelay: '0.5s'}}/>
        <circle cx="780" cy="310" r="4" stroke="#22d3ee" strokeWidth="2" fill="none" className="animate-ping" style={{animationDelay: '1s'}}/>

      </svg>
      
      {/* Overlay Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(6,182,212,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(6,182,212,0.1)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>
    </div>
  );
};

export default WorldMap;
