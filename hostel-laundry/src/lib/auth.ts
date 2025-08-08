import type { NextAuthOptions } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { prisma } from './prisma';
import bcrypt from 'bcrypt';
import { getServerSession } from 'next-auth/next';

export const authOptions: NextAuthOptions = {
  session: { strategy: 'jwt' },
  providers: [
    Credentials({
      name: 'Credentials',
      credentials: {
        registrationNo: { label: 'Registration Number', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.registrationNo || !credentials?.password) return null;
        const user = await prisma.user.findUnique({ where: { registrationNo: credentials.registrationNo } });
        if (!user) return null;
        const ok = await bcrypt.compare(credentials.password, user.hashedPassword);
        if (!ok) return null;
        return { id: user.id, name: user.name, email: user.email ?? undefined, role: (user as any).role, registrationNo: user.registrationNo } as any;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        (token as any).role = (user as any).role;
        (token as any).registrationNo = (user as any).registrationNo;
        token.sub = (user as any).id;
      }
      return token;
    },
    async session({ session, token }) {
      (session as any).user.id = token.sub;
      (session as any).user.role = (token as any).role;
      (session as any).user.registrationNo = (token as any).registrationNo;
      return session as any;
    },
  },
};

export async function getSession() {
  return getServerSession(authOptions);
}
