import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@hr/components/ui/card"
import { Button } from "@hr/components/ui/button"
import { Badge } from "@hr/components/ui/badge"
import { Download, TrendingUp, Users, Calendar, CheckSquare } from "lucide-react"
import { mockEmployees, mockLeaves, mockTasks, chartData } from "@hr/lib/mock-data"
import { BarChart, DonutChart, HBarChart, LineChart } from "@hr/components/charts"

export default function ReportsPage() {

  // Резервные данные на случай, если chartData пустой
  const departmentData =
    chartData.employeesByDepartment?.length > 0
      ? chartData.employeesByDepartment
      : [
          { department: "IT", count: 15 },
          { department: "HR", count: 8 },
          { department: "Финансы", count: 12 },
          { department: "Маркетинг", count: 10 },
          { department: "Продажи", count: 18 },
        ]

  const leaveTypesData =
    chartData.leaveTypes?.length > 0
      ? chartData.leaveTypes
      : [
          { type: "Ежегодный", count: 25, fill: "#8b5cf6" },
          { type: "Больничный", count: 12, fill: "#a855f7" },
          { type: "Декретный", count: 5, fill: "#ec4899" },
          { type: "Учебный", count: 8, fill: "#f59e0b" },
          { type: "Без содержания", count: 3, fill: "#10b981" },
        ]

  const hiringData =
    chartData.hiringTrend?.length > 0
      ? chartData.hiringTrend
      : [
          { month: "Янв", hired: 5, fired: 2 },
          { month: "Фев", hired: 8, fired: 1 },
          { month: "Мар", hired: 12, fired: 3 },
          { month: "Апр", hired: 6, fired: 4 },
          { month: "Май", hired: 9, fired: 2 },
          { month: "Июн", hired: 15, fired: 1 },
        ]

  const salaryData =
    chartData.salaryByDepartment?.length > 0
      ? chartData.salaryByDepartment
      : [
          { department: "IT", avgSalary: 120000 },
          { department: "HR", avgSalary: 80000 },
          { department: "Финансы", avgSalary: 95000 },
          { department: "Маркетинг", avgSalary: 75000 },
          { department: "Продажи", avgSalary: 85000 },
        ]

  const performanceData =
    chartData.performanceOverTime?.length > 0
      ? chartData.performanceOverTime
      : [
          { week: "Нед 1", productivity: 85, quality: 92 },
          { week: "Нед 2", productivity: 88, quality: 89 },
          { week: "Нед 3", productivity: 92, quality: 94 },
          { week: "Нед 4", productivity: 87, quality: 91 },
          { week: "Нед 5", productivity: 90, quality: 88 },
          { week: "Нед 6", productivity: 94, quality: 95 },
        ]

  const efficiencyData =
    chartData.departmentEfficiency?.length > 0
      ? chartData.departmentEfficiency
      : [
          { department: "IT", efficiency: 92 },
          { department: "HR", efficiency: 88 },
          { department: "Финансы", efficiency: 85 },
          { department: "Маркетинг", efficiency: 78 },
          { department: "Продажи", efficiency: 82 },
        ]


  const totalEmployees = mockEmployees.length
  const activeEmployees = mockEmployees.filter((emp) => emp.status === "active").length
  const pendingLeaves = mockLeaves.filter((leave) => leave.status === "pending").length
  const completedTasks = mockTasks.filter((task) => task.status === "completed").length

  const piePalette = ["#3b82f6", "#ef4444", "#f59e0b", "#8b5cf6", "#10b981"]

  const totalLeaveDays = mockLeaves.reduce((sum, leave) => sum + leave.days, 0)
  const avgLeaveDays = mockLeaves.length ? Math.round(totalLeaveDays / mockLeaves.length) : 0
  const approvedLeavesPercent = mockLeaves.length
    ? Math.round((mockLeaves.filter((leave) => leave.status === "approved").length / mockLeaves.length) * 100)
    : 0
  const completionPercent = mockTasks.length ? Math.round((completedTasks / mockTasks.length) * 100) : 0

  return (
    <div className="mx-auto w-full max-w-[1600px] px-1 sm:px-2 lg:px-4">
      {/* Заголовок */}
      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold text-primary sm:text-3xl">Отчеты и аналитика</h1>
          <p className="mt-2 text-muted-foreground">Статистика и аналитика по HR процессам</p>
        </div>
        <Button className="w-full shrink-0 bg-secondary text-secondary-foreground hover:bg-secondary/90 sm:w-auto">
          <Download className="mr-2 h-4 w-4" />
          Экспорт отчета
        </Button>
      </div>

      {/* Основные метрики */}
      <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-tight">Всего сотрудников</CardTitle>
            <Users className="h-4 w-4 shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEmployees}</div>
            <p className="flex items-center gap-1 text-xs text-green-600">
              <TrendingUp className="h-3 w-3 shrink-0" />
              +12% с прошлого месяца
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-tight">Активные сотрудники</CardTitle>
            <Users className="h-4 w-4 shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{activeEmployees}</div>
            <p className="text-xs text-muted-foreground">
              {totalEmployees ? Math.round((activeEmployees / totalEmployees) * 100) : 0}% от общего числа
            </p>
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
            <CardTitle className="text-sm font-medium leading-tight">Завершенные задачи</CardTitle>
            <CheckSquare className="h-4 w-4 shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedTasks}</div>
            <p className="text-xs text-muted-foreground">{completionPercent}% от всех задач</p>
          </CardContent>
        </Card>
      </div>

      {/* Графики */}
      <div className="mb-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Распределение по отделам</CardTitle>
            <CardDescription>Количество сотрудников в каждом отделе</CardDescription>
          </CardHeader>
          <CardContent className="min-w-0">
            <BarChart
              data={departmentData.map((d) => ({
                label: d.department,
                value: d.count,
                color: (d as { fill?: string }).fill || "#8b5cf6",
              }))}
            />
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Типы отпусков</CardTitle>
            <CardDescription>Распределение заявок по типам</CardDescription>
          </CardHeader>
          <CardContent className="min-w-0">
            <DonutChart
              data={leaveTypesData.map((d: { type: string; count: number; fill?: string }, i: number) => ({
                label: d.type,
                value: d.count,
                color: d.fill || piePalette[i % piePalette.length],
              }))}
            />
          </CardContent>
        </Card>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Динамика найма и увольнений</CardTitle>
            <CardDescription>Изменения штата по месяцам</CardDescription>
          </CardHeader>
          <CardContent className="min-w-0">
            <LineChart
              data={hiringData}
              xKey="month"
              series={[
                { key: "hired", label: "Принято", color: "#10b981" },
                { key: "fired", label: "Уволено", color: "#ef4444" },
              ]}
            />
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Распределение зарплат</CardTitle>
            <CardDescription>Средняя зарплата по отделам</CardDescription>
          </CardHeader>
          <CardContent className="min-w-0">
            <HBarChart
              data={salaryData.map((d) => ({ label: d.department, value: d.avgSalary, color: "#f59e0b" }))}
              unit="₽"
            />
          </CardContent>
        </Card>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Производительность по неделям</CardTitle>
            <CardDescription>Показатели продуктивности и качества</CardDescription>
          </CardHeader>
          <CardContent className="min-w-0">
            <LineChart
              data={performanceData}
              xKey="week"
              series={[
                { key: "productivity", label: "Продуктивность", color: "#8b5cf6" },
                { key: "quality", label: "Качество", color: "#10b981" },
              ]}
              unit="%"
            />
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Эффективность отделов</CardTitle>
            <CardDescription>Средний показатель эффективности (%)</CardDescription>
          </CardHeader>
          <CardContent className="min-w-0">
            <BarChart
              data={efficiencyData.map((d) => ({ label: d.department, value: d.efficiency, color: "#ec4899" }))}
              unit="%"
            />
          </CardContent>
        </Card>
      </div>

      {/* Детальные отчеты */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Топ исполнители</CardTitle>
            <CardDescription>Сотрудники с наибольшим количеством завершенных задач</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockEmployees.slice(0, 3).map((employee, index) => {
                const completedTasksCount = mockTasks.filter(
                  (task) => task.assigneeId === employee.id && task.status === "completed",
                ).length

                return (
                  <div key={employee.id} className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-3">
                      <Badge variant="outline" className="shrink-0">
                        {index + 1}
                      </Badge>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">
                          {employee.firstName} {employee.lastName}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">{employee.position}</p>
                      </div>
                    </div>
                    <Badge className="shrink-0">{completedTasksCount} задач</Badge>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Статистика отпусков</CardTitle>
            <CardDescription>Анализ использования отпусков</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-muted-foreground">Всего дней отпуска:</span>
                <span className="shrink-0 font-medium">{totalLeaveDays}</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-muted-foreground">Средняя продолжительность:</span>
                <span className="shrink-0 font-medium">{avgLeaveDays} дней</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-muted-foreground">Одобрено заявок:</span>
                <span className="shrink-0 font-medium">{approvedLeavesPercent}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>Производительность</CardTitle>
            <CardDescription>Общие показатели эффективности</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-muted-foreground">Завершено задач:</span>
                <span className="shrink-0 font-medium">
                  {completedTasks}/{mockTasks.length}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-muted-foreground">Процент выполнения:</span>
                <span className="shrink-0 font-medium text-green-600">{completionPercent}%</span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm text-muted-foreground">Активных проектов:</span>
                <span className="shrink-0 font-medium">2</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
