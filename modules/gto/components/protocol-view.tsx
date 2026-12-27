"use client"

import Image from 'next/image'
import { useState, useEffect } from 'react'
import { Award } from "lucide-react"
import { Card, CardContent, CardDescription, CardTitle } from "@gto/components/ui/card"
import type { Protocol } from "@gto/lib/types"
import { getLevels } from "@gto/lib/storage"
import type { Level } from "@gto/lib/types"

interface ProtocolViewProps {
  protocol: Protocol
}

export function ProtocolView({ protocol }: ProtocolViewProps) {
  const [levels, setLevels] = useState<Level[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Отложенный setState, чтобы не вызывать синхронно в теле effect
    queueMicrotask(() => {
      setMounted(true)
      setLevels(getLevels())
    })
  }, [])

  // Форматирование даты одинаково на сервере и клиенте
  const formattedDate = `${protocol.dateDay.toString().padStart(2, "0")}.${protocol.dateMonth.toString().padStart(2, "0")}.${protocol.dateYear}`
  
  // Форматирование даты создания протокола
  const formatDateTime = (dateString: string) => {
    if (!mounted) return dateString
    const date = new Date(dateString)
    return date.toLocaleString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const formatDate = (dateString: string) => {
    if (!mounted) return dateString
    const date = new Date(dateString)
    return date.toLocaleDateString("ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    })
  }

  const levelName = levels.find((l) => l.code === protocol.level)?.name || protocol.level

  const getLevelBadge = (code: string) => {
    const badges = {
      bronze: { label: "Бронза", class: "bg-gradient-to-r from-orange-300 to-amber-600 text-amber-950" },
      silver: { label: "Серебро", class: "bg-gradient-to-r from-slate-200 to-slate-400 text-slate-900" },
      gold: { label: "Золото", class: "bg-gradient-to-r from-[#f1c166] to-[#d6a03a] text-[#050f24]" },
    }
    return badges[code as keyof typeof badges] || { label: code, class: "bg-muted text-foreground" }
  }

  const badge = getLevelBadge(protocol.level)

  const infoTiles = [
    { label: "Вид испытания", value: protocol.testType, accent: "border-sky-400/25 bg-sky-400/10" },
    { label: "Дата выполнения", value: formattedDate, accent: "border-[#d6a03a]/25 bg-[#d6a03a]/10" },
    { label: "Результат", value: String(protocol.resultValue), accent: "border-emerald-400/25 bg-emerald-400/10" },
  ]

  return (
    <div className="space-y-6">
      <Card className="gto-card border border-white/10 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#d6a03a]/30 bg-[#d6a03a]/10 text-[#f1c166]">
              <Award className="h-5 w-5" />
            </span>
            <div>
              <CardTitle className="text-base md:text-lg text-white">Информация о протоколе</CardTitle>
              <CardDescription className="text-sm text-white/60">
                Создан: {formatDateTime(protocol.createdAt)}
              </CardDescription>
            </div>
          </div>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold shadow-sm ${badge.class}`}
          >
            <Award className="h-4 w-4" />
            {levelName}
          </span>
        </div>

        <CardContent className="space-y-5 p-4 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-3">
            {infoTiles.map((tile) => (
              <div key={tile.label} className={`rounded-2xl border p-4 ${tile.accent}`}>
                <p className="text-xs uppercase tracking-wider text-white/60">{tile.label}</p>
                <p className="mt-1 text-lg font-semibold text-white break-words">{tile.value}</p>
              </div>
            ))}
          </div>

          {protocol.sportTitle && (
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-wider text-white/60">Спортивное звание</p>
                <p className="mt-1 font-medium text-white">{protocol.sportTitle}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-wider text-white/60">Срок действия</p>
                <p className="mt-1 font-medium text-white">
                  {protocol.sportTitleFrom && protocol.sportTitleTo
                    ? `${formatDate(protocol.sportTitleFrom)} — ${formatDate(protocol.sportTitleTo)}`
                    : "Не указан"}
                </p>
              </div>
            </div>
          )}

          {protocol.imageUrl && (
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-wider text-white/60">Изображение протокола</p>
              <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-black/20">
                <Image
                  src={protocol.imageUrl}
                  alt="Изображение протокола"
                  width={800}
                  height={600}
                  className="w-full h-auto max-h-96 object-contain"
                  unoptimized
                />
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
