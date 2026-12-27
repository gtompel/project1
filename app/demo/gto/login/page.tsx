"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { LoginForm } from "@gto/components/auth/login-form"
import { getCurrentUser } from "@gto/lib/storage"
import { Award, Medal, ShieldCheck, Target, UserRound } from "lucide-react"

const advantages = [
  {
    icon: ShieldCheck,
    title: "Гостевой вход",
    text: "Открывает все разделы демо, включая настройки справочников.",
  },
  {
    icon: Target,
    title: "Быстрый учёт",
    text: "Протоколы, фильтры, сортировка и экспорт в CSV в пару кликов.",
  },
  {
    icon: Medal,
    title: "Справочники",
    text: "Виды испытаний, уровни, звания и маппинг текстовых результатов.",
  },
]

export default function LoginPage() {
  const router = useRouter()

  useEffect(() => {
    const user = getCurrentUser()
    if (user) {
      router.push("/demo/gto")
    }
  }, [router])

  return (
    <div className="relative min-h-[calc(100vh-3rem)] overflow-hidden bg-background p-4 md:p-8">
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#d6a03a]/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#c7422f]/20 blur-3xl" />

      <div className="relative mx-auto grid w-full max-w-5xl items-center gap-8 py-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="hidden lg:flex flex-col gap-6 rounded-[32px] p-8 text-white gto-hero">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f1c166] to-[#d6a03a] text-[#050f24] shadow-lg shadow-[#d6a03a]/30">
              <Award className="h-7 w-7" />
            </span>
            <div>
              <p className="text-[11px] uppercase tracking-[0.35em] text-white/60">федеральная дирекция</p>
              <p className="text-xl font-semibold">Протоколы ГТО</p>
            </div>
          </div>

          <div className="space-y-3">
            <h1 className="text-3xl font-semibold leading-tight">
              Цифровая платформа учёта сдачи норм ГТО
            </h1>
            <p className="text-white/75">
              Демо-версия для портфолио: повторяет стиль gto.ru и показывает полный цикл работы с протоколами.
            </p>
          </div>

          <ul className="space-y-4">
            {advantages.map((item) => (
              <li key={item.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#f1c166]">
                  <item.icon className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-medium">{item.title}</p>
                  <p className="text-sm text-white/65">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-auto flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
            <UserRound className="h-4 w-4 text-[#f1c166]" />
            Демо-доступ: <span className="font-semibold text-white">admin / admin</span>
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-6">
          <div className="space-y-2 text-center lg:hidden">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#f1c166] to-[#d6a03a] text-[#050f24] shadow-lg shadow-[#d6a03a]/30">
              <Award className="h-6 w-6" />
            </span>
            <h1 className="text-2xl font-bold text-white">Протоколы ГТО</h1>
            <p className="text-muted-foreground">Система ведения протоколов сдачи норм</p>
          </div>
          <LoginForm />
        </div>
      </div>
    </div>
  )
}
