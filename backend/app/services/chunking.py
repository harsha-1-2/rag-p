import re
from typing import List
from app.config import MAX_CHUNK_SIZE

def semantic_chunk(text: str, max_chunk_size: int = MAX_CHUNK_SIZE) -> List[str]:
    """Split text into semantically meaningful chunks by sentence boundaries."""
    # Normalize whitespace
    text = re.sub(r'\s+', ' ', text).strip()
    sentences = re.split(r'(?<=[.!?]) +', text)

    chunks, current = [], ""
    for sentence in sentences:
        if len(current) + len(sentence) < max_chunk_size:
            current += " " + sentence
        else:
            if current.strip():
                chunks.append(current.strip())
            current = sentence

    if current.strip():
        chunks.append(current.strip())

    return [c for c in chunks if len(c) > 20]  # drop noise
