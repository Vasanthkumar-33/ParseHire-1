import io
from pathlib import Path
from typing import Union, BinaryIO
import pdfplumber

from utils.exceptions import EmptyDocumentError, CorruptedDocumentError


def extract_pdf_text(source: Union[str, Path, bytes, BinaryIO]) -> dict:
    """
    Extract readable text from a PDF file preserving section/paragraph structure.
    
    :param source: File path, bytes, or file-like object containing PDF.
    :return: dict with keys: raw_text, page_count, word_count, character_count
    :raises EmptyDocumentError: If PDF is empty or image-only without text.
    :raises CorruptedDocumentError: If PDF is invalid or unparseable.
    """
    pdf_stream = None
    close_stream = False

    if isinstance(source, (str, Path)):
        file_path = Path(source)
        if not file_path.exists():
            raise CorruptedDocumentError(f"PDF file not found: {file_path}")
        if file_path.stat().st_size == 0:
            raise EmptyDocumentError("PDF file is 0 bytes (empty file).")
        pdf_source = file_path
    elif isinstance(source, bytes):
        if len(source) == 0:
            raise EmptyDocumentError("PDF bytes are empty.")
        pdf_stream = io.BytesIO(source)
        pdf_source = pdf_stream
        close_stream = True
    elif hasattr(source, "read"):
        content = source.read()
        if hasattr(source, "seek"):
            source.seek(0)
        if not content:
            raise EmptyDocumentError("PDF stream is empty.")
        pdf_stream = io.BytesIO(content) if isinstance(content, bytes) else io.BytesIO(content.encode())
        pdf_source = pdf_stream
        close_stream = True
    else:
        raise CorruptedDocumentError("Invalid PDF input source.")

    try:
        page_texts = []
        with pdfplumber.open(pdf_source) as pdf:
            page_count = len(pdf.pages)
            if page_count == 0:
                raise EmptyDocumentError("PDF document has no pages.")

            for i, page in enumerate(pdf.pages):
                text = page.extract_text(layout=False)
                if text and text.strip():
                    page_texts.append(text.strip())

        if not page_texts:
            raise EmptyDocumentError(
                "PDF contains no extractable text. Scanned or image-only PDFs without OCR are not supported."
            )

        full_text = "\n\n".join(page_texts)
        words = full_text.split()

        return {
            "raw_text": full_text,
            "page_count": page_count,
            "word_count": len(words),
            "character_count": len(full_text),
            "is_empty": False
        }

    except EmptyDocumentError:
        raise
    except Exception as e:
        raise CorruptedDocumentError(f"Failed to extract text from PDF document: {str(e)}") from e
    finally:
        if close_stream and pdf_stream:
            pdf_stream.close()
