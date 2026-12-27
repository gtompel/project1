"use client"

import { useState } from "react"
import { Plus, Pencil, Trash2, Award } from "lucide-react"
import { Button } from "@gto/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@gto/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@gto/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@gto/components/ui/dialog"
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
import { Input } from "@gto/components/ui/input"
import { Label } from "@gto/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@gto/components/ui/select"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { levelSchema, type LevelFormData } from "@gto/lib/validation"
import type { Level } from "@gto/lib/types"

interface LevelsManagerProps {
  levels: Level[]
  onSave: (data: LevelFormData, id?: string) => void
  onDelete: (id: string) => void
}

export function LevelsManager({ levels, onSave, onDelete }: LevelsManagerProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [editingLevel, setEditingLevel] = useState<Level | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<LevelFormData>({
    resolver: zodResolver(levelSchema),
  })

  const openDialog = (level?: Level) => {
    if (level) {
      setEditingLevel(level)
      setValue("name", level.name)
      setValue("code", level.code as LevelFormData["code"])
    } else {
      setEditingLevel(null)
      reset()
    }
    setIsDialogOpen(true)
  }

  const closeDialog = () => {
    setIsDialogOpen(false)
    setEditingLevel(null)
    reset()
  }

  const onSubmitForm = (data: LevelFormData) => {
    onSave(data, editingLevel?.id)
    closeDialog()
  }

  const openDeleteDialog = (id: string) => {
    setDeletingId(id)
    setIsDeleteDialogOpen(true)
  }

  const confirmDelete = () => {
    if (deletingId) {
      onDelete(deletingId)
      setIsDeleteDialogOpen(false)
      setDeletingId(null)
    }
  }

  const getLevelBadge = (code: string) => {
    const badges = {
      bronze: { label: "Бронза", class: "bg-gradient-to-r from-orange-300 to-amber-600 text-amber-950" },
      silver: { label: "Серебро", class: "bg-gradient-to-r from-slate-200 to-slate-400 text-slate-900" },
      gold: { label: "Золото", class: "bg-gradient-to-r from-[#f1c166] to-[#d6a03a] text-[#050f24]" },
    }
    return badges[code as keyof typeof badges] || { label: code, class: "bg-muted text-foreground" }
  }

  return (
    <>
      <Card className="gto-card border border-white/10">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d6a03a]/30 bg-[#d6a03a]/10 text-[#f1c166]">
                <Award className="h-5 w-5" />
              </span>
              <div>
                <CardTitle className="text-base md:text-lg text-white">Уровни выполнения</CardTitle>
                <CardDescription className="text-sm text-white/60">
                  Управление уровнями выполнения нормативов
                </CardDescription>
              </div>
            </div>
            <Button
              onClick={() => openDialog()}
              size="sm"
              className="w-full sm:w-auto bg-[#d6a03a] text-[#050f24] font-semibold hover:bg-[#f1c166]"
            >
              <Plus className="mr-2 h-4 w-4" />
              Добавить уровень
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="hidden md:block rounded-xl border border-white/10 overflow-hidden">
            <Table>
              <TableHeader className="bg-white/5">
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead className="text-white/70">Название</TableHead>
                  <TableHead className="text-white/70">Код</TableHead>
                  <TableHead className="text-right text-white/70">Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {levels.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={3} className="text-center text-white/60">
                      Нет уровней
                    </TableCell>
                  </TableRow>
                ) : (
                  levels.map((level) => {
                    const badge = getLevelBadge(level.code)
                    return (
                      <TableRow key={level.id} className="gto-table-row border-white/5">
                        <TableCell className="font-medium text-white">{level.name}</TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm ${badge.class}`}
                          >
                            {badge.label}
                          </span>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-1">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openDialog(level)}
                              className="text-white/80 hover:bg-white/10 hover:text-white"
                            >
                              <Pencil className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => openDeleteDialog(level.id)}
                              className="text-destructive hover:bg-destructive/20"
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          </div>

          <div className="md:hidden space-y-3">
            {levels.length === 0 ? (
              <p className="text-center text-white/60 py-8">Нет уровней</p>
            ) : (
              levels.map((level) => {
                const badge = getLevelBadge(level.code)
                return (
                  <div key={level.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="font-medium text-white">{level.name}</p>
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold shadow-sm ${badge.class}`}
                        >
                          {badge.label}
                        </span>
                      </div>
                      <div className="flex shrink-0 gap-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openDialog(level)}
                          className="h-9 w-9 p-0 text-white/80 hover:bg-white/10"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openDeleteDialog(level.id)}
                          className="h-9 w-9 p-0 text-destructive hover:bg-destructive/20"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={closeDialog}>
        <DialogContent className="sm:max-w-[425px] border-white/10 bg-[#0b1b3a] text-white">
          <DialogHeader>
            <DialogTitle>{editingLevel ? "Редактировать уровень" : "Добавить уровень"}</DialogTitle>
            <DialogDescription className="text-white/60">
              Заполните информацию об уровне выполнения
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-white/80">
                Название
              </Label>
              <Input
                id="name"
                placeholder="Бронзовый знак"
                {...register("name")}
                className="bg-white/5 border-white/15 text-white placeholder:text-white/40"
              />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="code" className="text-white/80">
                Код
              </Label>
              <Select
                value={watch("code")}
                onValueChange={(value) =>
                  setValue("code", value as LevelFormData["code"])
                }
              >
                <SelectTrigger id="code" className="bg-white/5 border-white/15 text-white">
                  <SelectValue placeholder="Выберите код" />
                </SelectTrigger>
                <SelectContent className="bg-[#0b1b3a] text-white border border-white/10">
                  <SelectItem value="bronze">bronze (Бронза)</SelectItem>
                  <SelectItem value="silver">silver (Серебро)</SelectItem>
                  <SelectItem value="gold">gold (Золото)</SelectItem>
                </SelectContent>
              </Select>
              {errors.code && <p className="text-sm text-destructive">{errors.code.message}</p>}
            </div>

            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={closeDialog}
                className="bg-transparent border-white/20 text-white hover:bg-white/10"
              >
                Отмена
              </Button>
              <Button type="submit" className="bg-[#d6a03a] text-[#050f24] font-semibold hover:bg-[#f1c166]">
                Сохранить
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent className="border-white/10 bg-[#0b1b3a] text-white">
          <AlertDialogHeader>
            <AlertDialogTitle>Удалить уровень?</AlertDialogTitle>
            <AlertDialogDescription className="text-white/60">
              Это действие нельзя отменить. Уровень будет удален из системы.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-transparent border-white/20 text-white hover:bg-white/10">
              Отмена
            </AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground">
              Удалить
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
