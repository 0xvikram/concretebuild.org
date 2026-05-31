import { boolean, pgEnum, pgTable, timestamp, uuid, varchar } from "drizzle-orm/pg-core";

// Define the role enum in the database
export const roleEnum = pgEnum("user_role", [
  "investor",
  "property_owner",
  "moderator",
  "admin",
  "tenant",
]);

export const kycStatusEnum = pgEnum("kyc_status", [
  "none",
  "pending",
  "approved",
  "rejected",
]);

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  walletAddress: varchar("wallet_address"),
  email: varchar("email").notNull().unique(),
  passwordHash: varchar("password_hash"),
  emailVerified: boolean("email_verified").default(false),
  displayName: varchar("display_name"),
  kycStatus: kycStatusEnum("kyc_status").default("none"),
  kycProvider: varchar("kyc_provider"),
  kycReferenceId: varchar("kyc_reference_id"),
  role: roleEnum("role").default("investor").notNull(),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const verificationCodes = pgTable("verification_codes", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: varchar("email").notNull(),
  code: varchar("code", { length: 6 }).notNull(),
  expiresAt: timestamp("expires_at").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
export type UserRole = "investor" | "property_owner" | "moderator" | "admin" | "tenant";
export type KycStatus = "none" | "pending" | "approved" | "rejected";
export type AuthProvider = "google";
