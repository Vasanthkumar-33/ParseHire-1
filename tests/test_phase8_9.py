import pytest
from scorer import generate_fit_report, calculate_fit_score, parse_job_description
from segmenter import segment_resume
from parser import parse_candidate_profile
from schemas import FitReport, RequirementMatch


def test_calculate_fit_score():
    matched = [RequirementMatch(requirement="r1", category="s", match_status="MATCHED", explanation="e")]
    missing = [RequirementMatch(requirement="r2", category="s", match_status="NOT_FOUND", explanation="e")]
    ambiguous = []

    score = calculate_fit_score(matched, missing, ambiguous)
    assert score == 50  # 1 out of 2 = 50%


def test_fit_report_generation():
    resume_text = """John Doe
john@example.com

SKILLS
Python, FastAPI
"""
    jd_text = """Requirements: Python, FastAPI"""

    segmented = segment_resume(resume_text)
    profile = parse_candidate_profile(segmented)
    parsed_jd = parse_job_description(jd_text)

    report = generate_fit_report(profile, parsed_jd)

    assert isinstance(report, FitReport)
    assert report.candidate == "John Doe"
    assert report.fit_score >= 0
    assert isinstance(report.matched_requirements, list)
