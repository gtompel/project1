import { getServerSession } from "next-auth"
import { authOptions } from "@fit/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@fit/lib/db"
import { BlogForm } from "@fit/components/admin/blog-form"
import { notFound } from "next/navigation"

interface EditBlogPageProps {
  params: Promise<{ id: string }>
}

export default async function EditBlogPage({ params }: EditBlogPageProps) {
  const resolvedParams = await params
  const session = await getServerSession(authOptions)

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/demo/fitportal/dashboard")
  }

  const post = await db.post.findUnique({
    where: {
      id: resolvedParams.id
    }
  })

  if (!post) {
    notFound()
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Редактировать статью</h1>
      <BlogForm initialData={post} />
    </div>
  )
} 