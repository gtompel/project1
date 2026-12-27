import { redirect } from "next/navigation"
import { db } from "@fit/lib/db"
import { format } from "date-fns"
import { ru } from "date-fns/locale"
import { Button } from "@fit/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { Badge } from "@fit/components/ui/badge"
import { ArrowLeft, ArrowRight, Clock, Flame, Sparkles, User } from "lucide-react"

interface WorkoutPageProps {
  params: Promise<{ workoutId: string }>
}

const levelMap: Record<string, string> = {
  beginner: "Начинающий",
  intermediate: "Средний",
  advanced: "Продвинутый",
}

export default async function WorkoutPage({ params }: WorkoutPageProps) {
  const resolvedParams = await params

  const workout = await db.workout.findUnique({
    where: {
      id: resolvedParams.workoutId,
    },
    include: {
      user: {
        select: {
          name: true,
        },
      },
      category: true,
    },
  })

  if (!workout) {
    redirect("/demo/fitportal/workouts")
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/80 via-white to-white pb-16 dark:from-emerald-950/30 dark:via-background dark:to-background">
      <div className="container mx-auto px-4 py-8">
        <Button asChild variant="ghost" className="mb-6 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 dark:text-emerald-300">
          <Link href="/demo/fitportal/workouts">
            <ArrowLeft className="mr-2 h-4 w-4" />
            К списку тренировок
          </Link>
        </Button>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-lg shadow-emerald-950/5 dark:border-emerald-900/40 dark:bg-emerald-950/40">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={workout.image_url || "/demo/fitportal/workouts/cardio-cover.svg"}
                alt={workout.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                <Badge className="mb-2 border-0 bg-white/90 text-emerald-800 hover:bg-white">
                  {workout.category?.name || "Тренировка"}
                </Badge>
                <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl">{workout.title}</h1>
              </div>
            </div>
            <div className="prose max-w-none p-6 dark:prose-invert">
              <div dangerouslySetInnerHTML={{ __html: workout.description }} />
            </div>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm dark:border-emerald-900/40 dark:bg-emerald-950/40">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-200">
                  <Clock className="h-4 w-4" />
                </span>
                <p className="mt-3 text-2xl font-bold text-emerald-950 dark:text-emerald-50">{workout.duration} мин</p>
                <p className="text-sm text-muted-foreground">Длительность</p>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm dark:border-emerald-900/40 dark:bg-emerald-950/40">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600 dark:bg-orange-900/50 dark:text-orange-200">
                  <Flame className="h-4 w-4" />
                </span>
                <p className="mt-3 text-2xl font-bold text-emerald-950 dark:text-emerald-50">{workout.calories} ккал</p>
                <p className="text-sm text-muted-foreground">Сожжено</p>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm dark:border-emerald-900/40 dark:bg-emerald-950/40">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-teal-100 text-teal-700 dark:bg-teal-900/50 dark:text-teal-200">
                  <Sparkles className="h-4 w-4" />
                </span>
                <p className="mt-3 text-2xl font-bold text-emerald-950 dark:text-emerald-50">
                  {levelMap[workout.level] || workout.level}
                </p>
                <p className="text-sm text-muted-foreground">Уровень</p>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm dark:border-emerald-900/40 dark:bg-emerald-950/40">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-lime-100 text-lime-700 dark:bg-lime-900/50 dark:text-lime-200">
                  <User className="h-4 w-4" />
                </span>
                <p className="mt-3 truncate text-lg font-bold text-emerald-950 dark:text-emerald-50">
                  {workout.user?.name || "Аноним"}
                </p>
                <p className="text-sm text-muted-foreground">Автор</p>
              </div>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm dark:border-emerald-900/40 dark:bg-emerald-950/40">
              <p className="text-sm text-muted-foreground">
                Создано: {format(new Date(workout.createdAt), "d MMMM yyyy", { locale: ru })}
              </p>
              <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                <Button asChild className="min-h-11 flex-1 bg-emerald-600 hover:bg-emerald-700">
                  <Link href="/demo/fitportal/free">
                    Начать тренировку
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" className="min-h-11 flex-1 border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white">
                  <Link href="/demo/fitportal/nutrition">Планы питания</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
} 