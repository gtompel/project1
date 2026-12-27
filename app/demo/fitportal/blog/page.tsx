import { db } from "@fit/lib/db"
import Link from "next/link"
import Image from "next/image"
import { Card, CardContent, CardFooter } from "@fit/components/ui/card"
import { Avatar, AvatarFallback } from "@fit/components/ui/avatar"
import { Badge } from "@fit/components/ui/badge"
import { ArrowRight, Calendar, BookOpen } from "lucide-react"
import { format } from "date-fns"
import { ru } from "date-fns/locale"

export default async function BlogPage() {
  const posts = await db.post.findMany({
    include: {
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
              "radial-gradient(800px 400px at 15% 0%, rgba(16,185,129,0.5), transparent 60%), radial-gradient(600px 400px at 90% 100%, rgba(20,184,166,0.4), transparent 60%), linear-gradient(135deg, #022c22, #064e3b 60%, #065f46)",
          }}
        />
        <div className="container relative mx-auto px-4 py-12 md:py-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-emerald-100">
            <BookOpen className="h-3.5 w-3.5" />
            Полезные материалы
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">Блог</h1>
          <p className="mt-3 max-w-2xl text-emerald-50/85">
            Статьи о тренировках, питании и здоровых привычках — читайте бесплатно или открывайте полные материалы.
          </p>
          <p className="mt-4 text-sm text-emerald-100/70">Всего статей: {posts.length}</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-10 md:py-12">
        {posts.length === 0 ? (
          <p className="text-muted-foreground">Посты пока не добавлены</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link
                href={`/demo/fitportal/blog/${post.id}`}
                key={post.id}
                className="group min-w-0 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                <Card className="flex h-full flex-col overflow-hidden border border-emerald-100/80 bg-white shadow-md shadow-emerald-950/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/10 dark:border-emerald-900/40 dark:bg-emerald-950/40">
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    {post.image_url && (
                      <Image
                        src={post.image_url}
                        alt={post.title}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                    <Badge
                      className={`absolute right-3 top-3 border-0 shadow-sm backdrop-blur hover:bg-white ${
                        post.isFree ? "bg-emerald-500/95 text-white" : "bg-white/90 text-emerald-800"
                      }`}
                    >
                      {post.isFree ? "Бесплатно" : "Блог"}
                    </Badge>
                  </div>

                  <CardContent className="flex-1 p-5">
                    <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="h-3.5 w-3.5" />
                      {format(post.createdAt, "d MMMM yyyy", { locale: ru })}
                    </div>
                    <h2 className="mb-2 line-clamp-2 text-xl font-semibold leading-snug text-emerald-950 transition-colors group-hover:text-emerald-600 dark:text-emerald-50">
                      {post.title}
                    </h2>
                    <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.content}</p>
                  </CardContent>

                  <CardFooter className="flex items-center justify-between gap-3 border-t border-emerald-100/70 p-5 pt-4 dark:border-emerald-900/40">
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar className="h-9 w-9 shrink-0">
                        <AvatarFallback className="bg-emerald-100 text-sm font-semibold text-emerald-700 dark:bg-emerald-900 dark:text-emerald-200">
                          {(post.user?.name || "FP").substring(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="truncate text-sm font-medium">{post.user?.name || "Аноним"}</span>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-emerald-700 transition-transform group-hover:translate-x-0.5 dark:text-emerald-300">
                      Читать
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </CardFooter>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
