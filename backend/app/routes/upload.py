import os
from fastapi import APIRouter, UploadFile, File, HTTPException
from app.services.container import container
from app.services.embedding import embed_texts
from app.services.chunking import semantic_chunk
from app.utils.pdf_loader import load_pdf
from app.utils.logger import log
from app.config import DATA_DIR

router = APIRouter()

@router.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported.")

    os.makedirs(DATA_DIR, exist_ok=True)
    path = os.path.join(DATA_DIR, file.filename)

    try:
        with open(path, "wb") as f:
            f.write(await file.read())
        log(f"Saved uploaded file: {path}")

        doc_id = container.doc_store.add_document(file.filename)
        text = load_pdf(path)

        if not text.strip():
            raise HTTPException(status_code=422, detail="PDF appears to be empty or unreadable.")

        chunks = semantic_chunk(text)
        embeddings = embed_texts(chunks)

        container.vector_store.add(embeddings, chunks, doc_id)
        container.bm25_store.add(chunks)

        log(f"Indexed {len(chunks)} chunks for doc_id={doc_id}")
        return {
            "doc_id": doc_id,
            "filename": file.filename,
            "chunks": len(chunks)
        }

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@router.get("/documents")
def list_documents():
    return container.doc_store.list_documents()
