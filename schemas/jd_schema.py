from typing import List, Optional
from pydantic import BaseModel, Field


class ParsedJobDescription(BaseModel):
    title: Optional[str] = Field(None, description="Extracted job title from JD if present")
    required_skills: List[str] = Field(default_factory=list, description="Explicitly required skills")
    preferred_skills: List[str] = Field(default_factory=list, description="Preferred/nice-to-have skills")
    min_experience_years: Optional[int] = Field(None, description="Minimum required years of experience")
    education_requirements: List[str] = Field(default_factory=list, description="Required education degrees")
    technologies: List[str] = Field(default_factory=list, description="Tools and technologies mentioned")
    raw_text: str = Field("", description="Original JD text")
