"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn, useSession } from "next-auth/react";
import { ArrowLeft, Shield } from "lucide-react";
import { motion } from "framer-motion";
import ThemeToggle from "../../../components/ThemeToggle";
import styles from "../login/Auth.module.css";

export default function SignupPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  const { data: session } = useSession();

  useEffect(() => {
    if (session) {
      router.push("/dashboard");
    }
  }, [session, router]);

  const handleEmailSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, displayName }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        setIsLoading(false);
        return;
      }

      router.push(`/verify?email=${encodeURIComponent(email)}`);
    } catch (err) {
      setError("Something went wrong");
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setIsLoading(true);
    try {
      await signIn("google", { callbackUrl: "/dashboard" });
    } catch (error) {
      console.error("Sign-up failed:", error);
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.authWrapper}>
      {/* Background Orbs */}
      <div className={styles.bgGlow} />
      <div className={styles.bgGlowSecondary} />
      <div className="bg-grid" />

      {/* Mini Auth Header */}
      <header className={styles.authHeader}>
        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={16} />
          <span>Back to Home</span>
        </Link>
        <ThemeToggle />
      </header>

      {/* Main Container */}
      <main className={styles.authMain}>
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={styles.authCard}
        >
          {/* Logo */}
          <div className={styles.logoWrapper}>
            <svg viewBox="0 0 24 24" width="32" height="32" className={styles.logoSvg}>
              <path d="M12 2L2 7l10 5 10-5-10-5z" fill="var(--brick-primary)" />
              <path d="M2 17l10 5 10-5" stroke="var(--brick-primary)" strokeWidth="2" fill="none" />
              <path d="M2 12l10 5 10-5" stroke="var(--brick-primary)" strokeWidth="2" fill="none" />
            </svg>
            <span className={styles.logoText}>
              concrete<span>Build</span>
            </span>
          </div>

          {/* Heading */}
          <div className={styles.authCardHeader}>
            <h2>Start building wealth through tokenized real estate</h2>
            <p>Own physical property shares starting at just $50, collect daily rent, and trade with instant liquidity.</p>
          </div>

          {/* Login Action */}
          <div className={styles.actions}>
            <form onSubmit={handleEmailSignup} style={{ width: "100%" }}>
              <input
                type="text"
                placeholder="Display Name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className={styles.input}
              />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={styles.input}
              />
              <input
                type="password"
                placeholder="Password (min 8 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
                className={styles.input}
              />
              {error && <p className={styles.error}>{error}</p>}
              <button type="submit" disabled={isLoading} className={styles.primaryBtn}>
                {isLoading ? <div className={styles.spinner} /> : "Create Account"}
              </button>
            </form>

            <div className={styles.divider}>
              <span>or</span>
            </div>

            <button
              onClick={handleGoogleSignup}
              disabled={isLoading}
              className={styles.googleBtn}
            >
              {isLoading ? (
                <div className={styles.spinner} />
              ) : (
                <svg viewBox="0 0 24 24" width="18" height="18" className={styles.googleIcon}>
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    fill="#EA4335"
                  />
                </svg>
              )}
              <span>{isLoading ? "Creating account..." : "Sign up with Google"}</span>
            </button>
          </div>

          {/* Footer Info */}
          <div className={styles.authCardFooter}>
            <div className={styles.complianceNote} style={{ fontSize: "0.68rem" }}>
              <Shield size={12} style={{ flexShrink: 0 }} />
              <span>By signing up, you agree to the Terms of Service & Privacy Policy. Fractional assets represent legal series LLC membership units.</span>
            </div>
            <div className={styles.toggleAuth}>
              <span>Already have an account? </span>
              <Link href="/login">Log in</Link>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
