import { db } from "@fit/lib/db"
import { redirect } from "next/navigation"
import Link from "next/link"
import { Button } from "@fit/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@fit/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@fit/components/ui/tabs"
import { ArrowRight, Calendar, Dumbbell, LineChart, ListChecks, Trophy, User } from "lucide-react"
import { getServerSession } from "next-auth"
import { authOptions } from "@fit/lib/auth"

export const revalidate = 3600

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect("/demo/fitportal/login")
  }

  const user = await db.user.findUnique({
    where: {
      email: session.user.email!
    },
    include: {
      workouts: true,
      plans: true
    }
  })

  if (!user) {
    redirect("/demo/fitportal/login")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/80 via-white to-white pb-16 dark:from-emerald-950/30 dark:via-background dark:to-background">
      <section className="relative overflow-hidden border-b border-emerald-100 bg-[#022c22] text-white dark:border-emerald-900/40">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background:
              "radial-gradient(800px 400px at 15% 0%, rgba(16,185,129,0.5), transparent 60%), radial-gradient(600px 400px at 90% 100%, rgba(20,184,166,0.4), transparent 60%), linear-gradient(135deg, #022c22, #064e3b 60%, #065f46)",
          }}
        />
        <div className="container relative mx-auto px-4 py-10 md:py-14">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-200">Личный кабинет</p>
              <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Привет, {user.name || "гость"}!
              </h1>
              <p className="mt-2 text-emerald-50/85">Здесь собраны ваши тренировки, планы и профиль.</p>
            </div>
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-2xl font-bold uppercase backdrop-blur">
              {(user.name || user.email || "FP").substring(0, 2)}
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="border-emerald-100/80 shadow-sm dark:border-emerald-900/40">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Тренировки</CardTitle>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200">
                <Dumbbell className="h-4 w-4" />
              </span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{(user.workouts ?? []).length}</div>
              <p className="text-xs text-muted-foreground">Завершенных тренировок</p>
            </CardContent>
          </Card>

          <Card className="border-emerald-100/80 shadow-sm dark:border-emerald-900/40">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Планы</CardTitle>
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-lime-100 text-lime-700 dark:bg-lime-900/50 dark:text-lime-200">
                <Calendar className="h-4 w-4" />
              </span>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{(user.plans ?? []).length}</div>
              <p className="text-xs text-muted-foreground">Активных планов</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8">
          <Tabs defaultValue="profile" className="w-full">
            <TabsList className="mb-4 flex h-auto w-full flex-wrap justify-start gap-2 rounded-2xl border border-emerald-100 bg-white p-1.5 shadow-sm dark:border-emerald-900/40 dark:bg-emerald-950/40">
              <TabsTrigger value="profile" className="gap-2 rounded-xl px-4 py-2 data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                <User className="h-4 w-4" />
                Профиль
              </TabsTrigger>
              <TabsTrigger value="workouts" className="gap-2 rounded-xl px-4 py-2 data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                <Dumbbell className="h-4 w-4" />
                Тренировки
              </TabsTrigger>
              <TabsTrigger value="plans" className="gap-2 rounded-xl px-4 py-2 data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
                <ListChecks className="h-4 w-4" />
                Планы
              </TabsTrigger>
            </TabsList>

            <TabsContent value="profile">
              <Card className="border-emerald-100/80 shadow-sm dark:border-emerald-900/40">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5 text-emerald-600" />
                    Информация о профиле
                  </CardTitle>
                  <CardDescription>Управление личными данными</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-xl border border-emerald-100/70 bg-emerald-50/50 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/30">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-600">Имя</h3>
                      <p className="mt-1 text-base font-medium text-emerald-950 dark:text-emerald-50">{user.name}</p>
                    </div>
                    <div className="rounded-xl border border-emerald-100/70 bg-emerald-50/50 p-4 dark:border-emerald-900/40 dark:bg-emerald-950/30">
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-600">Email</h3>
                      <p className="mt-1 truncate text-base font-medium text-emerald-950 dark:text-emerald-50">{user.email}</p>
                    </div>
                  </div>
                  <Button className="mt-4 min-h-11 bg-emerald-600 hover:bg-emerald-700">Редактировать профиль</Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="workouts">
              <Card className="border-emerald-100/80 shadow-sm dark:border-emerald-900/40">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-emerald-600" />
                    История тренировок
                  </CardTitle>
                  <CardDescription>Список завершенных тренировок</CardDescription>
                </CardHeader>
                <CardContent>
                  {(user.workouts ?? []).length > 0 ? (
                    <div className="space-y-3">
                      {(user.workouts ?? []).map((workout) => (
                        <div
                          key={workout.id}
                          className="flex flex-col gap-3 rounded-xl border border-emerald-100/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-emerald-900/40"
                        >
                          <div className="min-w-0">
                            <h3 className="truncate font-medium">{workout.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {workout.duration} мин • {workout.level}
                            </p>
                          </div>
                          <Button variant="outline" size="sm" className="min-h-10 shrink-0 border-emerald-600 text-emerald-700 hover:bg-emerald-50">
                            Повторить
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-start gap-3">
                      <p className="text-sm text-muted-foreground">У вас пока нет завершенных тренировок</p>
                      <Button asChild size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                        <Link href="/demo/fitportal/workouts">
                          Выбрать тренировку
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="plans">
              <Card className="border-emerald-100/80 shadow-sm dark:border-emerald-900/40">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <LineChart className="h-5 w-5 text-emerald-600" />
                    Активные планы
                  </CardTitle>
                  <CardDescription>Ваши текущие планы тренировок</CardDescription>
                </CardHeader>
                <CardContent>
                  {(user.plans ?? []).length > 0 ? (
                    <div className="space-y-3">
                      {(user.plans ?? []).map((plan) => (
                        <div
                          key={plan.id}
                          className="flex flex-col gap-3 rounded-xl border border-emerald-100/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-emerald-900/40"
                        >
                          <div className="min-w-0">
                            <h3 className="truncate font-medium">{plan.title}</h3>
                            <p className="text-sm text-muted-foreground">
                              {new Date(plan.startDate ?? plan.createdAt).toLocaleDateString()} —{" "}
                              {new Date(plan.endDate ?? plan.updatedAt).toLocaleDateString()}
                            </p>
                          </div>
                          <Button variant="outline" size="sm" className="min-h-10 shrink-0 border-emerald-600 text-emerald-700 hover:bg-emerald-50">
                            Подробнее
                          </Button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-start gap-3">
                      <p className="text-sm text-muted-foreground">У вас пока нет активных планов</p>
                      <Button asChild size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                        <Link href="/demo/fitportal/nutrition">
                          Выбрать план питания
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
