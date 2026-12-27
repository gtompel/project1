"use client"

import { Button } from "@hr/components/ui/button"
import { Bell, Search } from "lucide-react"
import { UserProfile } from "@hr/components/user-profile"
import { NotificationCenter } from "@hr/components/notifications"
import { MobileSidebar } from "@hr/components/layout/sidebar"
import { useState } from "react"
import { Input } from "@hr/components/ui/input"

export function Header() {
  const [showNotifications, setShowNotifications] = useState(false)
  const [showSearch, setShowSearch] = useState(false)

  return (
    <header className="relative flex h-14 items-center justify-between gap-2 border-b border-border bg-background px-3 md:h-16 md:px-6">
      <div className="flex min-w-0 flex-1 items-center gap-2">
        <MobileSidebar />
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="Поиск"
          onClick={() => setShowSearch((value) => !value)}
        >
          <Search className="h-5 w-5" />
        </Button>
        <div className="relative hidden min-w-0 flex-1 md:block md:max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Поиск по системе..." className="w-full pl-10" />
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-3">
        <div className="relative">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs text-white">
              3
            </span>
          </Button>

          {showNotifications && (
            <div className="absolute right-0 top-full z-50 mt-2 w-[min(24rem,calc(100vw-1.5rem))]">
              <NotificationCenter />
            </div>
          )}
        </div>

        <UserProfile />
      </div>

      {showSearch && (
        <div className="absolute inset-x-0 top-full z-40 border-b border-border bg-background p-3 md:hidden">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Поиск по системе..." className="w-full pl-10" autoFocus />
          </div>
        </div>
      )}
    </header>
  )
}
