import { getServerSession } from "next-auth"
import { authOptions } from "@fit/lib/auth"
import { redirect } from "next/navigation"
import { PlannerForm } from "@fit/components/admin/planner-form"

export default async function CreatePlannerPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/demo/fitportal/dashboard")
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Создать событие</h1>
      <PlannerForm />
    </div>
  )
} 