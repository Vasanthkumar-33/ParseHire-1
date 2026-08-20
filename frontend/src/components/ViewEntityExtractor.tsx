import React, { useState } from 'react';
import type { Candidate, ExtractedFieldDetail } from '../types/candidate';
import { FieldInspectorModal } from './FieldInspectorModal';
import { User, Mail, Phone, MapPin, Linkedin, GraduationCap, Briefcase, Code, Search } from 'lucide-react';

interface ViewEntityExtractorProps {
  candidate: Candidate;
}

export const ViewEntityExtractor: React.FC<ViewEntityExtractorProps> = ({ candidate }) => {
  const [inspectField, setInspectField] = useState<{ name: string; detail: ExtractedFieldDetail } | null>(null);

  const profile = candidate.profile;

  if (!profile) {
    return (
      <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-xs">
        <Code className="w-10 h-10 text-slate-300 mx-auto mb-3" />
        <h3 className="text-base font-bold text-slate-800">Unscreened Candidate Profile</h3>
        <p className="text-xs text-slate-500 mt-1">
          Click <strong>"Screen Active Candidate"</strong> to trigger the entity extraction pipeline.
        </p>
      </div>
    );
  }

  const renderFieldCard = (
    label: string,
    field: ExtractedFieldDetail,
    icon: React.ReactNode,
    categoryBadge?: string
  ) => {
    return (
      <div
        onClick={() => setInspectField({ name: label, detail: field })}
        className="bg-white border border-slate-200 hover:border-blue-400 rounded-xl p-4 transition-all cursor-pointer shadow-2xs hover:shadow-md relative group"
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-2">
            <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
              {icon}
            </div>
            <span className="text-xs font-bold text-slate-800">{label}</span>
          </div>

          <div className="flex items-center space-x-1.5">
            {categoryBadge && (
              <span className="text-[10px] font-mono text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded">
                {categoryBadge}
              </span>
            )}
            <span
              className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${
                field.status === 'FOUND'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : field.status === 'AMBIGUOUS'
                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                  : 'bg-slate-100 text-slate-400 border-slate-200'
              }`}
            >
              {field.status}
            </span>
          </div>
        </div>

        <div className="min-h-[42px] flex items-center">
          {field.status === 'FOUND' && field.value ? (
            Array.isArray(field.value) ? (
              <div className="flex flex-wrap gap-1">
                {field.value.map((val, idx) => (
                  <span key={idx} className="px-2 py-0.5 text-xs font-mono font-semibold bg-blue-50 text-blue-800 border border-blue-200 rounded-md">
                    {val}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-xs font-mono font-bold text-slate-900 truncate">
                {field.value}
              </p>
            )
          ) : field.status === 'AMBIGUOUS' ? (
            <p className="text-xs font-mono text-amber-700 italic">
              Ambiguous values detected: {Array.isArray(field.value) ? field.value.join(', ') : field.value}
            </p>
          ) : (
            <p className="text-xs text-slate-400 italic">
              NOT_FOUND (Value absent in document)
            </p>
          )}
        </div>

        <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 group-hover:text-blue-600 transition-colors">
          <span>Source: {field.sourceSection || 'CONTACT'}</span>
          <span className="flex items-center space-x-0.5 font-medium">
            <Search className="w-3 h-3" />
            <span>Inspect Evidence</span>
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-base font-bold text-slate-900">{candidate.name}</h2>
            <span className="text-xs font-mono bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-md font-semibold">
              {candidate.roleTitle}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Deterministic Field Extractor • 10 Core Candidate Attributes Verified
          </p>
        </div>

        <div className="text-right">
          <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">Extraction Latency</span>
          <span className="text-xs font-mono font-bold text-slate-800">{candidate.latencyMs || 12} ms</span>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">01. Contact & Identity Fields</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {renderFieldCard('Candidate Name', profile.name, <User className="w-4 h-4" />, 'Identity')}
          {renderFieldCard('Email Address', profile.email, <Mail className="w-4 h-4" />, 'Contact')}
          {renderFieldCard('Phone Number', profile.phone, <Phone className="w-4 h-4" />, 'Contact')}
          {renderFieldCard('LinkedIn Profile', profile.linkedin, <Linkedin className="w-4 h-4" />, 'Social')}
          {renderFieldCard('Candidate Location', profile.location, <MapPin className="w-4 h-4" />, 'Location')}
          {renderFieldCard('Graduation Year', profile.graduationYear, <GraduationCap className="w-4 h-4" />, 'Education')}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">02. Education & Professional Background</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {renderFieldCard('Education & Degree', profile.education, <GraduationCap className="w-4 h-4" />, 'Degree')}
          {renderFieldCard('Job Title(s)', profile.jobTitle, <Briefcase className="w-4 h-4" />, 'Experience')}
          {renderFieldCard('Company / Employer', profile.company, <Briefcase className="w-4 h-4" />, 'Company')}
        </div>
      </div>

      <div>
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">03. Verified Technical Skills</h3>
        <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <Code className="w-4 h-4 text-blue-600" />
              <span className="text-xs font-bold text-slate-800">Verbatim Extracted Skills</span>
            </div>
            <span
              className={`text-xs font-mono font-bold px-2 py-0.5 rounded-md border ${
                profile.skills.status === 'FOUND'
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-slate-100 text-slate-400'
              }`}
            >
              {profile.skills.status}
            </span>
          </div>

          {profile.skills.status === 'FOUND' && profile.skills.value ? (
            <div className="flex flex-wrap gap-2">
              {(Array.isArray(profile.skills.value) ? profile.skills.value : [profile.skills.value]).map((skill, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 text-xs font-mono font-bold bg-slate-100 text-slate-800 border border-slate-200 rounded-lg hover:border-blue-400 transition-colors cursor-pointer"
                  onClick={() => setInspectField({ name: `Skill: ${skill}`, detail: profile.skills })}
                >
                  {skill}
                </span>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400 italic">No explicit skills section found in resume</p>
          )}

          <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 flex justify-between">
            <span>Anti-Hallucination Enforced: No skills enriched or inferred</span>
            <button
              onClick={() => setInspectField({ name: 'Skills Section', detail: profile.skills })}
              className="text-blue-600 hover:underline font-semibold cursor-pointer"
            >
              Inspect Skills Evidence
            </button>
          </div>
        </div>
      </div>

      {inspectField && (
        <FieldInspectorModal
          fieldName={inspectField.name}
          field={inspectField.detail}
          onClose={() => setInspectField(null)}
        />
      )}

    </div>
  );
};
