import { prisma } from "@fit/lib/prisma"
import { getServerSession } from "next-auth"
import { authOptions } from "@fit/lib/auth"
import { redirect } from "next/navigation"
import EditNutritionForm from "./edit-form"

export default async function EditNutritionPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params
  const session = await getServerSession(authOptions)

  if (!session?.user) {
    redirect("/demo/fitportal/login")
  }

  const plan = await prisma.plan.findUnique({
    where: {
      id: resolvedParams.id
    }
  })

  if (!plan) {
    redirect("/demo/fitportal/admin/nutrition")
  }

  return <EditNutritionForm plan={plan} />
} 