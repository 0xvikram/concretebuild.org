"use client";

import { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./ThemeToggle.module.css";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("concretebuild-theme") as "light" | "dark" | null;
    const initialTheme = savedTheme || (document.documentElement.getAttribute("data-theme") as "light" | "dark") || "dark";
    setTheme(initialTheme);
    document.documentElement.setAttribute("data-theme", initialTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("concretebuild-theme", nextTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      className={styles.themeToggle}
      aria-label="Toggle Theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: theme === "dark" ? 0 : 180 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className={styles.themeIconWrapper}
      >
        {theme === "dark" ? (
          <Moon className={styles.themeIcon} size={18} />
        ) : (
          <Sun className={styles.themeIcon} size={18} />
        )}
      </motion.div>
    </button>
  );
}
