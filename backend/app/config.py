from dotenv import load_dotenv
load_dotenv()

import os

MODEL_NAME = os.getenv("EMBEDDING_MODEL", "all-MiniLM-L6-v2")
VECTOR_DIM = 384
OLLAMA_URL = os.getenv("OLLAMA_URL", "http://localhost:11434")
OLLAMA_MODEL = os.getenv("OLLAMA_MODEL", "mistral")
DATA_DIR = os.getenv("DATA_DIR", "data")
FAISS_INDEX_PATH = os.getenv("FAISS_INDEX_PATH", "faiss.index")
FAISS_META_PATH = os.getenv("FAISS_META_PATH", "meta.pkl")
MAX_CHUNK_SIZE = int(os.getenv("MAX_CHUNK_SIZE", "500"))
RETRIEVAL_K = int(os.getenv("RETRIEVAL_K", "5"))
