from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from routes import resume_router
from utils.exceptions import (
    ResumeExtractorError,
    UnsupportedFileTypeError,
    EmptyDocumentError,
    CorruptedDocumentError,
)

app = FastAPI(
    title="Resume Screening Agent",
    description="Evidence-grounded AI Resume Screening Agent Backend API",
    version="1.0.0"
)

# Configure CORS Middleware for Frontend React App integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API Routers
app.include_router(resume_router)


@app.get("/")
def root():
    return {
        "status": "online",
        "message": "Resume Screening Agent Backend is running",
        "version": "1.0.0"
    }


# Exception Handlers
@app.exception_handler(UnsupportedFileTypeError)
async def unsupported_file_type_handler(request: Request, exc: UnsupportedFileTypeError):
    return JSONResponse(status_code=400, content={"error": "UnsupportedFileTypeError", "message": str(exc)})


@app.exception_handler(EmptyDocumentError)
async def empty_document_handler(request: Request, exc: EmptyDocumentError):
    return JSONResponse(status_code=422, content={"error": "EmptyDocumentError", "message": str(exc)})


@app.exception_handler(CorruptedDocumentError)
async def corrupted_document_handler(request: Request, exc: CorruptedDocumentError):
    return JSONResponse(status_code=400, content={"error": "CorruptedDocumentError", "message": str(exc)})


@app.exception_handler(ResumeExtractorError)
async def generic_extractor_handler(request: Request, exc: ResumeExtractorError):
    return JSONResponse(status_code=400, content={"error": "ResumeExtractorError", "message": str(exc)})