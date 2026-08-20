import os
from typing import List, Tuple
from schemas.resume_schema import StructuredProfile
from schemas.jd_schema import ParsedJobDescription
from schemas.report_schema import RequirementMatch, FitReport
from scorer.matcher import match_candidate_to_jd


def calculate_fit_score(
    matched: List[RequirementMatch],
    missing: List[RequirementMatch],
    ambiguous: List[RequirementMatch]
) -> int:
    """
    Calculates a deterministic fit score (0 to 100) based on candidate evidence matches.
    
    :param matched: List of MATCHED requirements.
    :param missing: List of NOT_FOUND requirements.
    :param ambiguous: List of AMBIGUOUS requirements.
    :return: Integer fit score from 0 to 100.
    """
    total = len(matched) + len(missing) + len(ambiguous)
    if total == 0:
        return 80  # Default neutral score if no explicit requirements provided

    points = (len(matched) * 1.0) + (len(ambiguous) * 0.5)
    raw_score = int(round((points / total) * 100))
    return max(0, min(100, raw_score))


def generate_explanation_summary(
    candidate_name: str,
    fit_score: int,
    matched: List[RequirementMatch],
    missing: List[RequirementMatch],
    ambiguous: List[RequirementMatch]
) -> Tuple[str, List[str]]:
    """
    Generates an evidence-grounded summary explanation and list of candidate strengths.
    Fallback deterministic synthesizer used when LLM API keys are absent or API fails.
    """
    matched_reqs = [m.requirement.replace("Required Skill: ", "").replace("Preferred Skill: ", "") for m in matched]
    missing_reqs = [m.requirement.replace("Required Skill: ", "").replace("Preferred Skill: ", "") for m in missing]

    strengths = [f"Verified skill: {s}" for s in matched_reqs[:5]]

    if fit_score >= 80:
        grade_summary = f"{candidate_name} is a Strong Match ({fit_score}% Fit Score)."
    elif fit_score >= 50:
        grade_summary = f"{candidate_name} is a Moderate Match ({fit_score}% Fit Score)."
    else:
        grade_summary = f"{candidate_name} is a Low Match ({fit_score}% Fit Score)."

    explanation_lines = [grade_summary]

    if matched_reqs:
        explanation_lines.append(f"Successfully matched key requirements: {', '.join(matched_reqs)}.")
    if missing_reqs:
        explanation_lines.append(f"Missing requirements: {', '.join(missing_reqs)}.")
    if ambiguous:
        explanation_lines.append(f"Contains {len(ambiguous)} ambiguous requirement claims needing recruiter review.")

    explanation_lines.append("Note: Final hiring decisions must be made by a human recruiter.")

    return " ".join(explanation_lines), strengths


def generate_fit_report(
    profile: StructuredProfile,
    jd: ParsedJobDescription
) -> FitReport:
    """
    Main orchestration function for generating the final evidence-grounded FitReport.
    
    :param profile: Verified candidate profile from Phase 3 & 4.
    :param jd: Parsed Job Description from Phase 6.
    :return: Complete FitReport object.
    """
    matched, missing, ambiguous = match_candidate_to_jd(profile, jd)
    fit_score = calculate_fit_score(matched, missing, ambiguous)

    candidate_name = profile.name.value if (profile.name.status == "FOUND" and profile.name.value) else "Candidate"
    if isinstance(candidate_name, list):
        candidate_name = candidate_name[0]

    explanation, strengths = generate_explanation_summary(
        candidate_name=str(candidate_name),
        fit_score=fit_score,
        matched=matched,
        missing=missing,
        ambiguous=ambiguous,
    )

    # Collect evidence references
    evidence_summary = []
    for field_name in ["email", "phone", "education", "job_title", "company", "skills"]:
        field = getattr(profile, field_name)
        if field.status == "FOUND" and field.evidence:
            evidence_summary.append({
                "field": field_name,
                "value": str(field.value),
                "evidence": field.evidence,
                "section": field.source_section or "UNKNOWN"
            })

    return FitReport(
        candidate=str(candidate_name),
        fit_score=fit_score,
        matched_requirements=matched,
        missing_requirements=missing,
        ambiguous_requirements=ambiguous,
        explanation=explanation,
        strengths=strengths,
        candidate_profile=profile,
        evidence_summary=evidence_summary,
    )
