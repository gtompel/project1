import bcrypt from "bcryptjs"
import type {
  Category,
  FitUser,
  Plan,
  PlannerEvent,
  Post,
  UserRole,
  Workout,
} from "@fit/lib/types"

type Where = Record<string, unknown> | undefined
type Include = Record<string, unknown> | undefined
type Select = Record<string, boolean> | undefined
type OrderBy = Record<string, "asc" | "desc"> | undefined

type Query = {
  where?: Where
  include?: Include
  select?: Select
  orderBy?: OrderBy
  take?: number
}

function now() {
  return new Date()
}

function createId(prefix: string) {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`
}

function matches(record: Record<string, unknown>, where?: Where) {
  if (!where) return true
  return Object.entries(where).every(([key, value]) => {
    if (value === undefined) return true
    return record[key] === value
  })
}

function sortRecords<T extends Record<string, unknown>>(records: T[], orderBy?: OrderBy) {
  if (!orderBy) return records
  const [[field, direction]] = Object.entries(orderBy)
  return [...records].sort((a, b) => {
    const left = a[field]
    const right = b[field]
    if (left === right) return 0
    if (left == null) return 1
    if (right == null) return -1
    const result = left > right ? 1 : -1
    return direction === "desc" ? -result : result
  })
}

function pickSelect<T extends Record<string, unknown>>(record: T, select?: Select) {
  if (!select) return record
  const next: Record<string, unknown> = {}
  for (const [key, enabled] of Object.entries(select)) {
    if (enabled) next[key] = record[key]
  }
  return next as T
}

const adminPassword = bcrypt.hashSync("admin123", 8)
const userPassword = bcrypt.hashSync("user123", 8)

const store = {
  users: [
    {
      id: "admin-1",
      name: "Админ FitPortal",
      email: "admin@fitportal.demo",
      image: null,
      password: adminPassword,
      role: "ADMIN" as UserRole,
      createdAt: now(),
    },
    {
      id: "user-1",
      name: "Анна Спорт",
      email: "user@fitportal.demo",
      image: null,
      password: userPassword,
      role: "USER" as UserRole,
      createdAt: now(),
    },
  ] as FitUser[],
  categories: [
    {
      id: "cat-cardio",
      name: "Кардио",
      slug: "cardio",
      description: "Кардио тренировки для выносливости",
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: "cat-strength",
      name: "Силовые",
      slug: "strength",
      description: "Силовые тренировки для мышц",
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: "cat-flex",
      name: "Гибкость",
      slug: "flexibility",
      description: "Растяжка и подвижность",
      createdAt: now(),
      updatedAt: now(),
    },
  ] as Category[],
  workouts: [
    {
      id: "workout-cardio",
      title: "Быстрое кардио",
      description: "Интенсивная кардио тренировка для сжигания жира.",
      duration: 30,
      level: "beginner",
      image_url: "/demo/fitportal/workouts/cardio-cover.svg",
      video_url: null,
      calories: 250,
      isFree: true,
      categoryId: "cat-cardio",
      userId: "admin-1",
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: "workout-strength",
      title: "Силовой взрыв",
      description: "Комплекс для набора мышечной массы.",
      duration: 45,
      level: "intermediate",
      image_url: "/demo/fitportal/workouts/strength-cover.svg",
      video_url: null,
      calories: 400,
      isFree: false,
      categoryId: "cat-strength",
      userId: "admin-1",
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: "workout-flex",
      title: "Растяжка для всех",
      description: "Улучшение гибкости и подвижности.",
      duration: 20,
      level: "beginner",
      image_url: "/demo/fitportal/workouts/flex-cover.svg",
      video_url: null,
      calories: 100,
      isFree: true,
      categoryId: "cat-flex",
      userId: "admin-1",
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: "workout-hiit",
      title: "HIIT-интенсив",
      description: "Интервальная тренировка для всего тела: высокая интенсивность, короткие паузы, максимальный эффект.",
      duration: 20,
      level: "advanced",
      image_url: "/demo/fitportal/workouts/hiit-cover.svg",
      video_url: null,
      calories: 320,
      isFree: false,
      categoryId: "cat-cardio",
      userId: "admin-1",
      createdAt: now(),
      updatedAt: now(),
    },
  ] as Workout[],
  plans: [
    {
      id: "plan-lose",
      title: "План питания для похудения",
      description: "Сбалансированный рацион для снижения веса.",
      duration: 14,
      level: "beginner",
      image_url: "/demo/fitportal/plans/lose-cover.svg",
      isFree: true,
      userId: "admin-1",
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: "plan-gain",
      title: "План питания для набора массы",
      description: "Питание для роста мышц.",
      duration: 30,
      level: "intermediate",
      image_url: "/demo/fitportal/plans/gain-cover.svg",
      isFree: false,
      userId: "admin-1",
      createdAt: now(),
      updatedAt: now(),
    },
  ] as Plan[],
  posts: [
    {
      id: "post-home",
      title: "Как начать тренироваться дома",
      content: "Советы для новичков по домашним тренировкам.",
      image_url: "/demo/fitportal/blog/home-cover.svg",
      isFree: true,
      userId: "admin-1",
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: "post-mass",
      title: "Питание для набора массы",
      content: "Что есть, чтобы набирать мышечную массу.",
      image_url: "/demo/fitportal/blog/mass-cover.svg",
      isFree: false,
      userId: "admin-1",
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: "post-cardio",
      title: "Кардио или силовая: что выбрать",
      content: "Разбираем, как сочетать кардио и силовые тренировки, чтобы быстрее прийти к цели.",
      image_url: "/demo/fitportal/workouts/cardio-cover.svg",
      isFree: true,
      userId: "user-1",
      createdAt: now(),
      updatedAt: now(),
    },
  ] as Post[],
  events: [
    {
      id: "event-morning",
      title: "Утренняя тренировка",
      description: "Кардио на свежем воздухе",
      start: new Date("2026-06-01T08:00:00Z"),
      end: new Date("2026-06-01T09:00:00Z"),
      userId: "user-1",
      createdAt: now(),
      updatedAt: now(),
    },
    {
      id: "event-evening",
      title: "Вечерняя растяжка",
      description: "Расслабляющая тренировка на гибкость",
      start: new Date("2026-06-01T19:00:00Z"),
      end: new Date("2026-06-01T20:00:00Z"),
      userId: "admin-1",
      createdAt: now(),
      updatedAt: now(),
    },
  ] as PlannerEvent[],
}

function attachUser(userId: string, include?: Include) {
  if (!include?.user) return undefined
  const user = store.users.find((item) => item.id === userId)
  if (!user) return null
  const select =
    typeof include.user === "object" && include.user && "select" in include.user
      ? ((include.user as { select?: Select }).select ?? undefined)
      : undefined
  return pickSelect(user as unknown as Record<string, unknown>, select)
}

function withWorkoutRelations(workout: Workout, include?: Include) {
  const next: Record<string, unknown> = { ...workout }
  if (include?.category) {
    next.category = store.categories.find((item) => item.id === workout.categoryId) ?? null
  }
  if (include?.user) next.user = attachUser(workout.userId, include)
  return next
}

function withUserRelations(user: FitUser, include?: Include) {
  const next: Record<string, unknown> = { ...user }
  if (include?.workouts) {
    next.workouts = store.workouts.filter((item) => item.userId === user.id)
  }
  if (include?.plans) {
    next.plans = store.plans.filter((item) => item.userId === user.id)
  }
  return next
}

function asRecord<T extends { id: string }>(item: T): Record<string, unknown> {
  return item as unknown as Record<string, unknown>
}

function collection<T extends { id: string }>(
  getItems: () => T[],
  setItems: (items: T[]) => void,
  decorate?: (item: T, include?: Include) => Record<string, unknown>,
) {
  return {
    async findMany(query: Query = {}): Promise<T[]> {
      let items = getItems().filter((item) => matches(asRecord(item), query.where))
      items = sortRecords(items.map(asRecord), query.orderBy) as unknown as T[]
      if (query.take) items = items.slice(0, query.take)
      return items.map((item) => {
        const decorated = decorate ? decorate(item, query.include) : asRecord(item)
        return pickSelect(decorated, query.select) as T
      })
    },
    async findUnique(query: Query): Promise<T | null> {
      const item = getItems().find((entry) => matches(asRecord(entry), query.where))
      if (!item) return null
      const decorated = decorate ? decorate(item, query.include) : asRecord(item)
      return pickSelect(decorated, query.select) as T
    },
    async findFirst(query: Query = {}): Promise<T | null> {
      const item = getItems().find((entry) => matches(asRecord(entry), query.where))
      if (!item) return null
      const decorated = decorate ? decorate(item, query.include) : asRecord(item)
      return pickSelect(decorated, query.select) as T
    },
    async create({ data }: { data: Record<string, unknown> }): Promise<T> {
      const item = {
        id: createId("id"),
        createdAt: now(),
        updatedAt: now(),
        ...data,
      } as unknown as T
      setItems([...getItems(), item])
      return item
    },
    async update({ where, data }: { where: Where; data: Record<string, unknown> }): Promise<T> {
      const items = getItems()
      const index = items.findIndex((item) => matches(asRecord(item), where))
      if (index < 0) throw new Error("Record not found")
      const next = { ...items[index], ...data, updatedAt: now() }
      const copy = [...items]
      copy[index] = next
      setItems(copy)
      return next
    },
    async delete({ where }: { where: Where }): Promise<T | null> {
      const items = getItems()
      const item = items.find((entry) => matches(asRecord(entry), where))
      setItems(items.filter((entry) => !matches(asRecord(entry), where)))
      return item ?? null
    },
    async count(query: Query = {}): Promise<number> {
      return getItems().filter((item) => matches(asRecord(item), query.where)).length
    },
  }
}

export const db = {
  user: collection<FitUser>(
    () => store.users,
    (items) => {
      store.users = items
    },
    (item, include) => withUserRelations(item, include),
  ),
  category: collection<Category>(
    () => store.categories,
    (items) => {
      store.categories = items
    },
  ),
  workout: collection<Workout>(
    () => store.workouts,
    (items) => {
      store.workouts = items
    },
    (item, include) => withWorkoutRelations(item, include),
  ),
  plan: collection<Plan>(
    () => store.plans,
    (items) => {
      store.plans = items
    },
    (item, include) => {
      const next: Record<string, unknown> = { ...item }
      if (include?.user) next.user = attachUser(String(item.userId), include)
      return next
    },
  ),
  post: collection<Post>(
    () => store.posts,
    (items) => {
      store.posts = items
    },
    (item, include) => {
      const next: Record<string, unknown> = { ...item }
      if (include?.user) next.user = attachUser(String(item.userId), include)
      return next
    },
  ),
  plannerEvent: collection<PlannerEvent>(
    () => store.events,
    (items) => {
      store.events = items
    },
    (item, include) => {
      const next: Record<string, unknown> = { ...item }
      if (include?.user) next.user = attachUser(String(item.userId), include)
      return next
    },
  ),
}
