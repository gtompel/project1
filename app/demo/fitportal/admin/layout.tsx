import { getServerSession } from "next-auth"
import { authOptions } from "@fit/lib/auth"
import { redirect } from "next/navigation"
import AdminNav from "@fit/components/admin/admin-nav"

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await getServerSession(authOptions)

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect("/demo/fitportal")
  }

  return (
    <div className="flex min-h-[calc(100vh-7rem)] flex-col md:flex-row">
      <aside className="border-b bg-gray-100/40 dark:bg-gray-800/40 md:w-64 md:border-b-0 md:border-r">
        <div className="flex h-full flex-col gap-2">
          <AdminNav />
        </div>
      </aside>
      <main className="min-w-0 flex-1 p-4 md:p-8">
        {children}
      </main>
    </div>
  )
} 