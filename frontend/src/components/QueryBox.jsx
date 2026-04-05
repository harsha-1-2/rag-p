import { useState } from 'react'

const styles = {
  wrap: { display: 'flex', flexDirection: 'column', gap: 12 },
  row: { display: 'flex', gap: 10 },
  input: {
    flex: 1, padding: '12px 16px', background: 'var(--surface)',
    border: '1px solid var(--border)', borderRadius: 'var(--radius)',
    color: 'var(--text)', fontSize: 15, fontFamily: 'var(--font-sans)',
    outline: 'none', transition: 'border 0.2s',
  },
  btn: (disabled) => ({
    padding: '12px 24px', borderRadius: 'var(--radius)',
    background: disabled ? 'var(--surface2)' : 'var(--accent)',
    color: disabled ? 'var(--muted)' : '#fff',
    border: 'none', cursor: disabled ? 'not-allowed' : 'pointer',
    fontFamily: 'var(--font-mono)', fontSize: 13, fontWeight: 700,
    transition: 'all 0.2s', whiteSpace: 'nowrap',
  }),
  answer: {
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: 20,
    lineHeight: 1.7, fontSize: 15, color: 'var(--text)',
    animation: 'fadeIn 0.3s ease',
  },
  tag: {
    display: 'inline-block', padding: '2px 8px',
    background: 'rgba(78,204,163,0.15)', color: 'var(--accent2)',
    borderRadius: 6, fontSize: 11, fontFamily: 'var(--font-mono)',
    marginBottom: 10,
  },
  error: {
    background: 'rgba(255,94,94,0.1)', border: '1px solid var(--danger)',
    borderRadius: 'var(--radius)', padding: '12px 16px',
    fontSize: 13, color: 'var(--danger)',
  },
  sources: { marginTop: 16, borderTop: '1px solid var(--border)', paddingTop: 14 },
  sourcesTitle: { fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: 1 },
  chunk: {
    background: 'var(--surface2)', borderRadius: 8, padding: '10px 14px',
    fontSize: 12, color: 'var(--muted)', marginBottom: 6,
    borderLeft: '3px solid var(--accent)', lineHeight: 1.6,
  },
}

export default function QueryBox({ loading, answer, sources, error, onQuery }) {
  const [q, setQ] = useState('')

  const submit = () => {
    if (!q.trim() || loading) return
    onQuery(q.trim())
  }

  const onKey = (e) => e.key === 'Enter' && submit()

  return (
    <div style={styles.wrap}>
      <style>{`@keyframes fadeIn { from { opacity:0; transform:translateY(6px) } to { opacity:1; transform:translateY(0) } }`}</style>

      <div style={styles.row}>
        <input
          style={styles.input}
          placeholder="Ask a question about your documents..."
          value={q}
          onChange={e => setQ(e.target.value)}
          onKeyDown={onKey}
          onFocus={e => e.target.style.borderColor = 'var(--accent)'}
          onBlur={e => e.target.style.borderColor = 'var(--border)'}
        />
        <button style={styles.btn(loading || !q.trim())} onClick={submit} disabled={loading || !q.trim()}>
          {loading ? '...' : 'ASK →'}
        </button>
      </div>

      {error && <div style={styles.error}>✗ {error}</div>}

      {answer && (
        <div style={styles.answer}>
          <div style={styles.tag}>● ANSWER</div>
          <p>{answer}</p>

          {sources?.length > 0 && (
            <div style={styles.sources}>
              <div style={styles.sourcesTitle}>Sources ({sources.length} chunks)</div>
              {sources.slice(0, 3).map((s, i) => (
                <div key={i} style={styles.chunk}>
                  {s.text?.slice(0, 200)}{s.text?.length > 200 ? '…' : ''}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
