import Link from 'next/link'
import { isAuthenticated } from '@/lib/auth'
import LogoutButton from '@/app/dashboard/LogoutButton'

const navLinks = [
    { href: '/', label: 'ホーム' },
    { href: '/posts', label: 'ブログ' },
    { href: '/dashboard', label: 'ダッシュボード' },
]

export default async function Navbar() {
    const authenticated = await isAuthenticated()

    return (
        <nav className="sticky top-0 z-50 glass border-b border-white/5">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo + Links */}
                    <div className="flex items-center gap-6">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-500/20">
                                <svg className="h-4 w-4 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                </svg>
                            </div>
                            <span className="hidden sm:block text-lg font-semibold text-white">Blog</span>
                        </Link>
                        <div className="hidden sm:flex items-center gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="px-3 py-2 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                                >
                                    {link.label}
                                </Link>
                            ))}
                            {authenticated && (
                                <Link
                                    href="/dashboard/my-posts"
                                    className="px-3 py-2 rounded-lg text-sm text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                                >
                                    マイ投稿
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3">
                        {authenticated ? (
                            <>
                                <Link
                                    href="/posts/new"
                                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white rounded-xl btn-gradient"
                                >
                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                                    </svg>
                                    <span className="hidden sm:inline">新規作成</span>
                                </Link>
                                <LogoutButton />
                            </>
                        ) : (
                            <Link
                                href="/login"
                                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white rounded-xl btn-gradient"
                            >
                                ログイン
                            </Link>
                        )}
                    </div>
                </div>

                {/* Mobile nav links */}
                <div className="sm:hidden flex items-center gap-1 pb-3 -mt-1 overflow-x-auto">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="shrink-0 px-3 py-1.5 rounded-lg text-xs text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                        >
                            {link.label}
                        </Link>
                    ))}
                    {authenticated && (
                        <Link
                            href="/dashboard/my-posts"
                            className="shrink-0 px-3 py-1.5 rounded-lg text-xs text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                        >
                            マイ投稿
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    )
}
