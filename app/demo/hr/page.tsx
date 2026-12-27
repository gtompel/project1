import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@hr/components/ui/card"
import { Button } from "@hr/components/ui/button"
import { Badge } from "@hr/components/ui/badge"
import { Progress } from "@hr/components/ui/progress"
import { Users, Calendar, CheckSquare, BarChart3, UserPlus, Gift, AlertTriangle, TrendingUp, Clock } from "lucide-react"
import { mockEmployees, mockTasks, mockLeaves, mockProjects, chartData } from "@hr/lib/mock-data"
import { BarChart, LineChart, type BarDatum, type LineSeries } from "@hr/components/charts"

const activitySeries: LineSeries[] = [
  { key: "IT", label: "IT", color: "#8b5cf6" },
  { key: "HR", label: "HR", color: "#10b981" },
  { key: "Design", label: "Design", color: "#f59e0b" },
  { key: "Management", label: "Management", color: "#3b82f6" },
]

const efficiencyData: BarDatum[] = chartData.departmentEfficiency.map((d) => ({
  label: d.department,
  value: d.efficiency,
  color: "#10b981",
}))

const quickActions = [
  { icon: UserPlus, label: "Добавить сотрудника" },
  { icon: CheckSquare, label: "Создать задачу" },
  { icon: Calendar, label: "Календарь отпусков" },
  { icon: BarChart3, label: "Отчеты" },
]

const upcomingBirthdays = [
  { name: "Иванов И.И.", date: "15 дек", department: "IT" },
  { name: "Петрова А.С.", date: "18 дек", department: "HR" },
  { name: "Сидоров П.П.", date: "22 дек", department: "Маркетинг" },
]

const urgentTasks = [
  { title: "Подготовка отчета по зарплатам", deadline: "Сегодня", priority: "high" },
  { title: "Собеседование с кандидатом", deadline: "Завтра", priority: "medium" },
  { title: "Обновление политики отпусков", deadline: "3 дня", priority: "low" },
]

export default function HomePage() {
  const totalEmployees = mockEmployees.length
  const activeTasks = mockTasks.filter((task) => task.status !== "completed").length
  const pendingLeaves = mockLeaves.filter((leave) => leave.status === "pending").length
  const completedTasks = mockTasks.filter((task) => task.status === "completed").length
  const overallEfficiency = mockTasks.length ? Math.round((completedTasks / mockTasks.length) * 100) : 0

  return (
    <div className="mx-auto w-full max-w-[1600px] px-1 sm:px-2 lg:px-4">
      {/* Статистические карточки */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-tight">Всего сотрудников</CardTitle>
            <Users className="h-4 w-4 shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEmployees}</div>
            <p className="text-xs text-muted-foreground">+12% с прошлого месяца</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-tight">Активные задачи</CardTitle>
            <CheckSquare className="h-4 w-4 shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeTasks}</div>
            <p className="text-xs text-muted-foreground">-5% с прошлой недели</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-tight">Заявки на отпуск</CardTitle>
            <Calendar className="h-4 w-4 shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{pendingLeaves}</div>
            <p className="text-xs text-muted-foreground">Ожидают утверждения</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-tight">Эффективность</CardTitle>
            <BarChart3 className="h-4 w-4 shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{overallEfficiency}%</div>
            <p className="text-xs text-muted-foreground">+2% с прошлого месяца</p>
          </CardContent>
        </Card>
      </div>

      {/* Графики */}
      <div className="mb-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 shrink-0" />
              Активность отделов
            </CardTitle>
            <CardDescription>Активность по месяцам, %</CardDescription>
          </CardHeader>
          <CardContent className="min-w-0">
            <LineChart data={chartData.departmentActivity} xKey="month" series={activitySeries} unit="%" />
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Эффективность отделов</CardTitle>
            <CardDescription>Средний показатель производительности, %</CardDescription>
          </CardHeader>
          <CardContent className="min-w-0">
            <BarChart data={efficiencyData} unit="%" />
          </CardContent>
        </Card>
      </div>

      {/* Основные разделы */}
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Последние действия</CardTitle>
            <CardDescription>Недавние изменения в системе</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-snug">Иванов И.И. подал заявку на отпуск</p>
                  <p className="text-xs text-muted-foreground">2 часа назад</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-chart-2" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-snug">Создана новая задача «Обновление базы данных»</p>
                  <p className="text-xs text-muted-foreground">4 часа назад</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-chart-5" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium leading-snug">Петрова А.С. завершила проект</p>
                  <p className="text-xs text-muted-foreground">6 часов назад</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Gift className="h-4 w-4 shrink-0" />
              Дни рождения
            </CardTitle>
            <CardDescription>Ближайшие события</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingBirthdays.map((birthday, index) => (
                <div key={index} className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{birthday.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{birthday.department}</p>
                  </div>
                  <Badge variant="outline" className="shrink-0">
                    {birthday.date}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              Требует внимания
            </CardTitle>
            <CardDescription>Срочные задачи и дедлайны</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {urgentTasks.map((task, index) => (
                <div key={index} className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <p className="min-w-0 text-sm font-medium leading-snug">{task.title}</p>
                    <Badge
                      variant={
                        task.priority === "high"
                          ? "destructive"
                          : task.priority === "medium"
                            ? "default"
                            : "secondary"
                      }
                      className="shrink-0"
                    >
                      {task.priority === "high" ? "Высокий" : task.priority === "medium" ? "Средний" : "Низкий"}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 shrink-0" />
                    {task.deadline}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Быстрые действия</CardTitle>
            <CardDescription>Часто используемые функции</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {quickActions.map((action) => (
                <Button
                  key={action.label}
                  variant="outline"
                  className="flex h-auto min-h-20 flex-col gap-2 whitespace-normal bg-transparent px-2 py-3 text-center"
                >
                  <action.icon className="h-5 w-5 shrink-0" />
                  <span className="text-xs leading-tight sm:text-sm">{action.label}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Прогресс проектов</CardTitle>
            <CardDescription>Текущие активные проекты</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-5">
              {mockProjects.slice(0, 3).map((project) => (
                <div key={project.id}>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <p className="min-w-0 truncate text-sm font-medium" title={project.name}>
                      {project.name}
                    </p>
                    <span className="shrink-0 text-sm tabular-nums text-muted-foreground">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
