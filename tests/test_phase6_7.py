import pytest
from scorer import parse_job_description, match_candidate_to_jd
from segmenter import segment_resume
from parser import parse_candidate_profile
from schemas import ParsedJobDescription


def test_jd_parser():
    jd_text = """Senior Backend Developer
Requirements:
Must have Python, FastAPI, and PostgreSQL experience.
Minimum 3 years of experience.
Education: B.Tech in Computer Science or equivalent.

Nice to Have:
AWS and Docker experience.
"""
    parsed = parse_job_description(jd_text)
    assert isinstance(parsed, ParsedJobDescription)
    assert "Python" in parsed.required_skills
    assert "FastAPI" in parsed.required_skills
    assert "PostgreSQL" in parsed.required_skills
    assert "AWS" in parsed.preferred_skills or "AWS" in parsed.required_skills
    assert parsed.min_experience_years == 3
    assert "B.TECH" in parsed.education_requirements


def test_candidate_jd_matcher():
    resume_text = """John Doe
john@example.com

EDUCATION
B.Tech Computer Science — 2022

WORK EXPERIENCE
Software Engineer at Tech Corp

SKILLS
Python, FastAPI, PostgreSQL
"""
    jd_text = """Requirements: Python, FastAPI, Docker. Education: B.Tech"""

    segmented = segment_resume(resume_text)
    profile = parse_candidate_profile(segmented)
    parsed_jd = parse_job_description(jd_text)

    matched, missing, ambiguous = match_candidate_to_jd(profile, parsed_jd)

    matched_reqs = [m.requirement for m in matched]
    missing_reqs = [m.requirement for m in missing]

    assert any("Python" in r for r in matched_reqs)
    assert any("FastAPI" in r for r in matched_reqs)
    assert any("B.TECH" in r for r in matched_reqs)
    assert any("Docker" in r for r in missing_reqs)
