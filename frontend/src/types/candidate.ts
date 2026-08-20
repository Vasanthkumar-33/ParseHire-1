export type DecisionStatus = 'SHORTLIST' | 'REVIEW' | 'REJECT' | 'NONE';

export interface ExtractedFieldDetail {
  value: string | string[] | null;
  status: 'FOUND' | 'NOT_FOUND' | 'AMBIGUOUS';
  evidence?: string | null;
  sourceSection?: string | null;
  confidence?: number;
}

export interface CandidateProfile {
  name: ExtractedFieldDetail;
  email: ExtractedFieldDetail;
  phone: ExtractedFieldDetail;
  linkedin: ExtractedFieldDetail;
  location: ExtractedFieldDetail;
  education: ExtractedFieldDetail;
  graduationYear: ExtractedFieldDetail;
  jobTitle: ExtractedFieldDetail;
  company: ExtractedFieldDetail;
  skills: ExtractedFieldDetail;
  rawSections?: Record<string, string>;
}

export interface AntiFraudFlag {
  type: 'KEYWORD_STUFFING' | 'WHITE_TEXT' | 'DATE_OVERLAP' | 'PROMPT_INJECTION' | 'UNGROUNDED_SKILL';
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  description: string;
  evidence?: string;
}

export interface RequirementMatchItem {
  requirement: string;
  category: 'skill' | 'education' | 'experience';
  matchStatus: 'MATCHED' | 'NOT_FOUND' | 'AMBIGUOUS';
  explanation: string;
  evidenceRef?: string | null;
  confidence: 'high' | 'medium' | 'low';
}

export interface ScoreBreakdown {
  skillScore: number;
  experienceScore: number;
  educationScore: number;
}

export interface EvaluationReport {
  fitScore: number;
  scoreBreakdown: ScoreBreakdown;
  matchedRequirements: RequirementMatchItem[];
  missingRequirements: RequirementMatchItem[];
  ambiguousRequirements: RequirementMatchItem[];
  explanation: string;
  strengths: string[];
  interviewQuestions: string[];
  antiFraudFlags: AntiFraudFlag[];
  evaluatedAt: string;
}

export interface Candidate {
  id: string;
  name: string;
  roleTitle: string;
  email?: string;
  phone?: string;
  location?: string;
  rawText: string;
  fileName?: string;
  fileSize?: string;
  status: 'UNSCREENED' | 'SCREENED';
  decision: DecisionStatus;
  profile?: CandidateProfile;
  evaluation?: EvaluationReport;
  latencyMs?: number;
}

export interface JobDescription {
  id: string;
  title: string;
  department: string;
  minExperienceYears: number;
  requiredSkills: string[];
  preferredSkills: string[];
  educationRequirement: string;
  text: string;
}
