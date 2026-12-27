import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@fit/components/ui/card"
import { Avatar, AvatarFallback } from "@fit/components/ui/avatar"
import { Badge } from "@fit/components/ui/badge"
import { ArrowRight, Calendar, Clock } from "lucide-react"
import { db } from "@fit/lib/db"
import { format } from "date-fns"
import { ru } from "date-fns/locale"

export default async function LatestArticles() {
  const posts = await db.post.findMany({
    orderBy: { createdAt: "desc" },
    take: 3,
    include: { user: true },
  })

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post) => (
        <Link href={`/demo/fitportal/blog/${post.id}`} key={post.id} className="group min-w-0">
          <Card className="flex h-full flex-col overflow-hidden border border-emerald-100/80 bg-white shadow-md shadow-emerald-950/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/10 dark:border-emerald-900/40 dark:bg-emerald-950/40">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src={post.image_url || "/demo/fitportal/blog/home-cover.svg"}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <Badge
                className={`absolute right-3 top-3 border-0 shadow-sm backdrop-blur hover:bg-white ${
                  post.isFree ? "bg-emerald-500/95 text-white" : "bg-white/90 text-emerald-800"
                }`}
              >
                {post.isFree ? "Бесплатно" : "Блог"}
              </Badge>
            </div>

            <CardHeader className="p-5 pb-2">
              <div className="mb-2 flex items-center gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center">
                  <Calendar className="mr-1 h-3.5 w-3.5" />
                  {format(post.createdAt, "d MMMM yyyy", { locale: ru })}
                </span>
                <span className="inline-flex items-center">
                  <Clock className="mr-1 h-3.5 w-3.5" />5 мин чтения
                </span>
              </div>
              <CardTitle className="line-clamp-2 text-lg leading-snug text-emerald-950 transition-colors group-hover:text-emerald-600 dark:text-emerald-50">
                {post.title}
              </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 p-5 pt-0">
              <CardDescription className="line-clamp-3 text-sm leading-relaxed">{post.content}</CardDescription>
            </CardContent>

            <CardFooter className="flex items-center justify-between gap-3 border-t border-emerald-100/70 p-5 pt-4 dark:border-emerald-900/40">
              <div className="flex min-w-0 items-center gap-3">
                <Avatar className="h-9 w-9 shrink-0">
                  <AvatarFallback className="bg-emerald-100 text-sm font-semibold text-emerald-700 dark:bg-emerald-900 dark:text-emerald-200">
                    {(post.user?.name || "FP").substring(0, 2)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex min-w-0 flex-col">
                  <span className="truncate text-sm font-medium">{post.user?.name || "FitPortal"}</span>
                  <span className="text-xs text-muted-foreground">Автор</span>
                </div>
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
  )
}
