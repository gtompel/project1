"use client"

import type React from "react"
import { createContext, useContext, useState } from "react"

export type UserRole = "superadmin" | "hr_manager" | "department_head" | "employee"

export interface User {
  id: string
  email: string
  firstName: string
  lastName: string
  role: UserRole
  department?: string
  avatar?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  hasPermission: (permission: string) => boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Моковый пользователь для демонстрации
const mockUser: User = {
  id: "1",
  email: "admin@company.com",
  firstName: "Анна",
  lastName: "Иванова",
  role: "hr_manager",
  department: "HR",
  avatar: "/demo/hr/professional-female-avatar.png",
}

// Права доступа по ролям
const rolePermissions: Record<UserRole, string[]> = {
  superadmin: ["*"], // Полный доступ
  hr_manager: ["employees.read", "employees.write", "tasks.read", "tasks.write", "reports.read"],
  department_head: ["employees.read", "tasks.read", "tasks.write", "tasks.approve"],
  employee: ["employees.read_own", "tasks.read_own"],
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Автоматический вход для демонстрации
  const [user, setUser] = useState<User | null>(mockUser)

  const login = async (email: string, password: string): Promise<boolean> => {
    // Моковая аутентификация
    if (email && password) {
      setUser(mockUser)
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
  }

  const hasPermission = (permission: string): boolean => {
    if (!user) return false
    const permissions = rolePermissions[user.role]
    return permissions.includes("*") || permissions.includes(permission)
  }

  return <AuthContext.Provider value={{ user, login, logout, hasPermission }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
