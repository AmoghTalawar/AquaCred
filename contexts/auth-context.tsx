"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { type AuthState, authService, type User, type Admin } from "@/lib/auth"

interface AuthContextType extends AuthState {
  login: (email: string, password: string, role: string) => Promise<void>
  logout: () => Promise<void>
  register: (email: string, password: string, name: string, role: string, organization?: string) => Promise<void>
  getUserRole: () => string | null
  isAdmin: () => boolean
  isNGO: () => boolean
  isBuyer: () => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
  })

  useEffect(() => {
    // Check for existing session on mount
    const checkAuth = async () => {
      try {
        const user = await authService.getCurrentUser()
        setState({
          user,
          isLoading: false,
          isAuthenticated: !!user,
        })
      } catch (error) {
        setState({
          user: null,
          isLoading: false,
          isAuthenticated: false,
        })
      }
    }

    checkAuth()
  }, [])

  const login = async (email: string, password: string, role: string) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    try {
      const user = await authService.login(email, password, role)
      setState({
        user,
        isLoading: false,
        isAuthenticated: true,
      })
    } catch (error) {
      setState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
      })
      throw error
    }
  }

  const logout = async () => {
    setState((prev) => ({ ...prev, isLoading: true }))
    try {
      await authService.logout()
      setState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
      })
    } catch (error) {
      setState((prev) => ({ ...prev, isLoading: false }))
      throw error
    }
  }

  const register = async (email: string, password: string, name: string, role: string, organization?: string) => {
    setState((prev) => ({ ...prev, isLoading: true }))
    try {
      const user = await authService.register(email, password, name, role, organization)
      setState({
        user,
        isLoading: false,
        isAuthenticated: true,
      })
    } catch (error) {
      setState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
      })
      throw error
    }
  }

  const getUserRole = (): string | null => {
    if (!state.user) return null
    if ('role' in state.user) return state.user.role
    if ('department' in state.user) return 'admin'
    return null
  }

  const isAdmin = (): boolean => getUserRole() === 'admin'
  const isNGO = (): boolean => getUserRole() === 'ngo'
  const isBuyer = (): boolean => getUserRole() === 'buyer'

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        logout,
        register,
        getUserRole,
        isAdmin,
        isNGO,
        isBuyer,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
