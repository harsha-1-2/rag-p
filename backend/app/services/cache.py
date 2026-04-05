from typing import Optional, Dict, Any
from app.utils.logger import log

class QueryCache:
    """Simple in-memory LRU-style cache for query results."""

    def __init__(self, max_size: int = 100):
        self.cache: Dict[str, Any] = {}
        self.max_size = max_size

    def get(self, query: str) -> Optional[Any]:
        result = self.cache.get(query)
        if result:
            log(f"Cache hit for query: {query[:60]}")
        return result

    def set(self, query: str, result: Any):
        if len(self.cache) >= self.max_size:
            # Evict oldest entry
            oldest = next(iter(self.cache))
            del self.cache[oldest]
        self.cache[query] = result

    def clear(self):
        self.cache.clear()
