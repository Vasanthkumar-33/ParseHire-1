import pytest
import io
from pathlib import Path
import docx
from reportlab.pdfgen import canvas

from extractor import extract_resume_text, extract_pdf_text, extract_docx_text
from utils.exceptions import (
    UnsupportedFileTypeError,
    EmptyDocumentError,
    CorruptedDocumentError,
)


def create_sample_pdf(filepath: Path, content: str = "John Doe\nSoftware Engineer"):
    c = canvas.Canvas(str(filepath))
    y = 750
    for line in content.split("\n"):
        c.drawString(100, y, line)
        y -= 20
    c.save()


def create_sample_docx(filepath: Path, content: list[tuple[str, str]]):
    """
    content: list of (type, text) where type is 'h' for heading, 'p' for paragraph
    """
    doc = docx.Document()
    for block_type, text in content:
        if block_type == "h":
            doc.add_heading(text, level=1)
        elif block_type == "p":
            doc.add_paragraph(text)
    doc.save(filepath)


def test_pdf_extraction(tmp_path):
    pdf_path = tmp_path / "resume.pdf"
    create_sample_pdf(pdf_path, "Jane Smith\nSenior Python Developer\nContact: jane@example.com")
    
    result = extract_resume_text(pdf_path)
    assert result["file_type"] == "pdf"
    assert "Jane Smith" in result["raw_text"]
    assert "Senior Python Developer" in result["raw_text"]
    assert result["word_count"] > 0
    assert result["is_empty"] is False


def test_docx_extraction(tmp_path):
    docx_path = tmp_path / "resume.docx"
    create_sample_docx(docx_path, [
        ("h", "Alice Johnson"),
        ("p", "Data Scientist with 5 years experience"),
        ("h", "Experience"),
        ("p", "Lead AI Engineer at Tech Corp")
    ])

    result = extract_resume_text(docx_path)
    assert result["file_type"] == "docx"
    assert "Alice Johnson" in result["raw_text"]
    assert "Lead AI Engineer" in result["raw_text"]
    assert result["word_count"] > 0
    assert result["is_empty"] is False


def test_bytes_extraction(tmp_path):
    docx_path = tmp_path / "resume.docx"
    create_sample_docx(docx_path, [("p", "Bytes test sample text")])
    bytes_data = docx_path.read_bytes()

    result = extract_resume_text(bytes_data, filename="sample.docx")
    assert result["file_type"] == "docx"
    assert "Bytes test sample text" in result["raw_text"]


def test_empty_docx_raises_error(tmp_path):
    docx_path = tmp_path / "empty.docx"
    doc = docx.Document()
    doc.save(docx_path)

    with pytest.raises(EmptyDocumentError):
        extract_resume_text(docx_path)


def test_unsupported_format(tmp_path):
    txt_path = tmp_path / "test.txt"
    txt_path.write_text("Hello World")

    with pytest.raises(UnsupportedFileTypeError):
        extract_resume_text(txt_path)


def test_corrupted_file(tmp_path):
    corrupted_pdf = tmp_path / "fake.pdf"
    corrupted_pdf.write_bytes(b"This is not a real PDF file format data!")

    with pytest.raises(CorruptedDocumentError):
        extract_resume_text(corrupted_pdf)
