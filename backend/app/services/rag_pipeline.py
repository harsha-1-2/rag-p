from typing import Dict, Any
from app.services.retriever import hybrid_retrieve
from app.services.llm import query_ollama
from app.services.evaluator import evaluate_retrieval
from app.utils.logger import log

def build_prompt(context: str, question: str) -> str:
    return f"""You are a precise document assistant. Answer ONLY using the provided context.
If the answer is not in the context, say: "This information is not available in the uploaded documents."

Context:
{context}

Question: {question}

Answer:"""

def generate_answer(query: str, container) -> Dict[str, Any]:
    """Full RAG pipeline: cache → retrieve → prompt → LLM → return."""

    # 1. Cache check
    cached = container.cache.get(query)
    if cached:
        return {**cached, "cached": True}

    # 2. Hybrid retrieval
    results = hybrid_retrieve(query, container.vector_store, container.bm25_store)
    log(f"Retrieved {len(results)} chunks for query: {query[:60]}")

    # 3. Build context
    context = "\n\n---\n\n".join([r["text"] for r in results])

    # 4. LLM call
    prompt = build_prompt(context, query)
    answer = query_ollama(prompt)

    # 5. Evaluation metadata
    eval_meta = evaluate_retrieval(results)

    result = {
        "answer": answer,
        "sources": results,
        "evaluation": eval_meta,
        "cached": False
    }

    # 6. Cache result
    container.cache.set(query, result)

    return result
