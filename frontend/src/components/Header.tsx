import React from 'react';
import { Sparkles, ShieldCheck, Zap, Settings } from 'lucide-react';

interface HeaderProps {
  onOpenOptions: () => void;
  latencyMs: number;
  modelMode: 'DETERMINISTIC' | 'LLM';
}

export const Header: React.FC<HeaderProps> = ({ onOpenOptions, latencyMs, modelMode }) => {
  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* App Logo & Title */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-bold tracking-tight text-slate-900 font-sans">ParseHire</h1>
              <span className="px-2 py-0.5 text-xs font-mono font-semibold bg-blue-50 text-blue-700 border border-blue-200 rounded-md">
                v1.0
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              Deterministic Resume Screener & Evidence-Grounded Scoring
            </p>
          </div>
        </div>

        {/* Status Indicators & Options */}
        <div className="flex items-center space-x-4">
          
          {/* Engine Status Badges */}
          <div className="hidden md:flex items-center space-x-2 font-mono text-xs">
            <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-700">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>{latencyMs}ms</span>
            </div>

            <div className="flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Anti-Fraud Active</span>
            </div>

            <div className="px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 font-medium">
              Mode: {modelMode === 'DETERMINISTIC' ? '⚡ Deterministic Heuristic' : '🤖 Hybrid LLM'}
            </div>
          </div>

          {/* Options Dropdown Trigger */}
          <button
            onClick={onOpenOptions}
            className="flex items-center space-x-2 px-3 py-1.5 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            <Settings className="w-4 h-4 text-slate-600" />
            <span>Options & Presets</span>
          </button>
        </div>

      </div>
    </header>
  );
};
