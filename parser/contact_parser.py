import re
from typing import List, Tuple, Optional
from schemas.section_schema import SegmentedResume, ResumeSection
from schemas.resume_schema import ExtractedField

RESERVED_NAME_WORDS = {
    "resume", "curriculum", "vitae", "cv", "software", "engineer", "developer",
    "professional", "summary", "contact", "skills", "education", "work", "experience",
    "objective", "projects", "certifications", "achievements", "profile", "overview",
    "manager", "analyst", "architect", "lead", "senior", "junior", "intern", "page"
}


def parse_email(segmented: SegmentedResume) -> ExtractedField:
    email_regex = r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b"

    # Search in CONTACT section first
    contact_secs = [s for s in segmented.sections if s.section_name == "CONTACT"]
    found_matches: List[Tuple[str, str, str]] = []  # (email, evidence_line, source_section)

    for sec in contact_secs:
        for line in sec.text.splitlines():
            matches = re.findall(email_regex, line)
            for m in matches:
                found_matches.append((m, line.strip(), sec.section_name))

    # Fallback to rest of document if not found in CONTACT
    if not found_matches:
        for sec in segmented.sections:
            if sec.section_name == "CONTACT":
                continue
            for line in sec.text.splitlines():
                matches = re.findall(email_regex, line)
                for m in matches:
                    found_matches.append((m, line.strip(), sec.section_name))

    # Deduplicate while preserving case
    unique_emails = list(dict.fromkeys([m[0] for m in found_matches]))

    if len(unique_emails) == 1:
        email, line, sec_name = found_matches[0]
        return ExtractedField(
            field_id="email",
            category="contact",
            status="FOUND",
            value=email,
            evidence=line,
            source_section=sec_name,
        )
    elif len(unique_emails) > 1:
        lines = [m[1] for m in found_matches]
        sec_name = found_matches[0][2]
        return ExtractedField(
            field_id="email",
            category="contact",
            status="AMBIGUOUS",
            value=unique_emails,
            evidence=" | ".join(lines),
            source_section=sec_name,
        )

    return ExtractedField(
        field_id="email",
        category="contact",
        status="NOT_FOUND",
        value=None,
        evidence=None,
        source_section=None,
    )


def parse_phone(segmented: SegmentedResume) -> ExtractedField:
    # Regex supporting Indian (+91 9876543210, 9876543210, +91-9876543210) & International formats
    phone_regex = r"(?:\+?91[-.\s]?)?[6-9]\d{4}[-.\s]?\d{5}|(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}"

    found_matches: List[Tuple[str, str, str]] = []

    for sec in segmented.sections:
        for line in sec.text.splitlines():
            # Skip lines that look like zip codes or date ranges without phone indicator
            matches = re.findall(phone_regex, line)
            for m in matches:
                clean_digits = re.sub(r"\D", "", m)
                # Filter out zip codes (5-6 digits) or years
                if 10 <= len(clean_digits) <= 13:
                    found_matches.append((m.strip(), line.strip(), sec.section_name))

    unique_phones = list(dict.fromkeys([m[0] for m in found_matches]))

    if len(unique_phones) == 1:
        phone, line, sec_name = found_matches[0]
        return ExtractedField(
            field_id="phone",
            category="contact",
            status="FOUND",
            value=phone,
            evidence=line,
            source_section=sec_name,
        )
    elif len(unique_phones) > 1:
        lines = [m[1] for m in found_matches]
        sec_name = found_matches[0][2]
        return ExtractedField(
            field_id="phone",
            category="contact",
            status="AMBIGUOUS",
            value=unique_phones,
            evidence=" | ".join(lines),
            source_section=sec_name,
        )

    return ExtractedField(
        field_id="phone",
        category="contact",
        status="NOT_FOUND",
        value=None,
        evidence=None,
        source_section=None,
    )


def parse_linkedin(segmented: SegmentedResume) -> ExtractedField:
    linkedin_regex = r"(?:https?://)?(?:www\.)?linkedin\.com/in/[A-Za-z0-9_\-]+/?|\blinkedin\.com/in/[A-Za-z0-9_\-]+\b"

    found_matches: List[Tuple[str, str, str]] = []

    for sec in segmented.sections:
        for line in sec.text.splitlines():
            matches = re.findall(linkedin_regex, line, re.IGNORECASE)
            for m in matches:
                url = m if m.startswith("http") else f"https://{m}"
                found_matches.append((url.rstrip("/"), line.strip(), sec.section_name))

    unique_urls = list(dict.fromkeys([m[0] for m in found_matches]))

    if len(unique_urls) == 1:
        url, line, sec_name = found_matches[0]
        return ExtractedField(
            field_id="linkedin",
            category="contact",
            status="FOUND",
            value=url,
            evidence=line,
            source_section=sec_name,
        )
    elif len(unique_urls) > 1:
        lines = [m[1] for m in found_matches]
        sec_name = found_matches[0][2]
        return ExtractedField(
            field_id="linkedin",
            category="contact",
            status="AMBIGUOUS",
            value=unique_urls,
            evidence=" | ".join(lines),
            source_section=sec_name,
        )

    return ExtractedField(
        field_id="linkedin",
        category="contact",
        status="NOT_FOUND",
        value=None,
        evidence=None,
        source_section=None,
    )


def parse_name(segmented: SegmentedResume) -> ExtractedField:
    contact_secs = [s for s in segmented.sections if s.section_name == "CONTACT"]
    lines_to_check: List[Tuple[str, str]] = []

    for sec in contact_secs:
        for line in sec.text.splitlines():
            stripped = line.strip()
            if stripped:
                lines_to_check.append((stripped, sec.section_name))

    # If no contact section lines, check top lines of document
    if not lines_to_check and segmented.sections:
        for sec in segmented.sections[:2]:
            for line in sec.text.splitlines()[:5]:
                stripped = line.strip()
                if stripped:
                    lines_to_check.append((stripped, sec.section_name))

    name_candidates: List[Tuple[str, str, str]] = []

    for line, sec_name in lines_to_check:
        # Ignore lines containing URLs, emails, phone numbers, or digits
        if "@" in line or "http" in line or "github" in line or "linkedin" in line or any(c.isdigit() for c in line):
            continue

        words = line.split()
        if not (2 <= len(words) <= 4):
            continue

        # Check for reserved heading / job title words
        words_lower = [w.lower().strip(".,()") for w in words]
        if any(w in RESERVED_NAME_WORDS for w in words_lower):
            continue

        # Each word should start with a capital letter or be all caps
        if all(w[0].isupper() or w.isupper() for w in words if w):
            name_candidates.append((line, line, sec_name))

    if len(name_candidates) == 1:
        name_val, line, sec_name = name_candidates[0]
        return ExtractedField(
            field_id="name",
            category="contact",
            status="FOUND",
            value=name_val,
            evidence=line,
            source_section=sec_name,
        )
    elif len(name_candidates) > 1:
        # Prefer the first candidate line at the very top of the document
        name_val, line, sec_name = name_candidates[0]
        return ExtractedField(
            field_id="name",
            category="contact",
            status="FOUND",
            value=name_val,
            evidence=line,
            source_section=sec_name,
        )

    return ExtractedField(
        field_id="name",
        category="contact",
        status="NOT_FOUND",
        value=None,
        evidence=None,
        source_section=None,
    )


def parse_location(segmented: SegmentedResume) -> ExtractedField:
    contact_secs = [s for s in segmented.sections if s.section_name == "CONTACT"]
    
    # Common location patterns: "City, State", "City, Country", "Location: City"
    loc_pattern = r"\b([A-Z][a-zA-Z\s]+),\s*([A-Z][a-zA-Z\s]+)\b"
    location_candidates: List[Tuple[str, str, str]] = []

    for sec in contact_secs:
        for line in sec.text.splitlines():
            stripped = line.strip()
            # Ignore lines with email or linkedin
            if "@" in stripped or "linkedin" in stripped or "github" in stripped:
                continue
            
            if "location:" in stripped.lower() or "based in" in stripped.lower():
                val = re.sub(r"(?i)^(location|based in):\s*", "", stripped).strip()
                if val:
                    location_candidates.append((val, stripped, sec.section_name))
                continue

            matches = re.findall(loc_pattern, stripped)
            for m in matches:
                city, region = m[0].strip(), m[1].strip()
                # Exclude university or degree matches
                if not any(w in city.lower() or w in region.lower() for w in ["university", "college", "institute", "school", "tech", "corp", "inc"]):
                    location_candidates.append((f"{city}, {region}", stripped, sec.section_name))

    unique_locations = list(dict.fromkeys([m[0] for m in location_candidates]))

    if len(unique_locations) == 1:
        loc, line, sec_name = location_candidates[0]
        return ExtractedField(
            field_id="location",
            category="contact",
            status="FOUND",
            value=loc,
            evidence=line,
            source_section=sec_name,
        )
    elif len(unique_locations) > 1:
        lines = [m[1] for m in location_candidates]
        sec_name = location_candidates[0][2]
        return ExtractedField(
            field_id="location",
            category="contact",
            status="AMBIGUOUS",
            value=unique_locations,
            evidence=" | ".join(lines),
            source_section=sec_name,
        )

    return ExtractedField(
        field_id="location",
        category="contact",
        status="NOT_FOUND",
        value=None,
        evidence=None,
        source_section=None,
    )
