import { getServerSession } from "next-auth"
import { authOptions } from "@fit/lib/auth"
import { redirect } from "next/navigation"
import { db } from "@fit/lib/db"
import { Card, CardContent, CardHeader, CardTitle } from "@fit/components/ui/card"
import { Button } from "@fit/components/ui/button"
import Link from "next/link"
import { Plus, Pencil, Trash2 } from "lucide-react"

export default async function NutritionPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/demo/fitportal/dashboard")
  }

  const plans = await db.plan.findMany({
    orderBy: {
      createdAt: "desc"
    },
    include: {
      user: true
    }
  })

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Планы питания</h1>
        <Button asChild>
          <Link href="/demo/fitportal/admin/nutrition/new">
            <Plus className="mr-2 h-4 w-4" />
            Добавить план
          </Link>
        </Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <Card key={plan.id}>
            <CardHeader>
              <CardTitle>{plan.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{plan.description}</p>
              <div className="mt-2 text-sm text-muted-foreground">
                <p>Длительность: {plan.duration} дней</p>
                <p>Уровень: {plan.level}</p>
                <p>Автор: {plan.user?.name || 'Аноним'}</p>
              </div>
              <div className="mt-4 flex justify-end gap-2">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/demo/fitportal/admin/nutrition/${plan.id}/edit`}>
                    <Pencil className="mr-2 h-4 w-4" />
                    Редактировать
                  </Link>
                </Button>
                <Button asChild variant="destructive" size="sm">
                  <Link href={`/demo/fitportal/admin/nutrition/${plan.id}/delete`}>
                    <Trash2 className="mr-2 h-4 w-4" />
                    Удалить
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
} 