import Link from 'next/link'
import Navbar from '@/components/Navbar'
import DeleteButton from '@/components/DeleteButton'
import { fetchPost } from '@/lib/api'
import { isAuthenticated } from '@/lib/auth'
import type { ApiError } from '@/lib/api'

export default async function PostDetailPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const postId = Number(id)
    const authenticated = await isAuthenticated()
    let post
    let error: string | null = null

    try {
        post = await fetchPost(postId)
    } catch (e: unknown) {
        const apiError = e as ApiError
        error = apiError?.message || '投稿の取得に失敗しました'
    }

    return (
        <div className="min-h-screen">
            <Navbar />

            <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
                {/* Back Link */}
                <Link
                    href="/posts"
                    className="inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white/70 transition-colors mb-6"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    ブログ一覧に戻る
                </Link>

                {/* Error State */}
                {error && (
                    <div className="glass rounded-2xl p-8 text-center animate-fade-in">
                        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/20">
                            <svg className="h-6 w-6 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                            </svg>
                        </div>
                        <p className="text-white/70 mb-4">{error}</p>
                        <Link href="/posts" className="text-sm text-brand-300 hover:text-brand-200 transition-colors">
                            ブログ一覧に戻る
                        </Link>
                    </div>
                )}

                {/* Post Content */}
                {post && (
                    <article className="glass-strong rounded-3xl p-6 sm:p-10 animate-fade-in shadow-2xl shadow-brand-900/20">
                        {/* Meta */}
                        <div className="flex flex-wrap items-center gap-2 mb-6">
                            {post.category && (
                                <span className="text-xs font-medium text-brand-300 bg-brand-500/20 px-2.5 py-1 rounded-full">
                                    {post.category.name}
                                </span>
                            )}
                            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${post.status === 'published'
                                    ? 'text-emerald-300 bg-emerald-500/20'
                                    : 'text-amber-300 bg-amber-500/20'
                                }`}>
                                {post.status === 'published' ? '公開' : '下書き'}
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-2xl sm:text-4xl font-bold text-white mb-4 leading-tight">
                            {post.title}
                        </h1>

                        {/* Author & Date */}
                        <div className="flex items-center gap-4 mb-8 pb-8 border-b border-white/10">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-500/20 text-sm font-semibold text-brand-300">
                                {post.author.username.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <p className="text-sm font-medium text-white/80">{post.author.username}</p>
                                <p className="text-xs text-white/40">
                                    {new Date(post.created_at).toLocaleDateString('ja-JP', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                    })}
                                    {post.updated_at !== post.created_at && (
                                        <span className="ml-2">
                                            (更新: {new Date(post.updated_at).toLocaleDateString('ja-JP')})
                                        </span>
                                    )}
                                </p>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="prose prose-invert max-w-none text-white/80 leading-relaxed whitespace-pre-wrap text-sm sm:text-base">
                            {post.content}
                        </div>

                        {/* Tags */}
                        {post.tags.length > 0 && (
                            <div className="mt-8 pt-6 border-t border-white/10">
                                <div className="flex flex-wrap gap-2">
                                    {post.tags.map((tag) => (
                                        <span key={tag.id} className="text-xs text-brand-300 bg-brand-500/15 px-3 py-1 rounded-full">
                                            #{tag.name}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Actions (auth only) */}
                        {authenticated && (
                            <div className="mt-8 pt-6 border-t border-white/10 flex items-center gap-3">
                                <Link
                                    href={`/posts/${post.id}/edit`}
                                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white rounded-xl btn-gradient"
                                >
                                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                    </svg>
                                    編集
                                </Link>
                                <DeleteButton postId={post.id} postTitle={post.title} />
                            </div>
                        )}
                    </article>
                )}
            </main>
        </div>
    )
}
