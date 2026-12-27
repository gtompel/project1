import { getServerSession } from "next-auth"
import { authOptions } from "@fit/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@fit/lib/db"
import { WorkoutForm } from "@fit/components/admin/workout-form"
import { notFound } from "next/navigation"

interface EditWorkoutPageProps {
  params: Promise<{ id: string }>
}

export default async function EditWorkoutPage({ params }: EditWorkoutPageProps) {
  const resolvedParams = await params
  const session = await getServerSession(authOptions)

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/demo/fitportal/dashboard")
  }

  const [workout, categories] = await Promise.all([
    db.workout.findUnique({
      where: {
        id: resolvedParams.id
      }
    }),
    db.category.findMany({
      orderBy: {
        name: "asc"
      }
    })
  ])

  if (!workout) {
    notFound()
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Редактировать тренировку</h1>
      <WorkoutForm categories={categories} initialData={workout} />
    </div>
  )
} 