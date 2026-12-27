"use client"

import { cn } from "@fit/lib/utils"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@fit/components/ui/button"
import {
  Dumbbell,
  BookOpen,
  Utensils,
  Calendar,
  LayoutDashboard,
  LogOut,
  Tag,
  Gift
} from "lucide-react"
import { signOut } from "next-auth/react"

const navItems = [
  {
    title: "Обзор",
    href: "/demo/fitportal/admin",
    icon: LayoutDashboard
  },
  {
    title: "Тренировки",
    href: "/demo/fitportal/admin/workouts",
    icon: Dumbbell
  },
  {
    title: "Бесплатные материалы",
    href: "/demo/fitportal/admin/free",
    icon: Gift
  },
  {
    title: "Категории",
    href: "/demo/fitportal/admin/categories",
    icon: Tag
  },
  {
    title: "Блог",
    href: "/demo/fitportal/admin/blog",
    icon: BookOpen
  },
  {
    title: "Питание",
    href: "/demo/fitportal/admin/nutrition",
    icon: Utensils
  },
  {
    title: "Планировщик",
    href: "/demo/fitportal/admin/planner",
    icon: Calendar
  }
]

export default function AdminNav() {
  const pathname = usePathname()

  return (
    <nav className="w-full p-4 md:w-64">
      <div className="mb-4 md:mb-8">
        <h2 className="text-lg font-semibold">Админ-панель</h2>
      </div>
      <div className="flex flex-wrap gap-1 md:block md:space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <Button
              key={item.href}
              variant="ghost"
              className={cn(
                "w-auto justify-start md:w-full",
                pathname === item.href && "bg-accent"
              )}
              asChild
            >
              <Link href={item.href}>
                <Icon className="mr-2 h-4 w-4" />
                {item.title}
              </Link>
            </Button>
          )
        })}
      </div>
      <div className="mt-8">
        <Button
          variant="ghost"
          className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
          onClick={() => signOut({ callbackUrl: "/demo/fitportal" })}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Выйти
        </Button>
      </div>
    </nav>
  )
} 