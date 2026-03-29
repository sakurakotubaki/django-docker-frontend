import Link from 'next/link'
import { redirect } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Pagination from '@/components/Pagination'
import DeleteButton from '@/components/DeleteButton'
import { isAuthenticated } from '@/lib/auth'
import { fetchMyPosts, updatePost } from '@/lib/api'
import type { ApiError } from '@/lib/api'
import ToggleStatusButton from './ToggleStatusButton'

const PAGE_SIZE = 10

export default async function MyPostsPage({
    searchParams,
}: {
    searchParams: Promise<{ page?: string }>
}) {
    const authenticated = await isAuthenticated()
    if (!authenticated) {
        redirect('/login')
    }

    const params = await searchParams
    const page = Number(params.page) || 1
    let postsData
    let error: string | null = null

    try {
        postsData = await fetchMyPosts(page)
    } catch (e: unknown) {
        const apiError = e as ApiError
        error = apiError?.message || 'マイ投稿の取得に失敗しました'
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
                            マイ投稿
                        </h1>
                        <p className="text-sm text-white/50 mt-1">
                            {postsData ? `${postsData.count} 件の投稿` : '投稿を読み込み中...'}
                        </p>
                    </div>
                    <Link
                        href="/posts/new"
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white rounded-xl btn-gradient"
                    >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        <span className="hidden sm:inline">新規作成</span>
                    </Link>
                </div>

                {/* Error */}
                {error && (
                    <div className="glass rounded-2xl p-8 text-center animate-fade-in">
                        <p className="text-white/70">{error}</p>
                    </div>
                )}

                {/* Empty */}
                {postsData && postsData.results.length === 0 && (
                    <div className="glass rounded-2xl p-12 text-center animate-fade-in">
                        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-500/20">
                            <svg className="h-8 w-8 text-brand-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-white mb-2">まだ投稿がありません</h3>
                        <p className="text-sm text-white/50 mb-6">最初の記事を作成しましょう！</p>
                        <Link
                            href="/posts/new"
                            className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-xl btn-gradient"
                        >
                            新規作成
                        </Link>
                    </div>
                )}

                {/* Posts Table */}
                {postsData && postsData.results.length > 0 && (
                    <>
                        <div className="glass rounded-2xl overflow-hidden animate-fade-in-up">
                            {/* Desktop Table */}
                            <div className="hidden sm:block overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-white/10">
                                            <th className="text-left text-xs font-medium text-white/40 uppercase tracking-wider px-6 py-4">
                                                タイトル
                                            </th>
                                            <th className="text-left text-xs font-medium text-white/40 uppercase tracking-wider px-6 py-4">
                                                ステータス
                                            </th>
                                            <th className="text-left text-xs font-medium text-white/40 uppercase tracking-wider px-6 py-4">
                                                作成日
                                            </th>
                                            <th className="text-right text-xs font-medium text-white/40 uppercase tracking-wider px-6 py-4">
                                                アクション
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {postsData.results.map((post) => (
                                            <tr key={post.id} className="hover:bg-white/5 transition-colors">
                                                <td className="px-6 py-4">
                                                    <Link href={`/posts/${post.id}`} className="text-sm font-medium text-white hover:text-brand-200 transition-colors">
                                                        {post.title}
                                                    </Link>
                                                    {post.category && (
                                                        <span className="ml-2 text-xs text-brand-300 bg-brand-500/20 px-2 py-0.5 rounded-full">
                                                            {post.category.name}
                                                        </span>
                                                    )}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <ToggleStatusButton postId={post.id} currentStatus={post.status} />
                                                </td>
                                                <td className="px-6 py-4 text-sm text-white/40">
                                                    {new Date(post.created_at).toLocaleDateString('ja-JP')}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Link
                                                            href={`/posts/${post.id}/edit`}
                                                            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-white/70 rounded-lg glass hover:bg-white/10 transition-colors"
                                                        >
                                                            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                                            </svg>
                                                            編集
                                                        </Link>
                                                        <DeleteButton postId={post.id} postTitle={post.title} redirectTo="/dashboard/my-posts" />
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {/* Mobile Cards */}
                            <div className="sm:hidden divide-y divide-white/5">
                                {postsData.results.map((post) => (
                                    <div key={post.id} className="p-4 space-y-3">
                                        <div className="flex items-start justify-between gap-2">
                                            <Link href={`/posts/${post.id}`} className="text-sm font-medium text-white hover:text-brand-200 transition-colors flex-1">
                                                {post.title}
                                            </Link>
                                            <ToggleStatusButton postId={post.id} currentStatus={post.status} />
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-white/40">
                                                {new Date(post.created_at).toLocaleDateString('ja-JP')}
                                            </span>
                                            <div className="flex items-center gap-2">
                                                <Link
                                                    href={`/posts/${post.id}/edit`}
                                                    className="text-xs text-brand-300 hover:text-brand-200 transition-colors"
                                                >
                                                    編集
                                                </Link>
                                                <DeleteButton postId={post.id} postTitle={post.title} redirectTo="/dashboard/my-posts" />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Pagination */}
                        <div className="mt-6">
                            <Pagination currentPage={page} totalPages={totalPages} basePath="/dashboard/my-posts" />
                        </div>
                    </>
                )}
            </main>
        </div>
    )
}
