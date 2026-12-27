import { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcryptjs"
import { db } from "@fit/lib/db"

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/demo/fitportal/login",
  },
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const user = await db.user.findUnique({
          where: {
            email: credentials.email,
          },
        })

        if (!user || !user.password) {
          return null
        }

        const isPasswordValid = await bcrypt.compare(credentials.password, String(user.password))
        if (!isPasswordValid) {
          return null
        }

        return {
          id: String(user.id),
          email: user.email ? String(user.email) : null,
          name: user.name ? String(user.name) : null,
          image: user.image ? String(user.image) : null,
          role: String(user.role),
        }
      },
    }),
  ],
  callbacks: {
    async session({ token, session }) {
      if (token && session.user) {
        session.user.id = String(token.id ?? "")
        session.user.name = token.name
        session.user.email = token.email
        session.user.image = token.picture
        session.user.role = String(token.role ?? "USER")
      }
      return session
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
        token.role = (user as { role?: string }).role
      }
      return token
    },
  },
  secret: process.env.NEXTAUTH_SECRET || "fitportal-demo-secret",
}
