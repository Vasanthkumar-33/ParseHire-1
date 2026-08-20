import pytest
from segmenter import segment_resume
from parser import parse_candidate_profile
from evidence import validate_profile_evidence, validate_field_evidence
from schemas import StructuredProfile, ExtractedField


def test_valid_profile_evidence_validation():
    raw_text = """John Doe
john.doe@example.com
+91 9876543210
Location: Bangalore, India

PROFESSIONAL SUMMARY
Experienced Developer.

EDUCATION
B.Tech Computer Science — 2024

SKILLS
Python, FastAPI, PostgreSQL
"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    val_res = validate_profile_evidence(profile, raw_text)

    assert val_res.is_fully_grounded is True
    assert val_res.modified_fields == []
    assert val_res.rejected_values == {}
    assert val_res.profile.email.value == "john.doe@example.com"
    assert val_res.profile.skills.value == ["Python", "FastAPI", "PostgreSQL"]


def test_rejection_of_hallucinated_skills():
    raw_text = """SKILLS
Java, Python
"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    # Intentionally inject hallucinated skill "AWS" into parsed profile
    profile.skills.value = ["Java", "Python", "AWS"]

    val_res = validate_profile_evidence(profile, raw_text)

    assert val_res.is_fully_grounded is False
    assert "skills" in val_res.modified_fields
    assert val_res.rejected_values["skills"] == ["AWS"]
    assert val_res.profile.skills.value == ["Java", "Python"]


def test_demotion_of_ungrounded_graduation_year():
    raw_text = """EDUCATION
B.Tech Computer Science
XYZ University
"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    # Intentionally inject fake graduation year "2024"
    profile.graduation_year = ExtractedField(
        field_id="graduation_year",
        category="education",
        status="FOUND",
        value="2024",
        evidence="Graduated in 2024",
        source_section="EDUCATION",
    )

    val_res = validate_profile_evidence(profile, raw_text)

    assert val_res.is_fully_grounded is False
    assert "graduation_year" in val_res.modified_fields
    assert val_res.profile.graduation_year.status == "NOT_FOUND"
    assert val_res.profile.graduation_year.value is None


def test_tampered_evidence_snippet_rejection():
    raw_text = """John Doe
john@example.com
"""
    field = ExtractedField(
        field_id="email",
        category="contact",
        status="FOUND",
        value="fake@company.com",
        evidence="Contact: fake@company.com",
        source_section="CONTACT",
    )

    v_field, rejected = validate_field_evidence(field, raw_text)

    assert v_field.status == "NOT_FOUND"
    assert v_field.value is None
    assert rejected == ["fake@company.com"]


def test_multiple_skills_all_grounded():
    raw_text = """SKILLS
C++, Rust, Go, Python
"""
    segmented = segment_resume(raw_text)
    profile = parse_candidate_profile(segmented)

    val_res = validate_profile_evidence(profile, raw_text)

    assert val_res.is_fully_grounded is True
    assert set(val_res.profile.skills.value) == {"C++", "Rust", "Go", "Python"}
