import io
from fastapi import APIRouter, UploadFile, File, Form, HTTPException, status
from typing import Optional

from extractor import extract_resume_text
from segmenter import segment_resume
from parser import parse_candidate_profile
from evidence import validate_profile_evidence
from scorer import parse_job_description, generate_fit_report
from utils.exceptions import ResumeExtractorError, EmptyDocumentError, CorruptedDocumentError, UnsupportedFileTypeError

router = APIRouter(prefix="/api/resume", tags=["Resume Analysis"])


@router.post("/extract")
async def extract_resume_endpoint(file: UploadFile = File(...)):
    """
    Extract raw text and document metadata from an uploaded resume (PDF or DOCX).
    """
    if not file.filename:
        raise HTTPException(status_code=400, detail="Filename is missing.")

    content = await file.read()
    if not content:
        raise HTTPException(status_code=400, detail="Uploaded file is empty (0 bytes).")

    try:
        extraction_result = extract_resume_text(content, filename=file.filename)
        return extraction_result
    except UnsupportedFileTypeError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except EmptyDocumentError as e:
        raise HTTPException(status_code=422, detail=str(e))
    except CorruptedDocumentError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Extraction error: {str(e)}")


@router.post("/parse")
async def parse_resume_endpoint(file: UploadFile = File(...)):
    """
    Extract text, segment sections, extract 10 structured candidate fields, and validate evidence.
    """
    if not file.filename:
        raise HTTPException(status_code=400, detail="Filename is missing.")

    content = await file.read()
    if not content:
        raise HTTPException(status_code=400, detail="Uploaded file is empty (0 bytes).")

    try:
        extraction = extract_resume_text(content, filename=file.filename)
        raw_text = extraction["raw_text"]
        
        segmented = segment_resume(raw_text)
        unverified_profile = parse_candidate_profile(segmented)
        val_result = validate_profile_evidence(unverified_profile, raw_text)

        return {
            "metadata": extraction,
            "segmented_resume": segmented.model_dump(),
            "candidate_profile": val_result.profile.to_dict(),
            "evidence_validation": {
                "is_fully_grounded": val_result.is_fully_grounded,
                "rejected_values": val_result.rejected_values,
                "modified_fields": val_result.modified_fields,
            }
        }
    except ResumeExtractorError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Parsing error: {str(e)}")


@router.post("/analyze")
async def analyze_resume_endpoint(
    file: UploadFile = File(...),
    jd_text: str = Form(...)
):
    """
    End-to-end Resume Screening Analysis:
    Ingests resume + JD -> Extracts -> Segments -> Parses -> Validates evidence -> Matches -> Scores -> Returns FitReport.
    """
    if not file.filename:
        raise HTTPException(status_code=400, detail="Filename is missing.")
    if not jd_text or not jd_text.strip():
        raise HTTPException(status_code=400, detail="Job Description text (jd_text) is required.")

    content = await file.read()
    if not content:
        raise HTTPException(status_code=400, detail="Uploaded file is empty (0 bytes).")

    try:
        extraction = extract_resume_text(content, filename=file.filename)
        raw_text = extraction["raw_text"]

        segmented = segment_resume(raw_text)
        unverified_profile = parse_candidate_profile(segmented)
        val_result = validate_profile_evidence(unverified_profile, raw_text)
        verified_profile = val_result.profile

        parsed_jd = parse_job_description(jd_text)
        fit_report = generate_fit_report(verified_profile, parsed_jd)

        return fit_report.model_dump()
    except ResumeExtractorError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Analysis pipeline error: {str(e)}")
