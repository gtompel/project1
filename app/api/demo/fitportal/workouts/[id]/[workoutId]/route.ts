import { NextResponse } from "next/server"
import { prisma } from "@fit/lib/prisma"

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ workoutId: string }> }
) {
  const resolvedParams = await params
  try {
    const workout = await prisma.workout.delete({
      where: {
        id: resolvedParams.workoutId,
      },
    })

    return NextResponse.json(workout)
  } catch  {
    return new NextResponse("Internal error", { status: 500 })
  }
} 