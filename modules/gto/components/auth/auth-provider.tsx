"use client"

import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from "react"
import type { User } from "@gto/lib/types"
import { getCurrentUser, loginAsGuest, setCurrentUser } from "@gto/lib/storage"

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (username: string, password: string) => Promise<User | null>
  loginAsGuest: () => User
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const loadCurrentUser = useCallback(async () => {
    // Проверяем, что код выполняется на клиенте
    if (typeof window === 'undefined') {
      setIsLoading(false)
      return
    }

    const storedUser = getCurrentUser()
    if (storedUser) {
      setUser(storedUser)
    } else if (sessionStorage.getItem("gto_skip_guest") !== "1") {
      const guest = loginAsGuest()
      setUser(guest)
    } else {
      localStorage.removeItem("authToken")
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      void loadCurrentUser()
    })
    return () => window.cancelAnimationFrame(frame)
  }, [loadCurrentUser])

  const login = async (username: string, password: string) => {
    try {
      const response = await fetch("/api/demo/gto/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      })

      if (response.ok) {
        const result = await response.json()
        const authenticatedUser = result.data
        if (authenticatedUser) {
          setUser(authenticatedUser)
          setCurrentUser(authenticatedUser)
          if (typeof window !== "undefined" && result.token) {
            localStorage.setItem("authToken", result.token)
            sessionStorage.removeItem("gto_skip_guest")
          }
          return authenticatedUser
        }
      }
      return null
    } catch (error) {
      console.error("Error logging in:", error)
      return null
    }
  }

  const enterAsGuest = () => {
    const guest = loginAsGuest()
    setUser(guest)
    if (typeof window !== "undefined") {
      sessionStorage.removeItem("gto_skip_guest")
      localStorage.removeItem("authToken")
    }
    return guest
  }

  const logout = () => {
    setUser(null)
    setCurrentUser(null)
    if (typeof window !== "undefined") {
      localStorage.removeItem("authToken")
      sessionStorage.setItem("gto_skip_guest", "1")
    }
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, loginAsGuest: enterAsGuest, logout }}>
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
