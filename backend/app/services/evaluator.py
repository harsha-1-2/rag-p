from typing import List, Dict

def evaluate_retrieval(results: List[Dict]) -> Dict:
    """Basic retrieval quality metrics."""
    return {
        "chunks_retrieved": len(results),
        "has_results": len(results) > 0,
        "sources": list({r.get("doc_id") for r in results if r.get("doc_id")})
    }
