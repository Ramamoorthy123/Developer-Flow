'use client'

import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { authApi } from '@/lib/api/auth'

export default function VerifyEmailPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const token = searchParams.get('token')
    
    if (!token) {
      setStatus('error')
      setMessage('Invalid verification link')
      return
    }

    const verifyEmail = async () => {
      try {
        await authApi.verifyEmail({ token })
        setStatus('success')
        setMessage('Email verified successfully!')
      } catch (err: any) {
        setStatus('error')
        setMessage(err.response?.data?.detail || 'Verification failed')
      }
    }

    verifyEmail()
  }, [searchParams])

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Email Verification
          </h2>
        </div>
        
        {status === 'loading' && (
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Verifying your email...</p>
          </div>
        )}
        
        {status === 'success' && (
          <div className="text-center">
            <div className="rounded-md bg-green-50 p-4">
              <h3 className="text-lg font-medium text-green-800">
                {message}
              </h3>
              <p className="mt-2 text-sm text-green-700">
                You can now log in to your account.
              </p>
            </div>
            <div className="mt-6">
              <Link
                href="/app/login"
                className="font-medium text-blue-600 hover:text-blue-500"
              >
                Go to login
              </Link>
            </div>
          </div>
        )}
        
        {status === 'error' && (
          <div className="text-center">
            <div className="rounded-md bg-red-50 p-4">
              <h3 className="text-lg font-medium text-red-800">
                Verification Failed
              </h3>
              <p className="mt-2 text-sm text-red-700">{message}</p>
            </div>
            <div className="mt-6">
              <Link
                href="/app/signup"
                className="font-medium text-blue-600 hover:text-blue-500"
              >
                Back to signup
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}