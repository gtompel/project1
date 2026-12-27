"use client"

import { useEffect, useState } from "react"
import { Button } from "@fit/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@fit/components/ui/card"
import { Badge } from "@fit/components/ui/badge"
import { ArrowRight, CalendarDays, Salad, Sparkles, User } from "lucide-react"

interface NutritionPlan {
  id: string
  title: string
  description: string
  duration: number
  level: string
  isFree?: boolean
  image_url?: string
  user: {
    name: string
  }
}

const levelMap: Record<string, string> = {
  beginner: "Начинающий",
  intermediate: "Средний",
  advanced: "Продвинутый",
}

export default function NutritionPage() {
  const [plans, setPlans] = useState<NutritionPlan[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchPlans() {
      try {
        const response = await fetch("/api/demo/fitportal/nutrition")
        if (response.ok) {
          const data = await response.json()
          setPlans(data)
        }
      } catch (error) {
        console.error("Error fetching nutrition plans:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchPlans()
  }, [])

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
            <Salad className="h-3.5 w-3.5" />
            Планы питания
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">Питание</h1>
          <p className="mt-3 max-w-2xl text-emerald-50/85">
            Выберите подходящий план питания для ваших целей: снижение веса, набор массы или поддержание формы.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 md:py-12">
        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[0, 1].map((i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-2xl border border-emerald-100/70 bg-white/70 dark:border-emerald-900/40 dark:bg-emerald-950/30"
              />
            ))}
          </div>
        ) : plans.length === 0 ? (
          <div className="flex flex-col items-start gap-4">
            <p className="max-w-3xl text-muted-foreground">Раздел о питании в разработке...</p>
            <Button asChild className="min-h-11 bg-emerald-600 hover:bg-emerald-700">
              <Link href="/demo/fitportal">Вернуться на главную</Link>
            </Button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => (
              <Link
                href={`/demo/fitportal/nutrition/${plan.id}`}
                key={plan.id}
                className="group min-w-0 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <Card className="flex h-full flex-col overflow-hidden border border-emerald-100/80 bg-white shadow-md shadow-emerald-950/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/10 dark:border-emerald-900/40 dark:bg-emerald-950/40">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-50">
                    <Image
                      src={plan.image_url || "/demo/fitportal/plans/lose-cover.svg"}
                      alt={plan.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    <Badge
                      className={`absolute right-3 top-3 border-0 shadow-sm backdrop-blur hover:bg-white ${
                        plan.isFree ? "bg-emerald-500/95 text-white" : "bg-white/90 text-emerald-800"
                      }`}
                    >
                      {plan.isFree ? "Бесплатно" : "План"}
                    </Badge>
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-black/45 px-2.5 py-1 text-xs font-medium text-white backdrop-blur">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {plan.duration} дней
                    </span>
                  </div>

                  <CardContent className="flex flex-1 flex-col p-5">
                    <h2 className="mb-2 line-clamp-2 text-xl font-semibold leading-snug text-emerald-950 transition-colors group-hover:text-emerald-600 dark:text-emerald-50">
                      {plan.title}
                    </h2>
                    <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{plan.description}</p>

                    <div className="mt-auto space-y-3 border-t border-emerald-100/70 pt-4 dark:border-emerald-900/40">
                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                        <span className="inline-flex items-center gap-1">
                          <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                          {levelMap[plan.level] || plan.level}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <User className="h-3.5 w-3.5" />
                          {plan.user?.name || "Аноним"}
                        </span>
                      </div>
                      <Button asChild className="min-h-11 w-full bg-emerald-600 hover:bg-emerald-700">
                        <span>
                          Подробнее
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </span>
                      </Button>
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
