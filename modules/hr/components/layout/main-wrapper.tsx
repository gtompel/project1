"use client"
import { useEffect, useState } from "react"

export function MainWrapper({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    // Отложенный setState, чтобы не вызывать синхронно в теле effect
    queueMicrotask(() => setIsReady(true))
  }, [])

  return (
    <main className={`min-w-0 flex-1 overflow-x-hidden p-3 transition-all duration-200 md:p-4${!isReady ? " invisible" : ""}`}>
      {children}
    </main>
  )
}
