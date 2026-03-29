import { redirect } from 'next/navigation'
import { isAuthenticated } from '@/lib/auth'
import { fetchPost, fetchCategories, fetchTags } from '@/lib/api'
import type { ApiError, Category, Tag } from '@/lib/api'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import EditPostForm from './EditPostForm'

export default async function EditPostPage({
    params,
}: {
    params: Promise<{ id: string }>
}) {
    const { id } = await params
    const postId = Number(id)
    const authenticated = await isAuthenticated()

    if (!authenticated) {
        redirect('/login')
    }

    let post
    let categories: Category[] = []
    let tags: Tag[] = []
    let error: string | null = null

    try {
        ;[post, categories, tags] = await Promise.all([
            fetchPost(postId),
            fetchCategories(),
            fetchTags(),
        ])
    } catch (e: unknown) {
        const apiError = e as ApiError
        error = apiError?.message || '投稿の取得に失敗しました'
    }

    return (
        <div className="min-h-screen">
            <Navbar />

            <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
                {/* Back Link */}
                <Link
                    href={`/posts/${postId}`}
                    className="inline-flex items-center gap-1.5 text-sm text-white/40 hover:text-white/70 transition-colors mb-6"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    投稿に戻る
                </Link>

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

                {/* Edit Form */}
                {post && (
                    <>
                        <div className="mb-8 animate-fade-in">
                            <h1 className="text-2xl sm:text-3xl font-bold text-gradient">
                                投稿を編集
                            </h1>
                            <p className="text-sm text-white/50 mt-1">
                                「{post.title}」を編集中
                            </p>
                        </div>

                        <div className="glass-strong rounded-3xl p-6 sm:p-10 animate-fade-in-up shadow-2xl shadow-brand-900/20">
                            <EditPostForm
                                postId={post.id}
                                defaultValues={{
                                    title: post.title,
                                    content: post.content,
                                    category: post.category ? String(post.category.id) : '',
                                    tags: post.tags.map((t) => t.id),
                                    status: post.status,
                                }}
                                categories={categories}
                                tags={tags}
                            />
                        </div>
                    </>
                )}
            </main>
        </div>
    )
}
