from typing import List, Dict
from app.services.embedding import embed_query
from app.services.vector_store import VectorStore
from app.services.bm25_store import BM25Store
from app.config import RETRIEVAL_K

def hybrid_retrieve(
    query: str,
    vector_store: VectorStore,
    bm25_store: BM25Store,
    k: int = RETRIEVAL_K
) -> List[Dict]:
    """
    Hybrid retrieval: combine dense (FAISS) + sparse (BM25) results.
    Deduplicates by text content.
    """
    q_emb = embed_query(query)

    vector_results = vector_store.search(q_emb, k)
    bm25_results = bm25_store.search(query, k)

    seen, combined = set(), []

    for r in vector_results:
        if r["text"] not in seen:
            combined.append(r)
            seen.add(r["text"])

    for text in bm25_results:
        if text not in seen:
            combined.append({"text": text, "doc_id": None, "chunk_id": None, "score": None})
            seen.add(text)

    return combined[:k]
