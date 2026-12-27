import { getServerSession } from "next-auth"
import { authOptions } from "@fit/lib/auth"
import { db } from "@fit/lib/db"
import { NextResponse } from "next/server"

export async function GET() {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user || session.user.role !== "ADMIN") {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const users = await db.user.findMany({
      select: {
        id: true,
        name: true,
        email: true
      },
      orderBy: {
        name: "asc"
      }
    })

    return NextResponse.json(users)
  } catch  {
    return new NextResponse("Internal error", { status: 500 })
  }
} 