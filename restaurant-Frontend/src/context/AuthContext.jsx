import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import apiClient from '../api/axiosClient'

const AuthContext = createContext(null)

const USER_STORAGE_KEY = 'user'
const TOKEN_STORAGE_KEY = 'token'

function normalizeUser(data) {
  const user = data?.user ?? data?.data?.user ?? data?.data ?? data

  if (!user || typeof user !== 'object') {
    return null
  }

  return {
    ...user,
    role: user.role ?? user.roles?.[0] ?? null,
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(USER_STORAGE_KEY)
      return stored ? JSON.parse(stored) : null
    } catch {
      localStorage.removeItem(USER_STORAGE_KEY)
      return null
    }
  })

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY)

    if (!token) {
      setLoading(false)
      return
    }

    setLoading(false)
  }, [])

  const login = async (username, password) => {
    const response = await apiClient.post('/auth/login', {
      username,
      password,
    })

    const payload = response.data
    const token =
      payload?.token ??
      payload?.accessToken ??
      payload?.data?.token ??
      payload?.data?.accessToken

    const loggedInUser = normalizeUser(payload)

    if (!token) {
      throw new Error('Login response did not contain an authentication token.')
    }

    if (!loggedInUser) {
      throw new Error('Login response did not contain user information.')
    }

    localStorage.setItem(TOKEN_STORAGE_KEY, token)
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(loggedInUser))

    setUser(loggedInUser)

    return loggedInUser
  }

  const logout = () => {
    localStorage.removeItem(TOKEN_STORAGE_KEY)
    localStorage.removeItem(USER_STORAGE_KEY)
    setUser(null)
  }

  const hasAnyRole = (roles = []) => {
    if (!user) return false

    const userRoles = Array.isArray(user.roles)
      ? user.roles
      : user.role
        ? [user.role]
        : []

    return roles.some((role) => userRoles.includes(role))
  }

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user && localStorage.getItem(TOKEN_STORAGE_KEY)),
      login,
      logout,
      hasAnyRole,
    }),
    [user, loading]
  )

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider')
  }

  return context
}

export default AuthContext
