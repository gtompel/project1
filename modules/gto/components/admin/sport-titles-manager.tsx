"use client"

import { useState } from "react"
import { Plus, Pencil, Trash2, Trophy } from "lucide-react"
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
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { sportTitleSchema, type SportTitleFormData } from "@gto/lib/validation"
import type { SportTitle } from "@gto/lib/types"

interface SportTitlesManagerProps {
  sportTitles: SportTitle[]
  onSave: (data: SportTitleFormData, id?: string) => void
  onDelete: (id: string) => void
}

export function SportTitlesManager({ sportTitles, onSave, onDelete }: SportTitlesManagerProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [editingTitle, setEditingTitle] = useState<SportTitle | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SportTitleFormData>({
    resolver: zodResolver(sportTitleSchema),
  })

  const openDialog = (title?: SportTitle) => {
    if (title) {
      setEditingTitle(title)
      reset({ name: title.name })
    } else {
      setEditingTitle(null)
      reset()
    }
    setIsDialogOpen(true)
  }

  const closeDialog = () => {
    setIsDialogOpen(false)
    setEditingTitle(null)
    reset()
  }

  const onSubmitForm = (data: SportTitleFormData) => {
    onSave(data, editingTitle?.id)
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

  return (
    <>
      <Card className="gto-card border border-white/10">
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#d6a03a]/30 bg-[#d6a03a]/10 text-[#f1c166]">
                <Trophy className="h-5 w-5" />
              </span>
              <div>
                <CardTitle className="text-base md:text-lg text-white">Спортивные звания</CardTitle>
                <CardDescription className="text-sm text-white/60">
                  Управление спортивными званиями и разрядами
                </CardDescription>
              </div>
            </div>
            <Button
              onClick={() => openDialog()}
              size="sm"
              className="w-full sm:w-auto bg-[#d6a03a] text-[#050f24] font-semibold hover:bg-[#f1c166]"
            >
              <Plus className="mr-2 h-4 w-4" />
              Добавить звание
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="hidden md:block rounded-xl border border-white/10 overflow-hidden">
            <Table>
              <TableHeader className="bg-white/5">
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead className="text-white/70">Название</TableHead>
                  <TableHead className="text-right text-white/70">Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sportTitles.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={2} className="text-center text-white/60">
                      Нет званий
                    </TableCell>
                  </TableRow>
                ) : (
                  sportTitles.map((title) => (
                    <TableRow key={title.id} className="gto-table-row border-white/5">
                      <TableCell className="font-medium text-white">{title.name}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDialog(title)}
                            className="text-white/80 hover:bg-white/10 hover:text-white"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDeleteDialog(title.id)}
                            className="text-destructive hover:bg-destructive/20"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>

          <div className="md:hidden space-y-3">
            {sportTitles.length === 0 ? (
              <p className="text-center text-white/60 py-8">Нет званий</p>
            ) : (
              sportTitles.map((title) => (
                <div key={title.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="font-medium text-white">{title.name}</p>
                    <div className="flex shrink-0 gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openDialog(title)}
                        className="h-9 w-9 p-0 text-white/80 hover:bg-white/10"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openDeleteDialog(title.id)}
                        className="h-9 w-9 p-0 text-destructive hover:bg-destructive/20"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={closeDialog}>
        <DialogContent className="sm:max-w-[425px] border-white/10 bg-[#0b1b3a] text-white">
          <DialogHeader>
            <DialogTitle>{editingTitle ? "Редактировать звание" : "Добавить звание"}</DialogTitle>
            <DialogDescription className="text-white/60">
              Заполните информацию о спортивном звании
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-white/80">
                Название
              </Label>
              <Input
                id="name"
                placeholder="Мастер спорта"
                {...register("name")}
                className="bg-white/5 border-white/15 text-white placeholder:text-white/40"
              />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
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
            <AlertDialogTitle>Удалить звание?</AlertDialogTitle>
            <AlertDialogDescription className="text-white/60">
              Это действие нельзя отменить. Звание будет удалено из системы.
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
