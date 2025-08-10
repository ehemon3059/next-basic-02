'use server'

// Server actions that throw errors
export async function triggerServerError() {
  throw new Error('💥 Server action error!')
}

export async function triggerAsyncServerError() {
  await new Promise(resolve => setTimeout(resolve, 1000))
  throw new Error('💥 Delayed server action error!')
}

export async function triggerDatabaseError() {
  throw new Error('💥 Database connection failed!')
}

export async function triggerAuthError() {
  throw new Error('💥 Authentication failed!')
}