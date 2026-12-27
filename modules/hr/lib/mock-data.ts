// Моковые данные для HR системы

export interface Employee {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  position: string
  department: string
  hireDate: string
  salary: number
  status: "active" | "inactive" | "vacation"
  avatar?: string
  managerId?: string
}

export interface Contract {
  id: string
  employeeId: string
  type: "permanent" | "temporary" | "internship"
  startDate: string
  endDate?: string
  salary: number
  status: "active" | "expired" | "terminated"
}

export interface Leave {
  id: string
  employeeId: string
  type: "vacation" | "sick" | "personal" | "maternity"
  startDate: string
  endDate: string
  days: number
  status: "pending" | "approved" | "rejected"
  reason: string
  approvedBy?: string
  approvedAt?: string
  comment?: string
}

export interface TaskAttachment {
  id: string
  name: string
  url: string
  type: string
  size: number
  uploadedBy: string
  uploadedAt: string
}

export interface TaskComment {
  id: string
  authorId: string
  content: string
  createdAt: string
}

export interface Task {
  id: string
  title: string
  description: string
  assigneeId: string
  assignerId: string
  priority: "low" | "medium" | "high" | "urgent"
  status: "todo" | "in-progress" | "review" | "completed"
  dueDate: string
  createdAt: string
  projectId?: string
  attachments?: TaskAttachment[]
  comments?: TaskComment[]
  tags?: string[]
  estimatedHours?: number
  actualHours?: number
  completedAt?: string
}

export interface Project {
  id: string
  name: string
  description: string
  managerId: string
  status: "planning" | "active" | "completed" | "on-hold"
  priority: "low" | "medium" | "high"
  startDate: string
  endDate: string
  progress: number
  budget: number
  spent: number
  teamMembers: string[]
  tags: string[]
}

// Интерфейсы для системы логирования и профиля пользователя
export interface AuditLog {
  id: string
  userId: string
  userName: string
  action: string
  resource: string
  resourceId?: string
  details: string
  timestamp: string
  ipAddress: string
  userAgent: string
  status: "success" | "failed" | "warning"
}

export interface UserProfile {
  id: string
  firstName: string
  lastName: string
  email: string
  avatar?: string
  role: "admin" | "hr_manager" | "department_head" | "employee"
  department: string
  position: string
  lastLogin: string
  isOnline: boolean
}

// Моковые данные
export const mockEmployees: Employee[] = [
  {
    id: "1",
    firstName: "Иван",
    lastName: "Иванов",
    email: "ivan.ivanov@company.ru",
    phone: "+7 (999) 123-45-67",
    position: "Senior Developer",
    department: "IT",
    hireDate: "2022-01-15",
    salary: 150000,
    status: "active",
    avatar: "/demo/hr/professional-male-avatar.png",
  },
  {
    id: "2",
    firstName: "Анна",
    lastName: "Петрова",
    email: "anna.petrova@company.ru",
    phone: "+7 (999) 234-56-78",
    position: "HR Manager",
    department: "HR",
    hireDate: "2021-03-10",
    salary: 120000,
    status: "active",
    avatar: "/demo/hr/professional-female-avatar.png",
  },
  {
    id: "3",
    firstName: "Михаил",
    lastName: "Сидоров",
    email: "mikhail.sidorov@company.ru",
    phone: "+7 (999) 345-67-89",
    position: "Project Manager",
    department: "Management",
    hireDate: "2020-06-01",
    salary: 140000,
    status: "vacation",
    avatar: "/demo/hr/professional-male-manager.png",
  },
  {
    id: "4",
    firstName: "Елена",
    lastName: "Козлова",
    email: "elena.kozlova@company.ru",
    phone: "+7 (999) 456-78-90",
    position: "Designer",
    department: "Design",
    hireDate: "2023-02-20",
    salary: 100000,
    status: "active",
    avatar: "/demo/hr/professional-female-designer.png",
  },
]

export const mockLeaves: Leave[] = [
  {
    id: "1",
    employeeId: "1",
    type: "vacation",
    startDate: "2024-03-15",
    endDate: "2024-03-25",
    days: 10,
    status: "pending",
    reason: "Семейный отпуск",
  },
  {
    id: "2",
    employeeId: "3",
    type: "vacation",
    startDate: "2024-02-01",
    endDate: "2024-02-14",
    days: 14,
    status: "approved",
    reason: "Ежегодный отпуск",
    approvedBy: "2",
  },
  {
    id: "3",
    employeeId: "4",
    type: "sick",
    startDate: "2024-02-20",
    endDate: "2024-02-22",
    days: 3,
    status: "approved",
    reason: "Больничный",
    approvedBy: "2",
  },
]

export const mockTasks: Task[] = [
  {
    id: "1",
    title: "Обновление базы данных",
    description: "Миграция на новую версию PostgreSQL с оптимизацией производительности и добавлением новых индексов",
    assigneeId: "1",
    assignerId: "3",
    priority: "high",
    status: "in-progress",
    dueDate: "2024-03-01",
    createdAt: "2024-02-15",
    projectId: "1",
    estimatedHours: 16,
    actualHours: 12,
    tags: ["Backend", "Database", "Migration"],
    attachments: [
      {
        id: "att1",
        name: "migration-plan.pdf",
        url: "/files/migration-plan.pdf",
        type: "application/pdf",
        size: 2048576,
        uploadedBy: "3",
        uploadedAt: "2024-02-15T10:00:00Z",
      },
      {
        id: "att2",
        name: "database-schema.sql",
        url: "/files/database-schema.sql",
        type: "text/sql",
        size: 512000,
        uploadedBy: "1",
        uploadedAt: "2024-02-16T14:30:00Z",
      },
    ],
    comments: [
      {
        id: "comm1",
        authorId: "3",
        content: "Начинаем с резервного копирования текущей базы",
        createdAt: "2024-02-15T11:00:00Z",
      },
      {
        id: "comm2",
        authorId: "1",
        content: "Резервная копия создана, приступаю к миграции",
        createdAt: "2024-02-16T09:15:00Z",
      },
    ],
  },
  {
    id: "2",
    title: "Дизайн новой страницы",
    description: "Создать макеты для страницы профиля пользователя с учетом новых требований UX",
    assigneeId: "4",
    assignerId: "3",
    priority: "medium",
    status: "todo",
    dueDate: "2024-02-28",
    createdAt: "2024-02-10",
    projectId: "1",
    estimatedHours: 8,
    tags: ["Design", "UI/UX", "Frontend"],
    attachments: [
      {
        id: "att3",
        name: "wireframes.fig",
        url: "/files/wireframes.fig",
        type: "application/figma",
        size: 1024000,
        uploadedBy: "4",
        uploadedAt: "2024-02-11T16:00:00Z",
      },
    ],
    comments: [
      {
        id: "comm3",
        authorId: "3",
        content: "Учтите требования по доступности из последнего брифа",
        createdAt: "2024-02-10T15:30:00Z",
      },
    ],
  },
  {
    id: "3",
    title: "Подготовка отчета по найму",
    description: "Ежемесячный отчет по найму сотрудников за февраль 2024",
    assigneeId: "2",
    assignerId: "2",
    priority: "low",
    status: "completed",
    dueDate: "2024-02-25",
    createdAt: "2024-02-01",
    estimatedHours: 4,
    actualHours: 3,
    completedAt: "2024-02-24T17:00:00Z",
    tags: ["HR", "Reporting", "Analytics"],
    attachments: [
      {
        id: "att4",
        name: "hiring-report-feb-2024.xlsx",
        url: "/files/hiring-report-feb-2024.xlsx",
        type: "application/excel",
        size: 256000,
        uploadedBy: "2",
        uploadedAt: "2024-02-24T16:45:00Z",
      },
    ],
  },
  {
    id: "4",
    title: "Код-ревью API модуля",
    description: "Проверить новый API модуль для управления пользователями",
    assigneeId: "1",
    assignerId: "3",
    priority: "medium",
    status: "review",
    dueDate: "2024-02-29",
    createdAt: "2024-02-20",
    projectId: "1",
    estimatedHours: 6,
    actualHours: 4,
    tags: ["Code Review", "API", "Backend"],
    comments: [
      {
        id: "comm4",
        authorId: "1",
        content: "Найдены несколько мелких замечаний по валидации",
        createdAt: "2024-02-22T11:20:00Z",
      },
    ],
  },
  {
    id: "5",
    title: "Настройка CI/CD пайплайна",
    description: "Настроить автоматическое развертывание для тестовой среды",
    assigneeId: "1",
    assignerId: "3",
    priority: "urgent",
    status: "todo",
    dueDate: "2024-02-26",
    createdAt: "2024-02-18",
    projectId: "1",
    estimatedHours: 12,
    tags: ["DevOps", "CI/CD", "Automation"],
    attachments: [
      {
        id: "att5",
        name: "deployment-config.yml",
        url: "/files/deployment-config.yml",
        type: "text/yaml",
        size: 8192,
        uploadedBy: "3",
        uploadedAt: "2024-02-18T13:00:00Z",
      },
    ],
  },
]

export const mockProjects: Project[] = [
  {
    id: "1",
    name: "Модернизация HR системы",
    description: "Обновление интерфейса и функционала HR системы",
    managerId: "3",
    status: "active",
    priority: "high",
    startDate: "2024-01-01",
    endDate: "2024-06-30",
    progress: 65,
    budget: 2500000,
    spent: 1625000,
    teamMembers: ["1", "4", "2"],
    tags: ["HR", "Модернизация", "UI/UX", "Backend"],
  },
  {
    id: "2",
    name: "Внедрение CRM",
    description: "Интеграция новой CRM системы для управления клиентами",
    managerId: "3",
    status: "planning",
    priority: "medium",
    startDate: "2024-03-01",
    endDate: "2024-12-31",
    progress: 10,
    budget: 4200000,
    spent: 420000,
    teamMembers: ["1", "3"],
    tags: ["CRM", "Интеграция", "Продажи", "Клиенты"],
  },
  {
    id: "3",
    name: "Автоматизация отчетности",
    description: "Создание системы автоматической генерации отчетов",
    managerId: "2",
    status: "active",
    priority: "medium",
    startDate: "2024-02-15",
    endDate: "2024-05-15",
    progress: 40,
    budget: 1800000,
    spent: 720000,
    teamMembers: ["1", "2"],
    tags: ["Автоматизация", "Отчеты", "BI", "Аналитика"],
  },
  {
    id: "4",
    name: "Мобильное приложение",
    description: "Разработка мобильного приложения для сотрудников",
    managerId: "3",
    status: "completed",
    priority: "high",
    startDate: "2023-09-01",
    endDate: "2024-01-31",
    progress: 100,
    budget: 3500000,
    spent: 3200000,
    teamMembers: ["1", "4"],
    tags: ["Mobile", "React Native", "iOS", "Android"],
  },
  {
    id: "5",
    name: "Система безопасности",
    description: "Внедрение новых протоколов безопасности и аудита",
    managerId: "3",
    status: "on-hold",
    priority: "low",
    startDate: "2024-04-01",
    endDate: "2024-08-31",
    progress: 5,
    budget: 2200000,
    spent: 110000,
    teamMembers: ["1"],
    tags: ["Безопасность", "Аудит", "Compliance", "Шифрование"],
  },
]

export const chartData = {
  // Данные активности отделов по месяцам
  departmentActivity: [
    { month: "Янв", IT: 85, HR: 72, Design: 68, Management: 90 },
    { month: "Фев", IT: 88, HR: 75, Design: 71, Management: 85 },
    { month: "Мар", IT: 92, HR: 78, Design: 74, Management: 88 },
    { month: "Апр", IT: 89, HR: 80, Design: 76, Management: 92 },
    { month: "Май", IT: 94, HR: 82, Design: 79, Management: 87 },
    { month: "Июн", IT: 91, HR: 85, Design: 81, Management: 90 },
  ],

  // Данные эффективности отделов
  departmentEfficiency: [
    { department: "IT", efficiency: 92, tasks: 45 },
    { department: "HR", efficiency: 85, tasks: 32 },
    { department: "Design", efficiency: 78, tasks: 28 },
    { department: "Management", efficiency: 88, tasks: 38 },
  ],

  // Динамика найма по месяцам
  hiringTrend: [
    { month: "Янв", hired: 5, fired: 2, net: 3 },
    { month: "Фев", hired: 8, fired: 1, net: 7 },
    { month: "Мар", hired: 6, fired: 3, net: 3 },
    { month: "Апр", hired: 12, fired: 2, net: 10 },
    { month: "Май", hired: 9, fired: 4, net: 5 },
    { month: "Июн", hired: 7, fired: 1, net: 6 },
  ],

  // Производительность по времени
  performanceOverTime: [
    { week: "Нед 1", productivity: 78, quality: 85, satisfaction: 82 },
    { week: "Нед 2", productivity: 82, quality: 88, satisfaction: 85 },
    { week: "Нед 3", productivity: 85, quality: 90, satisfaction: 87 },
    { week: "Нед 4", productivity: 88, quality: 87, satisfaction: 89 },
    { week: "Нед 5", productivity: 91, quality: 92, satisfaction: 91 },
    { week: "Нед 6", productivity: 89, quality: 89, satisfaction: 88 },
  ],

  // Зарплаты по отделам
  salaryByDepartment: [
    { department: "IT", avgSalary: 145000, employees: 12 },
    { department: "Management", avgSalary: 140000, employees: 8 },
    { department: "HR", avgSalary: 120000, employees: 6 },
    { department: "Design", avgSalary: 100000, employees: 10 },
    { department: "Sales", avgSalary: 95000, employees: 15 },
    { department: "Support", avgSalary: 85000, employees: 9 },
  ],

  // Статусы задач
  taskStatus: [
    { status: "Выполнено", count: 45, fill: "#22c55e" },
    { status: "В работе", count: 28, fill: "#3b82f6" },
    { status: "К выполнению", count: 32, fill: "#f59e0b" },
    { status: "На проверке", count: 15, fill: "#8b5cf6" },
  ],

  // Бюджет проектов
  projectBudgets: [
    { project: "HR система", budget: 2500000, spent: 1625000, remaining: 875000 },
    { project: "CRM", budget: 4200000, spent: 420000, remaining: 3780000 },
    { project: "Отчетность", budget: 1800000, spent: 720000, remaining: 1080000 },
    { project: "Мобильное", budget: 3500000, spent: 3200000, remaining: 300000 },
    { project: "Безопасность", budget: 2200000, spent: 110000, remaining: 2090000 },
  ],

  // Отпуска по типам
  leaveTypes: [
    { type: "Отпуск", count: 24, fill: "#3b82f6" },
    { type: "Больничный", count: 8, fill: "#ef4444" },
    { type: "Личные дела", count: 5, fill: "#f59e0b" },
    { type: "Декретный", count: 3, fill: "#8b5cf6" },
  ],

  // Сотрудники по отделам
  employeesByDepartment: [
    { department: "IT", count: 12, fill: "#3b82f6" },
    { department: "Sales", count: 15, fill: "#22c55e" },
    { department: "Design", count: 10, fill: "#f59e0b" },
    { department: "Support", count: 9, fill: "#8b5cf6" },
    { department: "Management", count: 8, fill: "#ef4444" },
    { department: "HR", count: 6, fill: "#06b6d4" },
  ],
}

// Моковые данные для системы логирования
export const mockAuditLogs: AuditLog[] = [
  {
    id: "1",
    userId: "1",
    userName: "Иван Иванов",
    action: "LOGIN",
    resource: "AUTH",
    details: "Успешный вход в систему",
    timestamp: "2024-01-15T09:30:00Z",
    ipAddress: "192.168.1.100",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    status: "success",
  },
  {
    id: "2",
    userId: "2",
    userName: "Анна Петрова",
    action: "CREATE",
    resource: "EMPLOYEE",
    resourceId: "4",
    details: "Создан новый сотрудник: Елена Козлова",
    timestamp: "2024-01-15T10:15:00Z",
    ipAddress: "192.168.1.101",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
    status: "success",
  },
  {
    id: "3",
    userId: "3",
    userName: "Михаил Сидоров",
    action: "UPDATE",
    resource: "TASK",
    resourceId: "1",
    details: "Изменен статус задачи 'Обновление базы данных' на 'В работе'",
    timestamp: "2024-01-15T11:45:00Z",
    ipAddress: "192.168.1.102",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    status: "success",
  },
  {
    id: "4",
    userId: "1",
    userName: "Иван Иванов",
    action: "DELETE",
    resource: "TASK",
    resourceId: "5",
    details: "Попытка удаления задачи без прав доступа",
    timestamp: "2024-01-15T12:20:00Z",
    ipAddress: "192.168.1.100",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    status: "failed",
  },
  {
    id: "5",
    userId: "2",
    userName: "Анна Петрова",
    action: "APPROVE",
    resource: "LEAVE",
    resourceId: "2",
    details: "Одобрена заявка на отпуск для Михаил Сидоров",
    timestamp: "2024-01-15T13:10:00Z",
    ipAddress: "192.168.1.101",
    userAgent: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36",
    status: "success",
  },
  {
    id: "6",
    userId: "4",
    userName: "Елена Козлова",
    action: "LOGIN",
    resource: "AUTH",
    details: "Неудачная попытка входа - неверный пароль",
    timestamp: "2024-01-15T14:30:00Z",
    ipAddress: "192.168.1.103",
    userAgent: "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15",
    status: "failed",
  },
  {
    id: "7",
    userId: "3",
    userName: "Михаил Сидоров",
    action: "EXPORT",
    resource: "REPORT",
    details: "Экспорт отчета по сотрудникам в CSV",
    timestamp: "2024-01-15T15:45:00Z",
    ipAddress: "192.168.1.102",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    status: "success",
  },
  {
    id: "8",
    userId: "1",
    userName: "Иван Иванов",
    action: "UPDATE",
    resource: "PROFILE",
    details: "Обновлен профиль пользователя - изменен номер телефона",
    timestamp: "2024-01-15T16:20:00Z",
    ipAddress: "192.168.1.100",
    userAgent: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
    status: "success",
  },
]

// Текущий профиль пользователя
export const currentUser: UserProfile = {
  id: "2",
  firstName: "Анна",
  lastName: "Петрова",
  email: "anna.petrova@company.ru",
  avatar: "/demo/hr/professional-female-avatar.png",
  role: "hr_manager",
  department: "HR",
  position: "HR Manager",
  lastLogin: "2024-01-15T09:00:00Z",
  isOnline: true,
}

// Утилиты для работы с данными
export const getEmployeeById = (id: string) => mockEmployees.find((emp) => emp.id === id)
export const getEmployeesByDepartment = (department: string) =>
  mockEmployees.filter((emp) => emp.department === department)
export const getLeavesByEmployee = (employeeId: string) => mockLeaves.filter((leave) => leave.employeeId === employeeId)
export const getTasksByAssignee = (assigneeId: string) => mockTasks.filter((task) => task.assigneeId === assigneeId)

// Утилиты для работы с логами и профилем
export const getAuditLogsByUser = (userId: string) => mockAuditLogs.filter((log) => log.userId === userId)
export const getRecentAuditLogs = (limit = 10) =>
  mockAuditLogs.slice(0, limit).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
export const getCurrentUser = () => currentUser
