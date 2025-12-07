import React from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';

interface PanelProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  color?: string;
  loading?: boolean;
  onExpand?: () => void;
  isExpanded?: boolean;
  actionIcon?: React.ReactNode;
}

const Panel: React.FC<PanelProps> = ({ 
  title, 
  children, 
  className = '', 
  color = '#22d3ee', 
  loading = false, 
  onExpand,
  isExpanded = false,
  actionIcon
}) => {
  return (
    <div 
      className={`glass-panel rounded-lg flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-opacity-30 group relative font-mono ${className}`}
      style={{
        borderColor: isExpanded ? color : `rgba(255,255,255,0.08)`,
        boxShadow: isExpanded ? `0 0 30px ${color}20` : undefined
      }}
    >
      {/* Decorative Top Line */}
      <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-current to-transparent opacity-50" style={{ color }} />

      {/* Header */}
      <div className="flex-none p-2.5 flex justify-between items-center border-b border-white/5 bg-white/5 backdrop-blur-sm">
        <h3 className="text-[10px] font-extrabold tracking-widest uppercase flex items-center gap-2 text-gray-200">
          <span className={`w-1.5 h-1.5 rounded-full shadow-[0_0_8px_currentColor] ${loading ? 'animate-pulse' : ''}`} style={{ color: color, backgroundColor: color }}></span>
          {title}
        </h3>
        
        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {onExpand && (
            <button 
              type="button"
              onClick={(e) => { e.stopPropagation(); onExpand(); }}
              className="p-1.5 rounded hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
              title={isExpanded ? "Minimize" : "Expand"}
              aria-label={isExpanded ? "Minimize" : "Expand"}
            >
              {isExpanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
            </button>
          )}
          {actionIcon}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden relative min-h-0 bg-gradient-to-b from-transparent to-black/20">
        {children}
        
        {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-10 backdrop-blur-[2px]">
                <div className="text-xs animate-pulse tracking-widest font-medium" style={{ color: color }}>SYNCING...</div>
            </div>
        )}
      </div>
    </div>
  );
};

export default Panel;