// app/global-error/crashHelper.ts

// Client-side error functions
export function crashFunction(): never {
  throw new Error('💥 Something exploded in crashHelper.ts!')
}

export function asyncCrashFunction(): Promise<never> {
  return Promise.reject(new Error('💥 Async error from crashHelper.ts!'))
}

export function crashWithCustomMessage(message: string): never {
  throw new Error(`💥 ${message}`)
}

export function crashDuringRender(): never {
  // This will crash during component render
  throw new Error('💥 Render error from crashHelper.ts!')
}

// Simulate different types of errors
export function typeError(): never {
  const obj: object | null = null
  // @ts-expect-error: Intentionally causing a TypeError for testing
  const _ = obj.someProperty.nested // This will throw TypeError
  throw new Error('Unreachable'); // Ensures function never returns
}

export function referenceError(): never {
//   @ts-expect-error

  // Accessing an undefined variable to throw ReferenceError
  const _ = undefinedVariable.something // This will throw ReferenceError
  throw new Error('Unreachable'); // Ensures function never returns
}