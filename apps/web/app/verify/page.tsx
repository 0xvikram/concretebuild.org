"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Mail } from "lucide-react";
import { motion } from "framer-motion";
import ThemeToggle from "../../components/ThemeToggle";
import styles from "../(auth)/login/Auth.module.css";

function VerifyContent() {
  const [code, setCode] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [resending, setResending] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email");

  useEffect(() => {
    if (!email) {
      router.push("/signup");
    }
  }, [email, router]);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Verification failed");
        setIsLoading(false);
        return;
      }

      setSuccess(true);
      setTimeout(() => router.push("/login"), 2000);
    } catch (err) {
      setError("Something went wrong");
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setResending(true);
    setError("");

    try {
      const res = await fetch("/api/auth/resend-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        setError("Failed to resend code");
      }
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setResending(false);
    }
  };

  if (!email) return null;

  return (
    <div className={styles.authWrapper}>
      <div className={styles.bgGlow} />
      <div className={styles.bgGlowSecondary} />
      <div className="bg-grid" />

      <header className={styles.authHeader}>
        <Link href="/signup" className={styles.backLink}>
          <ArrowLeft size={16} />
          <span>Back to Signup</span>
        </Link>
        <ThemeToggle />
      </header>

      <main className={styles.authMain}>
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={styles.authCard}
        >
          <div className={styles.logoWrapper}>
            <Mail size={32} style={{ color: "var(--brick-primary)" }} />
          </div>

          <div className={styles.authCardHeader}>
            <h2>Verify your email</h2>
            <p>We sent a 6-digit code to <strong>{email}</strong></p>
          </div>

          {success ? (
            <div style={{ textAlign: "center", color: "var(--brick-primary)" }}>
              <p>✓ Email verified! Redirecting to login...</p>
            </div>
          ) : (
            <div className={styles.actions}>
              <form onSubmit={handleVerify} style={{ width: "100%" }}>
                <input
                  type="text"
                  placeholder="Enter 6-digit code"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  required
                  maxLength={6}
                  className={styles.input}
                  style={{ textAlign: "center", fontSize: "1.5rem", letterSpacing: "0.5rem" }}
                />
                {error && <p className={styles.error}>{error}</p>}
                <button type="submit" disabled={isLoading} className={styles.primaryBtn}>
                  {isLoading ? <div className={styles.spinner} /> : "Verify Email"}
                </button>
              </form>

              <div className={styles.authCardFooter} style={{ marginTop: "1rem" }}>
                <div className={styles.toggleAuth}>
                  <span>Didn't receive the code? </span>
                  <button
                    onClick={handleResend}
                    disabled={resending}
                    style={{ background: "none", border: "none", color: "var(--brick-primary)", cursor: "pointer" }}
                  >
                    {resending ? "Sending..." : "Resend"}
                  </button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </main>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense fallback={
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--background)",
        color: "var(--foreground)",
        fontFamily: "var(--font-geist-sans), sans-serif"
      }}>
        Loading...
      </div>
    }>
      <VerifyContent />
    </Suspense>
  );
}
