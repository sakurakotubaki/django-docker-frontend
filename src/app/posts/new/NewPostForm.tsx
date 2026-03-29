'use client'

import PostForm from '@/components/PostForm'
import type { PostFormValues } from '@/components/PostForm'
import type { Category, Tag } from '@/lib/api'
import { createPostAction } from '@/lib/actions'

interface NewPostFormProps {
    categories: Category[]
    tags: Tag[]
}

export default function NewPostForm({ categories, tags }: NewPostFormProps) {
    const handleSubmit = async (data: PostFormValues) => {
        return createPostAction({
            title: data.title,
            content: data.content,
            category: data.category ? Number(data.category) : null,
            tags: data.tags.map(Number),
            status: data.status,
        })
    }

    return (
        <PostForm
            categories={categories}
            tags={tags}
            onSubmit={handleSubmit}
            submitLabel="投稿する"
        />
    )
}
