const styles = {
  wrap: { display: 'flex', flexDirection: 'column', gap: 10 },
  title: { fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 },
  item: {
    background: 'var(--surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '12px 16px',
    cursor: 'pointer', transition: 'border 0.2s',
  },
  q: { fontSize: 13, color: 'var(--accent)', fontFamily: 'var(--font-mono)', marginBottom: 6 },
  a: { fontSize: 13, color: 'var(--text)', lineHeight: 1.5 },
  badge: {
    display: 'inline-block', padding: '1px 7px',
    background: 'rgba(124,109,250,0.15)', color: 'var(--accent)',
    borderRadius: 5, fontSize: 10, fontFamily: 'var(--font-mono)',
    marginLeft: 8,
  },
}

export default function History({ history, onSelect }) {
  if (!history?.length) return null

  return (
    <div style={styles.wrap}>
      <div style={styles.title}>History</div>
      {history.map((h, i) => (
        <div key={i} style={styles.item}
          onClick={() => onSelect?.(h.q)}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--accent)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
        >
          <div style={styles.q}>
            Q: {h.q}
            {h.cached && <span style={styles.badge}>cached</span>}
          </div>
          <div style={styles.a}>{h.answer?.slice(0, 120)}…</div>
        </div>
      ))}
    </div>
  )
}
