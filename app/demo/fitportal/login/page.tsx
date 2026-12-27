"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@fit/components/ui/button"
import { Input } from "@fit/components/ui/input"
import { toast } from "sonner"
import { signIn } from "next-auth/react"
import { Dumbbell, ShieldCheck, User } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  async function loginWith(email: string, password: string, redirectTo: string) {
    setIsLoading(true)
    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        toast.error("Неверный email или пароль")
        return
      }

      router.push(redirectTo)
      router.refresh()
    } catch {
      toast.error("Произошла ошибка при входе")
    } finally {
      setIsLoading(false)
    }
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    await loginWith(
      formData.get("email") as string,
      formData.get("password") as string,
      "/demo/fitportal/dashboard",
    )
  }

  return (
    <div className="flex min-h-[calc(100vh-8rem)] w-full items-center justify-center bg-gradient-to-b from-emerald-50/80 via-white to-white px-4 py-12 dark:from-emerald-950/30 dark:via-background dark:to-background">
      <div className="mx-auto flex w-full max-w-md flex-col gap-6 rounded-3xl border border-emerald-100 bg-white p-6 shadow-xl shadow-emerald-950/5 sm:p-8 dark:border-emerald-900/40 dark:bg-emerald-950/40">
        <div className="flex flex-col gap-2 text-center">
          <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-lg shadow-emerald-600/25">
            <Dumbbell className="h-6 w-6" />
          </span>
          <h1 className="text-2xl font-bold tracking-tight text-emerald-950 dark:text-emerald-50">Вход в FitPortal</h1>
          <p className="text-sm text-muted-foreground">
            Для демо можно войти как гость без ввода логина и пароля.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Button
            className="min-h-11 w-full bg-emerald-600 hover:bg-emerald-700"
            type="button"
            disabled={isLoading}
            onClick={() => loginWith("user@fitportal.demo", "user123", "/demo/fitportal/dashboard")}
          >
            <User className="mr-2 h-4 w-4" />
            Войти как гость
          </Button>
          <Button
            variant="outline"
            className="min-h-11 w-full border-emerald-600 text-emerald-700 hover:bg-emerald-50 hover:text-emerald-800 dark:text-emerald-300"
            type="button"
            disabled={isLoading}
            onClick={() => loginWith("admin@fitportal.demo", "admin123", "/demo/fitportal/admin")}
          >
            <ShieldCheck className="mr-2 h-4 w-4" />
            Войти как администратор
          </Button>
        </div>

        <div className="flex items-center gap-3 text-xs uppercase tracking-wider text-muted-foreground">
          <span className="h-px flex-1 bg-border" />
          или по email
          <span className="h-px flex-1 bg-border" />
        </div>

        <form onSubmit={onSubmit} className="flex flex-col gap-3">
          <Input
            id="email"
            name="email"
            placeholder="Email"
            type="email"
            autoCapitalize="none"
            autoComplete="email"
            autoCorrect="off"
            disabled={isLoading}
            required
            className="min-h-11 w-full text-base"
          />
          <Input
            id="password"
            name="password"
            placeholder="Пароль"
            type="password"
            autoComplete="current-password"
            disabled={isLoading}
            required
            className="min-h-11 w-full text-base"
          />
          <Button className="mt-1 min-h-11 w-full bg-emerald-600 hover:bg-emerald-700" type="submit" disabled={isLoading}>
            {isLoading ? "Вход..." : "Войти"}
          </Button>
        </form>

        <p className="px-2 text-center text-sm text-muted-foreground">
          <Link href="/demo/fitportal/register" className="underline underline-offset-4 hover:text-emerald-600">
            Нет аккаунта? Зарегистрируйтесь
          </Link>
        </p>
      </div>
    </div>
  )
}
