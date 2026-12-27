"use client"

import type React from "react"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@hr/components/ui/button"
import { Input } from "@hr/components/ui/input"
import { Label } from "@hr/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@hr/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@hr/components/ui/card"
import { Upload, X } from "lucide-react"

const employeeSchema = z.object({
  firstName: z.string().min(2, "Имя должно содержать минимум 2 символа"),
  lastName: z.string().min(2, "Фамилия должна содержать минимум 2 символа"),
  email: z.string().email("Некорректный email адрес"),
  phone: z.string().min(10, "Некорректный номер телефона"),
  position: z.string().min(2, "Должность обязательна"),
  department: z.string().min(2, "Отдел обязателен"),
  salary: z.number().min(0, "Зарплата должна быть положительной"),
  hireDate: z.string(),
  status: z.enum(["active", "inactive", "vacation"]),
})

type EmployeeFormData = z.infer<typeof employeeSchema>

interface EmployeeFormProps {
  onSubmit: (data: EmployeeFormData & { documents: File[] }) => void
  onCancel: () => void
  initialData?: Partial<EmployeeFormData>
}

export function EmployeeForm({ onSubmit, onCancel, initialData }: EmployeeFormProps) {
  const [documents, setDocuments] = useState<File[]>([])

  const form = useForm<EmployeeFormData>({
    resolver: zodResolver(employeeSchema),
    defaultValues: {
      firstName: initialData?.firstName || "",
      lastName: initialData?.lastName || "",
      email: initialData?.email || "",
      phone: initialData?.phone || "",
      position: initialData?.position || "",
      department: initialData?.department || "",
      salary: initialData?.salary || 0,
      hireDate: initialData?.hireDate || new Date().toISOString().split("T")[0],
      status: initialData?.status || "active",
    },
  })

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setDocuments((prev) => [...prev, ...files])
  }

  const removeDocument = (index: number) => {
    setDocuments((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = (data: EmployeeFormData) => {
    onSubmit({ ...data, documents })
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>{initialData ? "Редактировать сотрудника" : "Добавить сотрудника"}</CardTitle>
        <CardDescription>Заполните информацию о сотруднике и загрузите необходимые документы</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="firstName">Имя *</Label>
              <Input
                id="firstName"
                {...form.register("firstName")}
                className={form.formState.errors.firstName ? "border-red-500" : ""}
              />
              {form.formState.errors.firstName && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.firstName.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="lastName">Фамилия *</Label>
              <Input
                id="lastName"
                {...form.register("lastName")}
                className={form.formState.errors.lastName ? "border-red-500" : ""}
              />
              {form.formState.errors.lastName && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.lastName.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                type="email"
                {...form.register("email")}
                className={form.formState.errors.email ? "border-red-500" : ""}
              />
              {form.formState.errors.email && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.email.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="phone">Телефон *</Label>
              <Input
                id="phone"
                {...form.register("phone")}
                className={form.formState.errors.phone ? "border-red-500" : ""}
              />
              {form.formState.errors.phone && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.phone.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="position">Должность *</Label>
              <Input
                id="position"
                {...form.register("position")}
                className={form.formState.errors.position ? "border-red-500" : ""}
              />
              {form.formState.errors.position && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.position.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="department">Отдел *</Label>
              <Input
                id="department"
                {...form.register("department")}
                className={form.formState.errors.department ? "border-red-500" : ""}
              />
              {form.formState.errors.department && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.department.message}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <Label htmlFor="salary">Зарплата *</Label>
              <Input
                id="salary"
                type="number"
                {...form.register("salary", { valueAsNumber: true })}
                className={form.formState.errors.salary ? "border-red-500" : ""}
              />
              {form.formState.errors.salary && (
                <p className="text-red-500 text-sm mt-1">{form.formState.errors.salary.message}</p>
              )}
            </div>
            <div>
              <Label htmlFor="hireDate">Дата найма *</Label>
              <Input
                id="hireDate"
                type="date"
                {...form.register("hireDate")}
                className={form.formState.errors.hireDate ? "border-red-500" : ""}
              />
            </div>
            <div>
              <Label htmlFor="status">Статус *</Label>
              <Select
                onValueChange={(value) =>
                  form.setValue("status", value as EmployeeFormData["status"])
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Выберите статус" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Активен</SelectItem>
                  <SelectItem value="inactive">Неактивен</SelectItem>
                  <SelectItem value="vacation">В отпуске</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Загрузка документов */}
          <div>
            <Label>Документы</Label>
            <div className="mt-2">
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-4 text-gray-500" />
                    <p className="mb-2 text-sm text-gray-500">
                      <span className="font-semibold">Нажмите для загрузки</span> или перетащите файлы
                    </p>
                    <p className="text-xs text-gray-500">PDF, DOC, DOCX (MAX. 10MB)</p>
                  </div>
                  <input type="file" className="hidden" multiple accept=".pdf,.doc,.docx" onChange={handleFileUpload} />
                </label>
              </div>

              {documents.length > 0 && (
                <div className="mt-4 space-y-2">
                  {documents.map((file, index) => (
                    <div key={index} className="flex items-center justify-between p-2 bg-gray-100 rounded">
                      <span className="text-sm">{file.name}</span>
                      <Button type="button" variant="ghost" size="sm" onClick={() => removeDocument(index)}>
                        <X className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              Отмена
            </Button>
            <Button type="submit" className="bg-secondary hover:bg-secondary/90">
              {initialData ? "Сохранить изменения" : "Добавить сотрудника"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
