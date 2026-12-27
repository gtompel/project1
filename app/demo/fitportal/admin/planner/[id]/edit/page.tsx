import { getServerSession } from "next-auth"
import { authOptions } from "@fit/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@fit/lib/db"
import { PlannerForm } from "@fit/components/admin/planner-form"

interface EditPlannerPageProps {
  params: Promise<{ id: string }>
}

export default async function EditPlannerPage({ params }: EditPlannerPageProps) {
  const resolvedParams = await params
  const session = await getServerSession(authOptions)

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/demo/fitportal/dashboard")
  }

  const event = await db.plannerEvent.findUnique({
    where: {
      id: resolvedParams.id
    },
    include: {
      user: true
    }
  })

  if (!event) {
    redirect("/demo/fitportal/admin/planner")
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Редактировать событие</h1>
      <PlannerForm initialData={event} />
    </div>
  )
} 