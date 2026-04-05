from sentence_transformers import SentenceTransformer
from typing import List
import numpy as np
from app.config import MODEL_NAME
from app.utils.logger import log

_model: SentenceTransformer = None

def get_model() -> SentenceTransformer:
    global _model
    if _model is None:
        log(f"Loading embedding model: {MODEL_NAME}")
        _model = SentenceTransformer(MODEL_NAME)
    return _model

def embed_texts(texts: List[str]) -> np.ndarray:
    model = get_model()
    return model.encode(texts, show_progress_bar=False)

def embed_query(query: str) -> np.ndarray:
    return embed_texts([query])[0]
