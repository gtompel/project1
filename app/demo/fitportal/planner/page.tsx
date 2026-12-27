import { db } from "@fit/lib/db"
import { getServerSession } from "next-auth"
import { authOptions } from "@fit/lib/auth"
import { Calendar } from "@fit/components/ui/calendar"
import { CalendarDays, Clock, User } from "lucide-react"

export default async function PlannerPage() {
  const session = await getServerSession(authOptions)

  const events = await db.plannerEvent.findMany({
    where: !session?.user || session.user.role === "ADMIN"
      ? {}
      : { userId: session.user.id },
    orderBy: {
      start: "asc"
    },
    include: {
      user: true // Включаем информацию о пользователе
    }
  })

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
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-emerald-100">
            <CalendarDays className="h-3.5 w-3.5" />
            Расписание
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">Планировщик</h1>
          <p className="mt-2 text-emerald-50/85">Планируйте тренировки и отслеживайте ближайшие события.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-8 md:py-10">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="min-w-0 rounded-2xl border border-emerald-100 bg-white p-3 shadow-sm dark:border-emerald-900/40 dark:bg-emerald-950/40">
            <Calendar />
          </div>
          <div className="flex flex-col gap-4">
            {events.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-emerald-200 bg-white/70 p-6 text-center text-sm text-muted-foreground dark:border-emerald-900/40 dark:bg-emerald-950/30">
                У вас пока нет запланированных событий
              </div>
            ) : (
              events.map((event) => (
                <div
                  key={event.id}
                  className="rounded-2xl border border-emerald-100/80 bg-white p-5 shadow-sm transition-shadow hover:shadow-md dark:border-emerald-900/40 dark:bg-emerald-950/40"
                >
                  <h3 className="mb-1 text-base font-semibold text-emerald-950 md:text-lg dark:text-emerald-50">
                    {event.title}
                  </h3>
                  <p className="text-sm leading-snug text-muted-foreground">{event.description}</p>
                  <div className="mt-3 flex flex-col gap-1.5 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-emerald-600" />
                      {new Date(event.start).toLocaleString()} — {new Date(event.end).toLocaleString()}
                    </span>
                    {(!session?.user || session.user.role === "ADMIN") && (
                      <span className="inline-flex items-center gap-1.5">
                        <User className="h-3.5 w-3.5 text-emerald-600" />
                        {event.user?.name || event.user?.email || "Аноним"}
                      </span>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
