"use client";

import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <div className={styles.notFoundPage}>
      {/* Dynamic Background Layout */}
      <div className={styles.bgGrid} />
      <div className={styles.radialGlow} />

      {/* Main glass card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={styles.card404}
      >
        {/* Floating animated logo */}
        <div className={styles.visualWrapper}>
          <div className={styles.logoGlow} />
          <motion.div
            animate={{
              y: [0, -8, 0],
              rotateY: [0, 180, 360],
            }}
            transition={{
              y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
              rotateY: { repeat: Infinity, duration: 10, ease: "linear" },
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={styles.visualSvg}
            >
              <path d="M12 2L2 7l10 5 10-5-10-5z" />
              <path d="M2 17l10 5 10-5" />
              <path d="M2 12l10 5 10-5" />
              <path d="M12 22V12" />
            </svg>
          </motion.div>
        </div>

        <div>
          <span className={styles.code404}>404</span>
          <h1 className={styles.title}>Foundation Not Found</h1>
        </div>

        <p className={styles.description}>
          The property asset, listing, or page you are looking for has been moved, tokenized, or does not exist in our registry.
        </p>

        {/* Call to action buttons */}
        <div className={styles.btnGroup}>
          <Link href="/" className={`btn btn-brick ${styles.btnFull}`}>
            <ArrowLeft size={16} />
            Back to Home
          </Link>
          <Link href="/marketplace" className={`btn btn-secondary ${styles.btnFull}`}>
            <Search size={16} />
            Explore Properties
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
