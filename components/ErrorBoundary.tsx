import React, { ErrorInfo, ReactNode } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-screen bg-[#030712] flex items-center justify-center p-4 font-mono">
          <div className="glass-panel p-8 max-w-lg w-full rounded-xl border border-red-500/30 bg-red-900/10 backdrop-blur-md shadow-[0_0_50px_rgba(239,68,68,0.1)] relative overflow-hidden">
             {/* Decorative background elements */}
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent opacity-50"></div>
             <div className="absolute -right-20 -top-20 w-40 h-40 bg-red-500/10 rounded-full blur-3xl"></div>

             <div className="flex flex-col items-center text-center relative z-10">
                <div className="mb-6 p-4 rounded-full bg-red-500/10 border border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                    <AlertTriangle size={48} className="text-red-500" />
                </div>
                
                <h1 className="text-2xl font-medium text-red-500 tracking-widest uppercase mb-2">System Failure</h1>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed font-thin">
                  A critical rendering error occurred in the visualization engine.
                </p>

                {this.state.error && (
                    <div className="w-full bg-black/40 border border-red-500/10 rounded p-3 mb-6 text-left overflow-auto max-h-32">
                        <code className="text-xs text-red-400 font-mono break-all font-thin">
                            {this.state.error.toString()}
                        </code>
                    </div>
                )}

                <button 
                  onClick={() => window.location.reload()}
                  className="flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-6 py-2 rounded-lg transition-all shadow-lg hover:shadow-red-500/20 text-xs font-bold tracking-widest uppercase"
                >
                  <RefreshCw size={14} />
                  <span>Reboot System</span>
                </button>
             </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;