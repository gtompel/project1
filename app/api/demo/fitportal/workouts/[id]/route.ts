import { getServerSession } from "next-auth"
import { authOptions } from "@fit/lib/auth"
import { db } from "@fit/lib/db"
import { NextResponse } from "next/server"

interface WorkoutRouteProps {
  params: Promise<{ id: string }>
}

export async function PATCH(req: Request, { params }: WorkoutRouteProps) {
  const resolvedParams = await params
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user || session.user.role !== "ADMIN") {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const body = await req.json()
    const { title, description, duration, level, categoryId, image_url, calories } = body

    if (!title || !duration || !level || !categoryId) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    const workout = await db.workout.update({
      where: {
        id: resolvedParams.id
      },
      data: {
        title,
        description,
        duration,
        level,
        categoryId,
        image_url,
        calories
      }
    })

    return NextResponse.json(workout)
  } catch  {
    //    console.error("[WORKOUT_PATCH]", error)
    return new NextResponse("Internal error", { status: 500 })
  }
}

export async function DELETE(req: Request, { params }: WorkoutRouteProps) {
  const resolvedParams = await params
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user || session.user.role !== "ADMIN") {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const workout = await db.workout.delete({
      where: {
        id: resolvedParams.id
      }
    })

    return NextResponse.json(workout)
  } catch  {
    //    console.error("[WORKOUT_DELETE]", error)
    return new NextResponse("Internal error", { status: 500 })
  }
} 