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

## Deploy to GitHub + Render + Vercel

### Step 1 — Push to GitHub

```bash
cd rag-system
git init
git add .
git commit -m "initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/rag-system.git
git push -u origin main
```

---

### Step 2 — Deploy Backend to Render

1. Go to https://render.com → New → Web Service
2. Connect your GitHub repo
3. Set:
   - **Root Directory:** `backend`
   - **Build Command:** `pip install -r requirements.txt`
   - **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Add Environment Variables:
   ```
   OLLAMA_URL = https://your-ollama-host.com
   OLLAMA_MODEL = mistral
   EMBEDDING_MODEL = all-MiniLM-L6-v2
   DATA_DIR = data
   FAISS_INDEX_PATH = faiss.index
   FAISS_META_PATH = meta.pkl
   ```
5. Click **Deploy**
6. Copy the Render URL (e.g. `https://rag-backend.onrender.com`)

> **Note:** For production Ollama, run it on a separate VPS (e.g. DigitalOcean) and set OLLAMA_URL to that server's address.

---

### Step 3 — Deploy Frontend to Vercel

```bash
cd frontend

# Set your Render backend URL
cp .env.example .env.local
# Edit .env.local:
# VITE_API_URL=https://rag-backend.onrender.com/api
```

Then:

1. Go to https://vercel.com → New Project
2. Import your GitHub repo
3. Set **Root Directory** to `frontend`
4. Add Environment Variable:
   ```
   VITE_API_URL = https://rag-backend.onrender.com/api
   ```
5. Click **Deploy**

---

## API Reference

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/upload` | Upload a PDF |
| GET | `/api/documents` | List indexed documents |
| GET | `/api/query?q=...` | Ask a question |
| DELETE | `/api/cache` | Clear query cache |
| GET | `/health` | Health check |

---

## Common Errors & Fixes

| Error | Fix |
|-------|-----|
| `ModuleNotFoundError: app` | Run uvicorn from `backend/` folder |
| `Ollama not reachable` | Run `ollama serve` in a separate terminal |
| `FAISS error on install` | `pip install faiss-cpu --no-cache-dir` |
| `PDF empty or unreadable` | Check PDF is not scanned image-only |
| `CORS error` | Already handled in `main.py` |
| Red import errors in VS Code | Select interpreter: `venv/bin/python` |
