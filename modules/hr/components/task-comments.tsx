"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@hr/components/ui/card"
import { Button } from "@hr/components/ui/button"
import { Textarea } from "@hr/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@hr/components/ui/avatar"
import { Badge } from "@hr/components/ui/badge"
import { MessageCircle, Send, Paperclip, X } from "lucide-react"

interface TaskComment {
  id: string
  authorId: string
  authorName: string
  authorAvatar?: string
  content: string
  timestamp: string
  attachments?: { name: string; url: string; type: string }[]
}

interface TaskCommentsProps {
  taskId: string
  comments?: TaskComment[]
  onAddComment: (content: string, attachments: File[]) => void
}

const mockComments: TaskComment[] = [
  {
    id: "1",
    authorId: "1",
    authorName: "Анна Иванова",
    authorAvatar: "/demo/hr/professional-female-avatar.png",
    content: "Задача выглядит хорошо, но нужно уточнить требования к API. Можете добавить больше деталей?",
    timestamp: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    authorId: "2",
    authorName: "Петр Сидоров",
    authorAvatar: "/demo/hr/professional-male-avatar.png",
    content: "Конечно! Прикрепляю техническое задание с подробным описанием API.",
    timestamp: "2024-01-15T11:15:00Z",
    attachments: [
      { name: "API_Requirements.pdf", url: "#", type: "pdf" },
      { name: "Database_Schema.png", url: "#", type: "image" },
    ],
  },
  {
    id: "3",
    authorId: "3",
    authorName: "Михаил Петров",
    authorAvatar: "/demo/hr/professional-male-avatar-2.png",
    content: "Отлично! Начинаю работу над задачей. Планирую завершить к концу недели.",
    timestamp: "2024-01-15T14:20:00Z",
  },
]

export function TaskComments({ comments = mockComments, onAddComment }: TaskCommentsProps) {
  const [newComment, setNewComment] = useState("")
  const [attachments, setAttachments] = useState<File[]>([])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (newComment.trim()) {
      onAddComment(newComment, attachments)
      setNewComment("")
      setAttachments([])
    }
  }

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || [])
    setAttachments((prev) => [...prev, ...files])
  }

  const removeAttachment = (index: number) => {
    setAttachments((prev) => prev.filter((_, i) => i !== index))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <MessageCircle className="mr-2 h-5 w-5" />
          Комментарии ({comments.length})
        </CardTitle>
        <CardDescription>Обсуждение задачи и прикрепленные файлы</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Список комментариев */}
        <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="flex items-start space-x-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={comment.authorAvatar || "/demo/hr/placeholder.svg"} alt={comment.authorName} />
                <AvatarFallback>
                  {comment.authorName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="font-medium text-sm">{comment.authorName}</span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(comment.timestamp).toLocaleString("ru-RU")}
                  </span>
                </div>

                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-sm">{comment.content}</p>

                  {comment.attachments && comment.attachments.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {comment.attachments.map((attachment, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Paperclip className="h-4 w-4 text-muted-foreground" />
                          <a
                            href={attachment.url}
                            className="text-sm text-blue-600 hover:underline"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {attachment.name}
                          </a>
                          <Badge variant="secondary" className="text-xs">
                            {attachment.type.toUpperCase()}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Форма добавления комментария */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Textarea
            placeholder="Добавить комментарий..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="min-h-[100px]"
          />

          {/* Прикрепленные файлы */}
          {attachments.length > 0 && (
            <div className="space-y-2">
              {attachments.map((file, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-gray-100 rounded">
                  <div className="flex items-center space-x-2">
                    <Paperclip className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{file.name}</span>
                  </div>
                  <Button type="button" variant="ghost" size="sm" onClick={() => removeAttachment(index)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center justify-between">
            <div>
              <input type="file" id="file-upload" className="hidden" multiple onChange={handleFileUpload} />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => document.getElementById("file-upload")?.click()}
              >
                <Paperclip className="mr-2 h-4 w-4" />
                Прикрепить файл
              </Button>
            </div>

            <Button type="submit" disabled={!newComment.trim()}>
              <Send className="mr-2 h-4 w-4" />
              Отправить
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
