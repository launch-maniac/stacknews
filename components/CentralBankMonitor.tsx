

import React from 'react';
import { Globe } from 'lucide-react';

export interface RateData {
  country: string;
  bank: string;
  rate: number;
}

interface CentralBankMonitorProps {
  rates: RateData[];
  loading?: boolean;
  className?: string;
}

const CentralBankMonitor: React.FC<CentralBankMonitorProps> = ({ rates, loading = false, className = '' }) => {
  return (
    <div className={`glass-panel p-4 rounded-xl font-mono relative flex flex-col ${className}`}>
      <div className="flex items-center gap-2 mb-4 border-b border-white/10 pb-2 flex-none">
        <Globe size={16} className="text-indigo-400" />
        <h4 className="text-[10px] font-normal uppercase tracking-widest text-gray-400">Global Central Banks</h4>
      </div>
      
      {loading && rates.length === 0 ? (
        <div className="flex-1 flex items-center justify-center">
            <span className="text-xs text-indigo-400/50 animate-pulse tracking-widest">CONNECTING...</span>
        </div>
      ) : (
        <div className="space-y-3 flex-1 overflow-y-auto scrollbar-thin pr-2 min-h-0">
            {rates.length > 0 ? rates.map((row) => (
            <div key={row.country} className="flex justify-between items-center text-xs hover:bg-white/5 p-1 rounded transition-colors">
                <div className="flex items-center gap-2">
                <span className="text-gray-500 w-8 font-medium">{row.country}</span>
                <span className="text-gray-300 font-medium">{row.bank}</span>
                </div>
                <div className="flex items-center gap-2">
                <span className="text-white tabular-nums tracking-tighter font-normal">
                    {row.rate.toFixed(2)}%
                </span>
                </div>
            </div>
            )) : (
                <div className="text-xs text-gray-600 text-center py-4 font-thin">NO DATA AVAILABLE</div>
            )}
        </div>
      )}
    </div>
  );
};

export default CentralBankMonitor;