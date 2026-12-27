"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import * as z from "zod"
import { Button } from "@fit/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@fit/components/ui/form"
import { Input } from "@fit/components/ui/input"
import { Textarea } from "@fit/components/ui/textarea"
import { toast } from "sonner"
import { Workout } from "@fit/lib/types"
import { Category } from "@fit/lib/types"

const formSchema = z.object({
  title: z.string().min(1, "Название обязательно"),
  description: z.string().min(1, "Описание обязательно"),
  duration: z.string().min(1, "Длительность обязательна"),
  level: z.string().min(1, "Уровень обязателен"),
  image_url: z.string().optional(),
  video_url: z.string().optional(),
  calories: z.string().min(1, "Калории обязательны"),
  isFree: z.boolean()
})

interface WorkoutFormProps {
  categories?: Category[]
  workout?: Workout
  initialData?: Workout
  isFree?: boolean
}

export function WorkoutForm({ workout, initialData, isFree = false }: WorkoutFormProps) {
  const currentWorkout = workout ?? initialData
  const router = useRouter()
  const [loading, setLoading] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: currentWorkout?.title || "",
      description: currentWorkout?.description || "",
      duration: currentWorkout?.duration?.toString() || "",
      level: currentWorkout?.level || "",
      image_url: currentWorkout?.image_url || "",
      video_url: currentWorkout?.video_url || "",
      calories: currentWorkout?.calories?.toString() || "",
      isFree: currentWorkout?.isFree || isFree
    }
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setLoading(true)

    try {
      const response = await fetch(
        currentWorkout ? `/api/demo/fitportal/workouts/${currentWorkout.id}` : "/api/demo/fitportal/workouts",
        {
          method: currentWorkout ? "PATCH" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...values,
            duration: parseInt(values.duration),
            calories: parseInt(values.calories),
            isFree
          }),
        }
      )

      if (!response.ok) {
        throw new Error("Ошибка при сохранении тренировки")
      }

      toast.success(
        currentWorkout
          ? "Тренировка успешно обновлена"
          : "Тренировка успешно создана"
      )
      router.push(isFree ? "/demo/fitportal/admin/free-workouts" : "/demo/fitportal/admin/workouts")
      router.refresh()
    } catch  {
      toast.error("Произошла ошибка при сохранении тренировки")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Название</FormLabel>
              <FormControl>
                <Input disabled={loading} placeholder="Введите название" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Описание</FormLabel>
              <FormControl>
                <Textarea
                  disabled={loading}
                  placeholder="Введите описание"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="duration"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Длительность (минут)</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    disabled={loading}
                    placeholder="Введите длительность"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="calories"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Калории</FormLabel>
                <FormControl>
                  <Input
                    type="number"
                    disabled={loading}
                    placeholder="Введите калории"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <FormField
          control={form.control}
          name="level"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Уровень</FormLabel>
              <FormControl>
                <Input disabled={loading} placeholder="Введите уровень" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="image_url"
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL изображения</FormLabel>
              <FormControl>
                <Input disabled={loading} placeholder="Введите URL изображения" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="video_url"
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL видео</FormLabel>
              <FormControl>
                <Input disabled={loading} placeholder="Введите URL видео" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button disabled={loading} type="submit">
          {loading ? "Сохранение..." : workout ? "Обновить" : "Создать"}
        </Button>
      </form>
    </Form>
  )
} 