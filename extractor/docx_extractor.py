import io
from pathlib import Path
from typing import Union, BinaryIO
import docx
from docx.text.paragraph import Paragraph
from docx.table import Table

from utils.exceptions import EmptyDocumentError, CorruptedDocumentError


def extract_docx_text(source: Union[str, Path, bytes, BinaryIO]) -> dict:
    """
    Extract readable text from a DOCX file preserving paragraph and table structure in visual order.
    
    :param source: File path, bytes, or file-like object containing DOCX.
    :return: dict with keys: raw_text, page_count, word_count, character_count
    :raises EmptyDocumentError: If DOCX contains no extractable text.
    :raises CorruptedDocumentError: If DOCX file is invalid or corrupted.
    """
    docx_source = None

    if isinstance(source, (str, Path)):
        file_path = Path(source)
        if not file_path.exists():
            raise CorruptedDocumentError(f"DOCX file not found: {file_path}")
        if file_path.stat().st_size == 0:
            raise EmptyDocumentError("DOCX file is 0 bytes (empty file).")
        docx_source = str(file_path)
    elif isinstance(source, bytes):
        if len(source) == 0:
            raise EmptyDocumentError("DOCX bytes are empty.")
        docx_source = io.BytesIO(source)
    elif hasattr(source, "read"):
        content = source.read()
        if hasattr(source, "seek"):
            source.seek(0)
        if not content:
            raise EmptyDocumentError("DOCX stream is empty.")
        docx_source = io.BytesIO(content) if isinstance(content, bytes) else io.BytesIO(content.encode())
    else:
        raise CorruptedDocumentError("Invalid DOCX input source.")

    try:
        doc = docx.Document(docx_source)
        extracted_blocks = []

        # Iterate body children to retain document flow order (paragraphs and tables)
        for child in doc.element.body:
            tag_name = child.tag.rsplit("}", 1)[-1] if "}" in child.tag else child.tag
            if tag_name == "p":
                para = Paragraph(child, doc)
                text = para.text.strip()
                if text:
                    extracted_blocks.append(text)
            elif tag_name == "tbl":
                table = Table(child, doc)
                table_lines = []
                for row in table.rows:
                    row_cells = [cell.text.strip() for cell in row.cells if cell.text.strip()]
                    if row_cells:
                        table_lines.append(" | ".join(row_cells))
                if table_lines:
                    extracted_blocks.append("\n".join(table_lines))

        full_text = "\n\n".join(extracted_blocks).strip()

        if not full_text:
            raise EmptyDocumentError("DOCX contains no extractable text.")

        words = full_text.split()

        return {
            "raw_text": full_text,
            "page_count": len(doc.sections),
            "word_count": len(words),
            "character_count": len(full_text),
            "is_empty": False
        }

    except EmptyDocumentError:
        raise
    except Exception as e:
        raise CorruptedDocumentError(f"Failed to extract text from DOCX document: {str(e)}") from e
