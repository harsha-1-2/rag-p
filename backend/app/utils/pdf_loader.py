import fitz
from app.utils.logger import log, log_error

def load_pdf(path: str) -> str:
    """Extract full text from a PDF file."""
    try:
        doc = fitz.open(path)
        text = "".join([page.get_text() for page in doc])
        log(f"Loaded PDF: {path} ({len(doc)} pages, {len(text)} chars)")
        return text
    except Exception as e:
        log_error(f"Failed to load PDF {path}: {e}")
        raise
