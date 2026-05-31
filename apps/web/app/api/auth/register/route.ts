import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcrypt";
import { db, users, verificationCodes } from "../../../../lib/db";
import { eq } from "drizzle-orm";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { email, password, displayName } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    }

    // Check if user already exists
    const existingUser = await db.query.users.findFirst({
      where: eq(users.email, email),
    });

    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Generate 6-digit code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes

    // Store verification code
    await db.insert(verificationCodes).values({
      email,
      code,
      expiresAt,
    });

    // Create unverified user
    await db.insert(users).values({
      email,
      passwordHash,
      displayName: displayName || "",
      emailVerified: false,
      role: "investor",
    });

    // Send verification email
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_FROM || "noreply@concretebuild.org",
      to: email,
      subject: "Verify your concreteBuild account",
      html: `
        <h2>Welcome to concreteBuild!</h2>
        <p>Your verification code is: <strong>${code}</strong></p>
        <p>This code expires in 15 minutes.</p>
      `,
    });

    return NextResponse.json({ message: "Verification code sent" }, { status: 201 });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
