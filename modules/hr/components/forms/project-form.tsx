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
import { Input } from "@hr/components/ui/input"
import { Label } from "@hr/components/ui/label"
import { Textarea } from "@hr/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@hr/components/ui/select"
import { Calendar } from "@hr/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@hr/components/ui/popover"
import { CalendarIcon, Plus } from "lucide-react"
import { format } from "date-fns"
import { ru } from "date-fns/locale"
import { cn } from "@hr/lib/utils"
import { mockEmployees } from "@hr/lib/mock-data"

const projectSchema = z
  .object({
    name: z.string().min(3, "Название должно содержать минимум 3 символа"),
    description: z.string().min(10, "Описание должно содержать минимум 10 символов"),
    managerId: z.string().min(1, "Выберите менеджера проекта"),
    priority: z.enum(["low", "medium", "high"]),
    budget: z.number().min(1000, "Бюджет должен быть не менее 1000 рублей"),
    startDate: z.date(),
    endDate: z.date(),
    tags: z.string().optional(),
  })
  .refine((data) => data.endDate > data.startDate, {
    message: "Дата окончания должна быть позже даты начала",
    path: ["endDate"],
  })

type ProjectFormData = z.infer<typeof projectSchema>

const priorityOptions = {
  low: "Низкий",
  medium: "Средний",
  high: "Высокий",
}

export function ProjectForm() {
  const [open, setOpen] = useState(false)
  const [startDate, setStartDate] = useState<Date>()
  const [endDate, setEndDate] = useState<Date>()

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
  })

  const onSubmit = async (data: ProjectFormData) => {
    try {
      // Обработка тегов
      const tags = data.tags
        ? data.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean)
        : []

      const projectData = {
        ...data,
        tags,
        status: "planning" as const,
        progress: 0,
        spent: 0,
        teamMembers: [],
      }

      // Здесь будет API вызов
      console.log("Создание проекта:", projectData)

      // Имитация API вызова
      await new Promise((resolve) => setTimeout(resolve, 1000))

      setOpen(false)
      reset()
      setStartDate(undefined)
      setEndDate(undefined)
    } catch (error) {
      console.error("Ошибка при создании проекта:", error)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
          <Plus className="mr-2 h-4 w-4" />
          Новый проект
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Создание нового проекта</DialogTitle>
          <DialogDescription>Заполните форму для создания нового корпоративного проекта.</DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Название проекта</Label>
            <Input id="name" placeholder="Введите название проекта..." {...register("name")} />
            {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Описание проекта</Label>
            <Textarea
              id="description"
              placeholder="Подробное описание целей и задач проекта..."
              {...register("description")}
              rows={3}
            />
            {errors.description && <p className="text-sm text-red-500">{errors.description.message}</p>}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Менеджер проекта</Label>
              <Select onValueChange={(value) => setValue("managerId", value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Выберите менеджера" />
                </SelectTrigger>
                <SelectContent>
                  {mockEmployees
                    .filter((emp) => emp.position.includes("Менеджер") || emp.position.includes("Руководитель"))
                    .map((employee) => (
                      <SelectItem key={employee.id} value={employee.id}>
                        {employee.firstName} {employee.lastName} - {employee.position}
                      </SelectItem>
                    ))}
                </SelectContent>
              </Select>
              {errors.managerId && <p className="text-sm text-red-500">{errors.managerId.message}</p>}
            </div>

            <div className="space-y-2">
              <Label>Приоритет</Label>
              <Select
                onValueChange={(value) =>
                  setValue("priority", value as ProjectFormData["priority"])
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Выберите приоритет" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(priorityOptions).map(([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.priority && <p className="text-sm text-red-500">{errors.priority.message}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="budget">Бюджет (₽)</Label>
            <Input id="budget" type="number" placeholder="1000000" {...register("budget", { valueAsNumber: true })} />
            {errors.budget && <p className="text-sm text-red-500">{errors.budget.message}</p>}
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
            <Label htmlFor="tags">Теги (через запятую)</Label>
            <Input id="tags" placeholder="веб-разработка, дизайн, маркетинг" {...register("tags")} />
            <p className="text-xs text-muted-foreground">Введите теги через запятую для категоризации проекта</p>
          </div>

          <div className="flex justify-end space-x-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Отмена
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Создание..." : "Создать проект"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
