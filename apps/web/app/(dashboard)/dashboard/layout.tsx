import Link from "next/link";
import { redirect } from "next/navigation";
import { auth } from "../../../auth";
import { Home, BarChart3, FileText, Wallet, Settings, Bell, LogOut, Shield } from "lucide-react";
import ThemeToggle from "../../../components/ThemeToggle";
import DashboardSignOutBtn from "./DashboardSignOutBtn";
import styles from "./DashboardLayout.module.css";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  // Redirection is handled by middleware, but it acts as a secondary failsafe
  if (!session || !session.user) {
    redirect("/login");
  }

  const sidebarLinks = [
    { name: "Overview", href: "/dashboard", icon: <Home size={18} /> },
    { name: "Properties", href: "#", icon: <BarChart3 size={18} />, disabled: true },
    { name: "Transactions", href: "#", icon: <FileText size={18} />, disabled: true },
    { name: "Wallet Hub", href: "#", icon: <Wallet size={18} />, disabled: true },
    { name: "Settings", href: "#", icon: <Settings size={18} />, disabled: true },
  ];

  return (
    <div className={styles.dashboardContainer}>
      {/* Sidebar Panel */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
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
        </div>

        <nav className={styles.nav}>
          {sidebarLinks.map((link, idx) => (
            <Link
              key={idx}
              href={link.href}
              className={`${styles.navLink} ${pathnameIsActive(link.href) ? styles.navLinkActive : ""} ${link.disabled ? styles.navLinkDisabled : ""}`}
            >
              {link.icon}
              <span>{link.name}</span>
              {link.disabled && <span className={styles.comingSoon}>Soon</span>}
            </Link>
          ))}
        </nav>

        <div className={styles.sidebarFooter}>
          <DashboardSignOutBtn />
        </div>
      </aside>

      {/* Main Panel Content Area */}
      <div className={styles.mainArea}>
        {/* Top Header */}
        <header className={styles.header}>
          <div className={styles.headerTitle}>
            <span>Workspace</span>
            <span className={styles.divider}>/</span>
            <span className={styles.activeTitle}>Investor Console</span>
          </div>

          <div className={styles.headerActions}>
            {/* Notification Bell */}
            <div className={styles.bellBtn}>
              <div className={styles.bellDot} />
              <Bell size={18} />
            </div>

            {/* Global Theme Toggle */}
            <ThemeToggle />

            {/* Profile Avatar */}
            <div className={styles.profileBox}>
              <div className={styles.avatar}>
                {session.user.image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={session.user.image} alt={session.user.name || "User"} className={styles.avatarImg} />
                ) : (
                  <span>{session.user.name ? session.user.name.substring(0, 2).toUpperCase() : "US"}</span>
                )}
              </div>
              <div className={styles.profileDetails}>
                <span className={styles.profileName}>{session.user.name}</span>
                <span className={styles.profileRole}>
                  <Shield size={10} style={{ marginRight: "0.2rem" }} />
                  {session.user.role || "investor"}
                </span>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Pages */}
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  );
}

function pathnameIsActive(href: string) {
  // Very basic helper since it's a server component and we are on /dashboard page
  return href === "/dashboard";
}
