import io
import pytest
from fastapi.testclient import TestClient
import docx

from main import app

client = TestClient(app)


def create_mock_docx_bytes():
    doc = docx.Document()
    doc.add_paragraph("Jane Smith")
    doc.add_paragraph("jane.smith@example.com | +91 9876543210")
    doc.add_heading("SKILLS", level=1)
    doc.add_paragraph("Python, FastAPI, Docker")
    buffer = io.BytesIO()
    doc.save(buffer)
    return buffer.getvalue()


def test_root_endpoint():
    response = client.get("/")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "online"


def test_api_extract_endpoint():
    docx_bytes = create_mock_docx_bytes()
    files = {"file": ("test_resume.docx", docx_bytes, "application/vnd.openxmlformats-officedocument.wordprocessingml.document")}
    
    response = client.post("/api/resume/extract", files=files)
    assert response.status_code == 200
    data = response.json()
    assert data["file_type"] == "docx"
    assert "Jane Smith" in data["raw_text"]


def test_api_parse_endpoint():
    docx_bytes = create_mock_docx_bytes()
    files = {"file": ("test_resume.docx", docx_bytes, "application/vnd.openxmlformats-officedocument.wordprocessingml.document")}

    response = client.post("/api/resume/parse", files=files)
    assert response.status_code == 200
    data = response.json()
    assert "candidate_profile" in data
    assert data["candidate_profile"]["email"]["value"] == "jane.smith@example.com"


def test_api_analyze_endpoint():
    docx_bytes = create_mock_docx_bytes()
    files = {"file": ("test_resume.docx", docx_bytes, "application/vnd.openxmlformats-officedocument.wordprocessingml.document")}
    data = {"jd_text": "Looking for Python and FastAPI developer."}

    response = client.post("/api/resume/analyze", files=files, data=data)
    assert response.status_code == 200
    report = response.json()
    assert report["candidate"] == "Jane Smith"
    assert report["fit_score"] > 0
    assert "matched_requirements" in report
    assert "explanation" in report


def test_api_unsupported_file_type():
    files = {"file": ("test.txt", b"Hello world text file", "text/plain")}
    response = client.post("/api/resume/extract", files=files)
    assert response.status_code == 400
    assert "detail" in response.json() or "error" in response.json()
