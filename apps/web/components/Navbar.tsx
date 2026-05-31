"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Sun, Moon, Menu, X, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { signOut } from "next-auth/react";
import ThemeToggle from "./ThemeToggle";
import styles from "./Navbar.module.css";

interface NavbarProps {
  session?: any;
}

export default function Navbar({ session }: NavbarProps) {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Determine initial theme on mount
    const savedTheme = localStorage.getItem("concretebuild-theme") as "light" | "dark" | null;
    const initialTheme = savedTheme || (document.documentElement.getAttribute("data-theme") as "light" | "dark") || "dark";
    setTheme(initialTheme);
    document.documentElement.setAttribute("data-theme", initialTheme);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("concretebuild-theme", nextTheme);
  };

  const navLinks = [
    { name: "Marketplace", href: "/marketplace" },
    { name: "How It Works", href: "/#how-it-works" },
    { name: "Token Utility", href: "/#token-utility" },
    { name: "FAQ", href: "/#faq" },
  ];

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""} glass`}>
      <div className={`container ${styles.container}`}>
        <Link href="/" className={styles.logo}>
          {/* Custom 3D Brick SVG Logo */}
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={styles.logoSvg}
          >
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
            <path d="M12 22V12" />
          </svg>
          <span className={styles.logoText}>
            concrete<span>Build</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav}>
          {navLinks.map((link) => (
            <Link key={link.name} href={link.href} className={styles.navLink}>
              {link.name}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />

          {session ? (
            <>
              <Link href="/dashboard" className="btn btn-secondary btn-sm" style={{ marginRight: "0.25rem" }}>
                Dashboard
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="btn btn-brick btn-sm"
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className={styles.navLink} style={{ marginRight: "0.75rem" }}>
                Login
              </Link>
              <Link href="/signup" className="btn btn-brick btn-sm">
                Sign Up
                <ArrowRight size={15} />
              </Link>
            </>
          )}

          <button
            onClick={() => setIsOpen(!isOpen)}
            className={styles.mobileMenuToggle}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className={styles.mobileDrawer}
          >
            <div className={styles.mobileDrawerContent}>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={styles.mobileNavLink}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className={styles.mobileDivider} />
              <div className={styles.mobileDrawerFooter}>
                <button onClick={toggleTheme} className={styles.mobileThemeToggle}>
                  {theme === "dark" ? (
                    <>
                      <Sun size={18} /> Light Mode
                    </>
                  ) : (
                    <>
                      <Moon size={18} /> Dark Mode
                    </>
                  )}
                </button>
                {session ? (
                  <>
                    <Link
                      href="/dashboard"
                      className="btn btn-secondary"
                      onClick={() => setIsOpen(false)}
                    >
                      Dashboard
                    </Link>
                    <button
                      onClick={() => {
                        setIsOpen(false);
                        signOut({ callbackUrl: "/" });
                      }}
                      className="btn btn-brick"
                    >
                      Sign Out
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/login"
                      className="btn btn-secondary"
                      onClick={() => setIsOpen(false)}
                    >
                      Login
                    </Link>
                    <Link
                      href="/signup"
                      className="btn btn-brick"
                      onClick={() => setIsOpen(false)}
                    >
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
