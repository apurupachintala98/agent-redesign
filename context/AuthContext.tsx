'use client';

import React from 'react'
import { createContext, useContext, useState } from 'react'

interface AuthContextType {
  isAuthenticated: boolean
  token: string | null
  appCodes: any[]
  login: (token: string, appCodes: any[]) => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [token, setToken] = useState<string | null>(null)
  const [appCodes, setAppCodes] = useState<any[]>([])

  const login = (authToken: string, codes: any[]) => {
    setIsAuthenticated(true)
    setToken(authToken)
    setAppCodes(codes)
    localStorage.setItem('authToken', authToken)
    localStorage.setItem('appCodes', JSON.stringify(codes))
  }

  const logout = () => {
    setIsAuthenticated(false)
    setToken(null)
    setAppCodes([])
    localStorage.removeItem('authToken')
    localStorage.removeItem('appCodes')
  }

  return (
    <AuthContext.Provider value={{ isAuthenticated, token, appCodes, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
