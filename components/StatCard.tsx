
import React from 'react';
import { ArrowUpRight, ArrowDownRight, Activity, HelpCircle } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  prefix?: string;
  subValue?: string;
  trend?: 'up' | 'down' | 'neutral';
  color?: string;
  valueColor?: string; // Allow override for alert states (e.g. Yield Inversion)
  chart?: boolean;
  isLive?: boolean;
  children?: React.ReactNode; // Slot for Sparklines etc.
  className?: string;
  tooltip?: string;
}

const StatCard: React.FC<StatCardProps> = ({ 
  label, 
  value, 
  prefix, 
  subValue, 
  trend = 'neutral', 
  color = '#22d3ee', 
  valueColor,
  chart = false, 
  isLive = false,
  children,
  className = '',
  tooltip
}) => {
  // Check if the card is set to span columns (e.g. col-span-2), allowing for larger text
  const isWide = className.includes('col-span');

  // Dynamic font sizing based on value length to prevent overflow
  // Debt string is approx 19 chars ($34,000,000,000,000)
  const getFontSize = (length: number) => {
    // Extra long (National Debt with prefix) > 18 chars
    if (length > 18) {
        if (isWide) {
            // If wide container, use large fonts comparable to short strings
            return "text-2xl md:text-4xl lg:text-3xl xl:text-4xl 2xl:text-5xl tracking-tighter";
        }
        // Standard container, keep small to prevent overflow
        return "text-lg md:text-xl lg:text-sm xl:text-lg 2xl:text-2xl tracking-tighter"; 
    }
    // Long (Trillions with decimals)
    if (length > 14) return "text-xl md:text-2xl lg:text-base xl:text-xl 2xl:text-3xl tracking-tight"; 
    // Medium
    if (length > 9) return "text-2xl md:text-3xl lg:text-xl xl:text-2xl 2xl:text-3xl";
    // Short
    return "text-3xl md:text-4xl lg:text-2xl xl:text-4xl 2xl:text-5xl";
  };

  const fontSizeClass = getFontSize(value.length + (prefix?.length || 0));

  return (
    <div className={`glass-panel p-4 rounded-xl relative overflow-hidden group font-mono flex flex-col justify-between h-full min-h-[140px] ${className}`}>
        <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity pointer-events-none">
            <Activity size={64} color={color} />
        </div>
        
        <div className="relative z-10 flex flex-col h-full justify-between">
            {/* Label with Tooltip */}
            <div className="group/label relative flex items-center gap-2 mb-2 w-fit">
                <span className="w-1 h-4 rounded-full" style={{ backgroundColor: color }}></span>
                <h4 
                    className={`text-[11px] font-thin uppercase tracking-widest text-cyan-400/80 truncate ${tooltip ? 'cursor-help border-b border-dashed border-cyan-500/20 hover:border-cyan-500/50 hover:text-cyan-300 transition-colors' : ''}`}
                >
                    {label}
                </h4>
                
                {tooltip && (
                    <div className="absolute top-6 left-0 w-48 p-3 bg-black/95 border border-white/20 rounded shadow-xl backdrop-blur-md opacity-0 group-hover/label:opacity-100 transition-opacity duration-200 pointer-events-none z-50">
                        <div className="text-[10px] leading-relaxed text-gray-300 font-sans normal-case tracking-normal">
                            <span className="text-cyan-500 font-bold block mb-1">INFO_NODE</span>
                            {tooltip}
                        </div>
                    </div>
                )}
            </div>
            
            <div 
              className={`font-medium mb-1 whitespace-nowrap overflow-hidden text-ellipsis ${isLive ? 'tabular-nums' : ''} ${fontSizeClass}`} 
              style={{ 
                color: valueColor || 'white',
                textShadow: valueColor ? `0 0 20px ${valueColor}40` : `0 0 20px ${color}40` 
              }}
              title={prefix ? `${prefix}${value}` : value}
            >
                {prefix && <span className="text-[0.7em] opacity-60 mr-1 align-top font-normal">{prefix}</span>}
                {value}
            </div>
            
            {(subValue || trend !== 'neutral') && (
                <div className="flex items-center gap-2 text-sm mt-auto pt-1">
                    {trend === 'up' && <ArrowUpRight size={16} className="text-red-400 shrink-0" />}
                    {trend === 'down' && <ArrowDownRight size={16} className="text-green-400 shrink-0" />}
                    <span className="text-gray-400 font-thin text-xs opacity-80 truncate">{subValue}</span>
                </div>
            )}
        </div>
        
        {children}
        
        {/* Ambient Glow */}
        <div className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-[60px] opacity-20 pointer-events-none" style={{ backgroundColor: color }}></div>
    </div>
  );
};

export default StatCard;
