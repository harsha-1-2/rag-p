# RAG System

A production-grade Retrieval-Augmented Generation (RAG) system built with FastAPI, FAISS, BM25, Sentence Transformers, Ollama, and React.

---

## Architecture

```
PDF Upload → Chunk → Embed (MiniLM) → FAISS + BM25
Query → Hybrid Retrieve → Prompt → Ollama (Mistral) → Answer
```

---

## Project Structure

```
rag-system/
├── backend/
│   ├── app/
│   │   ├── main.py             # FastAPI app entry
│   │   ├── config.py           # All config via env vars
│   │   ├── routes/
│   │   │   ├── upload.py       # POST /api/upload, GET /api/documents
│   │   │   └── query.py        # GET /api/query, DELETE /api/cache
│   │   ├── services/
│   │   │   ├── container.py    # Singleton service container (DI)
│   │   │   ├── document_store.py
│   │   │   ├── vector_store.py # Persistent FAISS
│   │   │   ├── bm25_store.py
│   │   │   ├── embedding.py    # Lazy-loaded SentenceTransformer
│   │   │   ├── chunking.py     # Sentence-boundary chunking
│   │   │   ├── retriever.py    # Hybrid dense+sparse retrieval
│   │   │   ├── llm.py          # Ollama client
│   │   │   ├── rag_pipeline.py # Full pipeline orchestration
│   │   │   ├── cache.py        # In-memory query cache
│   │   │   └── evaluator.py    # Retrieval metadata
│   │   └── utils/
│   │       ├── pdf_loader.py
│   │       └── logger.py
│   ├── data/                   # Uploaded PDFs (gitignored)
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/index.js        # All API calls
│   │   ├── hooks/useRAG.js     # Upload + Query hooks
│   │   ├── components/
│   │   │   ├── Uploader.jsx
│   │   │   ├── QueryBox.jsx
│   │   │   └── History.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vercel.json
│   └── .env.example
├── docker-compose.yml
├── render.yaml
└── .gitignore
```

---

## Run Locally (WSL / Linux / Mac)

### Prerequisites

Install these once:

```bash
# Python 3.10+
python3 --version

# Node 18+
node -v

# Ollama
curl -fsSL https://ollama.com/install.sh | sh
ollama pull mistral
```

---

### Step 1 — Backend

```bash
cd rag-system/backend

# Create and activate virtualenv
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Copy env config
cp .env.example .env

# Create data folder
mkdir -p data

# Run backend
uvicorn app.main:app --reload
```

Backend runs at: http://localhost:8000
Swagger docs at: http://localhost:8000/docs

---

### Step 2 — Ollama (separate terminal)

```bash
ollama serve
```

If first time:
```bash
ollama pull mistral
```

---

### Step 3 — Frontend (separate terminal)

```bash
cd rag-system/frontend

npm install
npm run dev
```

Frontend runs at: http://localhost:5173

---

### Daily Start (3 terminals)

**Terminal 1 — Backend:**
```bash
cd backend && source venv/bin/activate && uvicorn app.main:app --reload
```

**Terminal 2 — Ollama:**
```bash
ollama serve
```

**Terminal 3 — Frontend:**
```bash
cd frontend && npm run dev
```

---

## Run with Docker Compose

```bash
# Make sure Ollama is running on host first
ollama serve

# Then:
docker-compose up --build
```

---
