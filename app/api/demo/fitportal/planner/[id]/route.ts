import { getServerSession } from "next-auth"
import { authOptions } from "@fit/lib/auth"
import { db } from "@fit/lib/db"
import { NextResponse } from "next/server"

interface PlannerRouteProps {
  params: Promise<{ id: string }>
}

export async function PATCH(req: Request, { params }: PlannerRouteProps) {
  const resolvedParams = await params
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user || session.user.role !== "ADMIN") {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const body = await req.json()
    const { title, description, start, end, userId } = body

    if (!title || !start || !end || !userId) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    const event = await db.plannerEvent.update({
      where: {
        id: resolvedParams.id
      },
      data: {
        title,
        description,
        start: new Date(start),
        end: new Date(end),
        userId
      }
    })

    return NextResponse.json(event)
  } catch  {
    //    console.error("[PLANNER_PATCH]", error)
    return new NextResponse("Internal error", { status: 500 })
  }
}

export async function DELETE(req: Request, { params }: PlannerRouteProps) {
  const resolvedParams = await params
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user || session.user.role !== "ADMIN") {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const event = await db.plannerEvent.findUnique({
      where: {
        id: resolvedParams.id
      }
    })

    if (!event) {
      return new NextResponse("Event not found", { status: 404 })
    }

    await db.plannerEvent.delete({
      where: {
        id: resolvedParams.id
      }
    })

    return new NextResponse(null, { status: 204 })
  } catch  {
    //    console.error("[PLANNER_DELETE]", error)
    return new NextResponse("Internal error", { status: 500 })
  }
} 