import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@fit/components/ui/card"
import { Badge } from "@fit/components/ui/badge"
import { Clock, Flame, Star } from "lucide-react"
import { db } from "@fit/lib/db"

// Mock data for workouts when database is not available
const mockWorkouts = [
  {
    id: "workout-cardio",
    title: "Быстрое кардио",
    slug: "workout-cardio",
    level: "beginner",
    duration: 30,
    calories: 250,
    imageUrl: "/demo/fitportal/workouts/cardio-cover.svg",
    category: { name: "Кардио" },
  },
  {
    id: "workout-strength",
    title: "Силовой взрыв",
    slug: "workout-strength",
    level: "intermediate",
    duration: 45,
    calories: 400,
    imageUrl: "/demo/fitportal/workouts/strength-cover.svg",
    category: { name: "Силовые" },
  },
  {
    id: "workout-flex",
    title: "Растяжка для всех",
    slug: "workout-flex",
    level: "beginner",
    duration: 20,
    calories: 100,
    imageUrl: "/demo/fitportal/workouts/flex-cover.svg",
    category: { name: "Гибкость" },
  },
  {
    id: "workout-hiit",
    title: "HIIT-интенсив",
    slug: "workout-hiit",
    level: "advanced",
    duration: 20,
    calories: 320,
    imageUrl: "/demo/fitportal/workouts/hiit-cover.svg",
    category: { name: "Кардио" },
  },
]

export default async function FeaturedWorkouts() {
  let workouts = mockWorkouts

  try {
    const data = await db.workout.findMany({
      take: 4,
      orderBy: { createdAt: 'desc' },
      include: {
        category: true,
      },
    })

    if (data.length > 0) {
      workouts = data.map(workout => ({
        id: workout.id,
        title: workout.title,
        slug: workout.id,
        level: workout.level,
        duration: workout.duration,
        calories: workout.calories,
        imageUrl: workout.image_url || "/demo/fitportal/workouts/cardio-cover.svg",
        category: workout.category ? { name: workout.category.name } : { name: "Тренировка" }
      }))
    }
  } catch (error) {
    console.error("Error fetching workouts:", error)
  }

  // Map workout levels to Russian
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

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {workouts.map((workout) => (
        <Link href={`/demo/fitportal/workouts/${workout.slug}`} key={workout.id} className="group min-w-0">
          <Card className="flex h-full flex-col overflow-hidden border border-emerald-100/80 bg-white shadow-md shadow-emerald-950/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/10 dark:border-emerald-900/40 dark:bg-emerald-950/40">
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src={workout.imageUrl || "/demo/fitportal/workouts/cardio-cover.svg"}
                alt={workout.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/0 to-transparent" />
              <Badge className="absolute right-3 top-3 border-0 bg-white/90 text-emerald-800 shadow-sm backdrop-blur hover:bg-white">
                {workout.category?.name || "Тренировка"}
              </Badge>
              <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                <Clock className="h-3.5 w-3.5" />
                {workout.duration} мин
              </span>
            </div>

            <CardContent className="flex flex-1 flex-col p-4">
              <h3 className="mb-2 line-clamp-2 min-h-[3.5rem] text-lg font-semibold leading-snug text-emerald-950 transition-colors group-hover:text-emerald-600 dark:text-emerald-50">
                {workout.title}
              </h3>

              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Flame className="h-3.5 w-3.5 text-orange-500" />
                  {workout.calories} ккал
                </span>
                <span
                  className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                    levelStyles[workout.level] || "bg-emerald-100 text-emerald-700 border-emerald-200"
                  }`}
                >
                  {levelMap[workout.level] || workout.level}
                </span>
              </div>

              <div className="mt-auto flex items-center justify-between border-t border-emerald-100/70 pt-3 dark:border-emerald-900/40">
                <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="flex -space-x-1.5">
                    <span className="h-5 w-5 rounded-full border-2 border-white bg-emerald-300 dark:border-emerald-950" />
                    <span className="h-5 w-5 rounded-full border-2 border-white bg-teal-400 dark:border-emerald-950" />
                    <span className="h-5 w-5 rounded-full border-2 border-white bg-lime-400 dark:border-emerald-950" />
                  </span>
                  12 участников
                </span>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-950 dark:text-emerald-50">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  4.8
                </span>
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
