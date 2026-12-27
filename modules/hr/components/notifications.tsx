"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@hr/components/ui/card"
import { Button } from "@hr/components/ui/button"
import { Badge } from "@hr/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@hr/components/ui/avatar"
import { Bell, Check, X, Mail, AlertTriangle } from "lucide-react"

interface Notification {
  id: string
  type: "task_assigned" | "leave_approved" | "deadline_approaching" | "system_update"
  title: string
  message: string
  timestamp: string
  read: boolean
  actionUrl?: string
  senderName?: string
  senderAvatar?: string
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "task_assigned",
    title: "Новая задача назначена",
    message: 'Вам назначена задача "Разработка API для мобильного приложения"',
    timestamp: "2024-01-15T10:30:00Z",
    read: false,
    actionUrl: "/demo/hr/tasks/10",
    senderName: "Анна Иванова",
    senderAvatar: "/demo/hr/professional-female-avatar.png",
  },
  {
    id: "2",
    type: "leave_approved",
    title: "Отпуск одобрен",
    message: "Ваш запрос на отпуск с 20.01.2024 по 30.01.2024 одобрен",
    timestamp: "2024-01-15T09:15:00Z",
    read: false,
    actionUrl: "/leaves",
    senderName: "Михаил Петров",
    senderAvatar: "/demo/hr/professional-male-avatar.png",
  },
  {
    id: "3",
    type: "deadline_approaching",
    title: "Приближается дедлайн",
    message: 'До завершения задачи "Обновление документации" осталось 2 дня',
    timestamp: "2024-01-14T16:45:00Z",
    read: true,
    actionUrl: "/demo/hr/tasks/8",
  },
  {
    id: "4",
    type: "system_update",
    title: "Обновление системы",
    message: "Система будет недоступна для обслуживания 16.01.2024 с 02:00 до 04:00",
    timestamp: "2024-01-14T14:20:00Z",
    read: true,
  },
]

const notificationIcons = {
  task_assigned: Mail,
  leave_approved: Check,
  deadline_approaching: AlertTriangle,
  system_update: Bell,
}

const notificationColors = {
  task_assigned: "bg-blue-100 text-blue-800",
  leave_approved: "bg-green-100 text-green-800",
  deadline_approaching: "bg-orange-100 text-orange-800",
  system_update: "bg-gray-100 text-gray-800",
}

export function NotificationCenter() {
  const [notifications, setNotifications] = useState(mockNotifications)
  const unreadCount = notifications.filter((n) => !n.read).length

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((notification) => (notification.id === id ? { ...notification, read: true } : notification)),
    )
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notification) => ({ ...notification, read: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id))
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <Bell className="h-5 w-5 shrink-0" />
            <CardTitle>Уведомления</CardTitle>
            {unreadCount > 0 && (
              <Badge variant="destructive" className="shrink-0">
                {unreadCount}
              </Badge>
            )}
          </div>
          {unreadCount > 0 && (
            <Button variant="outline" size="sm" className="shrink-0" onClick={markAllAsRead}>
              Отметить все как прочитанные
            </Button>
          )}
        </div>
        <CardDescription>Последние уведомления и обновления</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {notifications.map((notification) => {
            const NotificationIcon = notificationIcons[notification.type]

            return (
              <div
                key={notification.id}
                className={`flex items-start gap-3 rounded-lg border p-4 transition-colors ${
                  !notification.read ? "border-blue-200 bg-blue-50" : "bg-card"
                }`}
              >
                <div className="shrink-0">
                  {notification.senderAvatar ? (
                    <Avatar className="h-8 w-8">
                      <AvatarImage
                        src={notification.senderAvatar || "/demo/hr/placeholder.svg"}
                        alt={notification.senderName}
                      />
                      <AvatarFallback>
                        {notification.senderName
                          ?.split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                  ) : (
                    <div className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                      <NotificationIcon className="h-4 w-4 text-gray-600" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <h4 className="text-sm font-medium">{notification.title}</h4>
                      <Badge className={`${notificationColors[notification.type]} shrink-0`} variant="secondary">
                        {notification.type.replace("_", " ")}
                      </Badge>
                    </div>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {new Date(notification.timestamp).toLocaleString("ru-RU")}
                    </span>
                  </div>

                  <p className="text-sm break-words text-muted-foreground">{notification.message}</p>

                  {notification.senderName && (
                    <p className="text-xs text-muted-foreground">От: {notification.senderName}</p>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    {!notification.read && (
                      <Button variant="outline" size="sm" onClick={() => markAsRead(notification.id)}>
                        <Check className="mr-1 h-3 w-3" />
                        Прочитано
                      </Button>
                    )}
                    {notification.actionUrl && (
                      <Button variant="outline" size="sm">
                        Перейти
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" onClick={() => deleteNotification(notification.id)}>
                      <X className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            )
          })}

          {notifications.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Bell className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>Нет новых уведомлений</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
