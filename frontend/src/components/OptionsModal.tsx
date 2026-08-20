import React from 'react';
import { X, Users, RefreshCw, Cpu } from 'lucide-react';
import { BENCHMARK_CANDIDATES } from '../data/benchmarks';

interface OptionsModalProps {
  onClose: () => void;
  onLoadAllBenchmarks: () => void;
  onLoadSingleBenchmark: (id: string) => void;
  onResetWorkspace: () => void;
  modelMode: 'DETERMINISTIC' | 'LLM';
  onToggleModelMode: (mode: 'DETERMINISTIC' | 'LLM') => void;
}

export const OptionsModal: React.FC<OptionsModalProps> = ({
  onClose,
  onLoadAllBenchmarks,
  onLoadSingleBenchmark,
  onResetWorkspace,
  modelMode,
  onToggleModelMode
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-xl w-full p-6 shadow-2xl animate-in fade-in zoom-in duration-150">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900">ParseHire Options & Benchmark Presets</h3>
          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1. Benchmark Presets */}
        <div className="my-5">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
            1. Benchmark Test Resumes & Fraud Test Profiles
          </label>

          <button
            onClick={() => {
              onLoadAllBenchmarks();
              onClose();
            }}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-sm transition-all cursor-pointer flex items-center justify-center space-x-2 mb-3"
          >
            <Users className="w-4 h-4" />
            <span>Load All 6 Benchmark Test Resumes</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            {BENCHMARK_CANDIDATES.map((cand) => (
              <button
                key={cand.id}
                onClick={() => {
                  onLoadSingleBenchmark(cand.id);
                  onClose();
                }}
                className="p-2.5 text-left bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 rounded-xl transition-all cursor-pointer"
              >
                <div className="text-xs font-bold text-slate-900 truncate">{cand.name}</div>
                <div className="text-[10px] text-slate-500 truncate">{cand.roleTitle}</div>
              </button>
            ))}
          </div>
        </div>

        {/* 2. Model & Engine Switcher */}
        <div className="mb-5 p-4 bg-slate-50 border border-slate-200 rounded-xl">
          <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-2 flex items-center space-x-1.5">
            <Cpu className="w-4 h-4 text-blue-600" />
            <span>2. Evaluation Engine & Model Selector</span>
          </label>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onToggleModelMode('DETERMINISTIC')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                modelMode === 'DETERMINISTIC'
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="text-xs font-bold">⚡ Deterministic Heuristic</div>
              <div className="text-[10px] opacity-80 mt-0.5">100% Substring Grounded & Instant Regex</div>
            </button>

            <button
              onClick={() => onToggleModelMode('LLM')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                modelMode === 'LLM'
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="text-xs font-bold">🤖 Hybrid LLM Reasoning</div>
              <div className="text-[10px] opacity-80 mt-0.5">Verifiable LLM Explanation over Verified Fields</div>
            </button>
          </div>
        </div>

        {/* 3. Reset Workspace */}
        <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
          <button
            onClick={() => {
              onResetWorkspace();
              onClose();
            }}
            className="px-3 py-1.5 text-rose-600 hover:bg-rose-50 border border-rose-200 text-xs font-bold rounded-lg transition-colors cursor-pointer flex items-center space-x-1"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Reset / Clear Workspace</span>
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg cursor-pointer"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
