import { createContext, useContext, useState, useEffect } from 'react'
import { api } from '../api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser]       = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('nexus_token')
    if (token) {
      api.getMe()
        .then(setUser)
        .catch(() => localStorage.removeItem('nexus_token'))
        .finally(() => setLoading(false))
    } else {
      setLoading(false)
    }
  }, [])

  const login = async (email, password) => {
    const data = await api.login({ email, password })
    localStorage.setItem('nexus_token', data.token)
    setUser(data)
    return data
  }

  const register = async (form) => {
    const data = await api.register(form)
    localStorage.setItem('nexus_token', data.token)
    setUser(data)
    return data
  }

  const logout = () => {
    localStorage.removeItem('nexus_token')
    setUser(null)
  }

  const updateUser = (updated) => setUser(u => ({ ...u, ...updated }))

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
