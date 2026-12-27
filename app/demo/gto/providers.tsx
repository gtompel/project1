"use client"

import type { ReactNode } from "react"
import { AuthProvider } from "@gto/components/auth/auth-provider"

export function Providers({ children }: { children: ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>
}

