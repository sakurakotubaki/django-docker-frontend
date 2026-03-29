'use client'

import { useForm } from 'react-hook-form'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import type { Category, Tag } from '@/lib/api'
import type { ActionResult } from '@/lib/actions'

export interface PostFormValues {
    title: string
    content: string
    category: string
    tags: number[]
    status: 'draft' | 'published'
}

interface PostFormProps {
    defaultValues?: Partial<PostFormValues>
    categories: Category[]
    tags: Tag[]
    onSubmit: (data: PostFormValues) => Promise<ActionResult>
    submitLabel?: string
}

export default function PostForm({
    defaultValues,
    categories,
    tags,
    onSubmit,
    submitLabel = '投稿する',
}: PostFormProps) {
    const router = useRouter()
    const [serverError, setServerError] = useState('')
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
        watch,
    } = useForm<PostFormValues>({
        defaultValues: {
            title: '',
            content: '',
            category: '',
            tags: [],
            status: 'draft',
            ...defaultValues,
        },
    })

    const selectedTags = watch('tags') || []

    const processSubmit = async (data: PostFormValues) => {
        setServerError('')
        const result = await onSubmit(data)

        if (result.success) {
            router.push(result.postId ? `/posts/${result.postId}` : '/posts')
            router.refresh()
        } else if (result.fieldErrors) {
            for (const [field, message] of Object.entries(result.fieldErrors)) {
                if (field === 'title' || field === 'content') {
                    setError(field, { message })
                }
            }
        } else if (result.error) {
            setServerError(result.error)
        }
    }

    return (
        <form onSubmit={handleSubmit(processSubmit)} className="space-y-6">
            {/* Server Error */}
            {serverError && (
                <div className="flex items-start gap-3 rounded-xl bg-red-500/10 border border-red-500/20 p-4 animate-fade-in-up">
                    <svg className="w-5 h-5 text-red-400 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    <p className="text-sm text-red-300">{serverError}</p>
                </div>
            )}

            {/* Title */}
            <div>
                <label htmlFor="title" className="block text-sm font-medium text-white/70 mb-2">
                    タイトル <span className="text-red-400">*</span>
                </label>
                <input
                    id="title"
                    type="text"
                    {...register('title', { required: 'タイトルは必須です' })}
                    className="block w-full px-4 py-3 rounded-xl text-sm input-glass disabled:opacity-50"
                    placeholder="記事のタイトルを入力..."
                    disabled={isSubmitting}
                />
                {errors.title && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.title.message}</p>
                )}
            </div>

            {/* Content */}
            <div>
                <label htmlFor="content" className="block text-sm font-medium text-white/70 mb-2">
                    本文 <span className="text-red-400">*</span>
                </label>
                <textarea
                    id="content"
                    rows={12}
                    {...register('content', { required: '本文は必須です' })}
                    className="block w-full px-4 py-3 rounded-xl text-sm input-glass resize-y disabled:opacity-50"
                    placeholder="記事の本文を入力..."
                    disabled={isSubmitting}
                />
                {errors.content && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.content.message}</p>
                )}
            </div>

            {/* Category & Status Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Category */}
                <div>
                    <label htmlFor="category" className="block text-sm font-medium text-white/70 mb-2">
                        カテゴリ
                    </label>
                    <select
                        id="category"
                        {...register('category')}
                        className="block w-full px-4 py-3 rounded-xl text-sm input-glass disabled:opacity-50"
                        disabled={isSubmitting}
                    >
                        <option value="">カテゴリなし</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Status */}
                <div>
                    <label htmlFor="status" className="block text-sm font-medium text-white/70 mb-2">
                        ステータス
                    </label>
                    <select
                        id="status"
                        {...register('status')}
                        className="block w-full px-4 py-3 rounded-xl text-sm input-glass disabled:opacity-50"
                        disabled={isSubmitting}
                    >
                        <option value="draft">下書き</option>
                        <option value="published">公開</option>
                    </select>
                </div>
            </div>

            {/* Tags */}
            {tags.length > 0 && (
                <div>
                    <label className="block text-sm font-medium text-white/70 mb-2">
                        タグ
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {tags.map((tag) => {
                            const isSelected = selectedTags.includes(tag.id)
                            return (
                                <label
                                    key={tag.id}
                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer transition-all ${isSelected
                                            ? 'bg-brand-500/30 text-brand-200 border border-brand-400/40'
                                            : 'bg-white/5 text-white/50 border border-white/10 hover:bg-white/10'
                                        }`}
                                >
                                    <input
                                        type="checkbox"
                                        value={tag.id}
                                        {...register('tags')}
                                        className="sr-only"
                                        disabled={isSubmitting}
                                    />
                                    {isSelected && (
                                        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                        </svg>
                                    )}
                                    {tag.name}
                                </label>
                            )
                        })}
                    </div>
                </div>
            )}

            {/* Submit */}
            <div className="flex items-center gap-3 pt-4">
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white rounded-xl btn-gradient focus:outline-none focus:ring-2 focus:ring-brand-400/50 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? (
                        <>
                            <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            送信中...
                        </>
                    ) : (
                        submitLabel
                    )}
                </button>
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="px-6 py-3 text-sm font-medium text-white/60 rounded-xl glass hover:bg-white/10 transition-colors"
                >
                    キャンセル
                </button>
            </div>
        </form>
    )
}
