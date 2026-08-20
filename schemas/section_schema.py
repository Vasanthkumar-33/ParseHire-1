from typing import List, Optional
from pydantic import BaseModel, Field


class ResumeSection(BaseModel):
    section_id: str = Field(..., description="Unique identifier for the section")
    section_name: str = Field(
        ...,
        description="Canonical section name (e.g., CONTACT, SUMMARY, EXPERIENCE, SKILLS, EDUCATION, UNKNOWN)",
    )
    raw_heading: Optional[str] = Field(
        None, description="Original raw heading text as extracted from the resume"
    )
    text: str = Field(..., description="Exact extracted text content of the section")
    start_char: int = Field(
        ..., description="Start character index of section text in raw_text"
    )
    end_char: int = Field(
        ..., description="End character index of section text in raw_text"
    )


class SegmentedResume(BaseModel):
    sections: List[ResumeSection] = Field(
        default_factory=list, description="List of detected resume sections in order"
    )
    raw_text: str = Field("", description="Original raw text passed for segmentation")
    total_sections: int = Field(0, description="Total number of sections identified")
