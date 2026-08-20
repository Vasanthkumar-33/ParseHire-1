import re
from typing import List, Optional
from schemas.jd_schema import ParsedJobDescription

SKILL_CASING_MAP = {
    "python": "Python", "java": "Java", "c++": "C++", "c#": "C#", "javascript": "JavaScript",
    "typescript": "TypeScript", "react": "React", "angular": "Angular", "vue": "Vue",
    "node.js": "Node.js", "express": "Express", "fastapi": "FastAPI", "django": "Django",
    "flask": "Flask", "spring boot": "Spring Boot", "html": "HTML", "css": "CSS",
    "sql": "SQL", "postgresql": "PostgreSQL", "mysql": "MySQL", "mongodb": "MongoDB",
    "redis": "Redis", "docker": "Docker", "kubernetes": "Kubernetes", "aws": "AWS",
    "azure": "Azure", "gcp": "GCP", "git": "Git", "ci/cd": "CI/CD", "rest api": "REST API",
    "graphql": "GraphQL", "machine learning": "Machine Learning", "deep learning": "Deep Learning",
    "pandas": "Pandas", "numpy": "NumPy", "pytorch": "PyTorch", "tensorflow": "TensorFlow",
    "agile": "Agile", "scrum": "Scrum", "linux": "Linux"
}

DEGREE_PATTERNS = [
    r"\bb\.?\s*tech\b", r"\bb\.?\s*e\.?\b", r"\bb\.?\s*s\.?\b", r"\bbachelor(?:'s)?\b",
    r"\bm\.?\s*tech\b", r"\bm\.?\s*s\.?\b", r"\bmaster(?:'s)?\b", r"\bph\.?d\b"
]


def parse_job_description(jd_text: str) -> ParsedJobDescription:
    """
    Parses Job Description text deterministically without hallucination.
    
    :param jd_text: Raw text of the Job Description.
    :return: ParsedJobDescription object containing extracted requirements.
    """
    if not jd_text or not jd_text.strip():
        return ParsedJobDescription(raw_text=jd_text or "")

    text_lower = jd_text.lower()

    # 1. Extract skills present in JD
    found_skills: List[str] = []
    for skill_key, skill_name in SKILL_CASING_MAP.items():
        pattern = r"\b" + re.escape(skill_key) + r"\b"
        if re.search(pattern, text_lower):
            found_skills.append(skill_name)

    required_skills: List[str] = []
    preferred_skills: List[str] = []

    lines = jd_text.splitlines()
    in_preferred_section = False

    for line in lines:
        l_lower = line.lower()
        if any(kw in l_lower for kw in ["preferred", "nice to have", "plus", "optional"]):
            in_preferred_section = True
        elif any(kw in l_lower for kw in ["required", "must have", "qualifications", "responsibilities"]):
            in_preferred_section = False

        for skill in found_skills:
            if re.search(r"\b" + re.escape(skill.lower()) + r"\b", l_lower):
                if in_preferred_section:
                    if skill not in preferred_skills and skill not in required_skills:
                        preferred_skills.append(skill)
                else:
                    if skill not in required_skills:
                        required_skills.append(skill)

    for skill in found_skills:
        if skill not in required_skills and skill not in preferred_skills:
            required_skills.append(skill)

    # 2. Extract minimum experience years
    exp_pattern = r"(\d+)\+?\s*(?:-\s*\d+\s*)?(?:years?|yrs?)\b"
    exp_match = re.search(exp_pattern, text_lower)
    min_exp: Optional[int] = None
    if exp_match:
        try:
            min_exp = int(exp_match.group(1))
        except ValueError:
            min_exp = None

    # 3. Extract education requirements
    edu_reqs: List[str] = []
    for pattern in DEGREE_PATTERNS:
        match = re.search(pattern, text_lower)
        if match:
            matched_str = match.group(0).upper()
            if matched_str not in edu_reqs:
                edu_reqs.append(matched_str)

    # 4. Job title candidate from top line
    job_title: Optional[str] = None
    if lines and len(lines[0].strip()) <= 50 and not any(w in lines[0].lower() for w in ["description", "overview"]):
        job_title = lines[0].strip()

    return ParsedJobDescription(
        title=job_title,
        required_skills=required_skills,
        preferred_skills=preferred_skills,
        min_experience_years=min_exp,
        education_requirements=edu_reqs,
        technologies=found_skills,
        raw_text=jd_text,
    )
