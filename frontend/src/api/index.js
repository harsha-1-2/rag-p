import axios from 'axios'

const BASE = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({ baseURL: BASE })

export const uploadPDF = (file, onProgress) => {
  const form = new FormData()
  form.append('file', file)
  return api.post('/upload', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: e => onProgress && onProgress(Math.round((e.loaded * 100) / e.total))
  })
}

export const queryRAG = (q) => api.get('/query', { params: { q } })

export const listDocuments = () => api.get('/documents')

export const clearCache = () => api.delete('/cache')

export const healthCheck = () => api.get('/health', { baseURL: BASE.replace('/api', '') })
