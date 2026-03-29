'use server'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

const API_URL = 'http://localhost:8000'

// ===== Types =====

export interface Author {
    id: number
    username: string
}

export interface Category {
    id: number
    name: string
    slug: string
}

export interface Tag {
    id: number
    name: string
    slug: string
}

export interface Post {
    id: number
    title: string
    content: string
    author: Author
    category: Category | null
    tags: Tag[]
    status: 'draft' | 'published'
    created_at: string
    updated_at: string
}

export interface PaginatedResponse<T> {
    count: number
    next: string | null
    previous: string | null
    results: T[]
}

export interface ApiError {
    status: number
    message: string
    detail?: Record<string, string[]>
}

// ===== Helpers =====

async function getAuthHeaders(): Promise<HeadersInit> {
    const cookieStore = await cookies()
    const token = cookieStore.get('access_token')?.value
    const headers: HeadersInit = {
        'Content-Type': 'application/json',
    }
    if (token) {
        headers['Authorization'] = `Bearer ${token}`
    }
    return headers
}

async function handleResponse<T>(response: Response): Promise<T> {
    if (response.status === 401) {
        redirect('/login')
    }

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        const messages: Record<number, string> = {
            403: '権限がありません',
            404: '投稿が見つかりません',
            500: 'サーバーエラーが発生しました',
        }
        const error: ApiError = {
            status: response.status,
            message: messages[response.status] || `エラーが発生しました (${response.status})`,
            detail: errorData,
        }
        throw error
    }

    if (response.status === 204) {
        return undefined as T
    }

    return response.json()
}

// Convert Django API response (body) to frontend format (content)
interface ApiPost {
    id: number
    title: string
    body: string
    author: Author
    category: Category | null
    tags: Tag[]
    status: 'draft' | 'published'
    created_at: string
    updated_at: string
}

function transformPost(apiPost: ApiPost): Post {
    return {
        ...apiPost,
        content: apiPost.body,
    }
}

function transformPaginatedPosts(response: PaginatedResponse<ApiPost>): PaginatedResponse<Post> {
    return {
        ...response,
        results: response.results.map(transformPost),
    }
}

// ===== Posts API =====

export async function fetchPosts(page = 1): Promise<PaginatedResponse<Post>> {
    const headers = await getAuthHeaders()
    const response = await fetch(`${API_URL}/api/posts/?page=${page}`, {
        headers,
        cache: 'no-store',
    })
    const data = await handleResponse<PaginatedResponse<ApiPost>>(response)
    return transformPaginatedPosts(data)
}

export async function fetchPost(id: number): Promise<Post> {
    const headers = await getAuthHeaders()
    const response = await fetch(`${API_URL}/api/posts/${id}/`, {
        headers,
        cache: 'no-store',
    })
    const data = await handleResponse<ApiPost>(response)
    return transformPost(data)
}

export async function createPost(data: {
    title: string
    content: string
    category?: number | null
    tags?: number[]
    status?: 'draft' | 'published'
}): Promise<Post> {
    const headers = await getAuthHeaders()
    // Django API uses 'body' field instead of 'content'
    const apiData = {
        title: data.title,
        body: data.content,
        category: data.category,
        tags: data.tags,
        status: data.status,
    }
    const response = await fetch(`${API_URL}/api/posts/`, {
        method: 'POST',
        headers,
        body: JSON.stringify(apiData),
    })
    const result = await handleResponse<ApiPost>(response)
    return transformPost(result)
}

export async function updatePost(
    id: number,
    data: {
        title?: string
        content?: string
        category?: number | null
        tags?: number[]
        status?: 'draft' | 'published'
    }
): Promise<Post> {
    const headers = await getAuthHeaders()
    // Django API uses 'body' field instead of 'content'
    const apiData: Record<string, unknown> = {}
    if (data.title !== undefined) apiData.title = data.title
    if (data.content !== undefined) apiData.body = data.content
    if (data.category !== undefined) apiData.category = data.category
    if (data.tags !== undefined) apiData.tags = data.tags
    if (data.status !== undefined) apiData.status = data.status

    const response = await fetch(`${API_URL}/api/posts/${id}/`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify(apiData),
    })
    const result = await handleResponse<ApiPost>(response)
    return transformPost(result)
}

export async function deletePost(id: number): Promise<void> {
    const headers = await getAuthHeaders()
    const response = await fetch(`${API_URL}/api/posts/${id}/`, {
        method: 'DELETE',
        headers,
    })
    return handleResponse<void>(response)
}

export async function fetchMyPosts(page = 1): Promise<PaginatedResponse<Post>> {
    const headers = await getAuthHeaders()
    const response = await fetch(`${API_URL}/api/posts/my_posts/?page=${page}`, {
        headers,
        cache: 'no-store',
    })
    const data = await handleResponse<PaginatedResponse<ApiPost>>(response)
    return transformPaginatedPosts(data)
}

export async function fetchCategories(): Promise<Category[]> {
    const headers = await getAuthHeaders()
    const response = await fetch(`${API_URL}/api/categories/`, {
        headers,
        cache: 'no-store',
    })
    const data = await handleResponse<Category[] | PaginatedResponse<Category>>(response)
    return Array.isArray(data) ? data : data.results
}

export async function fetchTags(): Promise<Tag[]> {
    const headers = await getAuthHeaders()
    const response = await fetch(`${API_URL}/api/tags/`, {
        headers,
        cache: 'no-store',
    })
    const data = await handleResponse<Tag[] | PaginatedResponse<Tag>>(response)
    return Array.isArray(data) ? data : data.results
}
