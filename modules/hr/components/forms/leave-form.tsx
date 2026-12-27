"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@hr/components/ui/dialog"
import { Button } from "@hr/components/ui/button"
import { Label } from "@hr/components/ui/label"
import { Textarea } from "@hr/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@hr/components/ui/select"
import { Calendar } from "@hr/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@hr/components/ui/popover"
import { CalendarIcon, Plus } from "lucide-react"
import { format } from "date-fns"
import { ru } from "date-fns/locale"
import { cn } from "@hr/lib/utils"

const leaveSchema = z
  .object({
    type: z.enum(["vacation", "sick", "personal", "maternity"]),
    startDate: z.date(),
    endDate: z.date(),
    reason: z.string().min(10, "Причина должна содержать минимум 10 символов"),
  })
  .refine((data) => data.endDate > data.startDate, {
    message: "Дата окончания должна быть позже даты начала",
    path: ["endDate"],
  })

type LeaveFormData = z.infer<typeof leaveSchema>

const leaveTypes = {
  vacation: "Отпуск",
  sick: "Больничный",
  personal: "Личный",
  maternity: "Декретный",
}

export function LeaveForm() {
  const [open, setOpen] = useState(false)
  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<LeaveFormData>({
    resolver: zodResolver(leaveSchema),
  })

  const onSubmit = async (data: LeaveFormData) => {
    try {
      // Здесь будет API вызов
      console.log("Подача заявки на отпуск:", data)

      // Имитация API вызова
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setOpen(false)
      reset()
      setStartDate(undefined)
      setEndDate(undefined)
    } catch (error) {
      console.error("Ошибка при подаче заявки:", error)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
          <Plus className="mr-2 h-4 w-4" />
          Подать заявку
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Подача заявки на отпуск</DialogTitle>
          <DialogDescription>
            Заполните форму для подачи заявки на отпуск. Заявка будет отправлена на утверждение.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="type">Тип отпуска</Label>
            <Select
              onValueChange={(value) =>
                setValue("type", value as LeaveFormData["type"])
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Выберите тип отпуска" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(leaveTypes).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.type && <p className="text-sm text-red-500">{errors.type.message}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Дата начала</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn("w-full justify-start text-left font-normal", !startDate && "text-muted-foreground")}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {startDate ? format(startDate, "dd MMMM yyyy", { locale: ru }) : "Выберите дату"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={(date) => {
                      setStartDate(date)
                      setValue("startDate", date!)
                    }}
                    disabled={(date) => date < new Date()}
                    showOutsideDays
                  />
                </PopoverContent>
              </Popover>
              {errors.startDate && <p className="text-sm text-red-500">{errors.startDate.message}</p>}
            </div>

            <div className="space-y-2">
              <Label>Дата окончания</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn("w-full justify-start text-left font-normal", !endDate && "text-muted-foreground")}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {endDate ? format(endDate, "dd MMMM yyyy", { locale: ru }) : "Выберите дату"}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={endDate}
                    onSelect={(date) => {
                      setEndDate(date)
                      setValue("endDate", date!)
                    }}
                    disabled={(date) => date < (startDate || new Date())}
                    showOutsideDays
                  />
                </PopoverContent>
              </Popover>
              {errors.endDate && <p className="text-sm text-red-500">{errors.endDate.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">Причина</Label>
            <Textarea id="reason" placeholder="Укажите причину отпуска..." {...register("reason")} rows={3} />
            {errors.reason && <p className="text-sm text-red-500">{errors.reason.message}</p>}
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Отмена
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Отправка..." : "Подать заявку"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
