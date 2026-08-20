import pytest
from segmenter import segment_resume
from schemas import SegmentedResume, ResumeSection


def test_standard_resume_headings():
    raw_text = """JOHN DOE
john@example.com

PROFESSIONAL SUMMARY
Experienced backend engineer.

WORK EXPERIENCE
Software Engineer at TechCorp
Developed scalable APIs.

TECHNICAL SKILLS
Python, FastAPI, PostgreSQL

EDUCATION
BS Computer Science, MIT 2022
"""
    result = segment_resume(raw_text)
    assert isinstance(result, SegmentedResume)
    assert result.total_sections == 5
    
    names = [s.section_name for s in result.sections]
    assert names == ["CONTACT", "SUMMARY", "EXPERIENCE", "SKILLS", "EDUCATION"]
    
    # Check text content of SUMMARY
    summary_sec = next(s for s in result.sections if s.section_name == "SUMMARY")
    assert summary_sec.raw_heading == "PROFESSIONAL SUMMARY"
    assert "Experienced backend engineer." in summary_sec.text


def test_uppercase_lowercase_titlecase_headings():
    raw_text = """John Smith
john@smith.com

experience
Software Engineer at Acme Inc.

TECHNICAL SKILLS
Python, Java

Education
B.Tech CS 2021
"""
    result = segment_resume(raw_text)
    names = [s.section_name for s in result.sections]
    assert names == ["CONTACT", "EXPERIENCE", "SKILLS", "EDUCATION"]


def test_headings_with_colon_and_formatting():
    raw_text = """Jane Doe

Technical-Skills:
- Python
- Docker

Work Experience :
Senior Engineer at Google
"""
    result = segment_resume(raw_text)
    names = [s.section_name for s in result.sections]
    assert names == ["CONTACT", "SKILLS", "EXPERIENCE"]
    
    skills_sec = next(s for s in result.sections if s.section_name == "SKILLS")
    assert "Technical-Skills:" in skills_sec.raw_heading
    assert "Python" in skills_sec.text


def test_unknown_headings():
    raw_text = """Alex Developer

VOLUNTEER ACTIVITIES
Community Organizer 2023

PATENTS
System and Method for Graph Search
"""
    result = segment_resume(raw_text)
    unknown_sections = [s for s in result.sections if s.section_name == "UNKNOWN"]
    assert len(unknown_sections) == 2
    raw_headings = [s.raw_heading for s in unknown_sections]
    assert "VOLUNTEER ACTIVITIES" in raw_headings
    assert "PATENTS" in raw_headings


def test_safety_rule_ordinary_sentences():
    raw_text = """John Doe
john@example.com

SUMMARY
I have experience with Java and Python.

SKILLS
Java, Python
"""
    result = segment_resume(raw_text)
    # Ensure "I have experience with Java and Python." does NOT create a separate EXPERIENCE section
    names = [s.section_name for s in result.sections]
    assert names == ["CONTACT", "SUMMARY", "SKILLS"]
    assert "EXPERIENCE" not in names
    
    summary_sec = next(s for s in result.sections if s.section_name == "SUMMARY")
    assert "I have experience with Java and Python." in summary_sec.text


def test_critical_safety_test_sentence_only():
    # Explicit requirement: "I have experience with Java and Python." alone must not create an EXPERIENCE section.
    raw_text = "I have experience with Java and Python."
    result = segment_resume(raw_text)
    
    # Should be treated as single CONTACT/GENERAL block, not EXPERIENCE section
    assert len(result.sections) == 1
    assert result.sections[0].section_name == "CONTACT"
    assert result.sections[0].text == "I have experience with Java and Python."


def test_empty_text():
    result = segment_resume("")
    assert result.total_sections == 0
    assert result.sections == []


def test_whitespace_only_text():
    result = segment_resume("   \n\n  \t ")
    assert result.total_sections == 0
    assert result.sections == []


def test_different_section_orders():
    raw_text = """SKILLS
Python, C++

EDUCATION
Harvard University

EXPERIENCE
Developer at Startup
"""
    result = segment_resume(raw_text)
    names = [s.section_name for s in result.sections]
    assert names == ["SKILLS", "EDUCATION", "EXPERIENCE"]


def test_repeated_duplicate_headings():
    raw_text = """TECHNICAL SKILLS
C++, Rust

PROJECT SKILLS
React, Node.js
"""
    result = segment_resume(raw_text)
    # Should capture both SKILLS sections without dropping or merging them
    skills_sections = [s for s in result.sections if s.section_name == "SKILLS"]
    assert len(skills_sections) == 2
    assert "C++, Rust" in skills_sections[0].text
    assert "React, Node.js" in skills_sections[1].text


def test_character_offset_traceability():
    raw_text = """SUMMARY
Fast learner and builder.

SKILLS
Python, SQL
"""
    result = segment_resume(raw_text)
    for sec in result.sections:
        assert sec.start_char >= 0
        assert sec.end_char <= len(raw_text)
        assert sec.start_char < sec.end_char
