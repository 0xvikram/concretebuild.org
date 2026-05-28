"use client";

import { motion } from "framer-motion";
import styles from "./StatsSection.module.css";

export default function StatsSection() {
  const stats = [
    { value: "$142,850,000+", label: "Property Value Tokenized" },
    { value: "$4,821,390+", label: "Rental Dividends Paid" },
    { value: "48,290+", label: "Active Investors" },
    { value: "100%", label: "Asset-Backed Security" },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section className={styles.statsSection}>
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className={styles.grid}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={styles.statCard}
              whileHover={{ y: -5 }}
            >
              <div className={styles.valueWrapper}>
                <span className={styles.value}>{stat.value}</span>
                <div className={styles.accentBar} />
              </div>
              <span className={styles.label}>{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
