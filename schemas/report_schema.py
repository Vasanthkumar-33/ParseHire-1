from typing import List, Optional, Dict, Any
from pydantic import BaseModel, Field
from schemas.resume_schema import StructuredProfile


class RequirementMatch(BaseModel):
    requirement: str = Field(..., description="Job requirement item text")
    category: str = Field(..., description="Category e.g. skill, education, experience")
    match_status: str = Field(..., description="MATCHED | NOT_FOUND | AMBIGUOUS")
    explanation: str = Field(..., description="Evidence-grounded explanation")
    evidence_ref: Optional[str] = Field(None, description="Exact evidence snippet from candidate profile")
    confidence: str = Field("high", description="high | medium | low")


class FitReport(BaseModel):
    candidate: str = Field("Candidate", description="Candidate name or identifier")
    fit_score: int = Field(..., ge=0, le=100, description="Overall candidate fit score (0-100)")
    matched_requirements: List[RequirementMatch] = Field(default_factory=list)
    missing_requirements: List[RequirementMatch] = Field(default_factory=list)
    ambiguous_requirements: List[RequirementMatch] = Field(default_factory=list)
    explanation: str = Field("", description="Summary explanation of the candidate fit")
    strengths: List[str] = Field(default_factory=list, description="Key candidate strengths")
    candidate_profile: StructuredProfile = Field(..., description="Verified candidate profile")
    evidence_summary: List[Dict[str, str]] = Field(default_factory=list, description="List of evidence references")
