"""
Custom exceptions for Resume Screening Agent.
"""

class ResumeExtractorError(Exception):
    """Base exception for resume extraction errors."""
    pass


class UnsupportedFileTypeError(ResumeExtractorError):
    """Raised when file format is not supported."""
    pass


class EmptyDocumentError(ResumeExtractorError):
    """Raised when document contains no extractable text."""
    pass


class CorruptedDocumentError(ResumeExtractorError):
    """Raised when document file is invalid or corrupted."""
    pass
