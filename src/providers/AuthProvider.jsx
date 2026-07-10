import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { getToken, setToken, removeToken } from '../lib/auth'
import { authService } from '../services/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setTokenState] = useState(getToken())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadUser() {
      if (token) {
        try {
          const userData = await authService.getMe(token)
          setUser(userData)
        } catch {
          removeToken()
          setTokenState(null)
          setUser(null)
        }
      }
      setLoading(false)
    }
    loadUser()
  }, [token])

  const login = useCallback(async (email, password) => {
    const data = await authService.login(email, password)
    setToken(data.access_token)
    setTokenState(data.access_token)
    return data
  }, [])

  const signup = useCallback(async (email, password, passwordConfirmation, fullName) => {
    const data = await authService.signup(email, password, passwordConfirmation, fullName)
    setToken(data.access_token)
    setTokenState(data.access_token)
    return data
  }, [])

  const logout = useCallback(() => {
    removeToken()
    setTokenState(null)
    setUser(null)
  }, [])

  const value = {
    user,
    token,
    loading,
    login,
    signup,
    logout,
    isAuthenticated: !!token,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
