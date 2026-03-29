import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function proxy(request: NextRequest) {
  const accessToken = request.cookies.get('access_token')
  const { pathname } = request.nextUrl

  // If accessing dashboard without token, redirect to login
  if (pathname.startsWith('/dashboard') && !accessToken) {
    const url = new URL('/login', request.url)
    return NextResponse.redirect(url)
  }

  // If accessing login with token, redirect to dashboard
  if (pathname === '/login' && accessToken) {
    const url = new URL('/dashboard', request.url)
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/dashboard/:path*', '/login'],
}
