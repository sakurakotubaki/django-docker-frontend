import Link from 'next/link'
import { redirect } from 'next/navigation'
import { isAuthenticated } from '@/lib/auth'
import LogoutButton from './LogoutButton'

const stats = [
  { label: 'アクティブユーザー', value: '1,284', icon: '👥', change: '+12%' },
  { label: 'APIリクエスト', value: '42.3K', icon: '⚡', change: '+8%' },
  { label: 'レスポンス速度', value: '24ms', icon: '🚀', change: '-5ms' },
]

const quickLinks = [
  { href: '/posts', label: 'ブログ一覧', icon: '📝', desc: '全投稿を閲覧' },
  { href: '/posts/new', label: '新規作成', icon: '✏️', desc: '記事を作成' },
  { href: '/dashboard/my-posts', label: 'マイ投稿', icon: '📚', desc: '投稿を管理' },
]

export default async function DashboardPage() {
  const authenticated = await isAuthenticated()

  if (!authenticated) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 glass border-b border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/20">
                  <svg className="h-4 w-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                </div>
              </Link>
              <h1 className="text-lg font-semibold text-white">
                ダッシュボード
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <Link
                href="/posts"
                className="hidden sm:inline-flex items-center px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                ブログ
              </Link>
              <Link
                href="/dashboard/my-posts"
                className="hidden sm:inline-flex items-center px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              >
                マイ投稿
              </Link>
              <LogoutButton />
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in">
          <h2 className="text-2xl sm:text-3xl font-bold text-gradient mb-2">
            Welcome back, admin!
          </h2>
          <p className="text-sm sm:text-base text-white/50">
            ログインに成功しました。このページは認証されたユーザーのみアクセスできます。
          </p>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-8">
          {quickLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              className="group glass rounded-2xl p-5 sm:p-6 transition-all hover:bg-white/8 hover:shadow-lg animate-fade-in-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <span className="text-2xl mb-3 block">{link.icon}</span>
              <h3 className="text-sm font-semibold text-white group-hover:text-brand-200 transition-colors mb-1">
                {link.label}
              </h3>
              <p className="text-xs text-white/40">{link.desc}</p>
            </Link>
          ))}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="glass rounded-2xl p-5 sm:p-6 animate-fade-in-up"
              style={{ animationDelay: `${(i + 3) * 80}ms` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-2xl">{stat.icon}</span>
                <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">
                  {stat.change}
                </span>
              </div>
              <p className="text-2xl sm:text-3xl font-bold text-white mb-1">
                {stat.value}
              </p>
              <p className="text-sm text-white/40">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Activity Card */}
        <div className="glass rounded-2xl p-6 sm:p-8 animate-fade-in-up [animation-delay:600ms]">
          <h3 className="text-lg font-semibold text-white mb-4">
            最近のアクティビティ
          </h3>
          <div className="space-y-4">
            {[
              { action: 'ログイン成功', time: 'たった今', color: 'bg-emerald-400' },
              { action: 'トークン更新', time: '1時間前', color: 'bg-brand-400' },
              { action: 'プロフィール更新', time: '3時間前', color: 'bg-amber-400' },
            ].map((activity) => (
              <div
                key={activity.action}
                className="flex items-center gap-4 rounded-xl bg-white/5 px-4 py-3 transition-colors hover:bg-white/8"
              >
                <div className={`h-2.5 w-2.5 rounded-full ${activity.color}`} />
                <span className="flex-1 text-sm text-white/70">{activity.action}</span>
                <span className="text-xs text-white/30">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
