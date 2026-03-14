const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const headers = () => {
  const token = localStorage.getItem('nexus_token')
  return {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` })
  }
}

const req = async (method, path, body) => {
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: headers(),
    ...(body && { body: JSON.stringify(body) })
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.message || 'Something went wrong')
  return data
}

export const api = {
  // Auth
  register: (d) => req('POST', '/auth/register', d),
  login:    (d) => req('POST', '/auth/login', d),
  getMe:    ()  => req('GET',  '/auth/me'),
  updateProfile: (d) => req('PUT', '/auth/profile', d),

  // Notes
  getNotes:          (q = {}) => req('GET', '/notes?' + new URLSearchParams(q)),
  getNoteById:       (id)     => req('GET', `/notes/${id}`),
  createNote:        (d)      => req('POST', '/notes', d),
  likeNote:          (id)     => req('PUT', `/notes/${id}/like`),
  downloadNote:      (id)     => req('PUT', `/notes/${id}/download`),
  deleteNote:        (id)     => req('DELETE', `/notes/${id}`),

  // Doubts
  getDoubts:         (q = {}) => req('GET', '/doubts?' + new URLSearchParams(q)),
  getDoubtById:      (id)     => req('GET', `/doubts/${id}`),
  createDoubt:       (d)      => req('POST', '/doubts', d),
  addAnswer:         (id, d)  => req('POST', `/doubts/${id}/answers`, d),
  acceptAnswer:      (id, aid)=> req('PUT', `/doubts/${id}/answers/${aid}/accept`),
  upvoteAnswer:      (id, aid)=> req('PUT', `/doubts/${id}/answers/${aid}/upvote`),

  // Feed
  getFeed:           (q = {}) => req('GET', '/feed?' + new URLSearchParams(q)),
  createPost:        (d)      => req('POST', '/feed', d),
  likePost:          (id)     => req('PUT', `/feed/${id}/like`),
  addComment:        (id, d)  => req('POST', `/feed/${id}/comments`, d),
  deletePost:        (id)     => req('DELETE', `/feed/${id}`),
}
