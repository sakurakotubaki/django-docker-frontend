'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { deletePostAction } from '@/lib/actions'

interface DeleteButtonProps {
    postId: number
    postTitle: string
    redirectTo?: string
}

export default function DeleteButton({ postId, postTitle, redirectTo = '/posts' }: DeleteButtonProps) {
    const [showModal, setShowModal] = useState(false)
    const [isDeleting, setIsDeleting] = useState(false)
    const [error, setError] = useState('')
    const router = useRouter()

    const handleDelete = async () => {
        setIsDeleting(true)
        setError('')
        const result = await deletePostAction(postId)
        if (result.success) {
            router.push(redirectTo)
            router.refresh()
        } else {
            setError(result.error || '削除に失敗しました')
            setIsDeleting(false)
        }
    }

    return (
        <>
            <button
                onClick={() => setShowModal(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white rounded-xl btn-danger focus:outline-none"
            >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                削除
            </button>

            {/* Modal Backdrop */}
            {showModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={() => !isDeleting && setShowModal(false)}
                    />
                    <div className="relative glass-strong rounded-2xl p-6 max-w-sm w-full animate-fade-in-up shadow-2xl">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/20">
                                <svg className="h-5 w-5 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-semibold text-white">投稿を削除</h3>
                        </div>
                        <p className="text-sm text-white/60 mb-2">
                            以下の投稿を削除しますか？この操作は取り消せません。
                        </p>
                        <p className="text-sm font-medium text-white/80 mb-6 truncate">
                            「{postTitle}」
                        </p>

                        {error && (
                            <p className="text-sm text-red-400 mb-4">{error}</p>
                        )}

                        <div className="flex items-center gap-3">
                            <button
                                onClick={handleDelete}
                                disabled={isDeleting}
                                className="flex-1 py-2.5 text-sm font-semibold text-white rounded-xl btn-danger disabled:opacity-50"
                            >
                                {isDeleting ? '削除中...' : '削除する'}
                            </button>
                            <button
                                onClick={() => setShowModal(false)}
                                disabled={isDeleting}
                                className="flex-1 py-2.5 text-sm font-medium text-white/60 rounded-xl glass hover:bg-white/10 transition-colors disabled:opacity-50"
                            >
                                キャンセル
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}
