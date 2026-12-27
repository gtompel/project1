"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@hr/components/ui/card"
import { Button } from "@hr/components/ui/button"
import { Badge } from "@hr/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@hr/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@hr/components/ui/dialog"
import { Textarea } from "@hr/components/ui/textarea"
import { Label } from "@hr/components/ui/label"
import { Calendar, Check, X, Clock, RotateCcw, MessageSquare } from "lucide-react"
import { mockLeaves, getEmployeeById } from "@hr/lib/mock-data"
import { useAuth } from "@hr/lib/auth-context"
import { LeaveForm } from "@hr/components/forms/leave-form"

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800",
  approved: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
}

const statusLabels = {
  pending: "Ожидает",
  approved: "Одобрено",
  rejected: "Отклонено",
}

const typeLabels = {
  vacation: "Отпуск",
  sick: "Больничный",
  personal: "Личный",
  maternity: "Декретный",
}

const statusIcons = {
  pending: Clock,
  approved: Check,
  rejected: X,
}

export default function LeavesPage() {
  const { user } = useAuth()
  const [leaves, setLeaves] = useState(mockLeaves)
  const [actionModal, setActionModal] = useState<{
    isOpen: boolean
    leaveId: string | null
    action: "approve" | "reject" | "revoke" | null
    employeeName: string
  }>({
    isOpen: false,
    leaveId: null,
    action: null,
    employeeName: "",
  })
  const [comment, setComment] = useState("")

  const canApproveLeaves = user?.role === "hr_manager" || user?.role === "department_head"

  const handleApprove = (leaveId: string, employeeName: string) => {
    setActionModal({
      isOpen: true,
      leaveId,
      action: "approve",
      employeeName,
    })
  }

  const handleReject = (leaveId: string, employeeName: string) => {
    setActionModal({
      isOpen: true,
      leaveId,
      action: "reject",
      employeeName,
    })
  }

  const handleRevoke = (leaveId: string, employeeName: string) => {
    setActionModal({
      isOpen: true,
      leaveId,
      action: "revoke",
      employeeName,
    })
  }

  const confirmAction = () => {
    if (!actionModal.leaveId || !actionModal.action) return

    setLeaves((prevLeaves) =>
      prevLeaves.map((leave) => {
        if (leave.id === actionModal.leaveId) {
          let newStatus = leave.status
          switch (actionModal.action) {
            case "approve":
              newStatus = "approved"
              break
            case "reject":
              newStatus = "rejected"
              break
            case "revoke":
              newStatus = "pending"
              break
          }

          return {
            ...leave,
            status: newStatus,
            approvedBy: actionModal.action === "approve" ? user?.id : leave.approvedBy,
            approvedAt: actionModal.action === "approve" ? new Date().toISOString() : leave.approvedAt,
            comment: comment || leave.comment,
          }
        }
        return leave
      }),
    )

    // Закрыть модальное окно и очистить комментарий
    setActionModal({ isOpen: false, leaveId: null, action: null, employeeName: "" })
    setComment("")
  }

  const getActionText = () => {
    switch (actionModal.action) {
      case "approve":
        return "одобрить"
      case "reject":
        return "отклонить"
      case "revoke":
        return "отозвать одобрение"
      default:
        return ""
    }
  }

  return (
    <div className="max-w-9xl mx-auto px-2 sm:px-4 lg:px-6">
      {/* Заголовок */}
      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Отпуска</h1>
          <p className="text-muted-foreground mt-2">Управление заявками на отпуск</p>
        </div>
        <LeaveForm />
      </div>

      {/* Статистика */}
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-tight">Ожидают утверждения</CardTitle>
            <Clock className="h-4 w-4 shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{leaves.filter((leave) => leave.status === "pending").length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-tight">Одобрено в этом месяце</CardTitle>
            <Check className="h-4 w-4 shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{leaves.filter((leave) => leave.status === "approved").length}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0 pb-2">
            <CardTitle className="text-sm font-medium leading-tight">Всего дней отпуска</CardTitle>
            <Calendar className="h-4 w-4 shrink-0 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{leaves.reduce((sum, leave) => sum + leave.days, 0)}</div>
          </CardContent>
        </Card>
      </div>

      {/* Список заявок */}
      <div className="space-y-4">
        {leaves.map((leave) => {
          const employee = getEmployeeById(leave.employeeId)
          const StatusIcon = statusIcons[leave.status]

          return (
            <Card key={leave.id}>
              <CardContent className="p-4">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  {/* Сотрудник */}
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar className="h-10 w-10 shrink-0">
                      <AvatarImage
                        src={employee?.avatar || "/demo/hr/placeholder.svg"}
                        alt={`${employee?.firstName} ${employee?.lastName}`}
                      />
                      <AvatarFallback>
                        {employee?.firstName[0]}
                        {employee?.lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="min-w-0">
                      <h3 className="truncate font-semibold">
                        {employee?.firstName} {employee?.lastName}
                      </h3>
                      <p className="truncate text-sm text-muted-foreground">{employee?.position}</p>
                    </div>
                  </div>

                  {/* Детали заявки */}
                  <div className="grid min-w-0 flex-1 gap-3 sm:grid-cols-2 lg:max-w-xl">
                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Тип и длительность</p>
                      <p className="truncate text-sm font-medium">{typeLabels[leave.type]}</p>
                      <p className="text-xs text-muted-foreground">{leave.days} дней</p>
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs uppercase tracking-wide text-muted-foreground">Период</p>
                      <p className="truncate text-sm font-medium">
                        {new Date(leave.startDate).toLocaleDateString("ru-RU")} —{" "}
                        {new Date(leave.endDate).toLocaleDateString("ru-RU")}
                      </p>
                      <p className="truncate text-xs text-muted-foreground" title={leave.reason}>
                        {leave.reason}
                      </p>
                    </div>
                  </div>

                  {/* Статус и действия */}
                  <div className="flex shrink-0 items-center justify-between gap-2 lg:justify-end">
                    <Badge className={`shrink-0 ${statusColors[leave.status]}`}>
                      <StatusIcon className="mr-1 h-3 w-3" />
                      {statusLabels[leave.status]}
                    </Badge>

                    {canApproveLeaves && (
                      <div className="flex gap-2">
                        {leave.status === "pending" && (
                          <>
                            <Button
                              size="sm"
                              variant="outline"
                              className="bg-transparent text-green-600 hover:bg-green-50 hover:text-green-700"
                              aria-label="Одобрить заявку"
                              onClick={() => handleApprove(leave.id, `${employee?.firstName} ${employee?.lastName}`)}
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="bg-transparent text-red-600 hover:bg-red-50 hover:text-red-700"
                              aria-label="Отклонить заявку"
                              onClick={() => handleReject(leave.id, `${employee?.firstName} ${employee?.lastName}`)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </>
                        )}

                        {leave.status === "approved" && (
                          <Button
                            size="sm"
                            variant="outline"
                            className="bg-transparent text-orange-600 hover:bg-orange-50 hover:text-orange-700"
                            aria-label="Отозвать одобрение"
                            onClick={() => handleRevoke(leave.id, `${employee?.firstName} ${employee?.lastName}`)}
                          >
                            <RotateCcw className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Dialog
        open={actionModal.isOpen}
        onOpenChange={(open) =>
          !open && setActionModal({ isOpen: false, leaveId: null, action: null, employeeName: "" })
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Подтверждение действия</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <p>
              Вы уверены, что хотите <strong>{getActionText()}</strong> заявку на отпуск сотрудника{" "}
              <strong>{actionModal.employeeName}</strong>?
            </p>

            <div className="space-y-2">
              <Label htmlFor="comment">Комментарий (необязательно)</Label>
              <Textarea
                id="comment"
                placeholder="Добавьте комментарий к решению..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setActionModal({ isOpen: false, leaveId: null, action: null, employeeName: "" })}
            >
              Отмена
            </Button>
            <Button
              onClick={confirmAction}
              className={
                actionModal.action === "approve"
                  ? "bg-green-600 hover:bg-green-700"
                  : actionModal.action === "reject"
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-orange-600 hover:bg-orange-700"
              }
            >
              <MessageSquare className="mr-2 h-4 w-4" />
              {actionModal.action === "approve" && "Одобрить"}
              {actionModal.action === "reject" && "Отклонить"}
              {actionModal.action === "revoke" && "Отозвать"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
