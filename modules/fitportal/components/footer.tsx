import Link from "next/link"
import { Dumbbell } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-emerald-900/40 bg-[#022c22] text-emerald-50">
      <div className="container mx-auto px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <Link href="/demo/fitportal" className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 text-emerald-950">
                <Dumbbell className="h-5 w-5" />
              </span>
              <span className="text-lg font-extrabold text-white">FitPortal</span>
            </Link>
            <p className="text-sm text-emerald-100/70">
              Демо персонального фитнес-портала: тренировки, питание, блог и планировщик.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Разделы</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/demo/fitportal/workouts" className="text-emerald-100/80 transition-colors hover:text-white">Тренировки</Link></li>
              <li><Link href="/demo/fitportal/nutrition" className="text-emerald-100/80 transition-colors hover:text-white">Питание</Link></li>
              <li><Link href="/demo/fitportal/blog" className="text-emerald-100/80 transition-colors hover:text-white">Блог</Link></li>
              <li><Link href="/demo/fitportal/free" className="text-emerald-100/80 transition-colors hover:text-white">Бесплатные материалы</Link></li>
            </ul>
          </div>
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-300">Демо-вход</h3>
            <ul className="space-y-2 text-sm text-emerald-100/80">
              <li>Гость: кнопка на странице входа</li>
              <li>Пользователь: user@fitportal.demo</li>
              <li>Админ: admin@fitportal.demo</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-6 text-center text-sm text-emerald-100/60">
          <p>&copy; {new Date().getFullYear()} FitPortal. Демо для портфолио.</p>
        </div>
      </div>
    </footer>
  )
}
