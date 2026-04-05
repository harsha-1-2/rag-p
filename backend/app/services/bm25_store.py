from rank_bm25 import BM25Okapi
from typing import List
from app.utils.logger import log

class BM25Store:
    """Keyword-based BM25 retrieval store."""

    def __init__(self):
        self.texts: List[str] = []
        self.tokenized: List[List[str]] = []
        self.bm25: BM25Okapi = None

    def add(self, chunks: List[str]):
        for chunk in chunks:
            tokens = chunk.lower().split()
            self.tokenized.append(tokens)
            self.texts.append(chunk)
        self.bm25 = BM25Okapi(self.tokenized)
        log(f"BM25 index updated: {len(self.texts)} total chunks")

    def search(self, query: str, k: int = 5) -> List[str]:
        if not self.bm25:
            return []
        tokens = query.lower().split()
        scores = self.bm25.get_scores(tokens)
        ranked = sorted(enumerate(scores), key=lambda x: x[1], reverse=True)
        return [self.texts[i] for i, score in ranked[:k] if score > 0]
