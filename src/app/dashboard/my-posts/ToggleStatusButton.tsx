'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

interface ToggleStatusButtonProps {
    postId: number
    currentStatus: 'draft' | 'published'
}

export default function ToggleStatusButton({ postId, currentStatus }: ToggleStatusButtonProps) {
    const [isUpdating, setIsUpdating] = useState(false)
    const router = useRouter()

    const handleToggle = async () => {
        setIsUpdating(true)
        try {
            const { togglePostStatus } = await import('@/lib/actions')
            await togglePostStatus(postId, currentStatus === 'published' ? 'draft' : 'published')
            router.refresh()
        } finally {
            setIsUpdating(false)
        }
    }

    return (
        <button
            onClick={handleToggle}
            disabled={isUpdating}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-full transition-all disabled:opacity-50 ${currentStatus === 'published'
                    ? 'text-emerald-300 bg-emerald-500/20 hover:bg-emerald-500/30'
                    : 'text-amber-300 bg-amber-500/20 hover:bg-amber-500/30'
                }`}
        >
            <span className={`h-1.5 w-1.5 rounded-full ${currentStatus === 'published' ? 'bg-emerald-400' : 'bg-amber-400'
                }`} />
            {isUpdating ? '更新中...' : currentStatus === 'published' ? '公開' : '下書き'}
        </button>
    )
}
