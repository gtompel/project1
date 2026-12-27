"use client"

import { useState } from "react"
import { Plus, Pencil, Trash2, Repeat } from "lucide-react"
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
import { textToNumberMappingSchema, type TextToNumberMappingFormData } from "@gto/lib/validation"
import type { TextToNumberMapping } from "@gto/lib/types"
import { getTestTypes } from "@gto/lib/storage"

interface TextMappingsManagerProps {
  mappings: TextToNumberMapping[]
  onSave: (data: TextToNumberMappingFormData, id?: string) => void
  onDelete: (id: string) => void
}

export function TextMappingsManager({ mappings, onSave, onDelete }: TextMappingsManagerProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false)
  const [editingMapping, setEditingMapping] = useState<TextToNumberMapping | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const testTypes = getTestTypes()

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<TextToNumberMappingFormData>({
    resolver: zodResolver(textToNumberMappingSchema),
  })

  const openDialog = (mapping?: TextToNumberMapping) => {
    if (mapping) {
      setEditingMapping(mapping)
      setValue("textValue", mapping.textValue)
      setValue("numberValue", mapping.numberValue)
      setValue("testType", mapping.testType)
    } else {
      setEditingMapping(null)
      reset()
    }
    setIsDialogOpen(true)
  }

  const closeDialog = () => {
    setIsDialogOpen(false)
    setEditingMapping(null)
    reset()
  }

  const onSubmitForm = (data: TextToNumberMappingFormData) => {
    onSave(data, editingMapping?.id)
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
                <Repeat className="h-5 w-5" />
              </span>
              <div>
                <CardTitle className="text-base md:text-lg text-white">Маппинг текст → число</CardTitle>
                <CardDescription className="text-sm text-white/60">
                  Преобразование текстовых результатов в числовые значения
                </CardDescription>
              </div>
            </div>
            <Button
              onClick={() => openDialog()}
              size="sm"
              className="w-full sm:w-auto bg-[#d6a03a] text-[#050f24] font-semibold hover:bg-[#f1c166]"
            >
              <Plus className="mr-2 h-4 w-4" />
              Добавить маппинг
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="hidden md:block rounded-xl border border-white/10 overflow-hidden">
            <Table>
              <TableHeader className="bg-white/5">
                <TableRow className="border-white/10 hover:bg-transparent">
                  <TableHead className="text-white/70">Текстовое значение</TableHead>
                  <TableHead className="text-white/70">Числовое значение</TableHead>
                  <TableHead className="text-white/70">Вид испытания</TableHead>
                  <TableHead className="text-right text-white/70">Действия</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mappings.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center text-white/60">
                      Нет маппингов
                    </TableCell>
                  </TableRow>
                ) : (
                  mappings.map((mapping) => (
                    <TableRow key={mapping.id} className="gto-table-row border-white/5">
                      <TableCell className="font-medium text-white">{mapping.textValue}</TableCell>
                      <TableCell className="text-white/80">{mapping.numberValue}</TableCell>
                      <TableCell className="text-white/70">{mapping.testType}</TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDialog(mapping)}
                            className="text-white/80 hover:bg-white/10 hover:text-white"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => openDeleteDialog(mapping.id)}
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
            {mappings.length === 0 ? (
              <p className="text-center text-white/60 py-8">Нет маппингов</p>
            ) : (
              mappings.map((mapping) => (
                <div key={mapping.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <p className="font-medium text-white">
                        {mapping.textValue} → {mapping.numberValue}
                      </p>
                      <p className="text-sm text-white/60">{mapping.testType}</p>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openDialog(mapping)}
                        className="h-9 w-9 p-0 text-white/80 hover:bg-white/10"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => openDeleteDialog(mapping.id)}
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
            <DialogTitle>{editingMapping ? "Редактировать маппинг" : "Добавить маппинг"}</DialogTitle>
            <DialogDescription className="text-white/60">
              Настройте преобразование текста в число
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit(onSubmitForm)} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="textValue" className="text-white/80">
                Текстовое значение
              </Label>
              <Input
                id="textValue"
                placeholder="отлично"
                {...register("textValue")}
                className="bg-white/5 border-white/15 text-white placeholder:text-white/40"
              />
              {errors.textValue && <p className="text-sm text-destructive">{errors.textValue.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="numberValue" className="text-white/80">
                Числовое значение
              </Label>
              <Input
                id="numberValue"
                type="number"
                step="0.01"
                placeholder="5"
                {...register("numberValue", { valueAsNumber: true })}
                className="bg-white/5 border-white/15 text-white placeholder:text-white/40"
              />
              {errors.numberValue && <p className="text-sm text-destructive">{errors.numberValue.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="testType" className="text-white/80">
                Вид испытания
              </Label>
              <Select value={watch("testType")} onValueChange={(value) => setValue("testType", value)}>
                <SelectTrigger id="testType" className="bg-white/5 border-white/15 text-white">
                  <SelectValue placeholder="Выберите вид" />
                </SelectTrigger>
                <SelectContent className="bg-[#0b1b3a] text-white border border-white/10">
                  {testTypes.map((type) => (
                    <SelectItem key={type.id} value={type.name}>
                      {type.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.testType && <p className="text-sm text-destructive">{errors.testType.message}</p>}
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
            <AlertDialogTitle>Удалить маппинг?</AlertDialogTitle>
            <AlertDialogDescription className="text-white/60">
              Это действие нельзя отменить. Маппинг будет удален из системы.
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
