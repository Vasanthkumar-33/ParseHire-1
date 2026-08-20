from schemas.section_schema import SegmentedResume
from schemas.resume_schema import StructuredProfile
from parser.contact_parser import (
    parse_name,
    parse_email,
    parse_phone,
    parse_linkedin,
    parse_location,
)
from parser.education_parser import parse_education, parse_graduation_year
from parser.experience_parser import parse_job_title, parse_company
from parser.skills_parser import parse_skills


def parse_candidate_profile(segmented: SegmentedResume) -> StructuredProfile:
    """
    Main entry point for Phase 3 field extraction.
    Consumes a SegmentedResume from Phase 2 and extracts 10 structured candidate fields.
    
    :param segmented: SegmentedResume object containing ordered ResumeSection list.
    :return: StructuredProfile containing all 10 ExtractedField objects.
    """
    return StructuredProfile(
        name=parse_name(segmented),
        email=parse_email(segmented),
        phone=parse_phone(segmented),
        linkedin=parse_linkedin(segmented),
        location=parse_location(segmented),
        education=parse_education(segmented),
        graduation_year=parse_graduation_year(segmented),
        job_title=parse_job_title(segmented),
        company=parse_company(segmented),
        skills=parse_skills(segmented),
    )
