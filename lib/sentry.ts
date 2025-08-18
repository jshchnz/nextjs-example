import * as Sentry from "@sentry/nextjs"

/**
 * Captures an exception with Sentry and additional context
 */
export function captureException(
  error: Error,
  context?: Record<string, any>
) {
  return Sentry.captureException(error, {
    contexts: {
      additional: context,
    },
  })
}

/**
 * Captures a message with Sentry
 */
export function captureMessage(
  message: string,
  level: Sentry.SeverityLevel = "info"
) {
  return Sentry.captureMessage(message, level)
}

/**
 * Wraps an API route handler with Sentry error tracking
 */
export function withSentry<T extends (...args: any[]) => any>(handler: T): T {
  return ((...args: any[]) => {
    try {
      const result = handler(...args)
      if (result instanceof Promise) {
        return result.catch((error) => {
          captureException(error)
          throw error
        })
      }
      return result
    } catch (error) {
      captureException(error as Error)
      throw error
    }
  }) as T
}

/**
 * Sets user context for Sentry
 */
export function setUser(user: {
  id: string
  email?: string
  username?: string
}) {
  Sentry.setUser(user)
}

/**
 * Sets additional context for Sentry
 */
export function setContext(key: string, context: Record<string, any>) {
  Sentry.setContext(key, context)
}