"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, ArrowRight, Github, Twitter, Linkedin, Shield } from "lucide-react";
import styles from "./Footer.module.css";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        {/* Top Grid Area */}
        <div className={styles.topGrid}>
          <div className={styles.brandCol}>
            <Link href="/" className={styles.logo}>
              <svg viewBox="0 0 24 24" width="24" height="24" className={styles.logoSvg}>
                <path d="M12 2L2 7l10 5 10-5-10-5z" fill="var(--brick-primary)" />
                <path d="M2 17l10 5 10-5" stroke="var(--brick-primary)" strokeWidth="2" fill="none" />
                <path d="M2 12l10 5 10-5" stroke="var(--brick-primary)" strokeWidth="2" fill="none" />
              </svg>
              <span className={styles.logoText}>
                concrete<span>Build</span>
              </span>
            </Link>
            <p className={styles.brandDesc}>
              Transforming physical real estate into digital, liquid, and income-generating asset tokens. Buy shares starting at $50.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink} aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="#" className={styles.socialLink} aria-label="GitHub">
                <Github size={18} />
              </a>
            </div>
          </div>

          <div className={styles.linksCol}>
            <h4>Marketplace</h4>
            <Link href="/marketplace">Brooklyn Residential</Link>
            <Link href="/marketplace">Austin Commercial</Link>
            <Link href="/marketplace">Chicago Commercial</Link>
            <Link href="/marketplace">Miami Hospitality</Link>
          </div>

          <div className={styles.linksCol}>
            <h4>Resources</h4>
            <Link href="/#how-it-works">How It Works</Link>
            <Link href="/#token-utility">Token Utility</Link>
            <Link href="/#faq">FAQ Helpdesk</Link>
            <Link href="#">System Status</Link>
          </div>

          <div className={styles.newsletterCol}>
            <h4>Stay Updated</h4>
            <p>Subscribe to receive listing alerts and ecosystem token updates.</p>
            
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className={styles.emailInput}
                />
                <button type="submit" className={styles.submitBtn} aria-label="Subscribe">
                  <ArrowRight size={16} />
                </button>
              </form>
            ) : (
              <div className={styles.subscribedBox}>
                <Mail size={16} />
                <span>Subscribed successfully!</span>
              </div>
            )}
          </div>
        </div>

        {/* Separator */}
        <div className={styles.divider} />

        {/* Regulatory Disclosure and Copyright */}
        <div className={styles.complianceArea}>
          <div className={styles.complianceHeader}>
            <Shield size={16} className={styles.complianceIcon} />
            <h5>Important Legal & Risk Disclosures</h5>
          </div>
          <p className={styles.complianceText}>
            Tokenized investments in real estate involve significant risks, including illiquidity, partial or total loss of capital, and interest rate fluctuations. 
            concreteBuild tokens (Bricks) represent membership shares in individual series LLCs that hold physical properties. These shares are not registered with the 
            Securities and Exchange Commission (SEC) under the Securities Act of 1933 and are offered under exemptions. Historical performance metrics do not guarantee 
            future investment returns. Financial yield estimations are projections based on active leases and are subject to change. Please read all property-specific offering documents and seek independent legal/tax advice before allocating capital.
          </p>

          <div className={styles.footerBottom}>
            <span className={styles.copyright}>
              © {new Date().getFullYear()} concreteBuild.org. All rights reserved.
            </span>
            <div className={styles.bottomLinks}>
              <Link href="#">Terms of Service</Link>
              <Link href="#">Privacy Policy</Link>
              <Link href="#">Disclosures</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
