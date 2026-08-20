import re
from typing import List, Tuple, Optional
from schemas.section_schema import SegmentedResume
from schemas.resume_schema import ExtractedField

SKILL_LABEL_PREFIXES = [
    r"(?i)^languages?:\s*", r"(?i)^frameworks?:\s*", r"(?i)^databases?:\s*",
    r"(?i)^tools?:\s*", r"(?i)^platforms?:\s*", r"(?i)^libraries:\s*",
    r"(?i)^technical skills:\s*", r"(?i)^skills:\s*"
]


def parse_skills(segmented: SegmentedResume) -> ExtractedField:
    skill_secs = [s for s in segmented.sections if s.section_name == "SKILLS"]

    if not skill_secs:
        return ExtractedField(
            field_id="skills",
            category="skills",
            status="NOT_FOUND",
            value=None,
            evidence=None,
            source_section=None,
        )

    extracted_skills: List[str] = []
    evidence_lines: List[str] = []
    sec_name = skill_secs[0].section_name

    for sec in skill_secs:
        for line in sec.text.splitlines():
            stripped = line.strip()
            if not stripped:
                continue

            evidence_lines.append(stripped)

            # Strip label prefixes like "Languages:", "Frameworks:"
            clean_line = stripped
            for prefix in SKILL_LABEL_PREFIXES:
                clean_line = re.sub(prefix, "", clean_line)

            # Remove bullet point symbols
            clean_line = clean_line.lstrip("-*•–— ").strip()

            if not clean_line:
                continue

            # Split by commas, pipes, or semicolons
            tokens = re.split(r"[,|;]\s*", clean_line)
            for token in tokens:
                t = token.strip()
                # Basic sanity check: non-empty, not too long (skills are usually <= 3 words)
                if t and len(t) <= 35 and len(t.split()) <= 4:
                    if t not in extracted_skills:
                        extracted_skills.append(t)

    if extracted_skills:
        return ExtractedField(
            field_id="skills",
            category="skills",
            status="FOUND",
            value=extracted_skills,
            evidence=" | ".join(evidence_lines),
            source_section=sec_name,
        )

    return ExtractedField(
        field_id="skills",
        category="skills",
        status="NOT_FOUND",
        value=None,
        evidence=None,
        source_section=None,
    )
