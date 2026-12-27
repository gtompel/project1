"use client"

import { useState } from "react"
import { Button } from "@hr/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "@hr/components/ui/dialog"
import { UserPlus } from "lucide-react"
import { EmployeeForm } from "./employee-form"

export function AddEmployeeModal() {
  const [open, setOpen] = useState(false)

  const handleSubmit = (data: Record<string, unknown>) => {
    console.log("[v0] Добавление сотрудника:", data)
    // Здесь будет логика сохранения сотрудника
    setOpen(false)
  }

  const handleCancel = () => {
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
          <UserPlus className="mr-2 h-4 w-4" />
          Добавить сотрудника
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <EmployeeForm onSubmit={handleSubmit} onCancel={handleCancel} />
      </DialogContent>
    </Dialog>
  )
}
