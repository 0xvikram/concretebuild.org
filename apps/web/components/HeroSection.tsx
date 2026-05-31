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
            <Link href="/marketplace" className="btn btn-brick btn-lg">
              Explore Properties
              <ArrowRight size={18} />
            </Link>
            <Link href="/login" className="btn btn-secondary btn-lg">
              List Property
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
              animate={{ y: [0, -10, 0], opacity: 1 }}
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
              animate={{ y: [0, 12, 0], opacity: 1 }}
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

            {/* Custom Interactive Floating Tokenization SVG Badge */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ 
                y: [0, -15, 0],
                rotate: [0, 3, 0],
                opacity: 1
              }}
              whileHover={{ 
                scale: 1.05, 
                rotate: 5,
              }}
              transition={{
                y: { repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0.8 },
                rotate: { repeat: Infinity, duration: 6, ease: "easeInOut", delay: 0.8 },
                opacity: { duration: 1, delay: 0.5 }
              }}
              className={styles.floatingSvgCard}
            >
              <svg 
                version="1.1" 
                viewBox="144 144 512 512" 
                xmlns="http://www.w3.org/2000/svg" 
                fill="var(--brick-primary)" 
                stroke="var(--brick-primary)"
                style={{ width: "100%", height: "100%", transition: "all 0.4s ease" }}
              >
                <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
                <g id="SVGRepo_iconCarrier"> 
                  <defs> 
                    <clipPath id="hero-b"> 
                      <path d="m380 274h271.9v377.9h-271.9z"></path> 
                    </clipPath> 
                    <clipPath id="hero-a"> 
                      <path d="m148.09 148.09h370.91v503.81h-370.91z"></path> 
                    </clipPath> 
                  </defs> 
                  <path d="m510.21 435.42v-6.6719c7.2344-0.95703 13.477-5.543 16.555-12.156 3.082-6.6172 2.5703-14.344-1.3516-20.496-3.9258-6.1523-10.719-9.8789-18.012-9.875h-6.1875c-5.207-0.10547-9.3672-4.3555-9.3672-9.5586 0-5.2031 4.1602-9.4531 9.3672-9.5586h9.2773-0.003906c3.5703 0.003906 6.4648 2.8984 6.4688 6.4648 0 3.2617 2.6445 5.9062 5.9023 5.9062 3.2617 0 5.9062-2.6445 5.9062-5.9062-0.007813-4.8906-1.9727-9.5781-5.4609-13.012-3.4844-3.4336-8.1992-5.3281-13.094-5.2617v-6.4648c0-3.2617-2.6445-5.9062-5.9023-5.9062-3.2617 0-5.9062 2.6445-5.9062 5.9062v6.6914c-7.1914 1-13.383 5.5898-16.434 12.18-3.0508 6.5938-2.543 14.281 1.3477 20.414 3.8906 6.1328 10.633 9.8672 17.898 9.9141h6.1875c5.2031 0.10547 9.3633 4.3516 9.3633 9.5586 0 5.2031-4.1602 9.4531-9.3633 9.5586h-9.2773c-3.5703-0.003907-6.4648-2.8984-6.4688-6.4688 0-3.2578-2.6445-5.9023-5.9023-5.9023-3.2617 0-5.9062 2.6445-5.9062 5.9023 0.007812 4.8945 1.9766 9.582 5.4609 13.016 3.4844 3.4336 8.2031 5.3281 13.094 5.2617v6.4648c0 3.2617 2.6445 5.9062 5.9062 5.9062 3.2578 0 5.9023-2.6445 5.9023-5.9062z"></path> 
                  <g clipPath="url(#hero-b)"> 
                    <path d="m640.09 545.63h-11.809l0.003906-35.426c-0.019531-6.5117-5.2969-11.789-11.809-11.809h-60.734c32.32-15.645 55.766-45.145 63.711-80.16 7.9453-35.02-0.47656-71.75-22.883-99.809-22.406-28.059-56.363-44.395-92.27-44.395-35.91 0-69.867 16.336-92.273 44.395-22.406 28.059-30.828 64.789-22.883 99.809 7.9453 35.016 31.391 64.516 63.711 80.16h-60.734c-6.5117 0.019531-11.785 5.2969-11.805 11.809v35.426c0.019532 6.5117 5.293 11.785 11.805 11.805h11.809v35.426h-11.809c-6.5117 0.019531-11.785 5.293-11.805 11.809v35.426-0.003906c0.019532 6.5156 5.293 11.789 11.805 11.809h224.36c6.5117-0.019532 11.789-5.293 11.809-11.809v-35.426h11.809l-0.003906 0.003906c6.5156-0.019531 11.789-5.2969 11.809-11.809v-35.426c-0.019532-6.5117-5.293-11.785-11.809-11.805zm-210.57-153.51c0-19.832 7.8789-38.855 21.902-52.879 14.023-14.023 33.047-21.902 52.883-21.902 19.832 0 38.855 7.8789 52.879 21.902 14.023 14.023 21.902 33.047 21.902 52.879 0 19.836-7.8789 38.855-21.902 52.883-14.023 14.023-33.047 21.902-52.879 21.902-19.832-0.015625-38.844-7.9023-52.863-21.922-14.02-14.023-21.906-33.035-21.922-52.863zm9.8398 247.97h-11.809v-35.426h11.809zm0-94.465-11.809 0.003906v-35.426h11.809zm23.617 47.23-11.809 0.003906v-35.426h11.809zm23.617 47.23-11.812 0.003906v-35.426h11.809zm0-94.465-11.812 0.007812v-35.426h11.809zm23.617 47.23-11.812 0.007812v-35.426h11.809zm23.617 47.23-11.812 0.007812v-35.426h11.809zm0-94.465-11.812 0.011718v-35.426h11.809zm23.617 47.23h-11.809v-35.426h11.809zm23.617 47.23h-11.809v-35.426h11.809zm0-94.465h-11.809l-0.007812-35.41h11.809zm23.617 47.23h-11.809v-35.426h11.809z"></path> 
                  </g> 
                  <g clipPath="url(#hero-a)"> 
                    <path d="m164.98 207.13h8.6992v414.93c0 16.453 12.359 29.836 27.59 29.836h161.93c1.7695-0.011719 3.4414-0.8125 4.5586-2.1797 1.1211-1.3711 1.5703-3.168 1.2305-4.9023-0.31641-1.5547-0.47656-3.1406-0.47266-4.7266v-35.426 0.003906c0.015625-5.4414 1.9023-10.707 5.3398-14.922 3.4414-4.2148 8.2266-7.1172 13.551-8.2227 2.8281-0.83203 4.7695-3.4297 4.7695-6.375 0-2.9492-1.9414-5.543-4.7695-6.3789-5.3242-1.1055-10.109-4.0078-13.551-8.2227-3.4375-4.2109-5.3242-9.4805-5.3398-14.918v-35.426c0-6.2617 2.4883-12.27 6.9141-16.699 4.4297-4.4297 10.438-6.918 16.699-6.918h9.3711c2.2891-0.039063 4.3555-1.3867 5.3125-3.4688 0.95703-2.082 0.63672-4.5273-0.82812-6.293-20.516-23.742-31.73-54.117-31.562-85.492 0.16406-31.379 11.695-61.633 32.457-85.16 20.762-23.527 49.348-38.73 80.465-42.797 2.9492-0.375 5.1602-2.8906 5.1562-5.8633v-50.383h8.6992c4.4727-0.007812 8.7617-1.793 11.926-4.957 3.1641-3.1641 4.9492-7.4531 4.957-11.926v-25.27c-0.007813-4.4766-1.793-8.7656-4.957-11.93-3.1641-3.1641-7.4531-4.9453-11.926-4.957h-336.21c-4.4766 0.011719-8.7656 1.793-11.93 4.957-3.1641 3.1641-4.9453 7.4531-4.957 11.93v25.27c0.011719 4.4727 1.793 8.7617 4.957 11.926 3.1641 3.1641 7.4531 4.9492 11.93 4.957zm61.832 222.39v-51.168c0-6.5234 5.2891-11.809 11.809-11.809h51.168c6.5234 0 11.809 5.2852 11.809 11.809v51.168c0 6.5195-5.2852 11.809-11.809 11.809h-51.168c-6.5195 0-11.809-5.2891-11.809-11.809zm0-118.08v-51.168c0-6.5195 5.2891-11.809 11.809-11.809h51.168c6.5234 0 11.809 5.2891 11.809 11.809v51.168c0 6.5234-5.2852 11.809-11.809 11.809h-51.168c-6.5195 0-11.809-5.2852-11.809-11.809zm33.457 226.8v-20.645c0.003907-2.9922 2.4297-5.418 5.4258-5.418h91.008v31.488h-91.008c-2.9961 0-5.4258-2.4297-5.4258-5.4258zm112.3 36.914c-9.8867 6.5742-15.836 17.648-15.867 29.52v35.426l-80.688-0.003906v-84.621h82.145c2.3398 8.0469 7.4414 15.016 14.41 19.68zm-7.9961-145.63v-14.172c1.4258 8.4102 3.6133 16.672 6.5312 24.684-3.9922-1.9844-6.5234-6.0547-6.5312-10.512zm74.785-163.26c-24.727 12.855-45.145 32.664-58.742 56.988h-4.2344c-6.5234 0-11.809-5.2852-11.809-11.809v-51.168c0-6.5195 5.2852-11.809 11.809-11.809h51.168c6.5195 0 11.809 5.2891 11.809 11.809zm-279.46-101.28c0.007812-2.8047 2.2734-5.0703 5.0781-5.0781h336.21c2.8008 0.007812 5.0703 2.2734 5.0742 5.0781v25.27c-0.003906 2.8008-2.2734 5.0703-5.0742 5.0742h-336.21c-2.8047-0.003907-5.0703-2.2734-5.0781-5.0742z"></path> 
                  </g> 
                </g>
              </svg>
            </motion.div>

            {/* Glowing orb element */}
            <div className={styles.glowOrb} />
          </div>
        </div>
      </div>
    </section>
  );
}
