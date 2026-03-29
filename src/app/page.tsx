import Link from 'next/link'
import { isAuthenticated } from '@/lib/auth'

export default async function HomePage() {
  const authenticated = await isAuthenticated()

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden">
      {/* Animated background orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl animate-float" />
        <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-brand-400/15 blur-3xl animate-float [animation-delay:3s]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-brand-500/10 blur-3xl animate-pulse-glow" />
      </div>

      {/* Main card */}
      <div className="relative z-10 w-full max-w-lg animate-fade-in">
        <div className="glass-strong rounded-3xl p-8 sm:p-12 shadow-2xl shadow-brand-900/30">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500/20 shadow-lg shadow-brand-500/20">
              <svg className="h-8 w-8 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gradient mb-3">
              Django Auth App
            </h1>
            <p className="text-sm sm:text-base text-white/60">
              Next.js + Django REST Framework
            </p>
          </div>

          {/* CTA */}
          <div className="space-y-4">
            {authenticated ? (
              <>
                <Link
                  href="/dashboard"
                  className="group relative block w-full text-center py-3.5 px-6 rounded-xl text-sm font-semibold text-white btn-gradient focus:outline-none focus:ring-2 focus:ring-brand-400/50 focus:ring-offset-2 focus:ring-offset-surface"
                >
                  <span className="flex items-center justify-center gap-2">
                    ダッシュボードへ
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </Link>
                <p className="text-center text-sm text-white/50">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    ログイン済みです
                  </span>
                </p>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="group relative block w-full text-center py-3.5 px-6 rounded-xl text-sm font-semibold text-white btn-gradient focus:outline-none focus:ring-2 focus:ring-brand-400/50 focus:ring-offset-2 focus:ring-offset-surface"
                >
                  <span className="flex items-center justify-center gap-2">
                    ログイン
                    <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </Link>
                <p className="text-center text-sm text-white/40">
                  ログインしてダッシュボードにアクセス
                </p>
              </>
            )}
          </div>

          {/* Features */}
          <div className="mt-10 pt-8 border-t border-white/10">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-4">
              Features
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: '🔐', label: 'JWT認証' },
                { icon: '🍪', label: 'セキュアCookie管理' },
                { icon: '🛡️', label: '認証ミドルウェア' },
                { icon: '⚡', label: 'Django REST API連携' },
              ].map((feature) => (
                <li
                  key={feature.label}
                  className="flex items-center gap-2.5 rounded-lg glass px-3 py-2.5 text-sm text-white/70"
                >
                  <span className="text-base">{feature.icon}</span>
                  {feature.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
