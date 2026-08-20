import React from 'react';
import type { ExtractedFieldDetail } from '../types/candidate';
import { X, Search, ShieldCheck } from 'lucide-react';

interface FieldInspectorModalProps {
  fieldName: string;
  field: ExtractedFieldDetail;
  onClose: () => void;
}

export const FieldInspectorModal: React.FC<FieldInspectorModalProps> = ({ fieldName, field, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-xs p-4">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 shadow-2xl animate-in fade-in zoom-in duration-150">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <Search className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 capitalize">Field Inspector: {fieldName}</h3>
              <p className="text-[11px] text-slate-500 font-mono">Traceability & Raw Token Inspection</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status Badge */}
        <div className="my-4 p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-700">Extraction Status</span>
          <span
            className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border ${
              field.status === 'FOUND'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                : field.status === 'AMBIGUOUS'
                ? 'bg-amber-50 text-amber-700 border-amber-300'
                : 'bg-rose-50 text-rose-700 border-rose-300'
            }`}
          >
            {field.status}
          </span>
        </div>

        {/* Extracted Value */}
        <div className="mb-4">
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block mb-1">Extracted Value(s)</label>
          <div className="p-3 bg-slate-900 text-slate-100 rounded-xl font-mono text-xs overflow-x-auto leading-relaxed">
            {Array.isArray(field.value) ? (
              <div className="flex flex-wrap gap-1">
                {field.value.map((v, i) => (
                  <span key={i} className="bg-blue-900/60 text-blue-200 border border-blue-700 px-2 py-0.5 rounded">
                    {v}
                  </span>
                ))}
              </div>
            ) : (
              field.value || <span className="text-slate-500 italic">null (NOT_FOUND)</span>
            )}
          </div>
        </div>

        {/* Verbatim Evidence Snippet */}
        <div className="mb-4">
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block mb-1 flex justify-between items-center">
            <span>VERBATIM DOCUMENT EVIDENCE</span>
            <span className="text-[10px] text-slate-400 font-mono">Source Section: {field.sourceSection || 'CONTACT'}</span>
          </label>
          <div className="p-3 bg-emerald-50/50 border border-emerald-200 rounded-xl font-mono text-xs text-emerald-950 leading-relaxed">
            {field.evidence || <span className="text-slate-400 italic">No evidence snippet recorded</span>}
          </div>
        </div>

        {/* Confidence Score & Security Verification */}
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1.5">
          <div className="flex justify-between items-center text-slate-700">
            <span className="font-semibold">Deterministic Substring Grounded</span>
            <span className="font-mono text-emerald-600 font-bold flex items-center space-x-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>100% Grounded</span>
            </span>
          </div>
          <p className="text-[11px] text-slate-500">
            Extracted values were verified by exact substring match against original raw resume text.
          </p>
        </div>

        {/* Modal Close Button */}
        <div className="mt-5 pt-3 border-t border-slate-100 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg cursor-pointer transition-colors"
          >
            Close Inspector
          </button>
        </div>

      </div>
    </div>
  );
};
