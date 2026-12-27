import { db } from "@fit/lib/db"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@fit/components/ui/card"
import { Badge } from "@fit/components/ui/badge"
import { ArrowRight, Clock, Flame, Sparkles } from "lucide-react"

const levelMap: Record<string, string> = {
  beginner: "Начинающий",
  intermediate: "Средний",
  advanced: "Продвинутый",
}

const levelStyles: Record<string, string> = {
  beginner: "bg-emerald-100 text-emerald-700 border-emerald-200",
  intermediate: "bg-amber-100 text-amber-700 border-amber-200",
  advanced: "bg-rose-100 text-rose-700 border-rose-200",
}

export default async function WorkoutsPage() {
  const workouts = await db.workout.findMany({
    include: {
      category: true,
      user: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/80 via-white to-white pb-16 dark:from-emerald-950/30 dark:via-background dark:to-background">
      <section className="relative overflow-hidden border-b border-emerald-100 bg-[#022c22] text-white dark:border-emerald-900/40">
        <div
          className="absolute inset-0 opacity-90"
          style={{
            background:
              "radial-gradient(800px 400px at 10% 0%, rgba(16,185,129,0.5), transparent 60%), radial-gradient(600px 400px at 90% 100%, rgba(20,184,166,0.4), transparent 60%), linear-gradient(135deg, #022c22, #064e3b 60%, #065f46)",
          }}
        />
        <div className="container relative mx-auto px-4 py-12 md:py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-emerald-100">
            <Sparkles className="h-3.5 w-3.5" />
            Программы тренировок
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">Тренировки</h1>
          <p className="mt-3 max-w-2xl text-emerald-50/85">
            Подберите программу под свой уровень и цель: кардио, силовые, гибкость и интервальные тренировки.
          </p>
          <p className="mt-4 text-sm text-emerald-100/70">Всего доступно: {workouts.length}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 md:py-12">
        {workouts.length === 0 ? (
          <p className="text-muted-foreground">Тренировки пока не добавлены</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workouts.map((workout) => (
              <Link
                href={`/demo/fitportal/workouts/${workout.id}`}
                key={workout.id}
                className="group min-w-0 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <Card className="flex h-full flex-col overflow-hidden border border-emerald-100/80 bg-white shadow-md shadow-emerald-950/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/10 dark:border-emerald-900/40 dark:bg-emerald-950/40">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    {workout.image_url && (
                      <Image
                        src={workout.image_url}
                        alt={workout.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    <Badge className="absolute right-3 top-3 border-0 bg-white/90 text-emerald-800 shadow-sm backdrop-blur hover:bg-white">
                      {workout.category?.name || "Без категории"}
                    </Badge>
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                      <Clock className="h-3.5 w-3.5" />
                      {workout.duration} мин
                    </span>
                  </div>

                  <CardContent className="flex flex-1 flex-col p-5">
                    <h2 className="mb-2 line-clamp-2 text-xl font-semibold leading-snug text-emerald-950 transition-colors group-hover:text-emerald-600 dark:text-emerald-50">
                      {workout.title}
                    </h2>
                    <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                      {workout.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between gap-3 border-t border-emerald-100/70 pt-4 dark:border-emerald-900/40">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span
                          className={`inline-flex items-center rounded-full border px-2 py-0.5 font-medium ${
                            levelStyles[workout.level] || "border-emerald-200 bg-emerald-100 text-emerald-700"
                          }`}
                        >
                          {levelMap[workout.level] || workout.level}
                        </span>
                        {workout.calories && (
                          <span className="inline-flex items-center gap-1">
                            <Flame className="h-3.5 w-3.5 text-orange-500" />
                            {workout.calories} ккал
                          </span>
                        )}
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-emerald-700 transition-transform group-hover:translate-x-0.5 dark:text-emerald-300">
                        Открыть
                        <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
