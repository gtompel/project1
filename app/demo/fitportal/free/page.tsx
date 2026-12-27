import { db } from "@fit/lib/db"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@fit/components/ui/tabs"
import { Card, CardContent } from "@fit/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@fit/components/ui/button"
import { Badge } from "@fit/components/ui/badge"
import { ArrowRight, BookOpen, Clock, Dumbbell, Flame, Gift, Salad } from "lucide-react"

export default async function FreePage() {
  const [workouts, plans, posts] = await Promise.all([
    db.workout.findMany({
      where: { isFree: true },
      include: { category: true },
    }),
    db.plan.findMany({
      where: { isFree: true },
      include: { user: true },
    }),
    db.post.findMany({
      where: { isFree: true },
      include: { user: true },
    }),
  ])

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
        <div className="container relative mx-auto px-4 py-12 md:py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-emerald-100">
            <Gift className="h-3.5 w-3.5" />
            Без регистрации
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">Бесплатные материалы</h1>
          <p className="mt-3 max-w-2xl text-emerald-50/85">
            Открытые тренировки, планы питания и статьи — начните заниматься прямо сейчас.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 md:py-12">
        <Tabs defaultValue="workouts" className="w-full space-y-6">
          <TabsList className="flex h-auto w-full flex-wrap justify-start gap-2 rounded-2xl border border-emerald-100 bg-white p-1.5 shadow-sm dark:border-emerald-900/40 dark:bg-emerald-950/40">
            <TabsTrigger value="workouts" className="gap-2 rounded-xl px-4 py-2 data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
              <Dumbbell className="h-4 w-4" />
              Тренировки
              <span className="rounded-full bg-black/5 px-1.5 text-xs dark:bg-white/10">{workouts.length}</span>
            </TabsTrigger>
            <TabsTrigger value="nutrition" className="gap-2 rounded-xl px-4 py-2 data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
              <Salad className="h-4 w-4" />
              Питание
              <span className="rounded-full bg-black/5 px-1.5 text-xs dark:bg-white/10">{plans.length}</span>
            </TabsTrigger>
            <TabsTrigger value="blog" className="gap-2 rounded-xl px-4 py-2 data-[state=active]:bg-emerald-600 data-[state=active]:text-white">
              <BookOpen className="h-4 w-4" />
              Блог
              <span className="rounded-full bg-black/5 px-1.5 text-xs dark:bg-white/10">{posts.length}</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="workouts">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {workouts.map((workout) => (
                <Link
                  key={workout.id}
                  href={`/demo/fitportal/workouts/${workout.id}`}
                  className="group min-w-0 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <Card className="flex h-full flex-col overflow-hidden border border-emerald-100/80 bg-white shadow-md shadow-emerald-950/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:flex-row dark:border-emerald-900/40 dark:bg-emerald-950/40">
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-44">
                      <Image
                        src={workout.image_url || "/demo/fitportal/workouts/cardio-cover.svg"}
                        alt={workout.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 200px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <CardContent className="flex flex-1 flex-col justify-between gap-3 p-5">
                      <div>
                        <Badge className="mb-2 border-0 bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/60 dark:text-emerald-200">
                          {workout.category?.name}
                        </Badge>
                        <h2 className="text-lg font-semibold leading-snug text-emerald-950 dark:text-emerald-50">
                          {workout.title}
                        </h2>
                        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{workout.description}</p>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="inline-flex items-center gap-3 text-muted-foreground">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5" />
                            {workout.duration} мин
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Flame className="h-3.5 w-3.5 text-orange-500" />
                            {workout.calories} ккал
                          </span>
                        </span>
                        <ArrowRight className="h-4 w-4 text-emerald-600 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="nutrition">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {plans.map((plan) => (
                <Link
                  key={plan.id}
                  href={`/demo/fitportal/nutrition/${plan.id}`}
                  className="group min-w-0 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <Card className="flex h-full flex-col overflow-hidden border border-emerald-100/80 bg-white shadow-md shadow-emerald-950/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:flex-row dark:border-emerald-900/40 dark:bg-emerald-950/40">
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-44">
                      <Image
                        src={plan.image_url || "/demo/fitportal/plans/lose-cover.svg"}
                        alt={plan.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 200px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <CardContent className="flex flex-1 flex-col justify-between gap-3 p-5">
                      <div>
                        <Badge className="mb-2 border-0 bg-lime-100 text-lime-700 hover:bg-lime-100 dark:bg-lime-900/50 dark:text-lime-200">
                          {plan.duration} дней
                        </Badge>
                        <h2 className="text-lg font-semibold leading-snug text-emerald-950 dark:text-emerald-50">
                          {plan.title}
                        </h2>
                        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{plan.description}</p>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{plan.user?.name || "FitPortal"}</span>
                        <ArrowRight className="h-4 w-4 text-emerald-600 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="blog">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {posts.map((post) => (
                <Link
                  key={post.id}
                  href={`/demo/fitportal/blog/${post.id}`}
                  className="group min-w-0 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                >
                  <Card className="flex h-full flex-col overflow-hidden border border-emerald-100/80 bg-white shadow-md shadow-emerald-950/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl sm:flex-row dark:border-emerald-900/40 dark:bg-emerald-950/40">
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-44">
                      <Image
                        src={post.image_url || "/demo/fitportal/blog/home-cover.svg"}
                        alt={post.title}
                        fill
                        sizes="(max-width: 640px) 100vw, 200px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <CardContent className="flex flex-1 flex-col justify-between gap-3 p-5">
                      <div>
                        <Badge className="mb-2 border-0 bg-emerald-100 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/60 dark:text-emerald-200">
                          Бесплатно
                        </Badge>
                        <h2 className="text-lg font-semibold leading-snug text-emerald-950 dark:text-emerald-50">
                          {post.title}
                        </h2>
                        <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{post.content}</p>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">{post.user?.name || "FitPortal"}</span>
                        <ArrowRight className="h-4 w-4 text-emerald-600 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-10 flex justify-center">
          <Button asChild variant="outline" className="border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white">
            <Link href="/demo/fitportal">
              На главную
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
