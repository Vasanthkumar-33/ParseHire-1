# ParseHire — Evidence-Grounded Resume Screening Agent

ParseHire is a production-ready, evidence-grounded AI Resume Screening Agent and Candidate Database.

## Key Features

- **Multi-Format Resume Ingestion**: Supports `.pdf`, `.docx`, and `.txt` files.
- **Section Segmentation**: Deterministically extracts resume sections (`CONTACT`, `SUMMARY`, `EXPERIENCE`, `EDUCATION`, `SKILLS`, `PROJECTS`, `UNKNOWN`) preserving character layout offsets.
- **10 Core Structured Fields**: Parses Name, Email, Phone, LinkedIn, Location, Education, Graduation Year, Job Title, Company, and Skills into `FOUND`, `NOT_FOUND`, or `AMBIGUOUS` statuses.
- **Evidence Validation Engine**: Enforces strict verbatim substring matching against original resume text. Rejects ungrounded claims and hallucinated skills.
- **Deterministic JD Matching & Fit Scoring**: Compares verified candidate profiles against Job Descriptions and produces transparent 0-100 fit scores with candidate strengths and gaps.
- **Anti-Fraud & Integrity Audit**: Flags hidden white-text keyword stuffing, prompt injections, and suspicious timeline claims.

## Tech Stack

- **Backend**: Python 3.14, FastAPI, Uvicorn, Pydantic v2, pdfplumber, python-docx, PyTest
- **Frontend**: React 18, TypeScript, Tailwind CSS, Lucide Icons, Vite

## Getting Started

### 1. Backend Server
```bash
# Install dependencies
python3 -m pip install -r requirements.txt

# Run FastAPI server
python3 -m uvicorn main:app --host 127.0.0.1 --port 8000
```

### 2. Frontend React App
```bash
cd frontend
npm install
npm run dev
```

### 3. Run Backend Tests
```bash
python3 -m pytest tests/ -v
```
# Project
# ParseHire
