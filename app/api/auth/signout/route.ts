import { NextResponse } from 'next/server'
import { clearAuthCookie } from '@/lib/auth'

export async function POST() {
  try {
    // Create response
    const response = NextResponse.json(
      { message: 'Sign out successful' },
      { status: 200 }
    )

    // Clear auth cookie
    response.headers.set('Set-Cookie', clearAuthCookie())

    return response
  } catch (error) {
    console.error('Signout error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
