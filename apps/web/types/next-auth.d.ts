import NextAuth, { type DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "investor" | "property_owner" | "moderator" | "admin" | "tenant";
      walletAddress: string | null;
    } & DefaultSession["user"];
  }

  interface User {
    id?: string;
    role?: "investor" | "property_owner" | "moderator" | "admin" | "tenant";
    walletAddress?: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    role?: "investor" | "property_owner" | "moderator" | "admin" | "tenant";
    walletAddress?: string | null;
  }
}
