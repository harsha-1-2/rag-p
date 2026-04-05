import { useRef, useState } from 'react'
import { useUpload } from '../hooks/useRAG'

const styles = {
  wrap: { display: 'flex', flexDirection: 'column', gap: 16 },
  zone: (drag) => ({
    border: `2px dashed ${drag ? 'var(--accent)' : 'var(--border)'}`,
    borderRadius: 'var(--radius)',
    padding: '40px 24px',
    textAlign: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s',
    background: drag ? 'rgba(124,109,250,0.07)' : 'var(--surface)',
    userSelect: 'none',
  }),
  icon: { fontSize: 32, marginBottom: 10 },
  label: { color: 'var(--text)', fontSize: 15, fontWeight: 500 },
  sub: { color: 'var(--muted)', fontSize: 13, marginTop: 4 },
  bar: { height: 6, background: 'var(--surface2)', borderRadius: 99, overflow: 'hidden' },
  fill: (p) => ({ height: '100%', width: `${p}%`, background: 'var(--accent)', transition: 'width 0.3s', borderRadius: 99 }),
  success: { background: 'rgba(78,204,163,0.1)', border: '1px solid var(--accent2)', borderRadius: 'var(--radius)', padding: '12px 16px', fontSize: 13, color: 'var(--accent2)', fontFamily: 'var(--font-mono)' },
  error: { background: 'rgba(255,94,94,0.1)', border: '1px solid var(--danger)', borderRadius: 'var(--radius)', padding: '12px 16px', fontSize: 13, color: 'var(--danger)' },
}

export default function Uploader({ onUploaded }) {
  const { upload, uploading, progress, result, error } = useUpload()
  const [drag, setDrag] = useState(false)
  const inputRef = useRef()

  const handle = async (file) => {
    if (!file) return
    const res = await upload(file)
    if (res) onUploaded?.(res)
  }

  const onDrop = (e) => {
    e.preventDefault()
    setDrag(false)
    handle(e.dataTransfer.files[0])
  }

  return (
    <div style={styles.wrap}>
      <div
        style={styles.zone(drag)}
        onDragOver={e => { e.preventDefault(); setDrag(true) }}
        onDragLeave={() => setDrag(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
      >
        <div style={styles.icon}>📄</div>
        <div style={styles.label}>{uploading ? 'Uploading...' : 'Drop PDF here or click to browse'}</div>
        <div style={styles.sub}>Only .pdf files supported</div>
        <input ref={inputRef} type="file" accept=".pdf" hidden onChange={e => handle(e.target.files[0])} />
      </div>

      {uploading && (
        <div style={styles.bar}>
          <div style={styles.fill(progress)} />
        </div>
      )}

      {result && (
        <div style={styles.success}>
          ✓ {result.filename} indexed — {result.chunks} chunks created
        </div>
      )}

      {error && <div style={styles.error}>✗ {error}</div>}
    </div>
  )
}
