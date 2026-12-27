"use client"

import { useState } from "react"
import { Button } from "@hr/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@hr/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@hr/components/ui/dropdown-menu"
import { Badge } from "@hr/components/ui/badge"
import { User, Settings, LogOut, Shield, Clock, ChevronDown } from "lucide-react"
import { currentUser } from "@hr/lib/mock-data"
import { useAuth } from "@hr/lib/auth-context"

const roleLabels = {
  admin: "Администратор",
  hr_manager: "HR Менеджер",
  department_head: "Руководитель",
  employee: "Сотрудник",
}

const roleColors = {
  admin: "bg-red-100 text-red-800",
  hr_manager: "bg-blue-100 text-blue-800",
  department_head: "bg-green-100 text-green-800",
  employee: "bg-gray-100 text-gray-800",
}

export function UserProfile() {
  const { logout } = useAuth()
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  const handleLogout = async () => {
    setIsLoggingOut(true)
    // Имитация процесса выхода
    setTimeout(() => {
      logout()
      setIsLoggingOut(false)
    }, 1000)
  }

  const formatLastLogin = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex items-center space-x-2 h-auto p-2">
          <Avatar className="h-8 w-8">
            <AvatarImage
              src={currentUser.avatar || "/demo/hr/placeholder.svg"}
              alt={`${currentUser.firstName} ${currentUser.lastName}`}
            />
            <AvatarFallback>
              {currentUser.firstName[0]}
              {currentUser.lastName[0]}
            </AvatarFallback>
          </Avatar>
          <div className="hidden md:flex flex-col items-start">
            <span className="text-sm font-medium">
              {currentUser.firstName} {currentUser.lastName}
            </span>
            <span className="text-xs text-muted-foreground">{currentUser.position}</span>
          </div>
          <ChevronDown className="hidden h-4 w-4 text-muted-foreground md:block" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[min(20rem,calc(100vw-1.5rem))]">
        <DropdownMenuLabel>
          <div className="flex items-center space-x-3">
            <Avatar className="h-12 w-12">
              <AvatarImage
                src={currentUser.avatar || "/demo/hr/placeholder.svg"}
                alt={`${currentUser.firstName} ${currentUser.lastName}`}
              />
              <AvatarFallback>
                {currentUser.firstName[0]}
                {currentUser.lastName[0]}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="font-medium">
                {currentUser.firstName} {currentUser.lastName}
              </div>
              <div className="text-sm text-muted-foreground">{currentUser.email}</div>
              <div className="flex items-center space-x-2 mt-1">
                <Badge className={roleColors[currentUser.role]} variant="secondary">
                  <Shield className="mr-1 h-3 w-3" />
                  {roleLabels[currentUser.role]}
                </Badge>
                {currentUser.isOnline && (
                  <Badge variant="outline" className="bg-green-50 text-green-700">
                    <div className="w-2 h-2 bg-green-500 rounded-full mr-1"></div>
                    Онлайн
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <div className="px-2 py-2">
          <div className="flex items-center text-xs text-muted-foreground">
            <Clock className="mr-1 h-3 w-3" />
            Последний вход: {formatLastLogin(currentUser.lastLogin)}
          </div>
          <div className="text-xs text-muted-foreground mt-1">Отдел: {currentUser.department}</div>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuItem>
          <User className="mr-2 h-4 w-4" />
          Мой профиль
        </DropdownMenuItem>

        <DropdownMenuItem>
          <Settings className="mr-2 h-4 w-4" />
          Настройки
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem onClick={handleLogout} disabled={isLoggingOut} className="text-red-600 focus:text-red-600">
          <LogOut className="mr-2 h-4 w-4" />
          {isLoggingOut ? "Выход..." : "Выйти из системы"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
