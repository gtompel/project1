"use client"

import { useState } from "react"
import { FileText, Eye, Pencil, Trash2, Download, MoreVertical, Award } from "lucide-react"
import { Button } from "@gto/components/ui/button"
import { Card, CardContent } from "@gto/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@gto/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@gto/components/ui/alert-dialog"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@gto/components/ui/dropdown-menu"
import type { Protocol } from "@gto/lib/types"
import { exportSingleProtocolToCSV } from "@gto/lib/csv-export"
import { getLevels } from "@gto/lib/storage"

interface ProtocolsListProps {
  protocols: Protocol[]
  onView: (protocol: Protocol) => void
  onEdit: (protocol: Protocol) => void
  onDelete: (id: string) => void
}

export function ProtocolsList({ protocols, onView, onEdit, onDelete }: ProtocolsListProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null)
  const levels = getLevels()

  const handleDelete = () => {
    if (deleteId) {
      onDelete(deleteId)
      setDeleteId(null)
    }
  }

  const formatDate = (protocol: Protocol) => {
    return `${protocol.dateDay.toString().padStart(2, "0")}.${protocol.dateMonth.toString().padStart(2, "0")}.${protocol.dateYear}`
  }

  const getLevelBadge = (code: string) => {
    const badges = {
      bronze: { label: "Бронза", class: "bg-gradient-to-r from-orange-300 to-amber-600 text-amber-950" },
      silver: { label: "Серебро", class: "bg-gradient-to-r from-slate-200 to-slate-400 text-slate-900" },
      gold: { label: "Золото", class: "bg-gradient-to-r from-[#f1c166] to-[#d6a03a] text-[#050f24]" },
    }
    return badges[code as keyof typeof badges] || { label: code, class: "bg-muted text-foreground" }
  }

  if (protocols.length === 0) {
    return (
      <Card className="gto-card border border-white/10">
        <CardContent className="flex flex-col items-center justify-center py-16 text-white/80">
          <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
            <FileText className="h-8 w-8 text-[#d6a03a]" />
          </span>
          <h3 className="text-base md:text-lg font-semibold mb-2 text-white">Нет протоколов</h3>
          <p className="text-sm text-white/70 text-center max-w-sm">
            Создайте первый протокол для начала работы — результаты сохранятся в браузере.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <>
      <Card className="gto-card border border-white/10 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#d6a03a]/30 bg-[#d6a03a]/10 text-[#f1c166]">
              <FileText className="h-5 w-5" />
            </span>
            <div>
              <p className="text-base md:text-lg font-semibold text-white">Список протоколов</p>
              <p className="text-sm text-white/60">Всего записей: {protocols.length}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
            <Award className="h-3.5 w-3.5 text-[#d6a03a]" />
            Уровни: {levels.length}
          </span>
        </div>

        <CardContent className="p-0">
          {/* Desktop table view */}
          <div className="hidden md:block">
            <Table>
              <TableHeader className="bg-white/5">
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead className="text-white/70">Дата</TableHead>
                  <TableHead className="text-white/70">Вид испытания</TableHead>
                  <TableHead className="text-white/70">Результат</TableHead>
                  <TableHead className="text-white/70">Уровень</TableHead>
                  <TableHead className="text-right text-white/70">Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {protocols.map((protocol) => {
                  const badge = getLevelBadge(protocol.level)
                  return (
                    <TableRow key={protocol.id} className="gto-table-row border-white/5 transition-colors">
                      <TableCell className="font-medium text-white whitespace-nowrap">{formatDate(protocol)}</TableCell>
                      <TableCell className="text-white/90">
                        <div className="flex flex-col">
                          <span>{protocol.testType}</span>
                          {protocol.sportTitle && (
                            <span className="text-xs text-white/50">{protocol.sportTitle}</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-white/80 font-medium">{protocol.resultValue}</TableCell>
                      <TableCell>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm ${badge.class}`}
                        >
                          <Award className="h-3 w-3" />
                          {badge.label}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex gap-1 justify-end">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onView(protocol)}
                            title="Просмотр"
                            className="text-white/80 hover:bg-white/10 hover:text-white"
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onEdit(protocol)}
                            title="Редактировать"
                            className="text-white/80 hover:bg-white/10 hover:text-white"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => exportSingleProtocolToCSV(protocol)}
                            title="Экспорт в CSV"
                            className="text-white/80 hover:bg-white/10 hover:text-white"
                          >
                            <Download className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setDeleteId(protocol.id)}
                            title="Удалить"
                            className="text-destructive hover:bg-destructive/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>

          {/* Mobile card view */}
          <div className="md:hidden space-y-3 p-3">
            {protocols.map((protocol) => {
              const badge = getLevelBadge(protocol.level)
              return (
                <div
                  key={protocol.id}
                  className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm mb-1 text-white">{formatDate(protocol)}</p>
                      <p className="text-sm text-white/70 truncate">{protocol.testType}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold shrink-0 ${badge.class}`}
                    >
                      <Award className="h-3 w-3" />
                      {badge.label}
                    </span>
                  </div>

                  <p className="text-xs text-white/70 mb-3">Результат: {protocol.resultValue}</p>

                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onView(protocol)}
                      className="flex-1 border-white/20 text-white hover:bg-white/10"
                    >
                      <Eye className="mr-2 h-4 w-4" />
                      Просмотр
                    </Button>

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="px-3 bg-transparent border-white/20 text-white">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onEdit(protocol)}>
                          <Pencil className="mr-2 h-4 w-4" />
                          Редактировать
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => exportSingleProtocolToCSV(protocol)}>
                          <Download className="mr-2 h-4 w-4" />
                          Экспорт
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => setDeleteId(protocol.id)} className="text-destructive">
                          <Trash2 className="mr-2 h-4 w-4" />
                          Удалить
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent className="max-w-[90vw] sm:max-w-lg">
          <AlertDialogHeader>
            <AlertDialogTitle>Удалить протокол?</AlertDialogTitle>
            <AlertDialogDescription>
              Это действие нельзя отменить. Протокол будет удален безвозвратно.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="flex-col sm:flex-row gap-2">
            <AlertDialogCancel className="w-full sm:w-auto">Отмена</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="w-full sm:w-auto bg-destructive text-destructive-foreground"
            >
              Удалить
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
