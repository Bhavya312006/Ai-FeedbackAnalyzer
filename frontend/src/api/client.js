// src/api/client.js
import axios from 'axios'

const BASE = 'http://localhost:8000'

export async function analyzeFeedback(file) {
  const form = new FormData()
  form.append('file', file)
  const res = await axios.post(`${BASE}/analyze`, form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return res.data
}
