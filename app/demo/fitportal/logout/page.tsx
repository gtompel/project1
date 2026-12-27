"use client"

import { useEffect } from "react"
import { signOut } from "next-auth/react"

export default function LogoutPage() {
  useEffect(() => {
    void signOut({ callbackUrl: "/demo/fitportal" })
  }, [])

  return <p className="p-8 text-center">Выходим из FitPortal...</p>
}
