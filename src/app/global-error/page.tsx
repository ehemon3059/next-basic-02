'use client'


import { useState, useEffect } from 'react'
import { 
  crashFunction, 
  asyncCrashFunction, 
  crashWithCustomMessage,
  crashDuringRender,
  typeError,
  referenceError
} from './crashHelper'
import { 
  triggerServerError, 
  triggerAsyncServerError,
  triggerDatabaseError,
  triggerAuthError 
} from './actions'
import Link from 'next/link'

export default function GlobalErrorTestPage() {
  const [shouldCrashRender, setShouldCrashRender] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  // This will crash during render if shouldCrashRender is true
  if (shouldCrashRender) {
    crashDuringRender()
  }

  const handleClientError = () => {
    crashFunction()
  }

  const handleAsyncError = async () => {
    try {
      await asyncCrashFunction()
    } catch (error) {
      console.error('Async error caught:', error)
      // Re-throw to potentially trigger error boundary
      throw error
    }
  }

  const handleCustomError = () => {
    const message = errorMessage || 'Custom error message'
    crashWithCustomMessage(message)
  }

  const handleTypeError = () => {
    typeError()
  }

  const handleReferenceError = () => {
    referenceError()
  }

  const handleRenderError = () => {
    setShouldCrashRender(true)
  }

  const handleServerAction = async () => {
    await triggerServerError()
  }

  const handleAsyncServerAction = async () => {
    await triggerAsyncServerError()
  }

  const handleDatabaseError = async () => {
    await triggerDatabaseError()
  }

  const handleAuthError = async () => {
    await triggerAuthError()
  }

  // (Removed unused handleEffectError function that incorrectly used useEffect)

  return (
    <div className="container mx-auto p-6 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6">Global Error Testing Page</h1>
      <p className="text-gray-600 mb-8">
        This page contains various buttons to trigger different types of errors 
        to test the global error boundary.
      </p>

      {/* Client-side Errors */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Client-side Errors</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button 
            onClick={handleClientError}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            Trigger Basic Error
          </button>

          <button 
            onClick={handleAsyncError}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
          >
            Trigger Async Error
          </button>

          <button 
            onClick={handleTypeError}
            className="px-4 py-2 bg-red-700 text-white rounded hover:bg-red-800 transition-colors"
          >
            Trigger TypeError
          </button>

          <button 
            onClick={handleReferenceError}
            className="px-4 py-2 bg-red-800 text-white rounded hover:bg-red-900 transition-colors"
          >
            Trigger ReferenceError
          </button>

          <button 
            onClick={handleRenderError}
            className="px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition-colors"
          >
            Trigger Render Error
          </button>
        </div>
      </div>

      {/* Custom Error Message */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Custom Error Message</h2>
        <div className="flex gap-4">
          <input
            type="text"
            value={errorMessage}
            onChange={(e) => setErrorMessage(e.target.value)}
            placeholder="Enter custom error message"
            className="flex-1 px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button 
            onClick={handleCustomError}
            className="px-4 py-2 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors"
          >
            Trigger Custom Error
          </button>
        </div>
      </div>

      {/* Server Actions */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Server Action Errors</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button 
            onClick={handleServerAction}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
          >
            Trigger Server Error
          </button>

          <button 
            onClick={handleAsyncServerAction}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Trigger Async Server Error
          </button>

          <button 
            onClick={handleDatabaseError}
            className="px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-800 transition-colors"
          >
            Trigger Database Error
          </button>

          <button 
            onClick={handleAuthError}
            className="px-4 py-2 bg-blue-800 text-white rounded hover:bg-blue-900 transition-colors"
          >
            Trigger Auth Error
          </button>
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-8 pt-4 border-t">
        <Link 
          href="/"
          className="text-blue-500 hover:text-blue-600 underline"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  )
}