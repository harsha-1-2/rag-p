import uuid
from typing import Dict, Optional

class DocumentStore:
    """In-memory registry of uploaded documents."""

    def __init__(self):
        self.documents: Dict[str, dict] = {}

    def add_document(self, filename: str) -> str:
        doc_id = str(uuid.uuid4())
        self.documents[doc_id] = {"filename": filename, "id": doc_id}
        return doc_id

    def get_document(self, doc_id: str) -> Optional[dict]:
        return self.documents.get(doc_id)

    def list_documents(self):
        return list(self.documents.values())
