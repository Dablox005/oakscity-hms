import { NextAuthOptions } from 'next-auth';
import { SanityAdapter } from 'next-auth-sanity';
import GithubProvider from 'next-auth/providers/github';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import crypto from 'crypto';
import { sanityClientWrite, sanityClient } from './sanity';

export const authOptions: NextAuthOptions = {
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
    }),
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: 'Credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        // 1. Fetch user from Sanity
        const user = await sanityClient.fetch(
          `*[_type == "user" && email == $email][0]`,
          { email: credentials.email.toLowerCase() } // Ensure consistent casing
        );

        // 2. Validate user and password structure
        if (!user || !user.password || !user.password.includes(':')) {
          console.error("Auth failed: User not found or invalid password format.");
          return null;
        }

        // 3. Verify password
        const [salt, storedKey] = user.password.split(':');
        const derivedKey = crypto.scryptSync(credentials.password, salt, 64).toString('hex');

        if (storedKey === derivedKey) {
          // Return an object that matches the shape of a NextAuth user
          return { id: user._id, name: user.name, email: user.email };
        }

        console.error("Auth failed: Incorrect password.");
        return null;
      }
    }),
  ],

  pages: {
    signIn: '/auth',
  },
  
  session: {
    strategy: 'jwt', // Important: keep this for standard API routes
  },
  
  adapter: SanityAdapter(sanityClientWrite as any),
  secret: process.env.NEXTAUTH_SECRET,

  callbacks: {
    async session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = token.id as string;
      }
      return session;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
  },
};