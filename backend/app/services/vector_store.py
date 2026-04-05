import faiss
import numpy as np
import pickle
import os
from typing import List, Dict
from app.config import FAISS_INDEX_PATH, FAISS_META_PATH
from app.utils.logger import log

class VectorStore:
    """Persistent FAISS vector store with metadata."""

    def __init__(self, dim: int):
        self.dim = dim
        self.index_path = FAISS_INDEX_PATH
        self.meta_path = FAISS_META_PATH

        if os.path.exists(self.index_path) and os.path.exists(self.meta_path):
            self.index = faiss.read_index(self.index_path)
            with open(self.meta_path, "rb") as f:
                self.metadata: List[Dict] = pickle.load(f)
            log(f"Loaded existing FAISS index ({self.index.ntotal} vectors)")
        else:
            self.index = faiss.IndexFlatL2(dim)
            self.metadata: List[Dict] = []
            log("Created new FAISS index")

    def add(self, embeddings: np.ndarray, chunks: List[str], doc_id: str):
        self.index.add(np.array(embeddings, dtype="float32"))
        for i, chunk in enumerate(chunks):
            self.metadata.append({
                "text": chunk,
                "doc_id": doc_id,
                "chunk_id": i
            })
        self._save()
        log(f"Added {len(chunks)} vectors for doc {doc_id}")

    def search(self, query_embedding: np.ndarray, k: int = 5) -> List[Dict]:
        if self.index.ntotal == 0:
            return []
        query = np.array([query_embedding], dtype="float32")
        D, I = self.index.search(query, k)
        return [
            {**self.metadata[i], "score": float(D[0][j])}
            for j, i in enumerate(I[0])
            if i < len(self.metadata)
        ]

    def _save(self):
        faiss.write_index(self.index, self.index_path)
        with open(self.meta_path, "wb") as f:
            pickle.dump(self.metadata, f)
