'use client'

import PostForm from '@/components/PostForm'
import type { PostFormValues } from '@/components/PostForm'
import type { Category, Tag } from '@/lib/api'
import { updatePostAction } from '@/lib/actions'

interface EditPostFormProps {
    postId: number
    defaultValues: Partial<PostFormValues>
    categories: Category[]
    tags: Tag[]
}

export default function EditPostForm({ postId, defaultValues, categories, tags }: EditPostFormProps) {
    const handleSubmit = async (data: PostFormValues) => {
        return updatePostAction(postId, {
            title: data.title,
            content: data.content,
            category: data.category ? Number(data.category) : null,
            tags: data.tags.map(Number),
            status: data.status,
        })
    }

    return (
        <PostForm
            defaultValues={defaultValues}
            categories={categories}
            tags={tags}
            onSubmit={handleSubmit}
            submitLabel="更新する"
        />
    )
}
