import Link from 'next/link'

interface PaginationProps {
    currentPage: number
    totalPages: number
    basePath: string
}

export default function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
    if (totalPages <= 1) return null

    const pages: (number | '...')[] = []
    if (totalPages <= 7) {
        for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
        pages.push(1)
        if (currentPage > 3) pages.push('...')
        for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) {
            pages.push(i)
        }
        if (currentPage < totalPages - 2) pages.push('...')
        pages.push(totalPages)
    }

    return (
        <nav className="flex items-center justify-center gap-1.5">
            {/* Previous */}
            {currentPage > 1 ? (
                <Link
                    href={`${basePath}?page=${currentPage - 1}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg glass text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </Link>
            ) : (
                <span className="flex h-9 w-9 items-center justify-center rounded-lg text-white/20">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </span>
            )}

            {/* Page numbers */}
            {pages.map((page, i) =>
                page === '...' ? (
                    <span key={`ellipsis-${i}`} className="flex h-9 w-9 items-center justify-center text-sm text-white/30">
                        …
                    </span>
                ) : page === currentPage ? (
                    <span
                        key={page}
                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500/30 text-sm font-semibold text-brand-200 border border-brand-400/30"
                    >
                        {page}
                    </span>
                ) : (
                    <Link
                        key={page}
                        href={`${basePath}?page=${page}`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg glass text-sm text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                    >
                        {page}
                    </Link>
                )
            )}

            {/* Next */}
            {currentPage < totalPages ? (
                <Link
                    href={`${basePath}?page=${currentPage + 1}`}
                    className="flex h-9 w-9 items-center justify-center rounded-lg glass text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                >
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </Link>
            ) : (
                <span className="flex h-9 w-9 items-center justify-center rounded-lg text-white/20">
                    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </span>
            )}
        </nav>
    )
}
