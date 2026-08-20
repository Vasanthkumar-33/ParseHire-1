import re
from typing import List, Tuple, Optional
from schemas.section_schema import ResumeSection, SegmentedResume

KNOWN_SECTION_ALIASES = {
    # CONTACT
    "contact": "CONTACT",
    "contact info": "CONTACT",
    "contact information": "CONTACT",
    "contact details": "CONTACT",
    "personal info": "CONTACT",
    "personal information": "CONTACT",
    "personal details": "CONTACT",
    # SUMMARY
    "summary": "SUMMARY",
    "professional summary": "SUMMARY",
    "career summary": "SUMMARY",
    "executive summary": "SUMMARY",
    "summary of qualifications": "SUMMARY",
    "about me": "SUMMARY",
    "profile": "SUMMARY",
    "professional profile": "SUMMARY",
    "overview": "SUMMARY",
    # OBJECTIVE
    "objective": "OBJECTIVE",
    "career objective": "OBJECTIVE",
    "job objective": "OBJECTIVE",
    # EXPERIENCE
    "experience": "EXPERIENCE",
    "work experience": "EXPERIENCE",
    "professional experience": "EXPERIENCE",
    "employment history": "EXPERIENCE",
    "work history": "EXPERIENCE",
    "career history": "EXPERIENCE",
    "relevant experience": "EXPERIENCE",
    "employment": "EXPERIENCE",
    "experience & history": "EXPERIENCE",
    "experience and history": "EXPERIENCE",
    "industry experience": "EXPERIENCE",
    # EDUCATION
    "education": "EDUCATION",
    "academic background": "EDUCATION",
    "academic history": "EDUCATION",
    "academic qualification": "EDUCATION",
    "academic qualifications": "EDUCATION",
    "education & qualifications": "EDUCATION",
    "education and qualifications": "EDUCATION",
    "qualifications": "EDUCATION",
    "scholastic background": "EDUCATION",
    # SKILLS
    "skills": "SKILLS",
    "technical skills": "SKILLS",
    "core skills": "SKILLS",
    "key skills": "SKILLS",
    "project skills": "SKILLS",
    "core competencies": "SKILLS",
    "competencies": "SKILLS",
    "skills & expertise": "SKILLS",
    "skills and expertise": "SKILLS",
    "areas of expertise": "SKILLS",
    "technical expertise": "SKILLS",
    "skills & tools": "SKILLS",
    "skills and tools": "SKILLS",
    "technologies": "SKILLS",
    "tech stack": "SKILLS",
    "tools & technologies": "SKILLS",
    "tools and technologies": "SKILLS",
    # PROJECTS
    "projects": "PROJECTS",
    "personal projects": "PROJECTS",
    "academic projects": "PROJECTS",
    "key projects": "PROJECTS",
    "selected projects": "PROJECTS",
    "technical projects": "PROJECTS",
    # CERTIFICATIONS
    "certifications": "CERTIFICATIONS",
    "certificates": "CERTIFICATIONS",
    "certifications & licenses": "CERTIFICATIONS",
    "licenses & certifications": "CERTIFICATIONS",
    "professional certifications": "CERTIFICATIONS",
    "licenses and certifications": "CERTIFICATIONS",
    # ACHIEVEMENTS
    "achievements": "ACHIEVEMENTS",
    "key achievements": "ACHIEVEMENTS",
    "awards": "ACHIEVEMENTS",
    "honors": "ACHIEVEMENTS",
    "honors & awards": "ACHIEVEMENTS",
    "honors and awards": "ACHIEVEMENTS",
    "achievements & awards": "ACHIEVEMENTS",
    "accomplishments": "ACHIEVEMENTS",
    # PUBLICATIONS
    "publications": "PUBLICATIONS",
    "research papers": "PUBLICATIONS",
    "articles": "PUBLICATIONS",
    # LANGUAGES
    "languages": "LANGUAGES",
    "spoken languages": "LANGUAGES",
    "language skills": "LANGUAGES",
    # INTERESTS
    "interests": "INTERESTS",
    "hobbies": "INTERESTS",
    "activities": "INTERESTS",
    "hobbies & interests": "INTERESTS",
    "hobbies and interests": "INTERESTS",
    "extra-curricular activities": "INTERESTS",
    "extracurricular activities": "INTERESTS",
    # REFERENCES
    "references": "REFERENCES",
}

HEADER_TITLE_NO_HEADING = {"resume", "curriculum vitae", "cv"}


def _match_heading(line: str, line_idx: int) -> Tuple[bool, Optional[str], Optional[str]]:
    stripped = line.strip()
    if not stripped:
        return False, None, None

    # Sentence boundary protection
    if stripped[-1] in {".", "!", "?", ";", ","}:
        return False, None, None

    # Bullet point protection
    if stripped.startswith(("-", "*", "•", "–", "—")) or (
        len(stripped) > 2 and stripped[0].isdigit() and stripped[1] in (".", ")")
    ):
        return False, None, None

    # Normalize line text for alias matching
    normalized = stripped.strip(":-=_#* ")
    normalized_clean = re.sub(r"[\-_]+", " ", normalized)
    normalized_clean = " ".join(normalized_clean.split()).lower()

    if not normalized_clean:
        return False, None, None

    # Document header labels (e.g. RESUME, CURRICULUM VITAE) are not section headings
    if normalized_clean in HEADER_TITLE_NO_HEADING:
        return False, None, None

    words = normalized.split()
    if len(words) > 6 or len(normalized) > 60:
        return False, None, None

    # Check 1: Direct match against known aliases
    if normalized_clean in KNOWN_SECTION_ALIASES:
        return True, KNOWN_SECTION_ALIASES[normalized_clean], stripped

    # Suffix matches
    if len(words) <= 3:
        if normalized_clean.endswith(" skills"):
            return True, "SKILLS", stripped
        if normalized_clean.endswith(" experience"):
            return True, "EXPERIENCE", stripped
        if normalized_clean.endswith(" projects"):
            return True, "PROJECTS", stripped

    # Sentence words / common body verbs
    sentence_markers = {
        "i", "we", "my", "our", "have", "has", "had", "was", "were", "am", "is", "are",
        "been", "working", "responsible", "managed", "developed", "created", "built",
        "implemented", "engineered", "led", "assisted", "with", "and", "at", "for", "in", "of"
    }

    words_lower = [w.lower().strip("(),.") for w in words]
    if any(w in sentence_markers for w in words_lower):
        return False, None, None

    # Line 0 (top line of document) should not be flagged as UNKNOWN heading
    if line_idx == 0 and not stripped.endswith(":"):
        return False, None, None

    # Headings should not contain numbers/dates
    if any(char.isdigit() for char in stripped):
        return False, None, None

    # Check for UNKNOWN headings (ALL CAPS or ending with colon)
    is_all_caps = normalized.isupper() and len(normalized) >= 3
    has_trailing_colon = stripped.endswith(":")

    if (is_all_caps or has_trailing_colon) and len(words) <= 5:
        if ":" in stripped:
            parts = stripped.split(":", 1)
            if parts[1].strip():
                return False, None, None

        return True, "UNKNOWN", stripped

    return False, None, None


def segment_resume(text: str) -> SegmentedResume:
    if not text or not text.strip():
        return SegmentedResume(sections=[], raw_text=text or "", total_sections=0)

    lines_with_pos: List[Tuple[str, int, int]] = []
    curr_pos = 0

    split_lines = text.splitlines(keepends=True)
    for line_str in split_lines:
        start_idx = curr_pos
        end_idx = curr_pos + len(line_str)
        lines_with_pos.append((line_str, start_idx, end_idx))
        curr_pos = end_idx

    heading_matches: List[Tuple[int, str, str, int, int]] = []

    for idx, (line_str, start_char, end_char) in enumerate(lines_with_pos):
        is_h, canonical_name, raw_h = _match_heading(line_str, idx)
        if is_h and canonical_name and raw_h:
            heading_matches.append((idx, canonical_name, raw_h, start_char, end_char))

    sections: List[ResumeSection] = []

    if not heading_matches:
        clean_text = text.strip()
        if clean_text:
            sections.append(
                ResumeSection(
                    section_id="sec_0",
                    section_name="CONTACT",
                    raw_heading=None,
                    text=clean_text,
                    start_char=0,
                    end_char=len(text),
                )
            )
        return SegmentedResume(sections=sections, raw_text=text, total_sections=len(sections))

    first_h_line_idx, _, _, first_h_start, _ = heading_matches[0]
    if first_h_start > 0:
        pre_heading_lines = [lines_with_pos[i][0] for i in range(first_h_line_idx)]
        pre_text = "".join(pre_heading_lines).strip()
        if pre_text:
            sections.append(
                ResumeSection(
                    section_id=f"sec_{len(sections)}",
                    section_name="CONTACT",
                    raw_heading=None,
                    text=pre_text,
                    start_char=0,
                    end_char=first_h_start,
                )
            )

    for i, (line_idx, canonical_name, raw_h, h_start, h_end) in enumerate(heading_matches):
        if i + 1 < len(heading_matches):
            next_h_line_idx = heading_matches[i + 1][0]
            next_h_start = heading_matches[i + 1][3]
            body_lines = [lines_with_pos[k][0] for k in range(line_idx + 1, next_h_line_idx)]
            sec_end = next_h_start
        else:
            body_lines = [lines_with_pos[k][0] for k in range(line_idx + 1, len(lines_with_pos))]
            sec_end = len(text)

        body_text = "".join(body_lines).strip()

        sections.append(
            ResumeSection(
                section_id=f"sec_{len(sections)}",
                section_name=canonical_name,
                raw_heading=raw_h,
                text=body_text,
                start_char=h_start,
                end_char=sec_end,
            )
        )

    return SegmentedResume(sections=sections, raw_text=text, total_sections=len(sections))
