"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@hr/components/ui/dialog"
import { Badge } from "@hr/components/ui/badge"
import { Button } from "@hr/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@hr/components/ui/avatar"
import { Textarea } from "@hr/components/ui/textarea"
import { Separator } from "@hr/components/ui/separator"
import { Calendar, Clock, Paperclip, Download, MessageSquare, Send, Tag, AlertCircle } from "lucide-react"
import { type Task, getEmployeeById } from "@hr/lib/mock-data"

interface TaskDetailModalProps {
  task: Task | null
  isOpen: boolean
  onClose: () => void
}

const priorityColors = {
  low: "bg-gray-100 text-gray-800",
  medium: "bg-blue-100 text-blue-800",
  high: "bg-orange-100 text-orange-800",
  urgent: "bg-red-100 text-red-800",
}

const priorityLabels = {
  low: "Низкий",
  medium: "Средний",
  high: "Высокий",
  urgent: "Срочно",
}

const statusLabels = {
  todo: "К выполнению",
  "in-progress": "В работе",
  review: "На проверке",
  completed: "Завершено",
}

export function TaskDetailModal({ task, isOpen, onClose }: TaskDetailModalProps) {
  const [newComment, setNewComment] = useState("")

  if (!task) return null

  const assignee = getEmployeeById(task.assigneeId)
  const assigner = getEmployeeById(task.assignerId)
  const isOverdue = new Date(task.dueDate) < new Date() && task.status !== "completed"

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return "0 Bytes"
    const k = 1024
    const sizes = ["Bytes", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
  }

  const handleAddComment = () => {
    if (newComment.trim()) {
      // В реальном приложении здесь был бы API вызов
      console.log("[v0] Добавление комментария:", newComment)
      setNewComment("")
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-xl font-semibold mb-2">{task.title}</h2>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className={priorityColors[task.priority]} variant="secondary">
                  {priorityLabels[task.priority]}
                </Badge>
                <Badge variant="outline">{statusLabels[task.status]}</Badge>
                {isOverdue && (
                  <Badge variant="destructive" className="flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" />
                    Просрочено
                  </Badge>
                )}
              </div>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Основная информация */}
          <div className="lg:col-span-2 space-y-6">
            {/* Описание */}
            <div>
              <h3 className="font-semibold mb-2">Описание</h3>
              <p className="text-muted-foreground leading-relaxed">{task.description}</p>
            </div>

            {/* Теги */}
            {task.tags && task.tags.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Tag className="h-4 w-4" />
                  Теги
                </h3>
                <div className="flex flex-wrap gap-2">
                  {task.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Вложения */}
            {task.attachments && task.attachments.length > 0 && (
              <div>
                <h3 className="font-semibold mb-2 flex items-center gap-2">
                  <Paperclip className="h-4 w-4" />
                  Вложения ({task.attachments.length})
                </h3>
                <div className="space-y-2">
                  {task.attachments.map((attachment) => {
                    const uploader = getEmployeeById(attachment.uploadedBy)
                    return (
                      <div key={attachment.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <Paperclip className="h-4 w-4 text-muted-foreground" />
                          <div>
                            <p className="font-medium text-sm">{attachment.name}</p>
                            <p className="text-xs text-muted-foreground">
                              {formatFileSize(attachment.size)} • {uploader?.firstName} {uploader?.lastName} •{" "}
                              {new Date(attachment.uploadedAt).toLocaleDateString("ru-RU")}
                            </p>
                          </div>
                        </div>
                        <Button size="sm" variant="ghost">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Комментарии */}
            <div>
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                Комментарии ({task.comments?.length || 0})
              </h3>

              {/* Список комментариев */}
              <div className="space-y-4 mb-4">
                {task.comments?.map((comment) => {
                  const author = getEmployeeById(comment.authorId)
                  return (
                    <div key={comment.id} className="flex gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarImage
                          src={author?.avatar || "/demo/hr/placeholder.svg"}
                          alt={`${author?.firstName} ${author?.lastName}`}
                        />
                        <AvatarFallback className="text-xs">
                          {author?.firstName[0]}
                          {author?.lastName[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-sm">
                            {author?.firstName} {author?.lastName}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {new Date(comment.createdAt).toLocaleString("ru-RU")}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{comment.content}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Добавление комментария */}
              <div className="flex gap-2">
                <Textarea
                  placeholder="Добавить комментарий..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="flex-1"
                  rows={2}
                />
                <Button onClick={handleAddComment} disabled={!newComment.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Боковая панель */}
          <div className="space-y-6">
            {/* Участники */}
            <div>
              <h3 className="font-semibold mb-3">Участники</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={assignee?.avatar || "/demo/hr/placeholder.svg"}
                      alt={`${assignee?.firstName} ${assignee?.lastName}`}
                    />
                    <AvatarFallback className="text-xs">
                      {assignee?.firstName[0]}
                      {assignee?.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm">
                      {assignee?.firstName} {assignee?.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground">Исполнитель</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage
                      src={assigner?.avatar || "/demo/hr/placeholder.svg"}
                      alt={`${assigner?.firstName} ${assigner?.lastName}`}
                    />
                    <AvatarFallback className="text-xs">
                      {assigner?.firstName[0]}
                      {assigner?.lastName[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-sm">
                      {assigner?.firstName} {assigner?.lastName}
                    </p>
                    <p className="text-xs text-muted-foreground">Постановщик</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            {/* Временные метки */}
            <div>
              <h3 className="font-semibold mb-3">Временные рамки</h3>
              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Срок:</span>
                  <span className={isOverdue ? "text-red-600 font-medium" : ""}>
                    {new Date(task.dueDate).toLocaleDateString("ru-RU")}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-muted-foreground">Создано:</span>
                  <span>{new Date(task.createdAt).toLocaleDateString("ru-RU")}</span>
                </div>
                {task.completedAt && (
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Завершено:</span>
                    <span>{new Date(task.completedAt).toLocaleDateString("ru-RU")}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Время работы */}
            {(task.estimatedHours || task.actualHours) && (
              <>
                <Separator />
                <div>
                  <h3 className="font-semibold mb-3">Время работы</h3>
                  <div className="space-y-2 text-sm">
                    {task.estimatedHours && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Планируемое:</span>
                        <span>{task.estimatedHours}ч</span>
                      </div>
                    )}
                    {task.actualHours && (
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Фактическое:</span>
                        <span>{task.actualHours}ч</span>
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
