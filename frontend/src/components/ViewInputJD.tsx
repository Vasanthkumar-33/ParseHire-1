import React from 'react';
import type { Candidate, JobDescription } from '../types/candidate';
import { FileText, Upload, Play, Shield, Sparkles, BookOpen } from 'lucide-react';

interface ViewInputJDProps {
  candidate: Candidate;
  onUpdateCandidateText: (text: string) => void;
  onFileUpload: (files: FileList) => void;
  selectedJd: JobDescription;
  availableJds: JobDescription[];
  onSelectJd: (jd: JobDescription) => void;
  onUpdateJdText: (text: string) => void;
  onScreenCandidate: () => void;
  onScreenAll: () => void;
  isEvaluating: boolean;
  deterministicMode: boolean;
  onToggleDeterministic: (val: boolean) => void;
}

export const ViewInputJD: React.FC<ViewInputJDProps> = ({
  candidate,
  onUpdateCandidateText,
  onFileUpload,
  selectedJd,
  availableJds,
  onSelectJd,
  onUpdateJdText,
  onScreenCandidate,
  onScreenAll,
  isEvaluating,
  deterministicMode,
  onToggleDeterministic
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      
      {/* Left Panel: Candidate Resume Input */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col h-[650px]">
        
        {/* Panel Header */}
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Source Resume Document</h3>
              <p className="text-[11px] text-slate-500">
                {candidate.fileName || 'Pasted Text Document'} • {candidate.fileSize || `${candidate.rawText.length} chars`}
              </p>
            </div>
          </div>

          <label className="px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg cursor-pointer transition-colors flex items-center space-x-1">
            <Upload className="w-3.5 h-3.5 text-slate-600" />
            <span>Replace File</span>
            <input
              type="file"
              accept=".pdf,.docx,.txt"
              onChange={(e) => e.target.files && onFileUpload(e.target.files)}
              className="hidden"
            />
          </label>
        </div>

        {/* Text Editor Area */}
        <div className="flex-1 flex flex-col">
          <label className="text-[11px] font-semibold text-slate-500 mb-1 flex justify-between items-center">
            <span>RAW RESUME TEXT (PARSED BY DETERMINISTIC EXTRACTOR)</span>
            <span className="font-mono">{candidate.rawText.length} characters</span>
          </label>
          <textarea
            value={candidate.rawText}
            onChange={(e) => onUpdateCandidateText(e.target.value)}
            placeholder="Paste raw resume text or drop PDF/DOCX file..."
            className="flex-1 w-full p-4 text-xs font-mono text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all resize-none leading-relaxed"
          />
        </div>

        {/* Footer Info Strip */}
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span className="flex items-center space-x-1">
            <Shield className="w-3.5 h-3.5 text-emerald-500" />
            <span>Original source file remains read-only & isolated</span>
          </span>
          <span className="font-mono text-slate-400">Section-Preserved Flow</span>
        </div>

      </div>

      {/* Right Panel: Target Job Description & Screener Controls */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col h-[650px]">
        
        {/* Panel Header */}
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Target Job Description & Criteria</h3>
              <p className="text-[11px] text-slate-500">Select benchmark JD or paste custom requirements</p>
            </div>
          </div>

          {/* JD Preset Selector */}
          <select
            value={selectedJd.id}
            onChange={(e) => {
              const found = availableJds.find(j => j.id === e.target.value);
              if (found) onSelectJd(found);
            }}
            className="px-2.5 py-1 text-xs font-semibold bg-slate-100 border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:border-blue-500 cursor-pointer"
          >
            {availableJds.map(jd => (
              <option key={jd.id} value={jd.id}>
                {jd.title} ({jd.department})
              </option>
            ))}
          </select>
        </div>

        {/* Key Required Criteria Chips */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 mb-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-bold text-slate-700 uppercase tracking-wide">Extracted Target Requirements</span>
            <span className="text-[10px] font-mono font-semibold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
              Min Exp: {selectedJd.minExperienceYears}+ Years
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {selectedJd.requiredSkills.map(skill => (
              <span key={skill} className="px-2 py-0.5 text-[11px] font-mono font-bold bg-white border border-slate-300 text-slate-800 rounded-md shadow-2xs">
                {skill}
              </span>
            ))}
            {selectedJd.preferredSkills.map(skill => (
              <span key={skill} className="px-2 py-0.5 text-[11px] font-mono text-slate-600 bg-slate-200/60 border border-slate-300 rounded-md">
                + {skill}
              </span>
            ))}
          </div>
        </div>

        {/* JD Text Area */}
        <div className="flex-1 flex flex-col mb-4">
          <label className="text-[11px] font-semibold text-slate-500 mb-1">
            JOB DESCRIPTION TEXT
          </label>
          <textarea
            value={selectedJd.text}
            onChange={(e) => onUpdateJdText(e.target.value)}
            className="flex-1 w-full p-4 text-xs font-mono text-slate-800 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500 focus:bg-white transition-all resize-none leading-relaxed"
          />
        </div>

        {/* Deterministic Settings & Trigger Bar */}
        <div className="pt-3 border-t border-slate-100 flex flex-col space-y-3">
          
          {/* Toggle Checkbox */}
          <div className="flex items-center justify-between">
            <label className="flex items-center space-x-2 text-xs text-slate-700 font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={deterministicMode}
                onChange={(e) => onToggleDeterministic(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
              />
              <span>Enforce Strict Deterministic Verification (No LLM Hallucinations)</span>
            </label>
            <span className="text-[10px] font-mono text-emerald-600 font-semibold bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
              100% Grounded
            </span>
          </div>

          {/* Action Trigger Buttons */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={onScreenCandidate}
              disabled={isEvaluating}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl shadow-md shadow-blue-500/20 transition-all cursor-pointer flex items-center justify-center space-x-2"
            >
              <Sparkles className={`w-4 h-4 ${isEvaluating ? 'animate-spin' : ''}`} />
              <span>{isEvaluating ? 'Screening Candidate...' : 'Screen Active Candidate'}</span>
            </button>

            <button
              onClick={onScreenAll}
              disabled={isEvaluating}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center space-x-2"
            >
              <Play className="w-4 h-4" />
              <span>Screen All Candidates</span>
            </button>
          </div>

        </div>

      </div>

    </div>
  );
};
