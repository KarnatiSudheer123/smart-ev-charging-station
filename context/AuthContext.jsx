import { createContext, useContext, useEffect, useState } from 'react'
import { clearSession, getCurrentUser, setSession } from '../utils/storage'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getCurrentUser())

  useEffect(() => {
    const handleSessionExpired = () => setUser(null)
    window.addEventListener('ev-session-expired', handleSessionExpired)
    return () => window.removeEventListener('ev-session-expired', handleSessionExpired)
  }, [])

  const loginDemo = (email, fullName = 'Karnati Sudheer', role = 'ROLE_USER') => {
    const sessionUser = { email, fullName, roles: [role] }
    setSession(`demo-${crypto.randomUUID?.() || Date.now()}`, sessionUser)
    setUser(sessionUser)
  }

  const loginBackend = (authResponse) => {
    const sessionUser = {
      id: authResponse.userId,
      email: authResponse.email,
      fullName: authResponse.fullName,
      roles: authResponse.roles?.map((role) => `ROLE_${role}`) || ['ROLE_USER'],
    }
    setSession(authResponse.accessToken, sessionUser)
    setUser(sessionUser)
  }

  const logout = () => {
    clearSession()
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loginDemo, loginBackend, logout, isAuthenticated: Boolean(user) }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
