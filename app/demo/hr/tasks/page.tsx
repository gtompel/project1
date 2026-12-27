"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@hr/components/ui/card"
import { Badge } from "@hr/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@hr/components/ui/avatar"
import { Calendar, User, AlertCircle, Paperclip, MessageSquare, Clock } from "lucide-react"
import { mockTasks, getEmployeeById, type Task } from "@hr/lib/mock-data"
import { TaskForm } from "@hr/components/forms/task-form"
import { TaskDetailModal } from "@hr/components/task-detail-modal"

const priorityColors = {
  low: "bg-gray-100 text-gray-800",
  medium: "bg-blue-100 text-blue-800",
  high: "bg-orange-100 text-orange-800",
  urgent: "bg-red-100 text-red-800",
}

const statusColors = {
  todo: "bg-gray-100 text-gray-800 border-gray-200",
  "in-progress": "bg-blue-100 text-blue-800 border-blue-200",
  review: "bg-yellow-100 text-yellow-800 border-yellow-200",
  completed: "bg-green-100 text-green-800 border-green-200",
}

const columnColors = {
  todo: "bg-gray-50 border-gray-200",
  "in-progress": "bg-blue-50 border-blue-200",
  review: "bg-yellow-50 border-yellow-200",
  completed: "bg-green-50 border-green-200",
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

export default function TasksPage() {
  const [tasks, setTasks] = useState(mockTasks)
  const [draggedTask, setDraggedTask] = useState<Task | null>(null)
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const tasksByStatus = {
    todo: tasks.filter((task) => task.status === "todo"),
    "in-progress": tasks.filter((task) => task.status === "in-progress"),
    review: tasks.filter((task) => task.status === "review"),
    completed: tasks.filter((task) => task.status === "completed"),
  }

  const handleDragStart = (e: React.DragEvent, task: Task) => {
    setDraggedTask(task)
    e.dataTransfer.effectAllowed = "move"
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const handleDrop = (e: React.DragEvent, newStatus: Task["status"]) => {
    e.preventDefault()

    if (draggedTask && draggedTask.status !== newStatus) {
      const updatedTasks = tasks.map((task) => (task.id === draggedTask.id ? { ...task, status: newStatus } : task))
      setTasks(updatedTasks)
      console.log("[v0] Задача перемещена:", draggedTask.title, "->", statusLabels[newStatus])
    }

    setDraggedTask(null)
  }

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedTask(null)
  }

  return (
    <div className="max-w-9xl mx-auto px-2 sm:px-4 lg:px-6">
      {/* Заголовок */}
      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-primary">Задачи</h1>
          <p className="text-muted-foreground mt-2">Канбан-доска для управления задачами</p>
        </div>
        <TaskForm />
      </div>

      {/* Канбан доска */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {Object.entries(tasksByStatus).map(([status, statusTasks]) => (
          <div
            key={status}
            className={`space-y-4 p-3 rounded-lg border-2 border-dashed transition-colors ${columnColors[status as keyof typeof columnColors]}`}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, status as Task["status"])}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg">{statusLabels[status as keyof typeof statusLabels]}</h3>
              <Badge variant="secondary">{statusTasks.length}</Badge>
            </div>

            <div className="space-y-3 min-h-[200px]">
              {statusTasks.map((task) => {
                const assignee = getEmployeeById(task.assigneeId)
                const assigner = getEmployeeById(task.assignerId)
                const isOverdue = new Date(task.dueDate) < new Date() && task.status !== "completed"

                return (
                  <Card
                    key={task.id}
                    className={`hover:shadow-md transition-all cursor-pointer border-l-4 ${statusColors[task.status]}`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task)}
                    onClick={() => handleTaskClick(task)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start justify-between gap-2">
                        <CardTitle className="min-w-0 break-words text-sm font-medium leading-tight">
                          {task.title}
                        </CardTitle>
                        <Badge className={`shrink-0 ${priorityColors[task.priority]}`} variant="secondary">
                          {priorityLabels[task.priority]}
                        </Badge>
                      </div>
                      {task.description && (
                        <CardDescription className="text-xs line-clamp-2">{task.description}</CardDescription>
                      )}
                    </CardHeader>

                    <CardContent className="pt-0">
                      <div className="space-y-3">
                        {/* Теги */}
                        {task.tags && task.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {task.tags.slice(0, 2).map((tag, index) => (
                              <Badge key={index} variant="outline" className="text-xs px-1 py-0">
                                {tag}
                              </Badge>
                            ))}
                            {task.tags.length > 2 && (
                              <Badge variant="outline" className="text-xs px-1 py-0">
                                +{task.tags.length - 2}
                              </Badge>
                            )}
                          </div>
                        )}

                        {/* Метаинформация */}
                        <div className="flex items-center justify-between text-xs text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center">
                              <Calendar className="mr-1 h-3 w-3" />
                              {new Date(task.dueDate).toLocaleDateString("ru-RU")}
                            </div>
                            {isOverdue && <AlertCircle className="h-3 w-3 text-red-500" />}
                          </div>

                          <div className="flex items-center gap-2">
                            {task.attachments && task.attachments.length > 0 && (
                              <div className="flex items-center">
                                <Paperclip className="h-3 w-3" />
                                <span className="ml-1">{task.attachments.length}</span>
                              </div>
                            )}
                            {task.comments && task.comments.length > 0 && (
                              <div className="flex items-center">
                                <MessageSquare className="h-3 w-3" />
                                <span className="ml-1">{task.comments.length}</span>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Время работы */}
                        {(task.estimatedHours || task.actualHours) && (
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Clock className="mr-1 h-3 w-3" />
                            {task.actualHours ? `${task.actualHours}` : "0"}
                            {task.estimatedHours && `/${task.estimatedHours}`}ч
                          </div>
                        )}

                        {/* Участники */}
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex min-w-0 items-center space-x-2">
                            <Avatar className="h-6 w-6 shrink-0">
                              <AvatarImage
                                src={assignee?.avatar || "/demo/hr/placeholder.svg"}
                                alt={`${assignee?.firstName} ${assignee?.lastName}`}
                              />
                              <AvatarFallback className="text-xs">
                                {assignee?.firstName[0]}
                                {assignee?.lastName[0]}
                              </AvatarFallback>
                            </Avatar>
                            <span className="truncate text-xs text-muted-foreground">
                              {assignee?.firstName} {assignee?.lastName}
                            </span>
                          </div>

                          <div className="flex shrink-0 items-center text-xs text-muted-foreground">
                            <User className="mr-1 h-3 w-3 shrink-0" />
                            {assigner?.firstName[0]}
                            {assigner?.lastName[0]}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Модальное окно детального просмотра */}
      <TaskDetailModal task={selectedTask} isOpen={isModalOpen} onClose={handleCloseModal} />
    </div>
  )
}
