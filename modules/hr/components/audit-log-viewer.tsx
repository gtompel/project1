"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@hr/components/ui/card"
import { Button } from "@hr/components/ui/button"
import { Badge } from "@hr/components/ui/badge"
import { Input } from "@hr/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@hr/components/ui/select"
import { Shield, Search, Download, Eye, AlertTriangle, CheckCircle, XCircle, Clock } from "lucide-react"
import { mockAuditLogs } from "@hr/lib/mock-data"

const actionLabels = {
  LOGIN: "Вход в систему",
  LOGOUT: "Выход из системы",
  CREATE: "Создание",
  UPDATE: "Обновление",
  DELETE: "Удаление",
  APPROVE: "Одобрение",
  REJECT: "Отклонение",
  EXPORT: "Экспорт",
  IMPORT: "Импорт",
  VIEW: "Просмотр",
}

const resourceLabels = {
  AUTH: "Аутентификация",
  EMPLOYEE: "Сотрудник",
  TASK: "Задача",
  LEAVE: "Отпуск",
  PROJECT: "Проект",
  REPORT: "Отчет",
  PROFILE: "Профиль",
  SETTINGS: "Настройки",
}

const statusIcons = {
  success: CheckCircle,
  failed: XCircle,
  warning: AlertTriangle,
}

const statusColors = {
  success: "bg-green-100 text-green-800",
  failed: "bg-red-100 text-red-800",
  warning: "bg-yellow-100 text-yellow-800",
}

export function AuditLogViewer() {
  const [logs] = useState(mockAuditLogs)
  const [filteredLogs, setFilteredLogs] = useState(logs)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [actionFilter, setActionFilter] = useState("all")

  const handleSearch = (term: string) => {
    setSearchTerm(term)
    filterLogs(term, statusFilter, actionFilter)
  }

  const handleStatusFilter = (status: string) => {
    setStatusFilter(status)
    filterLogs(searchTerm, status, actionFilter)
  }

  const handleActionFilter = (action: string) => {
    setActionFilter(action)
    filterLogs(searchTerm, statusFilter, action)
  }

  const filterLogs = (search: string, status: string, action: string) => {
    let filtered = logs

    if (search) {
      filtered = filtered.filter(
        (log) =>
          log.userName.toLowerCase().includes(search.toLowerCase()) ||
          log.details.toLowerCase().includes(search.toLowerCase()) ||
          log.resource.toLowerCase().includes(search.toLowerCase()),
      )
    }

    if (status !== "all") {
      filtered = filtered.filter((log) => log.status === status)
    }

    if (action !== "all") {
      filtered = filtered.filter((log) => log.action === action)
    }

    setFilteredLogs(filtered)
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  const exportLogs = () => {
    const csvContent = [
      ["Время", "Пользователь", "Действие", "Ресурс", "Детали", "Статус", "IP адрес"].join(","),
      ...filteredLogs.map((log) =>
        [
          formatTimestamp(log.timestamp),
          log.userName,
          actionLabels[log.action as keyof typeof actionLabels] || log.action,
          resourceLabels[log.resource as keyof typeof resourceLabels] || log.resource,
          `"${log.details}"`,
          log.status,
          log.ipAddress,
        ].join(","),
      ),
    ].join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `audit_logs_${new Date().toISOString().split("T")[0]}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2">
            <Shield className="h-5 w-5 shrink-0" />
            <CardTitle>Журнал аудита</CardTitle>
          </div>
          <Button variant="outline" size="sm" className="shrink-0" onClick={exportLogs}>
            <Download className="mr-2 h-4 w-4" />
            Экспорт CSV
          </Button>
        </div>
        <CardDescription>История действий пользователей в системе</CardDescription>
      </CardHeader>
      <CardContent>
        {/* Фильтры */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Поиск по пользователю, действию или деталям..."
                value={searchTerm}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <Select value={statusFilter} onValueChange={handleStatusFilter}>
            <SelectTrigger className="w-full md:w-40">
              <SelectValue placeholder="Статус" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все статусы</SelectItem>
              <SelectItem value="success">Успешно</SelectItem>
              <SelectItem value="failed">Ошибка</SelectItem>
              <SelectItem value="warning">Предупреждение</SelectItem>
            </SelectContent>
          </Select>
          <Select value={actionFilter} onValueChange={handleActionFilter}>
            <SelectTrigger className="w-full md:w-40">
              <SelectValue placeholder="Действие" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Все действия</SelectItem>
              <SelectItem value="LOGIN">Вход</SelectItem>
              <SelectItem value="CREATE">Создание</SelectItem>
              <SelectItem value="UPDATE">Обновление</SelectItem>
              <SelectItem value="DELETE">Удаление</SelectItem>
              <SelectItem value="APPROVE">Одобрение</SelectItem>
              <SelectItem value="EXPORT">Экспорт</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Список логов */}
        <div className="space-y-4">
          {filteredLogs.map((log) => {
            const StatusIcon = statusIcons[log.status]

            return (
              <div
                key={log.id}
                className="flex items-start gap-3 rounded-lg border p-4 hover:bg-muted/50 sm:gap-4"
              >
                <div className="shrink-0">
                  <StatusIcon
                    className={`h-5 w-5 ${
                      log.status === "success"
                        ? "text-green-600"
                        : log.status === "failed"
                          ? "text-red-600"
                          : "text-yellow-600"
                    }`}
                  />
                </div>

                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                    <div className="flex min-w-0 flex-wrap items-center gap-2">
                      <span className="font-medium">{log.userName}</span>
                      <Badge variant="outline">
                        {actionLabels[log.action as keyof typeof actionLabels] || log.action}
                      </Badge>
                      <Badge variant="secondary">
                        {resourceLabels[log.resource as keyof typeof resourceLabels] || log.resource}
                      </Badge>
                      <Badge className={`${statusColors[log.status]} shrink-0`} variant="secondary">
                        {log.status === "success" ? "Успешно" : log.status === "failed" ? "Ошибка" : "Предупреждение"}
                      </Badge>
                    </div>
                    <div className="flex shrink-0 items-center text-xs text-muted-foreground">
                      <Clock className="mr-1 h-3 w-3 shrink-0" />
                      {formatTimestamp(log.timestamp)}
                    </div>
                  </div>

                  <p className="text-sm break-words text-muted-foreground">{log.details}</p>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                    <span>IP: {log.ipAddress}</span>
                    {log.resourceId && <span>ID ресурса: {log.resourceId}</span>}
                  </div>
                </div>
              </div>
            )
          })}

          {filteredLogs.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              <Eye className="mx-auto h-12 w-12 mb-4 opacity-50" />
              <p>Логи не найдены</p>
              <p className="text-sm">Попробуйте изменить параметры поиска</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
