"use client"

import { useState, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@hr/components/ui/card"
import { Button } from "@hr/components/ui/button"
import { Badge } from "@hr/components/ui/badge"
import { Input } from "@hr/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@hr/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@hr/components/ui/select"
import { Search, Filter, Mail, Phone, Star, User } from "lucide-react"
import { mockEmployees } from "@hr/lib/mock-data"
import { AddEmployeeModal } from "@hr/components/forms/add-employee-modal"
import { useAuth } from "@hr/lib/auth-context"

const statusColors = {
  active: "bg-green-100 text-green-800",
  inactive: "bg-gray-100 text-gray-800",
  vacation: "bg-blue-100 text-blue-800",
}

const statusLabels = {
  active: "Активен",
  inactive: "Неактивен",
  vacation: "В отпуске",
}

export default function EmployeesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [departmentFilter, setDepartmentFilter] = useState<string>("all")
  const [showFilters, setShowFilters] = useState(false)

  const { user } = useAuth()

  const departments = useMemo(() => {
    const depts = Array.from(new Set(mockEmployees.map((emp) => emp.department)))
    return depts.sort()
  }, [])

  const filteredEmployees = useMemo(() => {
    return mockEmployees.filter((employee) => {
      const matchesSearch =
        searchQuery === "" ||
        `${employee.firstName} ${employee.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
        employee.position.toLowerCase().includes(searchQuery.toLowerCase()) ||
        employee.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        employee.email.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesStatus = statusFilter === "all" || employee.status === statusFilter
      const matchesDepartment = departmentFilter === "all" || employee.department === departmentFilter

      return matchesSearch && matchesStatus && matchesDepartment
    })
  }, [searchQuery, statusFilter, departmentFilter])

  const isCurrentUser = (employee: { email: string }) => {
    return user && employee.email === user.email
  }

  return (
    <div className="max-w-9xl mx-auto px-2 sm:px-4 lg:px-6">
      {/* Заголовок */}
      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Сотрудники</h1>
          <p className="text-muted-foreground mt-2">Управление персоналом компании</p>
        </div>
        <AddEmployeeModal />
      </div>

      {/* Фильтры и поиск */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Поиск сотрудников..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
              <Filter className="mr-2 h-4 w-4" />
              Фильтры
            </Button>
          </div>

          {showFilters && (
            <div className="flex flex-col gap-3 border-t pt-4 sm:flex-row sm:gap-4">
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Статус" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все статусы</SelectItem>
                  <SelectItem value="active">Активен</SelectItem>
                  <SelectItem value="inactive">Неактивен</SelectItem>
                  <SelectItem value="vacation">В отпуске</SelectItem>
                </SelectContent>
              </Select>

              <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Отдел" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Все отделы</SelectItem>
                  {departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>
                      {dept}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery("")
                  setStatusFilter("all")
                  setDepartmentFilter("all")
                }}
              >
                Сбросить
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="mb-4 text-sm text-muted-foreground">
        Найдено сотрудников: {filteredEmployees.length} из {mockEmployees.length}
      </div>

      {/* Список сотрудников */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {filteredEmployees.map((employee) => (
          <Card
            key={employee.id}
            className={`hover:shadow-md transition-shadow ${
              isCurrentUser(employee) ? "ring-2 ring-primary bg-primary/5" : ""
            }`}
          >
            <CardHeader className="pb-4">
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Avatar className="h-12 w-12">
                    <AvatarImage
                      src={employee.avatar || "/demo/hr/placeholder.svg"}
                      alt={`${employee.firstName} ${employee.lastName}`}
                    />
                    <AvatarFallback>
                      {employee.firstName[0]}
                      {employee.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                  {isCurrentUser(employee) && (
                    <div className="absolute -top-1 -right-1 bg-primary rounded-full p-1">
                      <Star className="h-3 w-3 text-primary-foreground fill-current" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <CardTitle className="flex flex-wrap items-center gap-2 text-lg leading-tight">
                    <span className="truncate">
                      {employee.firstName} {employee.lastName}
                    </span>
                    {isCurrentUser(employee) && (
                      <Badge variant="secondary" className="shrink-0 text-xs">
                        Это вы
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription className="truncate">{employee.position}</CardDescription>
                </div>
                <Badge className={`shrink-0 ${statusColors[employee.status]}`}>{statusLabels[employee.status]}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center break-all text-sm text-muted-foreground">
                  <Mail className="mr-2 h-4 w-4 shrink-0" />
                  {employee.email}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Phone className="mr-2 h-4 w-4" />
                  {employee.phone}
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Отдел:</span>
                  <span className="font-medium">{employee.department}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Дата найма:</span>
                  <span className="font-medium">{new Date(employee.hireDate).toLocaleDateString("ru-RU")}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Зарплата:</span>
                  <span className="font-medium">{employee.salary.toLocaleString("ru-RU")} ₽</span>
                </div>
              </div>
              <div className="mt-4 flex gap-2">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  Редактировать
                </Button>
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  <User className="mr-1 h-3 w-3" />
                  Профиль
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredEmployees.length === 0 && (
        <Card className="p-8 text-center">
          <CardContent>
            <p className="text-muted-foreground">
              По вашему запросу ничего не найдено. Попробуйте изменить критерии поиска.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
