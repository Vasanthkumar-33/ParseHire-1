import re
from typing import List, Tuple, Optional
from schemas.section_schema import SegmentedResume
from schemas.resume_schema import ExtractedField

DEGREE_KEYWORDS = [
    r"\bb\.?\s*tech\b", r"\bb\.?\s*e\.?\b", r"\bb\.?\s*s\.?\b", r"\bb\.?\s*sc\b",
    r"\bbachelor(?:'s)?\b", r"\bm\.?\s*tech\b", r"\bm\.?\s*e\.?\b", r"\bm\.?\s*s\.?\b",
    r"\bm\.?\s*sc\b", r"\bmaster(?:'s)?\b", r"\bph\.?d\b", r"\bdoctorate\b",
    r"\bdiploma\b", r"\bassociate(?:'s)?\b", r"\bhigh school\b"
]


def parse_education(segmented: SegmentedResume) -> ExtractedField:
    edu_secs = [s for s in segmented.sections if s.section_name == "EDUCATION"]

    if not edu_secs:
        return ExtractedField(
            field_id="education",
            category="education",
            status="NOT_FOUND",
            value=None,
            evidence=None,
            source_section=None,
        )

    edu_entries: List[Tuple[str, str, str]] = []  # (entry_text, line, source_section)

    for sec in edu_secs:
        for line in sec.text.splitlines():
            stripped = line.strip()
            if not stripped:
                continue

            # Check if line contains a recognized degree keyword
            line_lower = stripped.lower()
            if any(re.search(pattern, line_lower) for pattern in DEGREE_KEYWORDS) or len(stripped) > 5:
                edu_entries.append((stripped, stripped, sec.section_name))

    if not edu_entries:
        # Check if non-empty text exists in EDUCATION section even without explicit degree keyword
        for sec in edu_secs:
            if sec.text.strip():
                return ExtractedField(
                    field_id="education",
                    category="education",
                    status="FOUND",
                    value=sec.text.strip(),
                    evidence=sec.text.strip(),
                    source_section=sec.section_name,
                )

        return ExtractedField(
            field_id="education",
            category="education",
            status="NOT_FOUND",
            value=None,
            evidence=None,
            source_section=None,
        )

    unique_values = list(dict.fromkeys([e[0] for e in edu_entries]))
    lines = [e[1] for e in edu_entries]
    sec_name = edu_entries[0][2]

    val = unique_values[0] if len(unique_values) == 1 else unique_values

    return ExtractedField(
        field_id="education",
        category="education",
        status="FOUND",
        value=val,
        evidence=" | ".join(lines),
        source_section=sec_name,
    )


def parse_graduation_year(segmented: SegmentedResume) -> ExtractedField:
    edu_secs = [s for s in segmented.sections if s.section_name == "EDUCATION"]

    if not edu_secs:
        return ExtractedField(
            field_id="graduation_year",
            category="education",
            status="NOT_FOUND",
            value=None,
            evidence=None,
            source_section=None,
        )

    year_matches: List[Tuple[str, str, str]] = []  # (year, line, source_section)
    year_pattern = r"\b(19[7-9]\d|20[0-3]\d)\b"

    for sec in edu_secs:
        for line in sec.text.splitlines():
            stripped = line.strip()
            matches = re.findall(year_pattern, stripped)
            for m in matches:
                year_matches.append((m, stripped, sec.section_name))

    unique_years = list(dict.fromkeys([m[0] for m in year_matches]))

    if len(unique_years) == 1:
        year, line, sec_name = year_matches[0]
        return ExtractedField(
            field_id="graduation_year",
            category="education",
            status="FOUND",
            value=year,
            evidence=line,
            source_section=sec_name,
        )
    elif len(unique_years) > 1:
        lines = [m[1] for m in year_matches]
        sec_name = year_matches[0][2]
        return ExtractedField(
            field_id="graduation_year",
            category="education",
            status="AMBIGUOUS",
            value=unique_years,
            evidence=" | ".join(lines),
            source_section=sec_name,
        )

    return ExtractedField(
        field_id="graduation_year",
        category="education",
        status="NOT_FOUND",
        value=None,
        evidence=None,
        source_section=None,
    )
