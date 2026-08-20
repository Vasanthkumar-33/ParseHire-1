from typing import List, Optional, Union, Dict, Any
from pydantic import BaseModel, Field


class ExtractedField(BaseModel):
    field_id: str = Field(..., description="Unique field identifier (e.g. name, email, skills)")
    category: str = Field(..., description="Field category e.g. contact, education, experience, skills")
    status: str = Field(..., description="Status: FOUND | NOT_FOUND | AMBIGUOUS")
    value: Optional[Union[str, List[str]]] = Field(None, description="Extracted field value(s)")
    evidence: Optional[str] = Field(None, description="Exact source text snippet supporting the extracted value")
    source_section: Optional[str] = Field(None, description="Canonical section name where evidence was found")


class StructuredProfile(BaseModel):
    name: ExtractedField
    email: ExtractedField
    phone: ExtractedField
    linkedin: ExtractedField
    location: ExtractedField
    education: ExtractedField
    graduation_year: ExtractedField
    job_title: ExtractedField
    company: ExtractedField
    skills: ExtractedField

    def get_field(self, field_id: str) -> Optional[ExtractedField]:
        return getattr(self, field_id, None)

    def to_dict(self) -> Dict[str, Any]:
        return self.model_dump()
