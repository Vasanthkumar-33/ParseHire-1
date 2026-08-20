from typing import List, Tuple
from schemas.resume_schema import StructuredProfile
from schemas.jd_schema import ParsedJobDescription
from schemas.report_schema import RequirementMatch


def match_candidate_to_jd(
    profile: StructuredProfile,
    jd: ParsedJobDescription
) -> Tuple[List[RequirementMatch], List[RequirementMatch], List[RequirementMatch]]:
    """
    Compares a verified candidate profile against a parsed Job Description deterministically.
    
    :param profile: Verified candidate profile from Phase 3 & 4.
    :param jd: Parsed Job Description from Phase 6.
    :return: Tuple of (matched_list, missing_list, ambiguous_list).
    """
    matched: List[RequirementMatch] = []
    missing: List[RequirementMatch] = []
    ambiguous: List[RequirementMatch] = []

    # Get candidate skills list cleanly
    candidate_skills: List[str] = []
    if profile.skills.status == "FOUND" and profile.skills.value:
        if isinstance(profile.skills.value, list):
            candidate_skills = [s.lower() for s in profile.skills.value]
        else:
            candidate_skills = [profile.skills.value.lower()]

    # 1. Match Required Skills
    for skill in jd.required_skills:
        skill_lower = skill.lower()
        if profile.skills.status == "AMBIGUOUS":
            ambiguous.append(
                RequirementMatch(
                    requirement=f"Required Skill: {skill}",
                    category="skill",
                    match_status="AMBIGUOUS",
                    explanation=f"Skill '{skill}' status is ambiguous in candidate profile",
                    evidence_ref=profile.skills.evidence,
                    confidence="medium",
                )
            )
        elif any(skill_lower == cs or skill_lower in cs for cs in candidate_skills):
            matched.append(
                RequirementMatch(
                    requirement=f"Required Skill: {skill}",
                    category="skill",
                    match_status="MATCHED",
                    explanation=f"Candidate possesses required skill '{skill}'",
                    evidence_ref=profile.skills.evidence,
                    confidence="high",
                )
            )
        else:
            missing.append(
                RequirementMatch(
                    requirement=f"Required Skill: {skill}",
                    category="skill",
                    match_status="NOT_FOUND",
                    explanation=f"Candidate profile does not list required skill '{skill}'",
                    evidence_ref=None,
                    confidence="high",
                )
            )

    # 2. Match Preferred Skills
    for skill in jd.preferred_skills:
        skill_lower = skill.lower()
        if any(skill_lower == cs or skill_lower in cs for cs in candidate_skills):
            matched.append(
                RequirementMatch(
                    requirement=f"Preferred Skill: {skill}",
                    category="skill",
                    match_status="MATCHED",
                    explanation=f"Candidate possesses preferred skill '{skill}'",
                    evidence_ref=profile.skills.evidence,
                    confidence="high",
                )
            )
        else:
            missing.append(
                RequirementMatch(
                    requirement=f"Preferred Skill: {skill}",
                    category="skill",
                    match_status="NOT_FOUND",
                    explanation=f"Candidate profile does not list preferred skill '{skill}'",
                    evidence_ref=None,
                    confidence="high",
                )
            )

    # 3. Match Education Requirements
    for req_degree in jd.education_requirements:
        if profile.education.status == "FOUND" and profile.education.value:
            edu_str = str(profile.education.value).lower()
            if req_degree.lower() in edu_str:
                matched.append(
                    RequirementMatch(
                        requirement=f"Education: {req_degree}",
                        category="education",
                        match_status="MATCHED",
                        explanation=f"Candidate meets education requirement ({req_degree})",
                        evidence_ref=profile.education.evidence,
                        confidence="high",
                    )
                )
            else:
                missing.append(
                    RequirementMatch(
                        requirement=f"Education: {req_degree}",
                        category="education",
                        match_status="NOT_FOUND",
                        explanation=f"Candidate education ({profile.education.value}) does not explicitly match '{req_degree}'",
                        evidence_ref=profile.education.evidence,
                        confidence="medium",
                    )
                )
        elif profile.education.status == "AMBIGUOUS":
            ambiguous.append(
                RequirementMatch(
                    requirement=f"Education: {req_degree}",
                    category="education",
                    match_status="AMBIGUOUS",
                    explanation="Candidate education details are ambiguous",
                    evidence_ref=profile.education.evidence,
                    confidence="medium",
                )
            )
        else:
            missing.append(
                RequirementMatch(
                    requirement=f"Education: {req_degree}",
                    category="education",
                    match_status="NOT_FOUND",
                    explanation=f"Candidate profile does not list education requirement '{req_degree}'",
                    evidence_ref=None,
                    confidence="high",
                )
            )

    # 4. Match Experience Requirements
    if jd.min_experience_years:
        req_title = f"Experience: {jd.min_experience_years}+ years"
        if profile.job_title.status == "FOUND" and profile.job_title.value:
            matched.append(
                RequirementMatch(
                    requirement=req_title,
                    category="experience",
                    match_status="MATCHED",
                    explanation=f"Candidate has verified work experience ({profile.job_title.value})",
                    evidence_ref=profile.job_title.evidence,
                    confidence="high",
                )
            )
        elif profile.job_title.status == "AMBIGUOUS":
            ambiguous.append(
                RequirementMatch(
                    requirement=req_title,
                    category="experience",
                    match_status="AMBIGUOUS",
                    explanation="Candidate experience details are ambiguous",
                    evidence_ref=profile.job_title.evidence,
                    confidence="medium",
                )
            )
        else:
            missing.append(
                RequirementMatch(
                    requirement=req_title,
                    category="experience",
                    match_status="NOT_FOUND",
                    explanation="Candidate profile does not list relevant work experience entries",
                    evidence_ref=None,
                    confidence="high",
                )
            )

    return matched, missing, ambiguous
