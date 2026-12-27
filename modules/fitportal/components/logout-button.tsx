"use client"

import { signOut } from "next-auth/react"
import { Button } from "@fit/components/ui/button"
import { LogOut } from "lucide-react"

export function LogoutButton() {
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => signOut({ callbackUrl: "/demo/fitportal/login" })}
      className="flex items-center gap-2"
    >
      <LogOut className="h-4 w-4" />
      Выйти
    </Button>
  )
} 