import NextAuth from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'

const handler = NextAuth({
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || 'dummy-client-id',
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || 'dummy-client-secret',
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }: any) {
      console.log('🔍 Google sign in attempt:', { user: user.email, provider: account?.provider })
      return true
    },
    async session({ session, token }: any) {
      console.log('🔍 Google session callback:', { user: session.user?.email })
      return session
    },
  },
  pages: {
    signIn: '/',
  },
  session: {
    strategy: 'jwt' as const,
  },
  debug: true,
})

export { handler as GET, handler as POST }
