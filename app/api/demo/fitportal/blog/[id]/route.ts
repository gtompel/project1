import { getServerSession } from "next-auth"
import { authOptions } from "@fit/lib/auth"
import { db } from "@fit/lib/db"
import { NextResponse } from "next/server"

interface BlogRouteProps {
  params: Promise<{ id: string }>
}

export async function GET(req: Request, { params }: BlogRouteProps) {
  const resolvedParams = await params
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const post = await db.post.findUnique({
      where: {
        id: resolvedParams.id
      }
    })

    if (!post) {
      return new NextResponse("Post not found", { status: 404 })
    }

    return NextResponse.json(post)
  } catch  {
    //    console.error("[BLOG_GET]", error)
    return new NextResponse("Internal error", { status: 500 })
  }
}

export async function PATCH(req: Request, { params }: BlogRouteProps) {
  const resolvedParams = await params
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user || session.user.role !== "ADMIN") {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const body = await req.json()
    const { title, content, image_url } = body

    if (!title || !content) {
      return new NextResponse("Missing required fields", { status: 400 })
    }

    const post = await db.post.update({
      where: {
        id: resolvedParams.id
      },
      data: {
        title,
        content,
        image_url
      }
    })

    return NextResponse.json(post)
  } catch  {
    //    console.error("[BLOG_PATCH]", error)
    return new NextResponse("Internal error", { status: 500 })
  }
}

export async function DELETE(req: Request, { params }: BlogRouteProps) {
  const resolvedParams = await params
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user || session.user.role !== "ADMIN") {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const post = await db.post.findUnique({
      where: {
        id: resolvedParams.id
      }
    })

    if (!post) {
      return new NextResponse("Post not found", { status: 404 })
    }

    await db.post.delete({
      where: {
        id: resolvedParams.id
      }
    })

    return new NextResponse(null, { status: 204 })
  } catch  {
    //    console.error("[BLOG_DELETE]", error)
    return new NextResponse("Internal error", { status: 500 })
  }
} 