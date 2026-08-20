import re
from typing import List, Tuple, Optional
from schemas.section_schema import SegmentedResume
from schemas.resume_schema import ExtractedField

TITLE_KEYWORDS = [
    r"\bsoftware engineer\b", r"\bbackend developer\b", r"\bfrontend developer\b",
    r"\bfull stack developer\b", r"\bdata scientist\b", r"\bdata analyst\b",
    r"\bdevops engineer\b", r"\bproduct manager\b", r"\bproject manager\b",
    r"\bsoftware intern\b", r"\bintern\b", r"\bconsultant\b", r"\barchitect\b",
    r"\bengineer\b", r"\bdeveloper\b", r"\banalyst\b", r"\bspecialist\b", r"\blead\b"
]


def parse_job_title(segmented: SegmentedResume) -> ExtractedField:
    exp_secs = [s for s in segmented.sections if s.section_name == "EXPERIENCE"]

    if not exp_secs:
        return ExtractedField(
            field_id="job_title",
            category="experience",
            status="NOT_FOUND",
            value=None,
            evidence=None,
            source_section=None,
        )

    found_titles: List[Tuple[str, str, str]] = []  # (title, line, source_section)

    for sec in exp_secs:
        for line in sec.text.splitlines():
            stripped = line.strip()
            if not stripped:
                continue

            line_lower = stripped.lower()
            for pattern in TITLE_KEYWORDS:
                match = re.search(pattern, line_lower)
                if match:
                    # Extract the line or matched title segment
                    found_titles.append((stripped, stripped, sec.section_name))
                    break

    unique_titles = list(dict.fromkeys([t[0] for t in found_titles]))

    if unique_titles:
        val = unique_titles[0] if len(unique_titles) == 1 else unique_titles
        lines = [t[1] for t in found_titles]
        sec_name = found_titles[0][2]
        return ExtractedField(
            field_id="job_title",
            category="experience",
            status="FOUND",
            value=val,
            evidence=" | ".join(lines),
            source_section=sec_name,
        )

    return ExtractedField(
        field_id="job_title",
        category="experience",
        status="NOT_FOUND",
        value=None,
        evidence=None,
        source_section=None,
    )


def parse_company(segmented: SegmentedResume) -> ExtractedField:
    exp_secs = [s for s in segmented.sections if s.section_name == "EXPERIENCE"]

    if not exp_secs:
        return ExtractedField(
            field_id="company",
            category="experience",
            status="NOT_FOUND",
            value=None,
            evidence=None,
            source_section=None,
        )

    found_companies: List[Tuple[str, str, str]] = []  # (company, line, source_section)

    for sec in exp_secs:
        for line in sec.text.splitlines():
            stripped = line.strip()
            if not stripped:
                continue

            # Look for patterns like "Software Engineer at Google" or "ABC Technologies" or "Company: XYZ"
            if " at " in stripped:
                parts = stripped.split(" at ", 1)
                comp_candidate = parts[1].strip().split(" (")[0].split(" - ")[0]
                if comp_candidate and not any(w in comp_candidate.lower() for w in ["present", "20", "19"]):
                    found_companies.append((comp_candidate, stripped, sec.section_name))
            elif "company:" in stripped.lower():
                comp_candidate = re.sub(r"(?i)^company:\s*", "", stripped).strip()
                if comp_candidate:
                    found_companies.append((comp_candidate, stripped, sec.section_name))
            elif any(kw in stripped.lower() for kw in ["technologies", "inc", "corp", "corporation", "ltd", "limited", "labs", "systems", "solutions", "software", "tech"]):
                # Line containing corporate identifier
                # Extract clean company name or full line
                if not any(w in stripped.lower() for w in ["university", "college", "institute", "school"]):
                    found_companies.append((stripped, stripped, sec.section_name))

    unique_companies = list(dict.fromkeys([c[0] for c in found_companies]))

    if unique_companies:
        val = unique_companies[0] if len(unique_companies) == 1 else unique_companies
        lines = [c[1] for c in found_companies]
        sec_name = found_companies[0][2]
        return ExtractedField(
            field_id="company",
            category="experience",
            status="FOUND",
            value=val,
            evidence=" | ".join(lines),
            source_section=sec_name,
        )

    return ExtractedField(
        field_id="company",
        category="experience",
        status="NOT_FOUND",
        value=None,
        evidence=None,
        source_section=None,
    )
