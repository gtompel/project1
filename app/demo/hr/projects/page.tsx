import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@hr/components/ui/card"
import { Button } from "@hr/components/ui/button"
import { Badge } from "@hr/components/ui/badge"
import { Progress } from "@hr/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@hr/components/ui/avatar"
import { Calendar, Users, DollarSign, MoreHorizontal, Play, Pause, CheckCircle, Clock } from "lucide-react"
import { mockProjects, mockEmployees } from "@hr/lib/mock-data"
import { ProjectForm } from "@hr/components/forms/project-form"

const statusConfig = {
  planning: { label: "Планирование", color: "bg-blue-500", icon: Clock },
  active: { label: "Активный", color: "bg-green-500", icon: Play },
  completed: { label: "Завершен", color: "bg-gray-500", icon: CheckCircle },
  "on-hold": { label: "Приостановлен", color: "bg-yellow-500", icon: Pause },
}

const priorityConfig = {
  low: { label: "Низкий", color: "bg-gray-100 text-gray-800" },
  medium: { label: "Средний", color: "bg-yellow-100 text-yellow-800" },
  high: { label: "Высокий", color: "bg-red-100 text-red-800" },
}

export default function ProjectsPage() {
  const activeProjects = mockProjects.filter((p) => p.status === "active").length
  const totalBudget = mockProjects.reduce((sum, p) => sum + p.budget, 0)
  const totalSpent = mockProjects.reduce((sum, p) => sum + p.spent, 0)
  const avgProgress = Math.round(mockProjects.reduce((sum, p) => sum + p.progress, 0) / mockProjects.length)

  return (
    <div className="max-w-9xl mx-auto px-2 sm:px-4 lg:px-6">
      {/* Заголовок */}
      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Управление проектами</h1>
          <p className="text-muted-foreground mt-2">Отслеживание и управление корпоративными проектами</p>
        </div>
        <ProjectForm />
      </div>

      {/* Статистика */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-tight">Активные проекты</CardTitle>
            <Play className="h-4 w-4 shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeProjects}</div>
            <p className="text-xs text-muted-foreground">из {mockProjects.length} всего</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-tight">Общий бюджет</CardTitle>
            <DollarSign className="h-4 w-4 shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(totalBudget / 1000000).toFixed(1)}М ₽</div>
            <p className="text-xs text-muted-foreground">на все проекты</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-tight">Потрачено</CardTitle>
            <DollarSign className="h-4 w-4 shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(totalSpent / 1000000).toFixed(1)}М ₽</div>
            <p className="text-xs text-muted-foreground">{Math.round((totalSpent / totalBudget) * 100)}% от бюджета</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-tight">Средний прогресс</CardTitle>
            <CheckCircle className="h-4 w-4 shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgProgress}%</div>
            <p className="text-xs text-muted-foreground">по всем проектам</p>
          </CardContent>
        </Card>
      </div>

      {/* Список проектов */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {mockProjects.map((project) => {
          const manager = mockEmployees.find((emp) => emp.id === project.managerId)
          const StatusIcon = statusConfig[project.status].icon

          return (
            <Card key={project.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0 space-y-2">
                    <CardTitle className="break-words text-lg leading-tight">{project.name}</CardTitle>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge className={`${statusConfig[project.status].color} shrink-0 text-white`}>
                        <StatusIcon className="mr-1 h-3 w-3 shrink-0" />
                        {statusConfig[project.status].label}
                      </Badge>
                      <Badge variant="outline" className={`shrink-0 ${priorityConfig[project.priority].color}`}>
                        {priorityConfig[project.priority].label}
                      </Badge>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="shrink-0">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </div>
                <CardDescription className="text-sm">{project.description}</CardDescription>
              </CardHeader>

              <CardContent className="space-y-4 p-3">
                {/* Прогресс */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Прогресс</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>

                {/* Бюджет */}
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Бюджет:</span>
                  <span className="font-medium">
                    {(project.spent / 1000).toFixed(0)}к / {(project.budget / 1000).toFixed(0)}к ₽
                  </span>
                </div>

                {/* Даты */}
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Период:</span>
                  <span className="font-medium flex items-center">
                    <Calendar className="w-3 h-3 mr-1" />
                    {new Date(project.startDate).toLocaleDateString("ru-RU")} -{" "}
                    {new Date(project.endDate).toLocaleDateString("ru-RU")}
                  </span>
                </div>

                {/* Команда */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 shrink-0 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Команда:</span>
                    <span className="shrink-0 text-sm font-medium">{project.teamMembers.length} чел.</span>
                  </div>

                  <div className="flex min-w-0 items-center gap-2">
                    <span className="shrink-0 text-sm text-muted-foreground">Менеджер:</span>
                    <div className="flex min-w-0 items-center gap-2">
                      <Avatar className="h-6 w-6 shrink-0">
                        <AvatarImage src={`/demo/hr/professional-male-avatar.png`} />
                        <AvatarFallback>
                          {manager?.firstName[0]}
                          {manager?.lastName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <span className="truncate text-sm font-medium">
                        {manager?.firstName} {manager?.lastName}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Теги */}
                <div className="flex flex-wrap gap-1">
                  {project.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
