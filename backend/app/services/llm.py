import requests
from app.config import OLLAMA_URL, OLLAMA_MODEL
from app.utils.logger import log, log_error

def query_ollama(prompt: str) -> str:
    """Send prompt to Ollama and return the model's response."""
    try:
        res = requests.post(
            f"{OLLAMA_URL}/api/generate",
            json={"model": OLLAMA_MODEL, "prompt": prompt, "stream": False},
            timeout=60
        )
        res.raise_for_status()
        answer = res.json().get("response", "").strip()
        log(f"LLM responded ({len(answer)} chars)")
        return answer
    except requests.exceptions.ConnectionError:
        log_error("Ollama not reachable. Is it running?")
        raise RuntimeError("Ollama service is not running. Start it with: ollama serve")
    except Exception as e:
        log_error(f"LLM error: {e}")
        raise
