"use client"

import { useState } from "react"
import { Plus, Pencil, Trash2, Award } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@gto/components/ui/button"
import { Input } from "@gto/components/ui/input"
import { Label } from "@gto/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@gto/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@gto/components/ui/table"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@gto/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@gto/components/ui/select"
import { Badge } from "@gto/components/ui/badge"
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
import { testTypeSchema, type TestTypeFormData } from "@gto/lib/validation"
import type { TestType } from "@gto/lib/types"

interface TestTypesManagerProps {
  testTypes: TestType[]
  onSave: (data: TestTypeFormData, id?: string) => void
  onDelete: (id: string) => void
}

export function TestTypesManager({ testTypes, onSave, onDelete }: TestTypesManagerProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingType, setEditingType] = useState<TestType | null>(null)
  const [deleteId, setDeleteId] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<TestTypeFormData>({
    resolver: zodResolver(testTypeSchema),
    defaultValues: {
      name: "",
      description: "",
      badge: "bronze",
    },
  })

  const openDialog = (type?: TestType) => {
    if (type) {
      setEditingType(type)
      reset({
        name: type.name,
        description: type.description,
        badge: type.badge,
      })
    } else {
      setEditingType(null)
      reset({
        name: "",
        description: "",
        badge: "bronze",
      })
    }
    setIsDialogOpen(true)
  }

  const closeDialog = () => {
    setIsDialogOpen(false)
    setEditingType(null)
    reset()
  }

  const onSubmit = (data: TestTypeFormData) => {
    onSave(data, editingType?.id)
    closeDialog()
  }

  const handleDelete = () => {
    if (deleteId) {
      onDelete(deleteId)
      setDeleteId(null)
    }
  }

  const getBadgeVariant = (badge?: string) => {
    switch (badge) {
      case "gold":
        return "default"
      case "silver":
        return "secondary"
      case "bronze":
        return "outline"
      default:
        return "outline"
    }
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
                <CardTitle className="text-base md:text-lg text-white">Виды испытаний</CardTitle>
                <CardDescription className="text-sm text-white/60">
                  Управление видами испытаний и знаками отличия ГТО
                </CardDescription>
              </div>
            </div>
            <Button
              onClick={() => openDialog()}
              size="sm"
              className="w-full sm:w-auto bg-[#d6a03a] text-[#050f24] font-semibold hover:bg-[#f1c166]"
            >
              <Plus className="mr-2 h-4 w-4" />
              Добавить вид
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="hidden md:block rounded-xl border border-white/10 overflow-hidden">
            <Table>
              <TableHeader className="bg-white/5">
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead className="text-white/70">Название</TableHead>
                  <TableHead className="text-white/70">Описание</TableHead>
                  <TableHead className="text-white/70">Знак</TableHead>
                  <TableHead className="text-right text-white/70">Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {testTypes.map((type) => (
                  <TableRow key={type.id} className="gto-table-row border-white/5">
                    <TableCell className="font-medium text-white">{type.name}</TableCell>
                    <TableCell className="text-white/70">{type.description}</TableCell>
                    <TableCell>
                      <Badge variant={getBadgeVariant(type.badge)}>
                        <Award className="mr-1 h-3 w-3" />
                        {type.badge === "gold" ? "Золото" : type.badge === "silver" ? "Серебро" : "Бронза"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-1 justify-end">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => openDialog(type)}
                          className="text-white/80 hover:bg-white/10 hover:text-white"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setDeleteId(type.id)}
                          className="text-destructive hover:bg-destructive/20"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="md:hidden space-y-3">
            {testTypes.length === 0 ? (
              <p className="text-center text-white/60 py-8">Нет видов испытаний</p>
            ) : (
              testTypes.map((type) => (
                <div key={type.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-medium text-white">{type.name}</p>
                      <p className="text-sm text-white/60">{type.description}</p>
                      <Badge variant={getBadgeVariant(type.badge)} className="mt-2">
                        <Award className="mr-1 h-3 w-3" />
                        {type.badge === "gold" ? "Золото" : type.badge === "silver" ? "Серебро" : "Бронза"}
                      </Badge>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openDialog(type)}
                        className="h-9 w-9 p-0 text-white/80 hover:bg-white/10"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setDeleteId(type.id)}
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
        <DialogContent className="border-white/10 bg-[#0b1b3a] text-white">
          <DialogHeader>
            <DialogTitle>{editingType ? "Редактировать вид" : "Добавить вид"}</DialogTitle>
            <DialogDescription className="text-white/60">
              Заполните информацию о виде испытания
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-white/80">
                Название
              </Label>
              <Input
                id="name"
                placeholder="Золотой знак"
                {...register("name")}
                className="bg-white/5 border-white/15 text-white placeholder:text-white/40"
              />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="text-white/80">
                Описание
              </Label>
              <Input
                id="description"
                placeholder="Высокий уровень подготовки"
                {...register("description")}
                className="bg-white/5 border-white/15 text-white placeholder:text-white/40"
              />
              {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="badge" className="text-white/80">
                Знак отличия
              </Label>
              <Select
                value={watch("badge")}
                onValueChange={(value) =>
                  setValue("badge", value as TestTypeFormData["badge"])
                }
              >
                <SelectTrigger id="badge" className="bg-white/5 border-white/15 text-white">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#0b1b3a] text-white border border-white/10">
                  <SelectItem value="bronze">Бронза</SelectItem>
                  <SelectItem value="silver">Серебро</SelectItem>
                  <SelectItem value="gold">Золото</SelectItem>
                </SelectContent>
              </Select>
              {errors.badge && <p className="text-sm text-destructive">{errors.badge.message}</p>}
            </div>

            <div className="flex gap-2 justify-end">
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
            </div>
          </form>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent className="border-white/10 bg-[#0b1b3a] text-white">
          <AlertDialogHeader>
            <AlertDialogTitle>Удалить вид испытания?</AlertDialogTitle>
            <AlertDialogDescription className="text-white/60">
              Это действие нельзя отменить.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-transparent border-white/20 text-white hover:bg-white/10">
              Отмена
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground">
              Удалить
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  )
}
