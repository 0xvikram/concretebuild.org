"use client";

import { motion } from "framer-motion";
import { Search, Key, Wallet, Landmark } from "lucide-react";
import styles from "./HowItWorks.module.css";

export default function HowItWorks() {
  const steps = [
    {
      no: "01",
      icon: <Search size={24} />,
      title: "Select Vetted Properties",
      description:
        "Browse institutional-grade real estate assets. View certified appraisals, independent property inspections, and full historical financial records before investing.",
    },
    {
      no: "02",
      icon: <Key size={24} />,
      title: "Purchase Bricks",
      description:
        "Buy property shares (Bricks) starting at just $50. Invest instantly using bank transfer, credit card, or popular cryptocurrencies under legally secure structures.",
    },
    {
      no: "03",
      icon: <Wallet size={24} />,
      title: "Collect Daily Payouts",
      description:
        "Earn rental distributions credited to your wallet in real-time every 24 hours. Withdraw your earnings immediately or compound them back into other active properties.",
    },
    {
      no: "04",
      icon: <Landmark size={24} />,
      title: "Trade & Exit Anytime",
      description:
        "Never worry about 5-year holding periods. List your Bricks for sale on our liquid 24/7 secondary marketplace and cash out instantly with no penalty fees.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section id="how-it-works" className={`section ${styles.howItWorks}`}>
      <div className="bg-grid" />
      
      <div className="container">
        <div className={styles.sectionHeader}>
          <span className="badge badge-brick">Easy Onboarding</span>
          <h2>How concreteBuild Works</h2>
          <p>
            Real estate investing simplified into four intuitive stages, bypassing
            expensive fees, red tape, and lengthy wait times.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className={styles.stepsGrid}
        >
          {steps.map((step, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className={styles.stepCard}
              whileHover={{ y: -6 }}
            >
              <div className={styles.cardHeader}>
                <div className={styles.stepNo}>{step.no}</div>
                <div className={styles.iconWrapper}>{step.icon}</div>
              </div>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepDescription}>{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
