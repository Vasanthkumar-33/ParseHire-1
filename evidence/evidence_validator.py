import re
from typing import List, Dict, Any, Optional
from schemas.resume_schema import StructuredProfile, ExtractedField
from schemas.section_schema import SegmentedResume


class EvidenceValidationResult:
    """
    Result wrapper for profile evidence validation.
    """
    def __init__(
        self,
        profile: StructuredProfile,
        is_fully_grounded: bool,
        rejected_values: Dict[str, List[str]],
        modified_fields: List[str]
    ):
        self.profile = profile
        self.is_fully_grounded = is_fully_grounded
        self.rejected_values = rejected_values
        self.modified_fields = modified_fields

    def to_dict(self) -> Dict[str, Any]:
        return {
            "profile": self.profile.to_dict(),
            "is_fully_grounded": self.is_fully_grounded,
            "rejected_values": self.rejected_values,
            "modified_fields": self.modified_fields,
        }


def _normalize_str(s: str) -> str:
    """Helper to normalize whitespace and lowercase string for robust substring matching."""
    if not s:
        return ""
    return re.sub(r"\s+", " ", s.lower()).strip()


def validate_field_evidence(
    field: ExtractedField,
    raw_text: str
) -> Tuple_FieldValidation:
    """
    Validates that an ExtractedField's evidence exists in raw_text and supports its value.
    Returns (validated_field, list_of_rejected_values).
    """
    if field.status != "FOUND" or not field.value:
        return field, []

    normalized_raw = _normalize_str(raw_text)

    # 1. Verify evidence snippet exists in raw_text
    evidence_str = field.evidence or ""
    normalized_evidence = _normalize_str(evidence_str)

    if normalized_evidence and normalized_evidence not in normalized_raw:
        # Evidence snippet cannot be found in original resume text -> Reject field completely
        return (
            ExtractedField(
                field_id=field.field_id,
                category=field.category,
                status="NOT_FOUND",
                value=None,
                evidence=None,
                source_section=None,
            ),
            [str(field.value)],
        )

    rejected: List[str] = []

    # 2. Verify value support against raw_text and evidence
    if isinstance(field.value, list):
        validated_list: List[str] = []
        for val in field.value:
            val_norm = _normalize_str(val)
            # Check if val appears in raw_text
            if val_norm and val_norm in normalized_raw:
                validated_list.append(val)
            else:
                rejected.append(val)

        if not validated_list:
            return (
                ExtractedField(
                    field_id=field.field_id,
                    category=field.category,
                    status="NOT_FOUND",
                    value=None,
                    evidence=None,
                    source_section=None,
                ),
                rejected,
            )
        elif len(validated_list) == 1:
            val_out = validated_list[0]
        else:
            val_out = validated_list

        return (
            ExtractedField(
                field_id=field.field_id,
                category=field.category,
                status=field.status,
                value=val_out,
                evidence=field.evidence,
                source_section=field.source_section,
            ),
            rejected,
        )

    else: # Single string value
        val_norm = _normalize_str(str(field.value))
        if val_norm and val_norm in normalized_raw:
            return field, []
        else:
            rejected.append(str(field.value))
            return (
                ExtractedField(
                    field_id=field.field_id,
                    category=field.category,
                    status="NOT_FOUND",
                    value=None,
                    evidence=None,
                    source_section=None,
                ),
                rejected,
            )


Tuple_FieldValidation = Any  # type alias for clean type annotations


def validate_profile_evidence(
    profile: StructuredProfile,
    raw_text: str
) -> EvidenceValidationResult:
    """
    Validates all 10 candidate fields in StructuredProfile against raw resume text.
    Strips unsupported values and demotes ungrounded claims to NOT_FOUND.
    
    :param profile: StructuredProfile extracted in Phase 3.
    :param raw_text: Original raw resume text.
    :return: EvidenceValidationResult containing verified profile and rejected value audit.
    """
    field_ids = [
        "name", "email", "phone", "linkedin", "location",
        "education", "graduation_year", "job_title", "company", "skills"
    ]

    validated_fields: Dict[str, ExtractedField] = {}
    rejected_values: Dict[str, List[str]] = {}
    modified_fields: List[str] = []

    for fid in field_ids:
        orig_field: ExtractedField = getattr(profile, fid)
        v_field, rejs = validate_field_evidence(orig_field, raw_text)
        validated_fields[fid] = v_field
        if rejs:
            rejected_values[fid] = rejs
            modified_fields.append(fid)

    validated_profile = StructuredProfile(**validated_fields)
    is_fully_grounded = len(modified_fields) == 0

    return EvidenceValidationResult(
        profile=validated_profile,
        is_fully_grounded=is_fully_grounded,
        rejected_values=rejected_values,
        modified_fields=modified_fields,
    )
