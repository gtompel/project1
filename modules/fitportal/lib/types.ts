export type UserRole = "ADMIN" | "USER"

export type FitUser = {
  id: string
  name: string | null
  email: string | null
  image: string | null
  password: string | null
  role: UserRole
  createdAt: Date
  workouts?: Workout[]
  plans?: Plan[]
}

export type Category = {
  id: string
  name: string
  slug: string
  description: string | null
  createdAt: Date
  updatedAt: Date
}

export type Workout = {
  id: string
  title: string
  description: string
  duration: number
  level: string
  image_url: string | null
  video_url: string | null
  calories: number
  isFree: boolean
  categoryId: string | null
  userId: string
  createdAt: Date
  updatedAt: Date
  category?: Category | null
  user?: FitUser | null
}

export type Plan = {
  id: string
  title: string
  description: string
  duration: number
  level: string
  image_url: string | null
  isFree: boolean
  userId: string
  createdAt: Date
  updatedAt: Date
  calories?: number
  protein?: number
  fat?: number
  carbs?: number
  startDate?: Date | string
  endDate?: Date | string
  user?: FitUser | null
}

export type Post = {
  id: string
  title: string
  content: string
  image_url: string | null
  isFree: boolean
  userId: string
  createdAt: Date
  updatedAt: Date
  user?: FitUser | null
}

export type PlannerEvent = {
  id: string
  title: string
  description: string
  start: Date
  end: Date
  userId: string
  createdAt: Date
  updatedAt: Date
  user?: FitUser | null
}

export type BlogPost = Post
export type NutritionPlan = Plan
