import type { User } from "@gto/lib/types"
import bcrypt from "bcryptjs"
import { randomBytes } from "crypto"

type StoredUser = User & { password: string }
type ResetToken = {
  token: string
  userId: string
  expiresAt: Date
  used: boolean
}

const users: StoredUser[] = [
  {
    id: "1",
    username: "admin",
    role: "admin",
    password: bcrypt.hashSync("admin", 8),
  },
  {
    id: "2",
    username: "user",
    role: "user",
    password: bcrypt.hashSync("user", 8),
  },
]

const resetTokens: ResetToken[] = []

function toPublicUser(user: StoredUser): User {
  return {
    id: user.id,
    username: user.username,
    role: user.role,
  }
}

export async function authenticateUser(username: string, password: string): Promise<User | null> {
  const user = users.find((item) => item.username === username)
  if (!user) return null
  const isPasswordValid = await bcrypt.compare(password, user.password)
  return isPasswordValid ? toPublicUser(user) : null
}

export async function createUser(
  username: string,
  password: string,
  role: "admin" | "user",
): Promise<User> {
  const user: StoredUser = {
    id: `user-${Date.now()}`,
    username,
    role,
    password: await bcrypt.hash(password, 8),
  }
  users.push(user)
  return toPublicUser(user)
}

export async function getUserById(id: string): Promise<User | null> {
  const user = users.find((item) => item.id === id)
  return user ? toPublicUser(user) : null
}

export async function getUserByUsername(username: string): Promise<User | null> {
  const user = users.find((item) => item.username === username)
  return user ? toPublicUser(user) : null
}

export async function userExists(username: string): Promise<boolean> {
  return users.some((item) => item.username === username)
}

export async function createPasswordResetToken(userId: string): Promise<string> {
  const token = randomBytes(32).toString("hex")
  const expiresAt = new Date()
  expiresAt.setHours(expiresAt.getHours() + 1)
  resetTokens.push({ token, userId, expiresAt, used: false })
  return token
}

export async function getPasswordResetToken(token: string) {
  const entry = resetTokens.find((item) => item.token === token)
  if (!entry) return null
  const user = users.find((item) => item.id === entry.userId)
  return user ? { ...entry, user } : null
}

export async function updateUserPassword(userId: string, newPassword: string): Promise<void> {
  const user = users.find((item) => item.id === userId)
  if (!user) return
  user.password = await bcrypt.hash(newPassword, 8)
}

export async function markTokenAsUsed(token: string): Promise<void> {
  const entry = resetTokens.find((item) => item.token === token)
  if (entry) entry.used = true
}

export async function deleteExpiredTokens(): Promise<void> {
  const now = Date.now()
  for (let index = resetTokens.length - 1; index >= 0; index -= 1) {
    if (resetTokens[index].expiresAt.getTime() < now) {
      resetTokens.splice(index, 1)
    }
  }
}
