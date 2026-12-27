import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Dumbbell, HeartPulse, Salad, Sparkles, Timer, TrendingUp, Trophy, Users } from "lucide-react"
import { Button } from "@fit/components/ui/button"
import { Card, CardContent } from "@fit/components/ui/card"
import FeaturedWorkouts from "@fit/components/featured-workouts"
import LatestArticles from "@fit/components/latest-articles"

const features = [
  {
    icon: Dumbbell,
    title: "Персонализированные тренировки",
    text: "Планы под цель, уровень подготовки и длительность занятия — от быстрого кардио до силового комплекса.",
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    icon: Salad,
    title: "Советы по питанию",
    text: "Готовые планы рациона для снижения веса и набора массы с понятными рекомендациями на каждый день.",
    gradient: "from-lime-500 to-emerald-600",
  },
  {
    icon: Users,
    title: "Личный кабинет",
    text: "После гостевого входа доступны кабинет, планировщик, история тренировок и админ-раздел.",
    gradient: "from-teal-500 to-cyan-500",
  },
]

const stats = [
  { value: "4+", label: "программы тренировок" },
  { value: "3", label: "уровня подготовки" },
  { value: "24/7", label: "доступ к материалам" },
]

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#022c22] text-white">
        <div
          className="absolute inset-0 -z-10 opacity-90"
          style={{
            background:
              "radial-gradient(900px 500px at 15% -10%, rgba(16,185,129,0.55), transparent 60%), radial-gradient(700px 500px at 95% 20%, rgba(20,184,166,0.45), transparent 60%), linear-gradient(135deg, #022c22 0%, #064e3b 55%, #065f46 100%)",
          }}
        />
        <div
          className="absolute inset-0 -z-10 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />

        <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-emerald-100 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5" />
                Демо-портал фитнеса
              </span>
              <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
                Превратите свою жизнь в{" "}
                <span className="bg-gradient-to-r from-emerald-300 via-lime-300 to-teal-200 bg-clip-text text-transparent">
                  историю успеха
                </span>
              </h1>
              <p className="max-w-xl text-base text-emerald-50/85 sm:text-lg">
                Тренировки, питание, блог и планировщик в одном демо-кабинете. Материалы открыты без регистрации, а
                гостевой вход показывает личный кабинет и админ-панель.
              </p>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  size="lg"
                  className="min-h-12 bg-white text-emerald-800 shadow-lg shadow-emerald-950/30 hover:bg-emerald-50"
                >
                  <Link href="/demo/fitportal/free">
                    Начать бесплатно
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="min-h-12 border-white/30 bg-white/10 text-white hover:bg-white/20"
                >
                  <Link href="/demo/fitportal/workouts">Наши программы</Link>
                </Button>
              </div>

              <dl className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="text-2xl font-bold text-white sm:text-3xl">{stat.value}</dt>
                    <dd className="mt-1 text-xs text-emerald-100/70 sm:text-sm">{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-emerald-400/30 to-teal-300/10 blur-2xl" />
              <div className="relative aspect-square overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-emerald-500/30 to-teal-400/10 shadow-2xl">
                <Image
                  src="/demo/fitportal/Man.png"
                  alt="Тренировка FitPortal"
                  fill
                  sizes="(max-width: 1024px) 90vw, 480px"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#022c22]/70 via-transparent to-transparent" />
              </div>

              <div className="absolute -left-3 bottom-6 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#022c22]/80 p-3 pr-5 shadow-xl backdrop-blur sm:-left-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400/20 text-emerald-300">
                  <TrendingUp className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">−4.2 кг за месяц</p>
                  <p className="text-xs text-emerald-100/70">средний результат плана</p>
                </div>
              </div>

              <div className="absolute -right-2 top-6 flex items-center gap-3 rounded-2xl border border-white/15 bg-[#022c22]/80 p-3 pr-5 shadow-xl backdrop-blur sm:-right-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-400/20 text-teal-200">
                  <HeartPulse className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold">Тренировка завершена</p>
                  <p className="text-xs text-emerald-100/70">320 ккал сожжено</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Преимущества */}
      <section className="w-full bg-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-600">Возможности</p>
            <h2 className="mt-3 text-3xl font-bold text-emerald-950 md:text-4xl">Всё, что нужно для тренировок</h2>
            <p className="mt-4 text-muted-foreground">
              Портал объединяет программы, питание и статьи, чтобы демо можно было пройти от главной до кабинета.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <Card
                key={feature.title}
                className="group relative overflow-hidden border-emerald-100/70 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <CardContent className="space-y-4 p-6">
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} text-white shadow-lg shadow-emerald-500/20`}
                  >
                    <feature.icon className="h-6 w-6" />
                  </span>
                  <h3 className="text-xl font-semibold leading-snug text-emerald-950">{feature.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
                </CardContent>
                <div className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-emerald-500 to-teal-400 transition-transform duration-300 group-hover:scale-x-100" />
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Популярные тренировки */}
      <section className="w-full bg-emerald-50/60 py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-600">Программы</p>
              <h2 className="mt-2 text-3xl font-bold text-emerald-950 md:text-4xl">Популярные тренировки</h2>
              <p className="mt-2 text-muted-foreground">Коллекция программ для разных уровней подготовки.</p>
            </div>
            <Button
              asChild
              variant="outline"
              className="shrink-0 border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white"
            >
              <Link href="/demo/fitportal/workouts">
                Смотреть все тренировки
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <FeaturedWorkouts />
        </div>
      </section>

      {/* Последние статьи */}
      <section className="w-full bg-white py-14 md:py-20">
        <div className="container mx-auto px-4">
          <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-600">Блог</p>
              <h2 className="mt-2 text-3xl font-bold text-emerald-950 md:text-4xl">Последние статьи</h2>
              <p className="mt-2 text-muted-foreground">Материалы о тренировках, питании и привычках.</p>
            </div>
            <Button
              asChild
              variant="outline"
              className="shrink-0 border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white"
            >
              <Link href="/demo/fitportal/blog">
                Все статьи
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <LatestArticles />
        </div>
      </section>

      {/* CTA */}
      <section className="relative isolate overflow-hidden bg-emerald-900 py-16 text-center text-white md:py-20">
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(700px 400px at 20% 0%, rgba(52,211,153,0.45), transparent 60%), radial-gradient(600px 400px at 85% 100%, rgba(20,184,166,0.4), transparent 60%), linear-gradient(135deg, #064e3b, #065f46 60%, #047857)",
          }}
        />
        <div className="container mx-auto space-y-5 px-4">
          <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-emerald-200">
            <Trophy className="h-6 w-6" />
          </span>
          <h2 className="text-3xl font-bold md:text-4xl">Готовы начать?</h2>
          <p className="mx-auto max-w-xl text-emerald-50/85">
            Откройте бесплатные материалы или войдите как гость, чтобы посмотреть кабинет и планировщик.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
            <Button asChild size="lg" className="min-h-12 bg-white text-emerald-800 hover:bg-emerald-50">
              <Link href="/demo/fitportal/free">
                <Timer className="mr-2 h-4 w-4" />
                Начать бесплатно
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="min-h-12 border-white/30 bg-transparent text-white hover:bg-white/10"
            >
              <Link href="/demo/fitportal/login">Войти как гость</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
