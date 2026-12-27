"use client"

import { Button } from "@hr/components/ui/button"
import { Users, Calendar, CheckSquare, BarChart3, Settings, Building, FileText, Menu } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@hr/lib/utils"
import { useEffect, useState } from "react"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@hr/components/ui/sheet"

const navigation = [
  { name: "Панель управления", href: "/demo/hr", icon: BarChart3 },
  { name: "Сотрудники", href: "/demo/hr/employees", icon: Users },
  { name: "Отпуска", href: "/demo/hr/leaves", icon: Calendar },
  { name: "Задачи", href: "/demo/hr/tasks", icon: CheckSquare },
  { name: "Проекты", href: "/demo/hr/projects", icon: Building },
  { name: "Отчеты", href: "/demo/hr/reports", icon: FileText },
  { name: "Настройки", href: "/demo/hr/settings", icon: Settings },
]

function NavLinks({
  collapsed = false,
  onNavigate,
}: {
  collapsed?: boolean
  onNavigate?: () => void
}) {
  const pathname = usePathname()

  return (
    <nav className={cn("space-y-2", collapsed ? "px-1" : "px-2")}>
      {navigation.map((item) => {
        const isActive = pathname === item.href
        return (
          <Link key={item.name} href={item.href} className="block" onClick={onNavigate}>
            <Button
              variant="ghost"
              className={cn(
                "w-full justify-start overflow-hidden transition-all duration-200",
                collapsed ? "h-12 flex-col items-center px-0" : "",
                isActive
                  ? "bg-slate-900 text-white"
                  : "text-slate-800 hover:bg-violet-500 hover:text-white",
              )}
            >
              <item.icon className={cn("h-5 w-5", collapsed ? "mx-auto" : "mr-3")} />
              {!collapsed && <span>{item.name}</span>}
            </Button>
          </Link>
        )
      })}
    </nav>
  )
}

export function MobileSidebar() {
  const [open, setOpen] = useState(false)

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden" aria-label="Открыть меню">
          <Menu className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 border-slate-200 bg-white p-0 text-slate-900">
        <SheetHeader className="border-b border-slate-200 p-4 text-left">
          <SheetTitle className="text-slate-900">HR Система</SheetTitle>
          <p className="text-sm text-muted-foreground">Управление кадрами</p>
        </SheetHeader>
        <div className="py-4">
          <NavLinks onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  )
}

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === "undefined") return false
    return localStorage.getItem("sidebar-collapsed") === "true"
  })
  useEffect(() => {
    localStorage.setItem("sidebar-collapsed", String(collapsed))
  }, [collapsed])

  return (
    <aside
      className={cn(
        "hidden min-h-screen flex-col border-r border-sidebar-border bg-sidebar transition-all duration-200 md:flex",
        collapsed ? "w-16" : "w-64",
      )}
    >
      <div className={cn("flex items-center justify-between p-4", collapsed && "justify-center")}>
        {!collapsed && (
          <div>
            <h1 className="text-xl font-bold text-sidebar-foreground">HR Система</h1>
            <p className="mt-1 text-sm text-muted-foreground">Управление кадрами</p>
          </div>
        )}
        <button
          className="ml-auto rounded p-1 transition-colors hover:bg-sidebar-accent"
          aria-label={collapsed ? "Развернуть" : "Свернуть"}
          onClick={() => setCollapsed((v) => !v)}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d={collapsed ? "M7 5L12 10L7 15" : "M13 5L8 10L13 15"}
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
      <div className="flex-1">
        <NavLinks collapsed={collapsed} />
      </div>
    </aside>
  )
}
