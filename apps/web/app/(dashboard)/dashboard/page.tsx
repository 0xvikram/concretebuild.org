import Link from "next/link";
import { auth } from "../../../auth";
import { ArrowUpRight, TrendingUp, Building2, Coins, ArrowRight, Wallet, CheckCircle } from "lucide-react";
import styles from "./DashboardPage.module.css";

export default async function DashboardPage() {
  const session = await auth();
  const user = session?.user;

  // Mock dashboard metric data
  const metrics = [
    {
      title: "Total Invested",
      value: "$0.00",
      change: "0% initial",
      icon: <Building2 size={20} />,
      isGreen: false,
    },
    {
      title: "Properties Owned",
      value: "0",
      change: "0 Bricks allocated",
      icon: <ArrowUpRight size={20} />,
      isGreen: false,
    },
    {
      title: "Claimable Yield",
      value: "$0.00",
      change: "Pays daily",
      icon: <TrendingUp size={20} />,
      isGreen: true,
    },
    {
      title: "CBLD Rewards",
      value: "0 CBLD",
      change: "+12.4% staking APY",
      icon: <Coins size={20} />,
      isGreen: true,
    },
  ];

  return (
    <div className={styles.container}>
      {/* Welcome Hero Area */}
      <section className={styles.welcomeHero}>
        <div className={styles.welcomeInfo}>
          <h1>Welcome back, {user?.name || "Investor"}</h1>
          <p>
            Account: <strong>{user?.email}</strong> | Role: <span className={styles.roleTag}>{user?.role || "investor"}</span>
          </p>
        </div>
        
        {/* Wallet Status Banner */}
        <div className={styles.walletStatusBox}>
          <div className={styles.walletHeader}>
            <Wallet size={16} className={styles.walletIcon} />
            <h4>Wallet Connection</h4>
          </div>
          <p>Link your Web3 wallet to authorize smart contracts and withdraw earnings.</p>
          <div className={styles.walletBadge}>
            <div className={styles.statusDot} />
            <span>Not Connected (Placeholder)</span>
          </div>
        </div>
      </section>

      {/* Metrics Row Grid */}
      <section className={styles.metricsGrid}>
        {metrics.map((metric, idx) => (
          <div key={idx} className={styles.metricCard}>
            <div className={styles.cardGlowOverlay} />
            <div className={styles.cardHeader}>
              <span className={styles.cardTitle}>{metric.title}</span>
              <div className={styles.iconBox}>{metric.icon}</div>
            </div>
            <div className={styles.cardBody}>
              <h3 className={styles.metricValue}>{metric.value}</h3>
              <span className={`${styles.changeText} ${metric.isGreen ? styles.textGreen : ""}`}>
                {metric.change}
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* Portfolio Empty State Section */}
      <section className={styles.portfolioSection}>
        <div className={styles.sectionHeader}>
          <h3>Your Properties Portfolio</h3>
        </div>

        <div className={styles.emptyStateCard}>
          <div className={styles.emptyStateIconWrapper}>
            <Building2 size={40} className={styles.emptyStateIcon} />
          </div>
          <h3>No active property holdings</h3>
          <p>
            Start building your tokenized real estate portfolio by purchasing property Bricks. 
            Earn daily returns paid directly in stablecoins and trade shares instantly on the marketplace.
          </p>
          <Link href="/marketplace" className="btn btn-brick">
            Explore Properties
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
