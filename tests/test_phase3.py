import pytest
from segmenter import segment_resume
from parser import parse_candidate_profile
from schemas import StructuredProfile, ExtractedField


def test_complete_resume_extraction():
    raw_text = """John Doe
john.doe@example.com
+91 9876543210
https://www.linkedin.com/in/johndoe
Location: Bangalore, India

PROFESSIONAL SUMMARY
Backend Developer with 3 years of experience.

WORK EXPERIENCE
Software Engineer at TechCorp
Developed microservices in Python and FastAPI.

EDUCATION
B.Tech Computer Science — 2024
XYZ University

SKILLS
Python, FastAPI, PostgreSQL, Docker
"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    assert isinstance(profile, StructuredProfile)
    assert profile.name.status == "FOUND"
    assert profile.name.value == "John Doe"

    assert profile.email.status == "FOUND"
    assert profile.email.value == "john.doe@example.com"

    assert profile.phone.status == "FOUND"
    assert profile.phone.value == "+91 9876543210"

    assert profile.linkedin.status == "FOUND"
    assert "linkedin.com/in/johndoe" in profile.linkedin.value

    assert profile.location.status == "FOUND"
    assert profile.location.value == "Bangalore, India"

    assert profile.education.status == "FOUND"
    assert "B.Tech" in str(profile.education.value)

    assert profile.graduation_year.status == "FOUND"
    assert profile.graduation_year.value == "2024"

    assert profile.job_title.status == "FOUND"
    assert "Software Engineer" in str(profile.job_title.value)

    assert profile.company.status == "FOUND"
    assert "TechCorp" in str(profile.company.value)

    assert profile.skills.status == "FOUND"
    assert set(profile.skills.value) == {"Python", "FastAPI", "PostgreSQL", "Docker"}


def test_name_extraction_and_false_positive_prevention():
    raw_text = """RESUME
CURRICULUM VITAE
Jane Smith
jane@example.com
"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    assert profile.name.status == "FOUND"
    assert profile.name.value == "Jane Smith"
    # Ensure header keywords were not chosen as name
    assert profile.name.value != "RESUME"
    assert profile.name.value != "CURRICULUM VITAE"


def test_email_extraction_and_invalid_filtering():
    raw_text = """Contact: john@example.com and invalid-email@ and not.an.email"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    assert profile.email.status == "FOUND"
    assert profile.email.value == "john@example.com"


def test_email_ambiguous_status():
    raw_text = """Contact: john1@example.com or john2@example.com"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    assert profile.email.status == "AMBIGUOUS"
    assert isinstance(profile.email.value, list)
    assert len(profile.email.value) == 2


def test_phone_indian_format_and_invalid_filtering():
    raw_text = """Phone: +91 9876543210
Postal code: 600001
Year: 2024"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    assert profile.phone.status == "FOUND"
    assert profile.phone.value == "+91 9876543210"


def test_phone_invalid_number():
    raw_text = """Phone: 1234"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    assert profile.phone.status == "NOT_FOUND"


def test_linkedin_extraction():
    raw_text = """LinkedIn: linkedin.com/in/alice-dev"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    assert profile.linkedin.status == "FOUND"
    assert "linkedin.com/in/alice-dev" in profile.linkedin.value


def test_location_extraction():
    raw_text = """Alice Smith
San Francisco, CA
alice@example.com"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    assert profile.location.status == "FOUND"
    assert profile.location.value == "San Francisco, CA"


def test_education_and_graduation_year_extraction():
    raw_text = """EDUCATION
M.Tech in Artificial Intelligence
MIT — 2022
"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    assert profile.education.status == "FOUND"
    assert "M.Tech" in str(profile.education.value)
    assert profile.graduation_year.status == "FOUND"
    assert profile.graduation_year.value == "2022"


def test_graduation_year_hallucination_prevention():
    # Resume has degree but no graduation year
    raw_text = """EDUCATION
B.Tech Computer Science, XYZ University
"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    assert profile.education.status == "FOUND"
    assert profile.graduation_year.status == "NOT_FOUND"
    assert profile.graduation_year.value is None


def test_job_title_and_company_extraction():
    raw_text = """WORK EXPERIENCE
Backend Developer at Acme Corp
Senior Engineer at Tech Stack Inc
"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    assert profile.job_title.status == "FOUND"
    assert profile.company.status == "FOUND"


def test_company_inference_prevention():
    # Candidate email has domain @google.com, but experience section has no company listed
    raw_text = """John Doe
john@google.com

SUMMARY
Passionate developer.
"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    # Should NOT infer Company = Google from email domain
    assert profile.company.status == "NOT_FOUND"
    assert profile.company.value is None


def test_job_title_inference_prevention():
    raw_text = """SUMMARY
I love Python programming and building APIs.
"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    # Should NOT infer Job Title from summary text
    assert profile.job_title.status == "NOT_FOUND"


def test_skills_extraction_and_anti_hallucination():
    raw_text = """SKILLS
Java, Python
"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    assert profile.skills.status == "FOUND"
    assert set(profile.skills.value) == {"Java", "Python"}
    # Explicit Anti-hallucination check: ensure Django/Flask/AWS were NOT added!
    assert "Django" not in profile.skills.value
    assert "Flask" not in profile.skills.value
    assert "AWS" not in profile.skills.value


def test_missing_fields_not_found_status():
    raw_text = """Minimal Resume Text
Just some simple text without clear resume fields.
"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    assert profile.email.status == "NOT_FOUND"
    assert profile.phone.status == "NOT_FOUND"
    assert profile.linkedin.status == "NOT_FOUND"
    assert profile.skills.status == "NOT_FOUND"


def test_multiple_education_entries():
    raw_text = """EDUCATION
B.Tech CSE — XYZ University
M.Tech AI — ABC University
"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    assert profile.education.status == "FOUND"
    assert isinstance(profile.education.value, list)
    assert len(profile.education.value) == 2


def test_multiple_experience_entries():
    raw_text = """WORK EXPERIENCE
Software Engineer at Tech Corp
Backend Developer at Startup Inc
"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    assert profile.job_title.status == "FOUND"
    assert profile.company.status == "FOUND"
    assert isinstance(profile.job_title.value, list)
    assert isinstance(profile.company.value, list)
