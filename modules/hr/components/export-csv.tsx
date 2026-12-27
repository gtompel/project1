"use client"

import { Button } from "@hr/components/ui/button"
import { Download } from "lucide-react"

interface ExportCSVProps {
  data: Record<string, unknown>[]
  filename: string
  columns: { key: string; label: string }[]
}

export function ExportCSV({ data, filename, columns }: ExportCSVProps) {
  const exportToCSV = () => {
    // Создаем заголовки CSV
    const headers = columns.map((col) => col.label).join(",")

    // Создаем строки данных
    const rows = data.map((item) =>
      columns
        .map((col) => {
          const value = item[col.key]
          // Экранируем запятые и кавычки
          if (typeof value === "string" && (value.includes(",") || value.includes('"'))) {
            return `"${value.replace(/"/g, '""')}"`
          }
          return value || ""
        })
        .join(","),
    )

    // Объединяем заголовки и данные
    const csvContent = [headers, ...rows].join("\n")

    // Создаем и скачиваем файл
    const blob = new Blob(["\ufeff" + csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)

    link.setAttribute("href", url)
    link.setAttribute("download", `${filename}.csv`)
    link.style.visibility = "hidden"

    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <Button variant="outline" onClick={exportToCSV}>
      <Download className="mr-2 h-4 w-4" />
      Экспорт CSV
    </Button>
  )
}
