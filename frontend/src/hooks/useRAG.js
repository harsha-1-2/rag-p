import { useState } from 'react'
import { uploadPDF, queryRAG, clearCache } from '../api'

export function useUpload() {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)

  const upload = async (file) => {
    setUploading(true)
    setError(null)
    setProgress(0)
    try {
      const res = await uploadPDF(file, setProgress)
      setResult(res.data)
      return res.data
    } catch (e) {
      setError(e.response?.data?.detail || 'Upload failed')
    } finally {
      setUploading(false)
    }
  }

  return { upload, uploading, progress, result, error }
}

export function useQuery() {
  const [loading, setLoading] = useState(false)
  const [answer, setAnswer] = useState(null)
  const [sources, setSources] = useState([])
  const [error, setError] = useState(null)
  const [history, setHistory] = useState([])

  const query = async (q) => {
    setLoading(true)
    setError(null)
    try {
      const res = await queryRAG(q)
      const data = res.data
      setAnswer(data.answer)
      setSources(data.sources || [])
      setHistory(prev => [{ q, answer: data.answer, cached: data.cached }, ...prev].slice(0, 20))
      return data
    } catch (e) {
      setError(e.response?.data?.detail || 'Query failed')
    } finally {
      setLoading(false)
    }
  }

  const resetCache = async () => {
    await clearCache()
  }

  return { query, loading, answer, sources, error, history, resetCache }
}
