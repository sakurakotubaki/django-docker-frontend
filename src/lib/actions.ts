'use server'

import { createPost, updatePost, deletePost } from './api'

export interface ActionResult {
    success: boolean
    error?: string
    fieldErrors?: Record<string, string>
    postId?: number
}

export async function createPostAction(formData: {
    title: string
    content: string
    category?: number | null
    tags?: number[]
    status?: 'draft' | 'published'
}): Promise<ActionResult> {
    console.log('[createPostAction] Received formData:', formData)

    try {
        if (!formData.title || !formData.title.trim()) {
            console.log('[createPostAction] Title validation failed')
            return { success: false, fieldErrors: { title: 'タイトルは必須です' } }
        }
        if (!formData.content || !formData.content.trim()) {
            console.log('[createPostAction] Content validation failed')
            return { success: false, fieldErrors: { content: '本文は必須です' } }
        }

        console.log('[createPostAction] Calling createPost API...')
        const post = await createPost(formData)
        console.log('[createPostAction] Post created successfully:', post?.id)
        return { success: true, postId: post.id }
    } catch (error: unknown) {
        console.error('[createPostAction] Error:', error)
        if (error && typeof error === 'object' && 'status' in error) {
            const apiError = error as { status: number; message: string; detail?: Record<string, string[]> }
            if (apiError.detail && typeof apiError.detail === 'object') {
                const fieldErrors: Record<string, string> = {}
                for (const [key, messages] of Object.entries(apiError.detail)) {
                    if (Array.isArray(messages)) {
                        fieldErrors[key] = messages.join(', ')
                    }
                }
                if (Object.keys(fieldErrors).length > 0) {
                    return { success: false, fieldErrors }
                }
            }
            return { success: false, error: apiError.message }
        }
        return { success: false, error: '予期しないエラーが発生しました' }
    }
}

export async function updatePostAction(
    id: number,
    formData: {
        title: string
        content: string
        category?: number | null
        tags?: number[]
        status?: 'draft' | 'published'
    }
): Promise<ActionResult> {
    try {
        if (!formData.title.trim()) {
            return { success: false, fieldErrors: { title: 'タイトルは必須です' } }
        }
        if (!formData.content.trim()) {
            return { success: false, fieldErrors: { content: '本文は必須です' } }
        }

        await updatePost(id, formData)
        return { success: true, postId: id }
    } catch (error: unknown) {
        if (error && typeof error === 'object' && 'status' in error) {
            const apiError = error as { status: number; message: string; detail?: Record<string, string[]> }
            if (apiError.detail && typeof apiError.detail === 'object') {
                const fieldErrors: Record<string, string> = {}
                for (const [key, messages] of Object.entries(apiError.detail)) {
                    if (Array.isArray(messages)) {
                        fieldErrors[key] = messages.join(', ')
                    }
                }
                if (Object.keys(fieldErrors).length > 0) {
                    return { success: false, fieldErrors }
                }
            }
            return { success: false, error: apiError.message }
        }
        return { success: false, error: '予期しないエラーが発生しました' }
    }
}

export async function deletePostAction(id: number): Promise<ActionResult> {
    try {
        await deletePost(id)
        return { success: true }
    } catch (error: unknown) {
        if (error && typeof error === 'object' && 'status' in error) {
            const apiError = error as { status: number; message: string }
            return { success: false, error: apiError.message }
        }
        return { success: false, error: '削除に失敗しました' }
    }
}

export async function togglePostStatus(
    id: number,
    newStatus: 'draft' | 'published'
): Promise<ActionResult> {
    try {
        await updatePost(id, { status: newStatus })
        return { success: true }
    } catch (error: unknown) {
        if (error && typeof error === 'object' && 'status' in error) {
            const apiError = error as { status: number; message: string }
            return { success: false, error: apiError.message }
        }
        return { success: false, error: 'ステータスの更新に失敗しました' }
    }
}

