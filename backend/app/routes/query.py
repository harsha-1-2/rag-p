from fastapi import APIRouter, HTTPException, Query
from app.services.container import container
from app.services.rag_pipeline import generate_answer
from app.utils.logger import log

router = APIRouter()

@router.get("/query")
def query(q: str = Query(..., min_length=1, description="Your question")):
    if container.vector_store.index.ntotal == 0:
        raise HTTPException(
            status_code=400,
            detail="No documents uploaded yet. Please upload a PDF first."
        )
    try:
        log(f"Query received: {q}")
        return generate_answer(q, container)
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.delete("/cache")
def clear_cache():
    container.cache.clear()
    return {"message": "Cache cleared."}
