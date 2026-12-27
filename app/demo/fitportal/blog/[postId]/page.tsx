import { notFound } from "next/navigation"
import { db } from "@fit/lib/db"
import { format } from "date-fns"
import { ru } from "date-fns/locale"
import { Button } from "@fit/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ArrowRight, Calendar, User } from "lucide-react"

interface BlogPageProps {
  params: Promise<{
    postId: string
  }>
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { postId } = await params

  const post = await db.post.findUnique({
    where: {
      id: postId,
    },
    include: {
      user: {
        select: {
          name: true,
        },
      },
    },
  })

  if (!post) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/80 via-white to-white pb-16 dark:from-emerald-950/30 dark:via-background dark:to-background">
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <Button asChild variant="ghost" className="mb-6 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 dark:text-emerald-300">
          <Link href="/demo/fitportal/blog">
            <ArrowLeft className="mr-2 h-4 w-4" />
            К списку статей
          </Link>
        </Button>

        <article className="overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-lg shadow-emerald-950/5 dark:border-emerald-900/40 dark:bg-emerald-950/40">
          <div className="relative aspect-[16/9] w-full">
            <Image
              src={post.image_url || "/demo/fitportal/blog/home-cover.svg"}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 800px"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white sm:p-8">
              <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl md:text-4xl">{post.title}</h1>
              <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-white/85">
                <span className="inline-flex items-center gap-1.5">
                  <User className="h-4 w-4" />
                  {post.user?.name || "Аноним"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-4 w-4" />
                  {format(new Date(post.createdAt), "d MMMM yyyy", { locale: ru })}
                </span>
              </div>
            </div>
          </div>

          <div className="prose max-w-none p-6 sm:p-8 dark:prose-invert">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
          </div>
        </article>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <Button asChild variant="outline" className="min-h-11 border-emerald-600 text-emerald-700 hover:bg-emerald-600 hover:text-white">
            <Link href="/demo/fitportal/workouts">
              <ArrowRight className="mr-2 h-4 w-4" />
              К тренировкам
            </Link>
          </Button>
          <Button asChild className="min-h-11 bg-emerald-600 hover:bg-emerald-700">
            <Link href="/demo/fitportal/free">Бесплатные материалы</Link>
          </Button>
        </div>
      </div>
    </div>
  )
} 