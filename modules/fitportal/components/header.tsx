import Link from "next/link"
import { Dumbbell } from "lucide-react"
import { getServerSession } from "next-auth"
import { authOptions } from "@fit/lib/auth"
import ClientHeader from "./client-header"

export default async function Header() {
  const session = await getServerSession(authOptions)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-100/80 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/70 dark:border-emerald-900/40">
      <div className="container mx-auto flex h-16 min-h-[56px] items-center justify-between gap-3 px-4">
        <Link
          href="/demo/fitportal"
          className="flex min-h-11 min-w-11 shrink-0 items-center gap-2 text-xl font-extrabold text-emerald-900 dark:text-emerald-50"
          style={{ fontSize: "clamp(1.2rem, 1rem + 1vw, 1.7rem)" }}
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-600/25">
            <Dumbbell className="h-5 w-5" />
          </span>
          <span>
            Fit<span className="text-emerald-600 dark:text-emerald-400">Portal</span>
          </span>
        </Link>
        <ClientHeader session={session} />
      </div>
    </header>
  )
}
