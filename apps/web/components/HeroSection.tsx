"use client";

import Link from "next/link";
import { ArrowRight, Play, TrendingUp, ShieldCheck, DollarSign } from "lucide-react";
import { motion } from "framer-motion";
import styles from "./HeroSection.module.css";

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section className={`section ${styles.heroSection}`}>
      <div className="bg-grid" />
      <div className="radial-glow" style={{ top: "-10%", left: "50%", transform: "translateX(-50%)" }} />

      <div className={`container ${styles.container}`}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className={styles.content}
        >
          <motion.div variants={itemVariants} className={styles.announcement}>
            <span className="badge badge-brick">New Asset Class</span>
            <span className={styles.announcementText}>Austin Commercial Tower launch starting June 1st</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className={styles.title}>
            Invest in Real Estate.<br />
            <span>Brick by Brick.</span>
          </motion.h1>

          <motion.p variants={itemVariants} className={styles.description}>
            Own fractional real estate tokens (Bricks) backed by physical properties.
            Invest with as little as <strong>$50</strong>, collect rental yields paid out
            <strong> daily</strong>, and trade your shares 24/7 with zero lock-up periods.
          </motion.p>

          <motion.div variants={itemVariants} className={styles.ctas}>
            <Link href="#marketplace" className="btn btn-brick btn-lg">
              Browse Marketplace
              <ArrowRight size={18} />
            </Link>
            <Link href="#how-it-works" className="btn btn-secondary btn-lg">
              <Play size={16} fill="currentColor" style={{ marginRight: "0.25rem" }} />
              How It Works
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className={styles.featuresList}>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <DollarSign size={20} />
              </div>
              <div>
                <h4>Daily Returns</h4>
                <p>Rental yields credited in real-time every 24 hours</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <TrendingUp size={20} />
              </div>
              <div>
                <h4>Instant Liquidity</h4>
                <p>Sell shares back to the secondary market instantly</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <ShieldCheck size={20} />
              </div>
              <div>
                <h4>Fully Securitized</h4>
                <p>Direct equity backed by LLC structures and smart contracts</p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Visual Showcase - Floating Interactive Cards representing real estate */}
        <div className={styles.visualContainer}>
          <div className={styles.brickStack}>
            {/* Base grid representation */}
            <div className={styles.gridBase} />

            {/* Floating building block representing tokenized asset */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: [0, -10, 0] }}
              transition={{
                y: { repeat: Infinity, duration: 6, ease: "easeInOut" },
                opacity: { duration: 1 },
              }}
              className={styles.floatingCard}
            >
              <div className={styles.cardHeader}>
                <span className={styles.cardTag}>RESIDENTIAL</span>
                <span className={styles.cardStatus}>Active</span>
              </div>
              <h3>Brooklyn Townhouse</h3>
              <p className={styles.cardLocation}>Brooklyn, NY</p>
              
              <div className={styles.cardStats}>
                <div>
                  <span className={styles.label}>Brick Price</span>
                  <span className={styles.value}>$50.00</span>
                </div>
                <div>
                  <span className={styles.label}>Target Yield</span>
                  <span className={`${styles.value} ${styles.green}`}>8.92%</span>
                </div>
              </div>

              <div className={styles.loadingBar}>
                <div className={styles.progress} style={{ width: "78%" }} />
              </div>
              <div className={styles.progressLabels}>
                <span>78% Funded</span>
                <span>$420,000 / $538,000</span>
              </div>
            </motion.div>

            {/* Accent floating brick card */}
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: [0, 12, 0] }}
              transition={{
                y: { repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 },
                opacity: { duration: 1, delay: 0.3 },
              }}
              className={`${styles.floatingCard} ${styles.floatingCardSecondary}`}
            >
              <div className={styles.cardHeader}>
                <span className={styles.cardTag}>COMMERCIAL</span>
              </div>
              <h3>Austin Office Tower</h3>
              <p className={styles.cardLocation}>Austin, TX</p>

              <div className={styles.cardStats}>
                <div>
                  <span className={styles.label}>Est. IRR</span>
                  <span className={`${styles.value} ${styles.green}`}>12.45%</span>
                </div>
                <div>
                  <span className={styles.label}>Daily Rent</span>
                  <span className={styles.value}>$0.14/brick</span>
                </div>
              </div>
            </motion.div>

            {/* Glowing orb element */}
            <div className={styles.glowOrb} />
          </div>
        </div>
      </div>
    </section>
  );
}
