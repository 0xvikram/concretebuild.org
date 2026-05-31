import { NextRequest, NextResponse } from "next/server";
import { db, users, verificationCodes } from "../../../../lib/db";
import { eq } from "drizzle-orm";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email required" }, { status: 400 });
    }

    // Check if user exists
    const user = await db.query.users.findFirst({
      where: eq(users.email, email),
    });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (user.emailVerified) {
      return NextResponse.json({ error: "Email already verified" }, { status: 400 });
    }

    // Delete old codes
    await db.delete(verificationCodes).where(eq(verificationCodes.email, email));

    // Generate new code
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    await db.insert(verificationCodes).values({
      email,
      code,
      expiresAt,
    });

    // Send email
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
      subject: "Your new verification code",
      html: `
        <h2>concreteBuild Verification</h2>
        <p>Your new verification code is: <strong>${code}</strong></p>
        <p>This code expires in 15 minutes.</p>
      `,
    });

    return NextResponse.json({ message: "Verification code resent" }, { status: 200 });
  } catch (error) {
    console.error("Resend error:", error);
    return NextResponse.json({ error: "Failed to resend code" }, { status: 500 });
  }
}
