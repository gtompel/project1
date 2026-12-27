"use server"

export async function subscribeUser(_sub: unknown) {
  return { success: true }
}

export async function unsubscribeUser() {
  return { success: true }
}

export async function sendNotification(_message: string) {
  return { success: false, error: "Push-уведомления отключены в демо портфолио" }
}
