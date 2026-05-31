import NextAuth, { type NextAuthResult } from "next-auth";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import { db, users } from "./lib/db";
import { eq } from "drizzle-orm";

const nextAuth = NextAuth({
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await db.query.users.findFirst({
          where: eq(users.email, credentials.email as string),
        });

        if (!user?.passwordHash) return null;
        if (!user.emailVerified) return null;

        const valid = await bcrypt.compare(credentials.password as string, user.passwordHash);
        if (!valid) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.displayName,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async signIn({ user, account }) {
      if (!user.email) return false;

      try {
        // Check if user exists in the database
        const existingUser = await db.query.users.findFirst({
          where: eq(users.email, user.email),
        });

        // For Google OAuth, create user if doesn't exist
        if (account?.provider === "google" && !existingUser) {
          await db.insert(users).values({
            email: user.email,
            displayName: user.name || "",
            emailVerified: true, // Google emails are pre-verified
            role: "investor",
          });
        }

        // For credentials, user must exist and be verified (handled in authorize)
        return true;
      } catch (error) {
        console.error("Database error in signIn callback:", error);
        return false;
      }
    },
    async jwt({ token, user }) {
      // Fetch user data from DB to store in token upon login
      if (token.email) {
        try {
          const dbUser = await db.query.users.findFirst({
            where: eq(users.email, token.email),
          });
          if (dbUser) {
            token.id = dbUser.id;
            token.role = dbUser.role;
            token.walletAddress = dbUser.walletAddress;
          }
        } catch (error) {
          console.error("Database error in jwt callback:", error);
        }
      }
      return token;
    },
    async session({ session, token }) {
      // Map stored JWT token details to active session
      if (token && session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as any;
        session.user.walletAddress = token.walletAddress as string | null;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
    signOut: "/",
    error: "/login",
  },
});

export const handlers: NextAuthResult["handlers"] = nextAuth.handlers;
export const auth: NextAuthResult["auth"] = nextAuth.auth;
export const signIn: NextAuthResult["signIn"] = nextAuth.signIn;
export const signOut: NextAuthResult["signOut"] = nextAuth.signOut;
