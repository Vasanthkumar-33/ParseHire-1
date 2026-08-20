import React, { useState } from 'react';
import type { Candidate, DecisionStatus } from '../types/candidate';
import { Award, AlertTriangle, ShieldCheck, CheckCircle2, XCircle, Star, Flag, Copy, Download, ChevronLeft, ChevronRight, HelpCircle } from 'lucide-react';

interface ViewScorecardProps {
  candidate: Candidate;
  onSetDecision: (id: string, decision: DecisionStatus) => void;
  onPrevCandidate: () => void;
  onNextCandidate: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export const ViewScorecard: React.FC<ViewScorecardProps> = ({
  candidate,
  onSetDecision,
  onPrevCandidate,
  onNextCandidate,
  hasPrev,
  hasNext
}) => {
  const [copied, setCopied] = useState(false);
  const evaluation = candidate.evaluation;

  if (!evaluation) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-xs">
        <Award className="w-10 h-10 text-slate-300 mx-auto mb-3" />
        <h3 className="text-base font-bold text-slate-800">No Evaluation Scorecard Yet</h3>
        <p className="text-xs text-slate-500 mt-1">
          Click <strong>"Screen Active Candidate"</strong> to generate the fit scorecard & anti-fraud audit.
        </p>
      </div>
    );
  }

  const handleCopySummary = () => {
    const text = `ParseHire Candidate Summary: ${candidate.name} (${candidate.roleTitle})
Fit Score: ${evaluation.fitScore}% Match | Decision: ${candidate.decision}
Explanation: ${evaluation.explanation}
Strengths: ${evaluation.strengths.join(', ')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportJSON = () => {
    const jsonStr = JSON.stringify(candidate, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ParseHire_Evaluation_${candidate.name.replace(/\s+/g, '_')}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const fitScore = evaluation.fitScore;
  const scoreColor =
    fitScore >= 80 ? 'text-emerald-600 border-emerald-500 bg-emerald-50' :
    fitScore >= 50 ? 'text-blue-600 border-blue-500 bg-blue-50' :
    'text-amber-600 border-amber-500 bg-amber-50';

  return (
    <div className="space-y-6">
      
      {/* 1. Scorecard Header & Decision Hub */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Fit Score Gauge */}
        <div className="flex items-center space-x-5">
          <div className={`w-24 h-24 rounded-full border-4 ${scoreColor} flex flex-col items-center justify-center shadow-inner`}>
            <span className="text-3xl font-black font-mono tracking-tighter">{fitScore}%</span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Fit Match</span>
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold text-slate-900">{candidate.name}</h2>
              <span className="px-2.5 py-0.5 text-xs font-semibold bg-slate-100 text-slate-700 rounded-md border border-slate-200">
                {candidate.roleTitle}
              </span>
            </div>
            <p className="text-xs text-slate-600 mt-1 max-w-xl leading-relaxed">
              {evaluation.explanation}
            </p>

            {/* Score Breakdown Pills */}
            <div className="flex flex-wrap gap-2 mt-3 text-[11px] font-mono">
              <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-700 rounded-lg">
                Skill Match: <strong>{evaluation.scoreBreakdown.skillScore}%</strong>
              </span>
              <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-700 rounded-lg">
                Experience Align: <strong>{evaluation.scoreBreakdown.experienceScore}%</strong>
              </span>
              <span className="px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-700 rounded-lg">
                Education/Domain: <strong>{evaluation.scoreBreakdown.educationScore}%</strong>
              </span>
            </div>
          </div>
        </div>

        {/* Recruiter Decision Actions & Stepper */}
        <div className="flex flex-col items-end space-y-3">
          
          {/* Stepper Navigation */}
          <div className="flex items-center space-x-2">
            <button
              onClick={onPrevCandidate}
              disabled={!hasPrev}
              className="px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900 disabled:opacity-30 border border-slate-200 rounded-md hover:bg-slate-100 cursor-pointer flex items-center space-x-1"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>Prev</span>
            </button>
            <button
              onClick={onNextCandidate}
              disabled={!hasNext}
              className="px-2.5 py-1 text-xs font-semibold text-slate-600 hover:text-slate-900 disabled:opacity-30 border border-slate-200 rounded-md hover:bg-slate-100 cursor-pointer flex items-center space-x-1"
            >
              <span>Next</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Decision Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onSetDecision(candidate.id, 'SHORTLIST')}
              className={`px-3 py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer flex items-center space-x-1.5 ${
                candidate.decision === 'SHORTLIST'
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-md'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-emerald-50 hover:border-emerald-400'
              }`}
            >
              <Star className="w-3.5 h-3.5" />
              <span>★ Shortlist</span>
            </button>

            <button
              onClick={() => onSetDecision(candidate.id, 'REVIEW')}
              className={`px-3 py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer flex items-center space-x-1.5 ${
                candidate.decision === 'REVIEW'
                  ? 'bg-amber-500 text-white border-amber-500 shadow-md'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-amber-50 hover:border-amber-400'
              }`}
            >
              <Flag className="w-3.5 h-3.5" />
              <span>⚑ Flag Review</span>
            </button>

            <button
              onClick={() => onSetDecision(candidate.id, 'REJECT')}
              className={`px-3 py-2 text-xs font-bold rounded-xl border transition-all cursor-pointer flex items-center space-x-1.5 ${
                candidate.decision === 'REJECT'
                  ? 'bg-rose-600 text-white border-rose-600 shadow-md'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-rose-50 hover:border-rose-400'
              }`}
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>✕ Reject</span>
            </button>
          </div>

          {/* Export Actions */}
          <div className="flex items-center space-x-2 text-xs">
            <button
              onClick={handleCopySummary}
              className="px-2.5 py-1 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-md transition-colors cursor-pointer flex items-center space-x-1"
            >
              <Copy className="w-3 h-3" />
              <span>{copied ? 'Copied!' : 'Copy Summary'}</span>
            </button>
            <button
              onClick={handleExportJSON}
              className="px-2.5 py-1 text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200 rounded-md transition-colors cursor-pointer flex items-center space-x-1"
            >
              <Download className="w-3 h-3" />
              <span>Export Report JSON</span>
            </button>
          </div>

        </div>

      </div>

      {/* 2. Anti-Fraud & Integrity Panel */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            <h3 className="text-sm font-bold text-slate-900">Anti-Fraud & Document Integrity Audit</h3>
          </div>

          {evaluation.antiFraudFlags.length === 0 ? (
            <span className="px-3 py-1 text-xs font-mono font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>0 Security Flags (Clean Document)</span>
            </span>
          ) : (
            <span className="px-3 py-1 text-xs font-mono font-bold bg-rose-50 text-rose-700 border border-rose-200 rounded-full flex items-center space-x-1">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{evaluation.antiFraudFlags.length} Anti-Fraud Alert(s) Triggered</span>
            </span>
          )}
        </div>

        {evaluation.antiFraudFlags.length === 0 ? (
          <div className="p-4 bg-emerald-50/50 border border-emerald-200 rounded-xl text-xs text-emerald-950 flex items-center space-x-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <p className="font-semibold">No white text, hidden prompt injections, or ungrounded skills detected.</p>
              <p className="text-[11px] text-emerald-700 mt-0.5">The document has been verified for 100% genuine evidence grounding against all job claims.</p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {evaluation.antiFraudFlags.map((flag, idx) => (
              <div key={idx} className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-xs text-rose-950">
                <div className="flex items-center justify-between font-bold text-rose-900 mb-1">
                  <span className="flex items-center space-x-1.5">
                    <AlertTriangle className="w-4 h-4 text-rose-600" />
                    <span>Flag #{idx + 1}: {flag.type}</span>
                  </span>
                  <span className="text-[10px] font-mono uppercase bg-rose-200 text-rose-900 px-2 py-0.5 rounded">
                    Severity: {flag.severity}
                  </span>
                </div>
                <p className="text-xs text-rose-800">{flag.description}</p>
                {flag.evidence && (
                  <div className="mt-2 p-2 bg-white/80 border border-rose-200 rounded font-mono text-[11px] text-rose-950 overflow-x-auto">
                    Evidence: {flag.evidence}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 3. Strengths vs Missing Requirements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Strengths */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center space-x-2 mb-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Candidate Strengths & Matches</h3>
          </div>

          <ul className="space-y-2">
            {evaluation.strengths.map((str, idx) => (
              <li key={idx} className="p-2.5 bg-emerald-50/60 border border-emerald-200 rounded-xl text-xs font-medium text-emerald-950 flex items-start space-x-2">
                <span className="text-emerald-600 font-bold">•</span>
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Missing Requirements / Gaps */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center space-x-2 mb-3">
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Missing Requirements & Gaps</h3>
          </div>

          {evaluation.missingRequirements.length === 0 ? (
            <p className="text-xs text-slate-500 italic p-3 bg-slate-50 border border-slate-200 rounded-xl">
              No missing core requirements detected. Candidate satisfies all job criteria.
            </p>
          ) : (
            <div className="space-y-2">
              {evaluation.missingRequirements.map((req, idx) => (
                <div key={idx} className="p-2.5 bg-amber-50/60 border border-amber-200 rounded-xl text-xs text-amber-950">
                  <span className="font-bold font-mono text-amber-900 block mb-0.5">{req.requirement}</span>
                  <span className="text-[11px] text-amber-800">{req.explanation}</span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* 4. AI Recruiter Interview Questions */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
        <div className="flex items-center space-x-2 mb-3">
          <HelpCircle className="w-4 h-4 text-blue-600" />
          <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Recommended Recruiter Technical Interview Questions</h3>
        </div>

        <div className="space-y-2.5">
          {evaluation.interviewQuestions.map((q, idx) => (
            <div key={idx} className="p-3 bg-blue-50/50 border border-blue-200 rounded-xl text-xs text-blue-950 flex items-start space-x-2">
              <span className="font-mono font-bold text-blue-700 shrink-0">Q{idx + 1}.</span>
              <p className="leading-relaxed">{q}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
