import { useState } from 'react'
import Uploader from './components/Uploader'
import QueryBox from './components/QueryBox'
import History from './components/History'
import { useQuery } from './hooks/useRAG'

const S = {
  app: {
    minHeight: '100vh',
    display: 'grid',
    gridTemplateColumns: '300px 1fr',
    gridTemplateRows: 'auto 1fr',
  },
  header: {
    gridColumn: '1 / -1',
    borderBottom: '1px solid var(--border)',
    padding: '18px 32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'var(--surface)',
  },
  logo: {
    fontFamily: 'var(--font-mono)',
    fontSize: 18,
    fontWeight: 700,
    color: 'var(--accent)',
    letterSpacing: -1,
  },
  tagline: { fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' },
  sidebar: {
    borderRight: '1px solid var(--border)',
    padding: 24,
    display: 'flex',
    flexDirection: 'column',
    gap: 28,
    overflowY: 'auto',
    background: 'var(--surface)',
  },
  sideLabel: {
    fontSize: 11,
    color: 'var(--muted)',
    fontFamily: 'var(--font-mono)',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 10,
  },
  main: {
    padding: 32,
    display: 'flex',
    flexDirection: 'column',
    gap: 28,
    overflowY: 'auto',
  },
  status: (on) => ({
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    fontSize: 12,
    color: on ? 'var(--accent2)' : 'var(--muted)',
    fontFamily: 'var(--font-mono)',
  }),
  dot: (on) => ({
    width: 8, height: 8, borderRadius: '50%',
    background: on ? 'var(--accent2)' : 'var(--muted)',
    boxShadow: on ? '0 0 6px var(--accent2)' : 'none',
  }),
  clearBtn: {
    background: 'none', border: '1px solid var(--border)', borderRadius: 8,
    padding: '6px 14px', color: 'var(--muted)', cursor: 'pointer',
    fontSize: 11, fontFamily: 'var(--font-mono)', transition: 'all 0.2s',
  },
  docs: { display: 'flex', flexDirection: 'column', gap: 6 },
  docBadge: {
    background: 'var(--surface2)', border: '1px solid var(--border)',
    borderRadius: 8, padding: '8px 12px', fontSize: 12,
    color: 'var(--text)', fontFamily: 'var(--font-mono)',
    display: 'flex', alignItems: 'center', gap: 8,
  },
}

export default function App() {
  const { query, loading, answer, sources, error, history, resetCache } = useQuery()
  const [docs, setDocs] = useState([])

  const onUploaded = (res) => {
    setDocs(prev => [...prev, res])
  }

  const onSelect = (q) => query(q)

  return (
    <div style={S.app}>
      {/* Header */}
      <header style={S.header}>
        <div>
          <div style={S.logo}>RAG//SYSTEM</div>
          <div style={S.tagline}>local document intelligence · ollama + faiss</div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={S.status(true)}>
            <span style={S.dot(true)} />
            backend live
          </div>
          <button
            style={S.clearBtn}
            onClick={resetCache}
            onMouseEnter={e => { e.target.style.color = 'var(--text)'; e.target.style.borderColor = 'var(--accent)' }}
            onMouseLeave={e => { e.target.style.color = 'var(--muted)'; e.target.style.borderColor = 'var(--border)' }}
          >
            clear cache
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <aside style={S.sidebar}>
        <div>
          <div style={S.sideLabel}>Upload Document</div>
          <Uploader onUploaded={onUploaded} />
        </div>

        {docs.length > 0 && (
          <div>
            <div style={S.sideLabel}>Indexed Documents</div>
            <div style={S.docs}>
              {docs.map((d, i) => (
                <div key={i} style={S.docBadge}>
                  <span>📄</span>
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {d.filename}
                  </span>
                  <span style={{ marginLeft: 'auto', color: 'var(--muted)', fontSize: 10 }}>
                    {d.chunks}c
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Main */}
      <main style={S.main}>
        <div>
          <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 12 }}>
            Query
          </div>
          <QueryBox
            loading={loading}
            answer={answer}
            sources={sources}
            error={error}
            onQuery={query}
          />
        </div>

        <History history={history} onSelect={onSelect} />
      </main>
    </div>
  )
}
