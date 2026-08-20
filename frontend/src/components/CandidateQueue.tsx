import React from 'react';
import type { Candidate, DecisionStatus } from '../types/candidate';
import { Search, Upload, Play, ChevronLeft, ChevronRight, AlertTriangle, CheckCircle, Clock, Star, Flag, XCircle, Users } from 'lucide-react';

interface CandidateQueueProps {
  candidates: Candidate[];
  activeCandidateId: string;
  onSelectCandidate: (id: string) => void;
  onFileUpload: (files: FileList) => void;
  onLoadBenchmarks: () => void;
  onScreenAll: () => void;
  onSetDecision: (id: string, decision: DecisionStatus) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  filterStatus: string;
  onFilterChange: (status: string) => void;
  isBatchScreening: boolean;
}

export const CandidateQueue: React.FC<CandidateQueueProps> = ({
  candidates,
  activeCandidateId,
  onSelectCandidate,
  onFileUpload,
  onLoadBenchmarks,
  onScreenAll,
  onSetDecision,
  searchQuery,
  onSearchChange,
  filterStatus,
  onFilterChange,
  isBatchScreening
}) => {
  const activeIndex = candidates.findIndex(c => c.id === activeCandidateId);

  const filteredCandidates = candidates.filter(c => {
    const matchesSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.roleTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.rawText.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (filterStatus === 'ALL') return true;
    if (filterStatus === 'SCREENED') return c.status === 'SCREENED';
    if (filterStatus === 'UNSCREENED') return c.status === 'UNSCREENED';
    if (filterStatus === 'SHORTLIST') return c.decision === 'SHORTLIST';
    if (filterStatus === 'REVIEW') return c.decision === 'REVIEW';
    if (filterStatus === 'REJECT') return c.decision === 'REJECT';
    return true;
  });

  const handlePrev = () => {
    if (activeIndex > 0) {
      onSelectCandidate(candidates[activeIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (activeIndex < candidates.length - 1) {
      onSelectCandidate(candidates[activeIndex + 1].id);
    }
  };

  if (candidates.length === 0) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-8 mb-6 text-center shadow-xs">
        <div className="max-w-md mx-auto">
          <div className="w-14 h-14 bg-blue-50 border border-blue-200 rounded-2xl flex items-center justify-center text-blue-600 mx-auto mb-4 shadow-sm">
            <Upload className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">Recruiter Ingestion Hub</h3>
          <p className="text-xs text-slate-500 mb-6">
            Drag & drop candidate resumes (.pdf, .docx, .txt), paste text, or load benchmark sample profiles.
          </p>

          <label className="block w-full border-2 border-dashed border-slate-300 hover:border-blue-500 bg-slate-50 hover:bg-blue-50/50 rounded-xl p-6 cursor-pointer transition-all mb-4">
            <input
              type="file"
              multiple
              accept=".pdf,.docx,.txt"
              onChange={(e) => e.target.files && onFileUpload(e.target.files)}
              className="hidden"
            />
            <div className="flex flex-col items-center">
              <span className="text-xs font-semibold text-slate-700">Click to Browse or Drag Multiple Resumes</span>
              <span className="text-[11px] text-slate-400 mt-1">Supports PDF, DOCX, and TXT files</span>
            </div>
          </label>

          <div className="flex items-center justify-center space-x-3">
            <span className="text-xs text-slate-400">or</span>
            <button
              onClick={onLoadBenchmarks}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs rounded-lg shadow-sm transition-all cursor-pointer flex items-center space-x-2"
            >
              <Users className="w-4 h-4" />
              <span>Load All 6 Benchmark Profiles</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 mb-6 shadow-xs">
      
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4 pb-3 border-b border-slate-100">
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1 font-mono text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
            <span>Candidate</span>
            <span className="text-blue-600 font-bold">{activeIndex >= 0 ? activeIndex + 1 : 1}</span>
            <span>of</span>
            <span>{candidates.length}</span>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={handlePrev}
              disabled={activeIndex <= 0}
              className="p-1.5 text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:hover:text-slate-600 rounded-md hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
              title="Previous Candidate (Left Arrow)"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              disabled={activeIndex >= candidates.length - 1}
              className="p-1.5 text-slate-600 hover:text-slate-900 disabled:opacity-30 disabled:hover:text-slate-600 rounded-md hover:bg-slate-100 border border-slate-200 transition-colors cursor-pointer"
              title="Next Candidate (Right Arrow)"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center space-x-2 flex-1 max-w-lg">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search candidate name or skill..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500 focus:bg-white transition-all text-slate-900"
            />
          </div>

          <div className="hidden lg:flex items-center space-x-1 text-xs">
            {['ALL', 'SCREENED', 'SHORTLIST', 'REVIEW', 'REJECT'].map((status) => (
              <button
                key={status}
                onClick={() => onFilterChange(status)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors cursor-pointer ${
                  filterStatus === status
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <label className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg border border-slate-200 cursor-pointer transition-colors flex items-center space-x-1.5">
            <Upload className="w-3.5 h-3.5 text-slate-600" />
            <span>Add Resumes</span>
            <input
              type="file"
              multiple
              accept=".pdf,.docx,.txt"
              onChange={(e) => e.target.files && onFileUpload(e.target.files)}
              className="hidden"
            />
          </label>

          <button
            onClick={onScreenAll}
            disabled={isBatchScreening}
            className="px-4 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold text-xs rounded-lg shadow-sm transition-all cursor-pointer flex items-center space-x-1.5"
          >
            <Play className={`w-3.5 h-3.5 ${isBatchScreening ? 'animate-spin' : ''}`} />
            <span>{isBatchScreening ? 'Screening All...' : `Screen All (${candidates.length})`}</span>
          </button>
        </div>

      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 overflow-x-auto pb-1">
        {filteredCandidates.map((c) => {
          const isSelected = c.id === activeCandidateId;
          const initials = c.name
            .split(' ')
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);

          const fitScore = c.evaluation?.fitScore;
          const hasAntiFraudAlert = c.evaluation?.antiFraudFlags && c.evaluation.antiFraudFlags.length > 0;

          return (
            <div
              key={c.id}
              onClick={() => onSelectCandidate(c.id)}
              className={`p-3 rounded-xl border transition-all cursor-pointer relative flex flex-col justify-between ${
                isSelected
                  ? 'bg-blue-50/70 border-blue-500 shadow-md ring-2 ring-blue-500/20'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <div className="w-7 h-7 rounded-lg bg-slate-900 text-white text-[10px] font-bold font-mono flex items-center justify-center">
                    {initials}
                  </div>

                  {fitScore !== undefined ? (
                    <span
                      className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                        fitScore >= 80
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : fitScore >= 50
                          ? 'bg-blue-50 text-blue-700 border-blue-300'
                          : 'bg-amber-50 text-amber-700 border-amber-300'
                      }`}
                    >
                      {fitScore}% Match
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded">
                      Unscreened
                    </span>
                  )}
                </div>

                <h4 className="text-xs font-bold text-slate-900 truncate" title={c.name}>
                  {c.name}
                </h4>
                <p className="text-[10px] text-slate-500 truncate" title={c.roleTitle}>
                  {c.roleTitle}
                </p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                {hasAntiFraudAlert ? (
                  <span className="flex items-center space-x-1 text-[9px] font-bold text-rose-600 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-200" title="Anti-Fraud Warning Triggered">
                    <AlertTriangle className="w-3 h-3 text-rose-600" />
                    <span>Fraud Flag</span>
                  </span>
                ) : c.status === 'SCREENED' ? (
                  <span className="flex items-center space-x-1 text-[9px] text-emerald-600 font-medium">
                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                    <span>Verified</span>
                  </span>
                ) : (
                  <span className="flex items-center space-x-1 text-[9px] text-slate-400">
                    <Clock className="w-3 h-3" />
                    <span>Pending</span>
                  </span>
                )}

                <div className="flex items-center space-x-0.5">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSetDecision(c.id, c.decision === 'SHORTLIST' ? 'NONE' : 'SHORTLIST');
                    }}
                    className={`p-1 rounded text-[10px] ${
                      c.decision === 'SHORTLIST'
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-400 hover:text-emerald-600 hover:bg-emerald-50'
                    }`}
                    title="Shortlist"
                  >
                    <Star className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSetDecision(c.id, c.decision === 'REVIEW' ? 'NONE' : 'REVIEW');
                    }}
                    className={`p-1 rounded text-[10px] ${
                      c.decision === 'REVIEW'
                        ? 'bg-amber-500 text-white'
                        : 'text-slate-400 hover:text-amber-600 hover:bg-amber-50'
                    }`}
                    title="Flag for Review"
                  >
                    <Flag className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSetDecision(c.id, c.decision === 'REJECT' ? 'NONE' : 'REJECT');
                    }}
                    className={`p-1 rounded text-[10px] ${
                      c.decision === 'REJECT'
                        ? 'bg-rose-600 text-white'
                        : 'text-slate-400 hover:text-rose-600 hover:bg-rose-50'
                    }`}
                    title="Reject"
                  >
                    <XCircle className="w-3 h-3" />
                  </button>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
};
