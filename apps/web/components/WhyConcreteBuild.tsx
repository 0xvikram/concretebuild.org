"use client";

import { motion } from "framer-motion";
import { Clock, Users, Shield, Landmark, Award, Zap } from "lucide-react";
import styles from "./WhyConcreteBuild.module.css";

export default function WhyConcreteBuild() {
  const benefits = [
    {
      icon: <Clock size={22} />,
      title: "Daily Rental Returns",
      description:
        "Forget waiting weeks or months. Rental income is calculated to the second and sent straight to your dashboard daily, giving you immediate cash flow.",
    },
    {
      icon: <Users size={22} />,
      title: "Democratic Access",
      description:
        "Skip the typical $50k down payment requirements. Buy real estate shares (Bricks) starting at just $50, allowing you to diversify across multiple properties.",
    },
    {
      icon: <Shield size={22} />,
      title: "Asset-Backed LLCs",
      description:
        "Every token corresponds to direct equity in an individual LLC structure that holds the physical deed, legally securing your ownership stake.",
    },
    {
      icon: <Landmark size={22} />,
      title: "24/7 Instant Liquidity",
      description:
        "Traditional real estate takes months to sell. List and trade your Bricks on our secondary marketplace anytime with zero lockout periods or exit fees.",
    },
    {
      icon: <Award size={22} />,
      title: "Fully Passive Ownership",
      description:
        "We handle property maintenance, tenant relationships, rent collections, and legal compliance. You earn yield while professional managers run the asset.",
    },
    {
      icon: <Zap size={22} />,
      title: "Smart Contract Escrow",
      description:
        "Fund transfers and distributions are automated via secure blockchain smart contracts, eliminating expensive broker markups and escrow delays.",
    },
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
    <section className={styles.benefitsSection}>
      <div className="container">
        <div className={styles.header}>
          <span className="badge badge-brick">Platform Advantages</span>
          <h2>Why Invest with concreteBuild?</h2>
          <p>
            We merge traditional real estate security with modern digital efficiency,
            removing high costs, illiquidity, and management hassles.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className={styles.grid}
        >
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={styles.benefitCard}
              whileHover={{ y: -5 }}
            >
              <div className={styles.iconBox}>{benefit.icon}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
