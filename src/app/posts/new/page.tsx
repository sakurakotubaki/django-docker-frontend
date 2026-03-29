import { redirect } from 'next/navigation'
import { isAuthenticated } from '@/lib/auth'
import { fetchCategories, fetchTags } from '@/lib/api'
import type { Category, Tag } from '@/lib/api'
import Navbar from '@/components/Navbar'
import NewPostForm from './NewPostForm'

export default async function NewPostPage() {
    const authenticated = await isAuthenticated()
    if (!authenticated) {
        redirect('/login')
    }

    let categories: Category[] = []
    let tags: Tag[] = []

    try {
        ;[categories, tags] = await Promise.all([fetchCategories(), fetchTags()])
    } catch {
        // Categories/tags may not be available, proceed with empty arrays
    }

    return (
        <div className="min-h-screen">
            <Navbar />

            <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
                <div className="mb-8 animate-fade-in">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gradient">
                        新規投稿
                    </h1>
                    <p className="text-sm text-white/50 mt-1">
                        新しいブログ記事を作成します
                    </p>
                </div>

                <div className="glass-strong rounded-3xl p-6 sm:p-10 animate-fade-in-up shadow-2xl shadow-brand-900/20">
                    <NewPostForm categories={categories} tags={tags} />
                </div>
            </main>
        </div>
    )
}
