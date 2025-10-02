"use client"

import React, { createContext, useContext, useEffect, useState } from 'react'
import { useSession, signIn as nextAuthSignIn, signOut as nextAuthSignOut } from 'next-auth/react'

interface User {
  id: string
  name: string
  email: string
  createdAt: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signUp: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signInWithGoogle: () => Promise<void>
  signOut: () => Promise<void>
  checkAuth: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { data: session, status } = useSession()

  // Check if user is authenticated on app load
  useEffect(() => {
    checkAuth()
  }, [])

  // Watch for NextAuth session changes
  useEffect(() => {
    if (status === 'loading') {
      setIsLoading(true)
      return
    }
    
    if (session?.user) {
      setUser({
        id: (session.user as any).id || '',
        name: session.user.name || '',
        email: session.user.email || '',
        createdAt: new Date().toISOString()
      })
    } else {
      setUser(null)
    }
    
    setIsLoading(false)
  }, [session, status])

  const checkAuth = async () => {
    try {
      // Check NextAuth session first
      if (session?.user) {
        setUser({
          id: (session.user as any).id || '',
          name: session.user.name || '',
          email: session.user.email || '',
          createdAt: new Date().toISOString()
        })
        setIsLoading(false)
        return
      }
  
      // Fallback to your custom auth check
      const response = await fetch('/api/auth/me', {
        credentials: 'include'
      })
      
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      } else {
        setUser(null)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      setUser(null)
    } finally {
      setIsLoading(false)
    }
  }
  
  // Add useEffect to watch for session changes:
  useEffect(() => {
    if (status === 'loading') {
      setIsLoading(true)
      return
    }
    
    if (session?.user) {
      setUser({
        id: (session.user as any).id || '',
        name: session.user.name || '',
        email: session.user.email || '',
        createdAt: new Date().toISOString()
      })
    } else {
      setUser(null)
    }
    
    setIsLoading(false)
  }, [session, status])

  const signIn = async (email: string, password: string) => {
    try {
      const response = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (response.ok) {
        setUser(data.user)
        return { success: true }
      } else {
        return { success: false, error: data.error }
      }
    } catch (error) {
      return { success: false, error: 'Network error' }
    }
  }

  const signUp = async (name: string, email: string, password: string) => {
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify({ name, email, password }),
      })

      const data = await response.json()

      if (response.ok) {
        setUser(data.user)
        return { success: true }
      } else {
        return { success: false, error: data.error }
      }
    } catch (error) {
      return { success: false, error: 'Network error' }
    }
  }

  const signInWithGoogle = async () => {
    try {
      await nextAuthSignIn('google', { callbackUrl: '/' })
    } catch (error) {
      console.error('Google sign-in error:', error)
    }
  }

  const signOut = async () => {
    try {
      // Sign out from NextAuth if user was signed in with Google
      if (session) {
        await nextAuthSignOut({ callbackUrl: '/' })
      } else {
        // Sign out from custom auth
        await fetch('/api/auth/signout', {
          method: 'POST',
          credentials: 'include',
        })
      }
    } catch (error) {
      console.error('Signout error:', error)
    } finally {
      setUser(null)
    }
  }

  const value = {
    user,
    isLoading,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
    checkAuth,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
