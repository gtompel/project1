"use client"

import { useId } from "react"

// Общие типы для графиков
export interface BarDatum {
  label: string
  value: number
  color?: string
}

export interface LineSeries {
  key: string
  label: string
  color: string
}

export interface PieDatum {
  label: string
  value: number
  color: string
}

const AXIS_COLOR = "currentColor"
const GRID_COLOR = "currentColor"

function formatNumber(value: number): string {
  if (Math.abs(value) >= 1_000_000) return `${(value / 1_000_000).toFixed(1)} млн`
  if (Math.abs(value) >= 10_000) return `${Math.round(value / 1000)} тыс`
  if (Math.abs(value) >= 1000) return `${(value / 1000).toFixed(1)} тыс`
  return String(Math.round(value * 10) / 10)
}

// Горизонтальная столбчатая диаграмма — длинные подписи отделов не наезжают друг на друга
export function HBarChart({ data, unit }: { data: BarDatum[]; unit?: string }) {
  const max = Math.max(...data.map((d) => d.value), 1)
  const defaultColor = "hsl(var(--primary))"

  return (
    <div className="space-y-3">
      {data.map((d) => (
        <div key={d.label}>
          <div className="mb-1 flex items-baseline justify-between gap-2">
            <span className="truncate text-sm font-medium" title={d.label}>
              {d.label}
            </span>
            <span className="shrink-0 text-sm tabular-nums text-muted-foreground">
              {formatNumber(d.value)}
              {unit ? ` ${unit}` : ""}
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${Math.max((d.value / max) * 100, 2)}%`,
                backgroundColor: d.color || defaultColor,
              }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

// Вертикальная столбчатая диаграмма с осями, сеткой и значениями над столбцами
export function BarChart({
  data,
  height = 260,
  unit,
}: {
  data: BarDatum[]
  height?: number
  unit?: string
}) {
  const max = Math.max(...data.map((d) => d.value), 1)
  const defaultColor = "hsl(var(--primary))"

  const width = 640
  const padding = { top: 24, right: 16, bottom: 36, left: 48 }
  const chartW = width - padding.left - padding.right
  const chartH = height - padding.top - padding.bottom
  const step = chartW / data.length
  const barW = Math.min(step * 0.6, 56)

  const ticks = [0, 0.25, 0.5, 0.75, 1]

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="Столбчатая диаграмма">
      {ticks.map((t) => {
        const y = padding.top + chartH - t * chartH
        return (
          <g key={t}>
            <line
              x1={padding.left}
              y1={y}
              x2={width - padding.right}
              y2={y}
              stroke={GRID_COLOR}
              strokeOpacity={t === 0 ? 0.35 : 0.12}
              strokeWidth={1}
            />
            <text x={padding.left - 8} y={y + 4} textAnchor="end" fontSize="11" fill={AXIS_COLOR} fillOpacity={0.55}>
              {formatNumber(max * t)}
            </text>
          </g>
        )
      })}

      {data.map((d, i) => {
        const barH = (d.value / max) * chartH
        const x = padding.left + i * step + (step - barW) / 2
        const y = padding.top + chartH - barH
        return (
          <g key={d.label}>
            <rect x={x} y={y} width={barW} height={Math.max(barH, 2)} rx={4} fill={d.color || defaultColor}>
              <title>{`${d.label}: ${formatNumber(d.value)}${unit ? ` ${unit}` : ""}`}</title>
            </rect>
            <text
              x={x + barW / 2}
              y={y - 6}
              textAnchor="middle"
              fontSize="11"
              fontWeight={600}
              fill={AXIS_COLOR}
              fillOpacity={0.75}
            >
              {formatNumber(d.value)}
            </text>
            <text x={x + barW / 2} y={height - 12} textAnchor="middle" fontSize="11" fill={AXIS_COLOR} fillOpacity={0.7}>
              {d.label}
            </text>
          </g>
        )
      })}
    </svg>
  )
}

// Линейный график с осями, сеткой, точками и легендой
export function LineChart({
  data,
  xKey,
  series,
  height = 260,
  unit,
}: {
  data: Array<Record<string, number | string>>
  xKey: string
  series: LineSeries[]
  height?: number
  unit?: string
}) {
  const gradientId = useId()
  const values = data.flatMap((d) => series.map((s) => Number(d[s.key] ?? 0)))
  const max = Math.max(...values, 1)

  const width = 640
  const padding = { top: 24, right: 16, bottom: 36, left: 48 }
  const chartW = width - padding.left - padding.right
  const chartH = height - padding.top - padding.bottom

  const getX = (i: number) => padding.left + (data.length === 1 ? chartW / 2 : (i / (data.length - 1)) * chartW)
  const getY = (v: number) => padding.top + chartH - (v / max) * chartH

  const ticks = [0, 0.25, 0.5, 0.75, 1]

  return (
    <div>
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" role="img" aria-label="Линейный график">
        <defs>
          {series.map((s) => (
            <linearGradient key={s.key} id={`${gradientId}-${s.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={s.color} stopOpacity="0.18" />
              <stop offset="100%" stopColor={s.color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>

        {ticks.map((t) => {
          const y = padding.top + chartH - t * chartH
          return (
            <g key={t}>
              <line
                x1={padding.left}
                y1={y}
                x2={width - padding.right}
                y2={y}
                stroke={GRID_COLOR}
                strokeOpacity={t === 0 ? 0.35 : 0.12}
                strokeWidth={1}
              />
              <text x={padding.left - 8} y={y + 4} textAnchor="end" fontSize="11" fill={AXIS_COLOR} fillOpacity={0.55}>
                {formatNumber(max * t)}
              </text>
            </g>
          )
        })}

        {data.map((d, i) => (
          <text key={i} x={getX(i)} y={height - 12} textAnchor="middle" fontSize="11" fill={AXIS_COLOR} fillOpacity={0.7}>
            {String(d[xKey] ?? "")}
          </text>
        ))}

        {series.map((s) => {
          const points = data.map((d, i) => `${getX(i)},${getY(Number(d[s.key] ?? 0))}`).join(" ")
          const areaPoints = `${padding.left},${padding.top + chartH} ${points} ${padding.left + chartW},${padding.top + chartH}`
          return (
            <g key={s.key}>
              <polygon points={areaPoints} fill={`url(#${gradientId}-${s.key})`} />
              <polyline
                points={points}
                fill="none"
                stroke={s.color}
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {data.map((d, i) => (
                <circle
                  key={i}
                  cx={getX(i)}
                  cy={getY(Number(d[s.key] ?? 0))}
                  r={3.5}
                  fill={s.color}
                  stroke="hsl(var(--background))"
                  strokeWidth={1.5}
                >
                  <title>{`${s.label}: ${formatNumber(Number(d[s.key] ?? 0))}${unit ? ` ${unit}` : ""}`}</title>
                </circle>
              ))}
            </g>
          )
        })}
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
        {series.map((s) => (
          <span key={s.key} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: s.color }} />
            {s.label}
          </span>
        ))}
      </div>
    </div>
  )
}

// Кольцевая диаграмма с легендой и процентами
export function DonutChart({ data, unit }: { data: PieDatum[]; unit?: string }) {
  const total = data.reduce((sum, d) => sum + d.value, 0) || 1
  const size = 200
  const cx = size / 2
  const cy = size / 2
  const radius = 70
  const innerRadius = 45

  const polar = (r: number, deg: number) => {
    const rad = (deg * Math.PI) / 180
    return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) }
  }

  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:gap-8">
      <svg viewBox={`0 0 ${size} ${size}`} className="h-44 w-44 shrink-0" role="img" aria-label="Круговая диаграмма">
        {data.map((d, index) => {
          const sweep = (d.value / total) * 360
          // Начальный угол сегмента = -90° + сумма углов предыдущих сегментов
          const start = data
            .slice(0, index)
            .reduce((sum, item) => sum + (item.value / total) * 360, -90)
          const end = start + sweep

          const s1 = polar(radius, start)
          const e1 = polar(radius, end)
          const s2 = polar(innerRadius, end)
          const e2 = polar(innerRadius, start)
          const largeArc = sweep > 180 ? 1 : 0

          const path = [
            "M", s1.x, s1.y,
            "A", radius, radius, 0, largeArc, 1, e1.x, e1.y,
            "L", s2.x, s2.y,
            "A", innerRadius, innerRadius, 0, largeArc, 0, e2.x, e2.y,
            "Z",
          ].join(" ")

          return (
            <path key={d.label} d={path} fill={d.color} stroke="hsl(var(--background))" strokeWidth={2}>
              <title>{`${d.label}: ${formatNumber(d.value)}${unit ? ` ${unit}` : ""} (${Math.round((d.value / total) * 100)}%)`}</title>
            </path>
          )
        })}
        <text x={cx} y={cy - 4} textAnchor="middle" fontSize="20" fontWeight={700} fill={AXIS_COLOR}>
          {formatNumber(total)}
        </text>
        <text x={cx} y={cy + 14} textAnchor="middle" fontSize="11" fill={AXIS_COLOR} fillOpacity={0.6}>
          всего
        </text>
      </svg>

      <ul className="w-full max-w-[220px] space-y-2">
        {data.map((d) => (
          <li key={d.label} className="flex items-center gap-2 text-sm">
            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: d.color }} />
            <span className="min-w-0 flex-1 truncate" title={d.label}>
              {d.label}
            </span>
            <span className="shrink-0 tabular-nums text-muted-foreground">
              {Math.round((d.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}
