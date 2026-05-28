"use client";

import { motion } from "framer-motion";
import { Coins, Percent, Landmark, ShieldAlert } from "lucide-react";
import styles from "./CBLDToken.module.css";

export default function CBLDToken() {
  const utilities = [
    {
      icon: <Percent size={20} />,
      title: "Yield Boosters",
      description: "Stake CBLD tokens to increase property rental yields by up to 1.5% APY across your portfolio.",
    },
    {
      icon: <Coins size={20} />,
      title: "Zero Gas & Fee Discounts",
      description: "Pay listing or transaction fees using CBLD and receive an automatic 50% discount on all trading activities.",
    },
    {
      icon: <Landmark size={20} />,
      title: "Property Governance",
      description: "Cast votes on property improvements, tenancy renewals, and management choices based on your token weight.",
    },
    {
      icon: <ShieldAlert size={20} />,
      title: "Collateralized Lending",
      description: "Unlock cash by borrowing fiat or stablecoins against your Brick portfolio using CBLD as buffer collateral.",
    },
  ];

  return (
    <section id="token-utility" className={`section ${styles.tokenSection}`}>
      <div className="radial-glow" style={{ top: "20%", left: "10%" }} />

      <div className={`container ${styles.container}`}>
        <div className={styles.visualColumn}>
          {/* Animated 3D Token Visual Card */}
          <motion.div
            initial={{ rotateY: -15, rotateX: 10, y: 0 }}
            animate={{
              rotateY: [15, -15, 15],
              rotateX: [-10, 10, -10],
              y: [0, -12, 0],
            }}
            transition={{
              rotateY: { repeat: Infinity, duration: 8, ease: "easeInOut" },
              rotateX: { repeat: Infinity, duration: 8, ease: "easeInOut" },
              y: { repeat: Infinity, duration: 5, ease: "easeInOut" },
            }}
            className={styles.tokenCard}
          >
            <div className={styles.cardHeader}>
              <span className={styles.cardTag}>Ecosystem Token</span>
              <span className={styles.ticker}>$CBLD</span>
            </div>
            
            <div className={styles.coinGraphic}>
              <div className={styles.coinInner}>
                <div className={styles.coinIcon}>CB</div>
              </div>
            </div>

            <div className={styles.cardFooter}>
              <div>
                <span className={styles.label}>Circulating Supply</span>
                <span className={styles.value}>42,000,000</span>
              </div>
              <div>
                <span className={styles.label}>Staking APY</span>
                <span className={`${styles.value} ${styles.green}`}>12.4%</span>
              </div>
            </div>
          </motion.div>
        </div>

        <div className={styles.textColumn}>
          <span className="badge badge-brick">Utility Asset</span>
          <h2>The CBLD Token</h2>
          <p className={styles.description}>
            CBLD is the governance and utility backbone of the concreteBuild network,
            rewarding active platform participants and boosting real estate returns.
          </p>

          <div className={styles.utilitiesList}>
            {utilities.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={styles.utilityItem}
              >
                <div className={styles.iconWrapper}>{item.icon}</div>
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
