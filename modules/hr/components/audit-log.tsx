"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@hr/components/ui/card"
import { Badge } from "@hr/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@hr/components/ui/avatar"
import { Clock, User, Edit, Plus, Trash2 } from "lucide-react"

interface AuditLogEntry {
  id: string
  timestamp: string
  userId: string
  userName: string
  userAvatar?: string
  action: "create" | "update" | "delete"
  entityType: "employee" | "task" | "project" | "leave"
  entityId: string
  entityName: string
  changes?: { field: string; oldValue: string | number | null; newValue: string | number | null }[]
  description: string
}

const mockAuditLog: AuditLogEntry[] = [
  {
    id: "1",
    timestamp: "2024-01-15T10:30:00Z",
    userId: "1",
    userName: "Анна Иванова",
    userAvatar: "/demo/hr/professional-female-avatar.png",
    action: "update",
    entityType: "employee",
    entityId: "2",
    entityName: "Петр Сидоров",
    changes: [
      { field: "salary", oldValue: 80000, newValue: 85000 },
      { field: "position", oldValue: "Разработчик", newValue: "Старший разработчик" },
    ],
    description: "Обновлена информация о сотруднике",
  },
  {
    id: "2",
    timestamp: "2024-01-15T09:15:00Z",
    userId: "3",
    userName: "Михаил Петров",
    userAvatar: "/demo/hr/professional-male-avatar.png",
    action: "create",
    entityType: "task",
    entityId: "10",
    entityName: "Разработка API для мобильного приложения",
    description: "Создана новая задача",
  },
  {
    id: "3",
    timestamp: "2024-01-14T16:45:00Z",
    userId: "1",
    userName: "Анна Иванова",
    userAvatar: "/demo/hr/professional-female-avatar.png",
    action: "delete",
    entityType: "employee",
    entityId: "15",
    entityName: "Иван Козлов",
    description: "Удален сотрудник из системы",
  },
]

const actionIcons = {
  create: Plus,
  update: Edit,
  delete: Trash2,
}

const actionColors = {
  create: "bg-green-100 text-green-800",
  update: "bg-blue-100 text-blue-800",
  delete: "bg-red-100 text-red-800",
}

const actionLabels = {
  create: "Создание",
  update: "Изменение",
  delete: "Удаление",
}

const entityLabels = {
  employee: "Сотрудник",
  task: "Задача",
  project: "Проект",
  leave: "Отпуск",
}

interface AuditLogProps {
  entityType?: "employee" | "task" | "project" | "leave"
  entityId?: string
  limit?: number
}

export function AuditLog({ entityType, entityId, limit = 10 }: AuditLogProps) {
  let filteredLog = mockAuditLog

  if (entityType) {
    filteredLog = filteredLog.filter((entry) => entry.entityType === entityType)
  }

  if (entityId) {
    filteredLog = filteredLog.filter((entry) => entry.entityId === entityId)
  }

  filteredLog = filteredLog.slice(0, limit)

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <Clock className="mr-2 h-5 w-5" />
          История изменений
        </CardTitle>
        <CardDescription>Журнал всех изменений в системе</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {filteredLog.map((entry) => {
            const ActionIcon = actionIcons[entry.action]

            return (
              <div key={entry.id} className="flex items-start space-x-4 p-4 border rounded-lg">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={entry.userAvatar || "/demo/hr/placeholder.svg"} alt={entry.userName} />
                  <AvatarFallback>
                    <User className="h-4 w-4" />
                  </AvatarFallback>
                </Avatar>

                <div className="flex-1 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-sm">{entry.userName}</span>
                      <Badge className={actionColors[entry.action]} variant="secondary">
                        <ActionIcon className="mr-1 h-3 w-3" />
                        {actionLabels[entry.action]}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        {entityLabels[entry.entityType]}: {entry.entityName}
                      </span>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {new Date(entry.timestamp).toLocaleString("ru-RU")}
                    </span>
                  </div>

                  <p className="text-sm text-muted-foreground">{entry.description}</p>

                  {entry.changes && entry.changes.length > 0 && (
                    <div className="space-y-1">
                      {entry.changes.map((change, index) => (
                        <div key={index} className="text-xs bg-gray-50 p-2 rounded">
                          <span className="font-medium">{change.field}:</span>
                          <span className="text-red-600 line-through ml-1">{change.oldValue}</span>
                          <span className="mx-1">→</span>
                          <span className="text-green-600">{change.newValue}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )
          })}

          {filteredLog.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Clock className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>История изменений пуста</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
