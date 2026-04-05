from app.services.vector_store import VectorStore
from app.services.document_store import DocumentStore
from app.services.bm25_store import BM25Store
from app.services.cache import QueryCache
from app.config import VECTOR_DIM
from app.utils.logger import log

class Container:
    """Single shared instance of all services (dependency injection)."""

    def __init__(self):
        log("Initializing service container...")
        self.doc_store = DocumentStore()
        self.vector_store = VectorStore(dim=VECTOR_DIM)
        self.bm25_store = BM25Store()
        self.cache = QueryCache()
        log("Container ready.")

# Singleton — imported everywhere
container = Container()
