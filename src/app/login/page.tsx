'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { login } from '@/lib/auth'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const result = await login({ username, password })

      if (result.success) {
        router.push('/dashboard')
        router.refresh()
      } else {
        setError(result.error || 'ログインに失敗しました')
      }
    } catch (err) {
      setError('予期しないエラーが発生しました')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden">
      {/* Animated background orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-20 -right-20 h-80 w-80 rounded-full bg-brand-600/20 blur-3xl animate-float" />
        <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-brand-400/15 blur-3xl animate-float [animation-delay:2s]" />
      </div>

      <div className="relative z-10 w-full max-w-sm animate-fade-in">
        <div className="glass-strong rounded-3xl px-7 py-10 sm:px-10 shadow-2xl shadow-brand-900/30">
          {/* Header */}
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white/70 transition-colors mb-6">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back
            </Link>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">
              Log in
            </h1>
            <p className="text-sm text-white/50">
              to start learning
            </p>
          </div>

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            {/* Error Message */}
            {error && (
              <div className="flex items-start gap-3 rounded-xl bg-red-500/10 border border-red-500/20 p-3.5 animate-fade-in-up">
                <svg className="w-5 h-5 text-red-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                <p className="text-sm text-red-300">{error}</p>
              </div>
            )}

            {/* Username Input */}
            <div>
              <label htmlFor="username" className="block text-sm font-medium text-white/70 mb-2">
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="block w-full px-4 py-3 rounded-xl text-sm input-glass disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="admin"
                disabled={isLoading}
              />
            </div>

            {/* Password Input */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-white/70 mb-2">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full px-4 py-3 rounded-xl text-sm input-glass disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="••••••••"
                disabled={isLoading}
              />
            </div>

            {/* Forgot Password Link */}
            <div>
              <a href="#" className="text-sm text-white/40 hover:text-brand-300 transition-colors">
                Forgot password?
              </a>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center items-center py-3.5 px-4 text-sm font-semibold text-white rounded-xl btn-gradient focus:outline-none focus:ring-2 focus:ring-brand-400/50 focus:ring-offset-2 focus:ring-offset-surface disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-none"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  ログイン中...
                </>
              ) : (
                <>
                  Log in
                  <svg className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </>
              )}
            </button>
          </form>

          {/* Sign up Link */}
          <div className="mt-6 text-center text-sm text-white/40">
            Don&apos;t have an account?{' '}
            <a href="#" className="text-brand-300 hover:text-brand-200 font-medium transition-colors">
              Sign up now!
            </a>
          </div>

          {/* Test Account Info */}
          <div className="mt-8 pt-6 border-t border-white/10">
            <p className="text-xs font-medium text-white/30 mb-2">
              テスト用アカウント:
            </p>
            <div className="space-y-1.5 text-xs text-white/50">
              <p>ユーザー名: <code className="bg-white/10 px-2 py-0.5 rounded-md font-mono text-brand-300">admin</code></p>
              <p>パスワード: <code className="bg-white/10 px-2 py-0.5 rounded-md font-mono text-brand-300">adminpass</code></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
