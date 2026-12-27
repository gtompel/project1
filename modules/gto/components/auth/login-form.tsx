"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { LogIn, UserPlus, RotateCw, UserRound } from "lucide-react"
import { Button } from "@gto/components/ui/button"
import { Input } from "@gto/components/ui/input"
import { Label } from "@gto/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@gto/components/ui/card"
import { useAuth } from "@gto/components/auth/auth-provider"

export function LoginForm() {
  const router = useRouter()
  const { login, loginAsGuest } = useAuth()
  const [isRegistering, setIsRegistering] = useState(false)
  const [isResettingPassword, setIsResettingPassword] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccessMessage("")
    setIsLoading(true)

    if (!username.trim()) {
      setError("Введите имя пользователя")
      setIsLoading(false)
      return
    }

    if (isResettingPassword) {
      // Сброс пароля
      try {
        // В реальной реализации здесь будет вызов API для сброса пароля
        // const response = await fetch('/api/demo/gto/auth/reset-password', {
        //   method: 'POST',
        //   headers: { 'Content-Type': 'application/json' },
        //   body: JSON.stringify({ username }),
        // });
        // 
        // if (!response.ok) {
        //   throw new Error('Password reset failed');
        // }
        
        // Для демонстрации просто показываем сообщение
        setSuccessMessage("Если пользователь существует, инструкции по сбросу пароля были отправлены на ваш email.")
      } catch  {
        setError("Ошибка при сбросе пароля")
      }
    } else if (isRegistering) {
      // Регистрация нового пользователя
      if (!password) {
        setError("Введите пароль")
        setIsLoading(false)
        return
      }

      if (password !== confirmPassword) {
        setError("Пароли не совпадают")
        setIsLoading(false)
        return
      }

      try {
        const response = await fetch('/api/demo/gto/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username, password }),
        });

        if (!response.ok) {
          const errorData = await response.json()
          setError(errorData.error || 'Registration failed')
          setIsLoading(false)
          return
        }

        // После успешной регистрации показываем сообщение и предлагаем войти
        setSuccessMessage("Регистрация успешна! Теперь вы можете войти в систему.")
        // Очищаем поля формы и переключаемся на режим входа
        setPassword("")
        setConfirmPassword("")
        setIsRegistering(false)
        setIsLoading(false)
      } catch  {
        setError("Ошибка при регистрации")
        setIsLoading(false)
      }
    } else {
      // Вход существующего пользователя
      if (!password) {
        setError("Введите пароль")
        setIsLoading(false)
        return
      }

      const user = await login(username.trim(), password)
      if (user) {
        router.push("/demo/gto")
        router.refresh()
      } else {
        setError("Неверное имя пользователя или пароль")
      }
    }

    setIsLoading(false)
  }

  const toggleMode = (mode: 'login' | 'register' | 'reset') => {
    setIsRegistering(mode === 'register')
    setIsResettingPassword(mode === 'reset')
    setError("")
    setSuccessMessage("")
  }

  return (
    <Card className="gto-card w-full max-w-md mx-4 border border-white/10">
      <CardHeader className="space-y-1">
        <CardTitle className="text-xl md:text-2xl text-center text-white">
          {isResettingPassword ? "Сброс пароля" : isRegistering ? "Регистрация" : "Вход в систему"}
        </CardTitle>
        <CardDescription className="text-center text-sm text-white/60">
          {isResettingPassword
            ? "Введите имя пользователя для сброса пароля"
            : isRegistering
            ? "Создайте новый аккаунт"
            : "Можно войти как гость без логина и пароля"}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="mb-5 space-y-3">
          <Button
            type="button"
            className="h-11 w-full bg-gradient-to-r from-[#f1c166] to-[#d6a03a] text-[#050f24] font-semibold shadow-lg shadow-[#d6a03a]/20 hover:brightness-105"
            disabled={isLoading}
            onClick={() => {
              loginAsGuest()
              router.push("/demo/gto")
              router.refresh()
            }}
          >
            <UserRound className="mr-2 h-4 w-4" />
            Войти как гость
          </Button>
          <p className="text-center text-xs text-white/50">
            Гостевой вход открывает все разделы, включая настройки справочников
          </p>
        </div>

        <div className="mb-5 flex items-center gap-3 text-[11px] uppercase tracking-[0.25em] text-white/40">
          <span className="h-px flex-1 bg-white/10" />
          или по логину
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="username" className="text-sm text-white/80">
              Имя пользователя
            </Label>
            <Input
              id="username"
              placeholder="Введите имя пользователя"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              disabled={isLoading}
              className="h-11 bg-white/5 border-white/15 text-white placeholder:text-white/40 focus-visible:border-[#d6a03a]/60 focus-visible:ring-[#d6a03a]/30"
            />
          </div>

          {!isResettingPassword && (
            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm text-white/80">
                {isRegistering ? "Пароль" : "Пароль"}
              </Label>
              <Input
                id="password"
                type="password"
                placeholder={isRegistering ? "Введите пароль" : "Введите пароль"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                className="h-11 bg-white/5 border-white/15 text-white placeholder:text-white/40 focus-visible:border-[#d6a03a]/60 focus-visible:ring-[#d6a03a]/30"
              />
            </div>
          )}

          {isRegistering && (
            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-sm text-white/80">
                Подтвердите пароль
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                placeholder="Подтвердите пароль"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                disabled={isLoading}
                className="h-11 bg-white/5 border-white/15 text-white placeholder:text-white/40 focus-visible:border-[#d6a03a]/60 focus-visible:ring-[#d6a03a]/30"
              />
            </div>
          )}

          {error && <p className="text-sm text-destructive">{error}</p>}
          {successMessage && <p className="text-sm text-emerald-400">{successMessage}</p>}

          <Button type="submit" className="w-full h-11" disabled={isLoading}>
            {isResettingPassword ? (
              <>
                <RotateCw className="mr-2 h-4 w-4" />
                {isLoading ? "Отправка..." : "Сбросить пароль"}
              </>
            ) : isRegistering ? (
              <>
                <UserPlus className="mr-2 h-4 w-4" />
                {isLoading ? "Регистрация..." : "Зарегистрироваться"}
              </>
            ) : (
              <>
                <LogIn className="mr-2 h-4 w-4" />
                {isLoading ? "Вход..." : "Войти"}
              </>
            )}
          </Button>

          <div className="text-center space-y-2">
            {isResettingPassword ? (
              <Button
                type="button"
                variant="link"
                className="p-0 h-auto font-normal text-sm text-white/70 hover:text-[#f1c166]"
                onClick={() => toggleMode('login')}
              >
                Вспомнили пароль? Войти
              </Button>
            ) : isRegistering ? (
              <Button
                type="button"
                variant="link"
                className="p-0 h-auto font-normal text-sm text-white/70 hover:text-[#f1c166]"
                onClick={() => toggleMode('login')}
              >
                Уже есть аккаунт? Войти
              </Button>
            ) : (
              <>
                <Button
                  type="button"
                  variant="link"
                  className="p-0 h-auto font-normal text-sm text-white/70 hover:text-[#f1c166]"
                  onClick={() => toggleMode('register')}
                >
                  Нет аккаунта? Зарегистрироваться
                </Button>
                <Button
                  type="button"
                  variant="link"
                  className="p-0 h-auto font-normal text-sm block w-full text-white/70 hover:text-[#f1c166]"
                  onClick={() => toggleMode('reset')}
                >
                  Забыли пароль?
                </Button>
              </>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
