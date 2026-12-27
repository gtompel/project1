import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { STUDIO_LOGIN_PATH } from '@/lib/admin/paths';
import { checkRateLimit, recordFailure, resetRateLimit, loginDelay } from '@/lib/admin/rate-limit';
import { writeAuditEvent } from '@/lib/admin/audit';

export const ADMIN_ROLE = 'admin';

function safeCompare(value: string, expected: string): boolean {
  if (value.length !== expected.length) return false;
  let mismatch = 0;
  for (let i = 0; i < value.length; i += 1) {
    mismatch |= value.charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return mismatch === 0;
}

export const adminAuthOptions: NextAuthOptions = {
  session: {
    strategy: 'jwt',
    maxAge: 60 * 60 * 8,
  },
  pages: {
    signIn: STUDIO_LOGIN_PATH,
    error: STUDIO_LOGIN_PATH,
  },
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        const adminEmail = process.env.ADMIN_EMAIL;
        const passwordHash = process.env.ADMIN_PASSWORD_HASH;

        if (!adminEmail || !passwordHash || !credentials?.email || !credentials?.password) {
          return null;
        }

        const rateKey = credentials.email.toLowerCase();
        const limit = checkRateLimit(rateKey);
        if (!limit.allowed) {
          await writeAuditEvent({
            type: 'login-blocked',
            email: rateKey,
            detail: `retryAfter=${limit.retryAfterSeconds}s`,
          });
          await loginDelay();
          return null;
        }

        const emailMatches = safeCompare(rateKey, adminEmail.toLowerCase());
        const passwordMatches = emailMatches
          ? await bcrypt.compare(credentials.password, passwordHash)
          : false;

        if (!emailMatches || !passwordMatches) {
          recordFailure(rateKey);
          await writeAuditEvent({ type: 'login-failed', email: rateKey });
          await loginDelay();
          return null;
        }

        resetRateLimit(rateKey);
        await writeAuditEvent({ type: 'login-success', email: rateKey });

        return {
          id: 'admin',
          email: adminEmail,
          name: 'Administrator',
          role: ADMIN_ROLE,
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = String(token.role ?? '');
        session.user.id = String(token.id ?? token.sub ?? '');
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
