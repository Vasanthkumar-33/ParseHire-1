from pathlib import Path
from typing import Union, BinaryIO, Dict, Any

from utils.exceptions import UnsupportedFileTypeError, ResumeExtractorError
from extractor.pdf_extractor import extract_pdf_text
from extractor.docx_extractor import extract_docx_text


def extract_resume_text(
    source: Union[str, Path, bytes, BinaryIO],
    filename: str = ""
) -> Dict[str, Any]:
    """
    Main dispatcher for extracting text from resume files (PDF or DOCX).
    
    :param source: File path (str or Path), bytes, or file stream object.
    :param filename: Optional filename used to assist file type detection.
    :return: Dict containing extracted text and metadata.
    """
    file_type = ""
    target_filename = filename

    if isinstance(source, (str, Path)):
        path = Path(source)
        if not target_filename:
            target_filename = path.name
        ext = path.suffix.lower()
        if ext == ".pdf":
            file_type = "pdf"
        elif ext in (".docx", ".doc"):
            if ext == ".doc":
                raise UnsupportedFileTypeError(
                    "Legacy .doc files are not supported directly. Please convert to .docx or .pdf."
                )
            file_type = "docx"
    
    if not file_type and target_filename:
        ext = Path(target_filename).suffix.lower()
        if ext == ".pdf":
            file_type = "pdf"
        elif ext == ".docx":
            file_type = "docx"

    # Header check fallback if bytes provided
    if not file_type and isinstance(source, bytes):
        if source.startswith(b"%PDF"):
            file_type = "pdf"
        elif source.startswith(b"PK\x03\x04"):
            file_type = "docx"

    if not file_type:
        raise UnsupportedFileTypeError(
            f"Unsupported file format for '{target_filename or 'document'}'. Only PDF (.pdf) and Word (.docx) files are supported."
        )

    if file_type == "pdf":
        result = extract_pdf_text(source)
    else:
        result = extract_docx_text(source)

    result["file_type"] = file_type
    result["filename"] = target_filename or f"resume.{file_type}"
    return result
