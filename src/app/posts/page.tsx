import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Pagination from '@/components/Pagination'
import { fetchPosts } from '@/lib/api'
import type { ApiError } from '@/lib/api'

const PAGE_SIZE = 10

export default async function PostsPage({
    searchParams,
}: {
    searchParams: Promise<{ page?: string }>
}) {
    const params = await searchParams
    const page = Number(params.page) || 1
    let postsData
    let error: string | null = null

    try {
        postsData = await fetchPosts(page)
    } catch (e: unknown) {
        const apiError = e as ApiError
        error = apiError?.message || '投稿の取得に失敗しました'
    }

    const totalPages = postsData ? Math.ceil(postsData.count / PAGE_SIZE) : 0

    return (
        <div className="min-h-screen">
            <Navbar />

            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-8 animate-fade-in">
                    <div>
                        <h1 className="text-2xl sm:text-3xl font-bold text-gradient">
                            ブログ
                        </h1>
                        <p className="text-sm text-white/50 mt-1">
                            {postsData ? `${postsData.count} 件の投稿` : '投稿を読み込み中...'}
                        </p>
                    </div>
                </div>

                {/* Error State */}
                {error && (
                    <div className="glass rounded-2xl p-8 text-center animate-fade-in">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/20">
                            <svg className="h-6 w-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                        </div>
                        <p className="text-white/70">{error}</p>
                    </div>
                )}

                {/* Empty State */}
                {postsData && postsData.results.length === 0 && (
                    <div className="glass rounded-2xl p-12 text-center animate-fade-in">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500/20">
                            <svg className="h-8 w-8 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">投稿がありません</h3>
                        <p className="text-sm text-white/50 mb-6">最初のブログ記事を作成してみましょう。</p>
                        <Link
                            href="/posts/new"
                            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-xl btn-gradient"
                        >
                            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                            </svg>
                            新規作成
                        </Link>
                    </div>
                )}

                {/* Posts Grid */}
                {postsData && postsData.results.length > 0 && (
                    <>
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-8">
                            {postsData.results.map((post, i) => (
                                <Link
                                    key={post.id}
                                    href={`/posts/${post.id}`}
                                    className="group glass rounded-2xl p-5 sm:p-6 transition-all hover:bg-white/8 hover:shadow-lg hover:shadow-brand-900/20 animate-fade-in-up"
                                    style={{ animationDelay: `${i * 50}ms` }}
                                >
                                    {/* Category & Status */}
                                    <div className="flex items-center gap-2 mb-3">
                                        {post.category && (
                                            <span className="text-xs font-medium text-brand-300 bg-brand-500/20 px-2 py-0.5 rounded-full">
                                                {post.category.name}
                                            </span>
                                        )}
                                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${post.status === 'published'
                                                ? 'text-emerald-300 bg-emerald-500/20'
                                                : 'text-amber-300 bg-amber-500/20'
                                            }`}>
                                            {post.status === 'published' ? '公開' : '下書き'}
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-lg font-semibold text-white group-hover:text-brand-200 transition-colors mb-2 line-clamp-2">
                                        {post.title}
                                    </h3>

                                    {/* Content Preview */}
                                    <p className="text-sm text-white/40 line-clamp-3 mb-4">
                                        {post.content}
                                    </p>

                                    {/* Footer */}
                                    <div className="flex items-center justify-between text-xs text-white/30">
                                        <span>{post.author.username}</span>
                                        <span>{new Date(post.created_at).toLocaleDateString('ja-JP')}</span>
                                    </div>

                                    {/* Tags */}
                                    {post.tags.length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 mt-3">
                                            {post.tags.map((tag) => (
                                                <span key={tag.id} className="text-xs text-white/40 bg-white/5 px-2 py-0.5 rounded-full">
                                                    #{tag.name}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </Link>
                            ))}
                        </div>

                        {/* Pagination */}
                        <Pagination currentPage={page} totalPages={totalPages} basePath="/posts" />
                    </>
                )}
            </main>
        </div>
    )
}
