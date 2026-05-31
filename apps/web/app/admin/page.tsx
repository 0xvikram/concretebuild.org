"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  ShieldAlert,
  Users,
  Building,
  Terminal,
  LogOut,
  CheckCircle,
  XCircle,
  Cpu,
  Database,
  Coins,
  Send,
  HelpCircle,
  FileCode,
  Lock,
  Layers
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "../../components/ThemeToggle";
import Footer from "../../components/Footer";
import styles from "./admin.module.css";

interface PendingManager {
  id: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  portfolioSize: string;
  region: string;
  status: "Pending" | "Approved" | "Rejected";
}

interface TokenizationAsset {
  id: string;
  name: string;
  location: string;
  totalValue: number;
  sharePrice: number;
  targetYield: number;
  status: "Pending Deploy" | "Compiling" | "Deployed" | "Minted" | "Fully Active";
  contractAddress?: string;
  txHash?: string;
}

export default function AdminConsole() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState<"overview" | "managers" | "dev">("overview");

  // Mock list of Property Manager applications
  const [pendingManagers, setPendingManagers] = useState<PendingManager[]>([
    {
      id: "PM-001",
      companyName: "Thompson Realty Group",
      contactName: "Tony Thompson",
      email: "tony@thompsonrealty.com",
      phone: "+1 (555) 921-0819",
      portfolioSize: "21-100 units",
      region: "Midwest USA",
      status: "Pending",
    },
    {
      id: "PM-002",
      companyName: "Apex Multi-Family LLC",
      contactName: "Sarah Jenkins",
      email: "s.jenkins@apexrealestate.com",
      phone: "+1 (555) 812-7492",
      portfolioSize: "100+ units",
      region: "Southwest USA",
      status: "Pending",
    },
    {
      id: "PM-003",
      companyName: "Vance Residential Management",
      contactName: "Marcus Vance",
      email: "m.vance@vancepm.com",
      phone: "+1 (555) 304-8812",
      portfolioSize: "6-20 units",
      region: "Phoenix, AZ",
      status: "Approved",
    }
  ]);

  // Mock list of properties registered and awaiting smart contract tokenization
  const [tokenizationAssets, setTokenizationAssets] = useState<TokenizationAsset[]>([
    {
      id: "TA-001",
      name: "4506 S Fallwood Ct",
      location: "Columbia, MO",
      totalValue: 465150,
      sharePrice: 48.26,
      targetYield: 15.54,
      status: "Pending Deploy",
    },
    {
      id: "TA-002",
      name: "1044 Willow Lane",
      location: "Austin, TX",
      totalValue: 380000,
      sharePrice: 65.20,
      targetYield: 11.20,
      status: "Deployed",
      contractAddress: "0x8838bb562b884513694203232bb8845136942032",
      txHash: "0x4cb9a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8"
    }
  ]);

  // Terminal logging states
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "[INFO] Admin developer console initialized.",
    "[INFO] Chain configuration loaded: Ethereum Mainnet (ChainID: 1)",
    "[INFO] Listening for smart contract compile/deploy commands."
  ]);
  const [isTerminalBusy, setIsTerminalBusy] = useState(false);
  const [selectedAssetId, setSelectedAssetId] = useState("TA-001");
  const terminalEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll terminal logs
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [terminalLogs]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "admin@concretebuild.org" && password === "admin123") {
      setIsLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("Invalid administrator credentials");
    }
  };

  const handleManagerStatus = (id: string, newStatus: "Approved" | "Rejected") => {
    setPendingManagers(
      pendingManagers.map((m) => (m.id === id ? { ...m, status: newStatus } : m))
    );
  };

  // Simulating smart contract deployment terminal script
  const appendLog = (msg: string, delay: number) => {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        setTerminalLogs((prev) => [...prev, msg]);
        resolve();
      }, delay);
    });
  };

  const simulateDeployment = async () => {
    const asset = tokenizationAssets.find((a) => a.id === selectedAssetId);
    if (!asset || isTerminalBusy) return;

    setIsTerminalBusy(true);
    setTerminalLogs((prev) => [...prev, `\n>>> INITIALIZING DEPLOYMENT: ${asset.name} <<<`]);

    await appendLog(`[COMPILE] Initializing Series LLC contract builder...`, 600);
    await appendLog(`[COMPILE] Solidity Compiler v0.8.20 loaded.`, 400);
    await appendLog(`[COMPILE] Optimizing bytecode (200 runs)...`, 600);
    await appendLog(`[COMPILE] Compilation successful. Bytecode size: 12.8 KB.`, 500);
    await appendLog(`[COMPILE] ABI Schema mapped. Symbol: CBLD-${asset.name.replace(/[^a-zA-Z0-9]/g, "").slice(0, 4).toUpperCase()}`, 300);
    
    await appendLog(`[DEPLOY] Network: Ethereum Mainnet. Target: Gas optimization.`, 500);
    await appendLog(`[DEPLOY] Estimating Gas... Cost: 620,891 Gwei.`, 400);
    await appendLog(`[DEPLOY] Transmitting transaction packet...`, 700);
    
    const mockTxHash = `0x${Array.from({ length: 40 })
      .map(() => Math.floor(Math.random() * 16).toString(16))
      .join("")}`;
    const mockContractAddr = `0x${Array.from({ length: 40 })
      .map(() => Math.floor(Math.random() * 16).toString(16))
      .join("")}`;

    await appendLog(`[DEPLOY] Broadcasted. TxHash: ${mockTxHash}`, 400);
    await appendLog(`[DEPLOY] Waiting for Ethereum node block validation...`, 1200);
    await appendLog(`[SUCCESS] Block confirmed. Status: SUCCESS. Gas Used: 618,290.`, 600);
    await appendLog(`[SUCCESS] Tokenized Series LLC Contract deployed at: ${mockContractAddr}`, 500);

    // Update status in asset registry
    setTokenizationAssets(
      tokenizationAssets.map((a) =>
        a.id === selectedAssetId
          ? {
              ...a,
              status: "Deployed",
              contractAddress: mockContractAddr,
              txHash: mockTxHash,
            }
          : a
      )
    );
    setIsTerminalBusy(false);
  };

  const simulateMinting = async () => {
    const asset = tokenizationAssets.find((a) => a.id === selectedAssetId);
    if (!asset || asset.status !== "Deployed" || isTerminalBusy) return;

    setIsTerminalBusy(true);
    const brickCount = Math.round(asset.totalValue / asset.sharePrice);

    await appendLog(`\n>>> INITIALIZING MINTING CHAIN <<<`, 400);
    await appendLog(`[TX] Connecting to contract: ${asset.contractAddress}`, 500);
    await appendLog(`[TX] Executing mint(address to, uint256 amount)...`, 600);
    await appendLog(`[TX] Minting allocation size: ${brickCount.toLocaleString()} Bricks.`, 400);
    await appendLog(`[TX] Target recipient: Series LLC Escrow Contract.`, 300);
    await appendLog(`[DEPLOY] Gas cost: 114,810 Gwei. Broadcasting...`, 600);
    await appendLog(`[SUCCESS] Mint transaction confirmed. Fractional supply unlocked.`, 1000);
    await appendLog(`[SUCCESS] Escrow state balance: ${brickCount.toLocaleString()} Bricks. Status: Active.`, 400);

    setTokenizationAssets(
      tokenizationAssets.map((a) =>
        a.id === selectedAssetId ? { ...a, status: "Minted" } : a
      )
    );
    setIsTerminalBusy(false);
  };

  const simulateEscrow = async () => {
    const asset = tokenizationAssets.find((a) => a.id === selectedAssetId);
    if (!asset || asset.status !== "Minted" || isTerminalBusy) return;

    setIsTerminalBusy(true);
    await appendLog(`\n>>> CONFIGURING ESCROW REWARDS <<<`, 400);
    await appendLog(`[TX] Calling setRewardDistributionState() on Escrow contract.`, 500);
    await appendLog(`[TX] Allocating yield parameter rate: ${asset.targetYield}% APY.`, 400);
    await appendLog(`[TX] Daily rental distributions cycle: ENABLED.`, 400);
    await appendLog(`[SUCCESS] Reward triggers activated. Series property added to active market feed!`, 800);

    setTokenizationAssets(
      tokenizationAssets.map((a) =>
        a.id === selectedAssetId ? { ...a, status: "Fully Active" } : a
      )
    );
    setIsTerminalBusy(false);
  };

  const currentAsset = tokenizationAssets.find((a) => a.id === selectedAssetId);

  return (
    <div className={styles.adminPage}>
      {/* Custom Admin Header (replaces standard Navbar) */}
      <header style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        background: "var(--nav-bg)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        borderBottom: "1px solid var(--card-border)",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50
      }}>
        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontWeight: 700, fontSize: "1.1rem" }}>
          <svg viewBox="0 0 24 24" width="22" height="22">
            <path d="M12 2L2 7l10 5 10-5-10-5z" fill="var(--brick-primary)" />
            <path d="M2 17l10 5 10-5" stroke="var(--brick-primary)" strokeWidth="2" fill="none" />
            <path d="M2 12l10 5 10-5" stroke="var(--brick-primary)" strokeWidth="2" fill="none" />
          </svg>
          <span style={{ color: "var(--foreground)" }}>
            concrete<span style={{ color: "var(--brick-primary)" }}>Build</span> <span style={{ fontSize: "0.8rem", color: "var(--muted-text)", fontWeight: 500 }}>| Admin Console</span>
          </span>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <ThemeToggle />

          {isLoggedIn && (
            <button
              onClick={() => setIsLoggedIn(false)}
              className="btn btn-secondary btn-sm"
              style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}
            >
              <LogOut size={14} />
              Exit Console
            </button>
          )}
        </div>
      </header>

      <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <AnimatePresence mode="wait">
          
          {/* LOGIN GATE VIEW */}
          {!isLoggedIn ? (
            <motion.div
              key="login"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className={styles.loginContainer}
            >
              <div className={styles.loginCard}>
                <div className={styles.loginHeader}>
                  <div className={styles.logoWrapper}>
                    <ShieldAlert size={44} />
                  </div>
                  <h1>Administrator Console</h1>
                  <p>Access concreteBuild system control layers and contract compilers</p>
                </div>

                <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    <label className={styles.formLabel} style={{ fontSize: "0.75rem" }}>Admin Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="admin@concretebuild.org"
                      style={{
                        padding: "0.75rem 1rem",
                        background: "var(--background)",
                        border: "1px solid var(--card-border)",
                        borderRadius: "8px",
                        color: "var(--foreground)",
                        outline: "none"
                      }}
                    />
                  </div>

                  <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                    <label className={styles.formLabel} style={{ fontSize: "0.75rem" }}>Secret Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      placeholder="••••••••"
                      style={{
                        padding: "0.75rem 1rem",
                        background: "var(--background)",
                        border: "1px solid var(--card-border)",
                        borderRadius: "8px",
                        color: "var(--foreground)",
                        outline: "none"
                      }}
                    />
                  </div>

                  {loginError && (
                    <p style={{ color: "#ef5350", fontSize: "0.85rem", textAlign: "center", margin: 0 }}>
                      ⚠ {loginError}
                    </p>
                  )}

                  <button type="submit" className="btn btn-brick" style={{ width: "100%", padding: "0.85rem" }}>
                    Sign In to Console
                  </button>

                  <div style={{ textAlign: "center", fontSize: "0.8rem", color: "var(--muted-text)" }}>
                    Credential Demo: <code>admin@concretebuild.org</code> / <code>admin123</code>
                  </div>
                </form>
              </div>
            </motion.div>
          ) : (
            
            /* ADMINISTRATIVE DASHBOARD VIEW */
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={styles.dashboardLayout}
            >
              {/* Sidebar navigation */}
              <aside className={styles.sidebar}>
                <div className={styles.sidebarNav}>
                  <button
                    onClick={() => setActiveTab("overview")}
                    className={`${styles.sidebarLink} ${activeTab === "overview" ? styles.sidebarLinkActive : ""}`}
                  >
                    <Layers size={18} />
                    Overview
                  </button>
                  <button
                    onClick={() => setActiveTab("managers")}
                    className={`${styles.sidebarLink} ${activeTab === "managers" ? styles.sidebarLinkActive : ""}`}
                  >
                    <Users size={18} />
                    Manage Managers
                  </button>
                  <button
                    onClick={() => setActiveTab("dev")}
                    className={`${styles.sidebarLink} ${activeTab === "dev" ? styles.sidebarLinkActive : ""}`}
                  >
                    <Terminal size={18} />
                    Developer Section
                  </button>
                </div>

                <div className={styles.sidebarFooter}>
                  <button
                    onClick={() => setIsLoggedIn(false)}
                    className={`${styles.sidebarLink}`}
                    style={{ width: "100%", justifyContent: "flex-start", marginTop: "auto" }}
                  >
                    <LogOut size={16} />
                    Sign Out Admin
                  </button>
                </div>
              </aside>

              {/* Dynamic content pages */}
              <section className={styles.contentArea}>
                
                {/* TAB 1: OVERVIEW */}
                {activeTab === "overview" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col">
                    <div className={styles.panelHeader}>
                      <h2>System Overview Dashboard</h2>
                      <p>Monitoring total liquidity escrow pools and deployment nodes</p>
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "1.5rem", marginBottom: "3rem" }}>
                      <div className={styles.contractInfoCard} style={{ gap: "0.5rem" }}>
                        <span style={{ fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 700, color: "var(--muted-text)" }}>Total Value Locked (TVL)</span>
                        <h3 style={{ fontSize: "2rem", fontWeight: 800 }}>$12,480,200</h3>
                        <span style={{ fontSize: "0.75rem", color: "var(--accent-green)", display: "flex", alignItems: "center", gap: "0.2rem" }}>
                          <Coins size={12} /> Ethereum Mainnet
                        </span>
                      </div>

                      <div className={styles.contractInfoCard} style={{ gap: "0.5rem" }}>
                        <span style={{ fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 700, color: "var(--muted-text)" }}>Smart Contracts Deployed</span>
                        <h3 style={{ fontSize: "2rem", fontWeight: 800 }}>18 Series LLCs</h3>
                        <span style={{ fontSize: "0.75rem", color: "var(--muted-text)" }}>0.8.20 Solidity Compiler</span>
                      </div>

                      <div className={styles.contractInfoCard} style={{ gap: "0.5rem" }}>
                        <span style={{ fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 700, color: "var(--muted-text)" }}>Whitelisted Managers</span>
                        <h3 style={{ fontSize: "2rem", fontWeight: 800 }}>
                          {pendingManagers.filter((m) => m.status === "Approved").length} Active
                        </h3>
                        <span style={{ fontSize: "0.75rem", color: "#ffb300" }}>
                          {pendingManagers.filter((m) => m.status === "Pending").length} Application(s) Pending
                        </span>
                      </div>
                    </div>

                    <div className={styles.contractInfoCard}>
                      <h3 style={{ fontSize: "1.2rem", fontWeight: 700, marginBottom: "1rem" }}>System Health Indicators</h3>
                      <div className={styles.contractStatsGrid}>
                        <div className={styles.contractStatRow}>
                          <span className={styles.contractStatLabel}>Ethereum Gateway Connection</span>
                          <span style={{ color: "var(--accent-green)", fontWeight: 600 }}>CONNECTED (Infura Node 1)</span>
                        </div>
                        <div className={styles.contractStatRow}>
                          <span className={styles.contractStatLabel}>Gas Tracker (Mainnet Average)</span>
                          <span style={{ fontWeight: 600 }}>24 Gwei</span>
                        </div>
                        <div className={styles.contractStatRow}>
                          <span className={styles.contractStatLabel}>Solidity Compiler Engine</span>
                          <span style={{ fontWeight: 600 }}>Ready</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 2: MANAGE MANAGERS */}
                {activeTab === "managers" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className={styles.panelHeader}>
                      <h2>Whitelisting & Approvals</h2>
                      <p>Approve or deny submitted Property Manager onboarding applications</p>
                    </div>

                    <div style={{ background: "var(--card-bg)", border: "1px solid var(--card-border)", borderRadius: "12px", overflow: "hidden", boxShadow: "var(--card-shadow)" }}>
                      <div style={{ overflowX: "auto" }}>
                        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left", fontSize: "0.9rem" }}>
                          <thead>
                            <tr style={{ background: "var(--btn-secondary-bg)", borderBottom: "1px solid var(--card-border)" }}>
                              <th style={{ padding: "1rem 1.5rem", fontSize: "0.75rem", fontWeight: 700, color: "var(--muted-text)" }}>Manager ID</th>
                              <th style={{ padding: "1rem 1.5rem", fontSize: "0.75rem", fontWeight: 700, color: "var(--muted-text)" }}>Company Name</th>
                              <th style={{ padding: "1rem 1.5rem", fontSize: "0.75rem", fontWeight: 700, color: "var(--muted-text)" }}>Contact Info</th>
                              <th style={{ padding: "1rem 1.5rem", fontSize: "0.75rem", fontWeight: 700, color: "var(--muted-text)" }}>Size & Region</th>
                              <th style={{ padding: "1rem 1.5rem", fontSize: "0.75rem", fontWeight: 700, color: "var(--muted-text)" }}>Verification State</th>
                              <th style={{ padding: "1rem 1.5rem", fontSize: "0.75rem", fontWeight: 700, color: "var(--muted-text)" }}>Administrative Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {pendingManagers.map((m) => (
                              <tr key={m.id} style={{ borderBottom: "1px solid var(--card-border)" }}>
                                <td style={{ padding: "1.25rem 1.5rem", fontWeight: 600 }}>{m.id}</td>
                                <td style={{ padding: "1.25rem 1.5rem" }}>
                                  <span style={{ fontWeight: 700, color: "var(--foreground)" }}>{m.companyName}</span>
                                </td>
                                <td style={{ padding: "1.25rem 1.5rem" }}>
                                  <div>{m.contactName}</div>
                                  <div style={{ fontSize: "0.75rem", color: "var(--muted-text)" }}>{m.email} | {m.phone}</div>
                                </td>
                                <td style={{ padding: "1.25rem 1.5rem" }}>
                                  <div>{m.portfolioSize}</div>
                                  <div style={{ fontSize: "0.75rem", color: "var(--muted-text)" }}>{m.region}</div>
                                </td>
                                <td style={{ padding: "1.25rem 1.5rem" }}>
                                  {m.status === "Approved" && (
                                    <span style={{ color: "var(--accent-green)", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.8rem" }}>
                                      <CheckCircle size={14} /> Approved
                                    </span>
                                  )}
                                  {m.status === "Rejected" && (
                                    <span style={{ color: "#ef5350", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.8rem" }}>
                                      <XCircle size={14} /> Rejected
                                    </span>
                                  )}
                                  {m.status === "Pending" && (
                                    <span style={{ color: "#ffb300", fontWeight: 700, display: "flex", alignItems: "center", gap: "0.25rem", fontSize: "0.8rem" }}>
                                      <Terminal size={14} /> Review Queue
                                    </span>
                                  )}
                                </td>
                                <td style={{ padding: "1.25rem 1.5rem" }}>
                                  {m.status === "Pending" ? (
                                    <div className={styles.actionCell}>
                                      <button
                                        onClick={() => handleManagerStatus(m.id, "Approved")}
                                        className={`${styles.actionBtn} ${styles.btnApprove}`}
                                      >
                                        Approve
                                      </button>
                                      <button
                                        onClick={() => handleManagerStatus(m.id, "Rejected")}
                                        className={`${styles.actionBtn} ${styles.btnReject}`}
                                      >
                                        Reject
                                      </button>
                                    </div>
                                  ) : (
                                    <span style={{ fontSize: "0.8rem", color: "var(--muted-text)" }}>Logged</span>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* TAB 3: DEV TOKENIZATION TERMINAL */}
                {activeTab === "dev" && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className={styles.panelHeader}>
                      <h2>Blockchain Developer Console</h2>
                      <p>Initialize ERC-20 Series LLC tokenization contracts on Ethereum Mainnet</p>
                    </div>

                    <div className={styles.devGrid}>
                      
                      {/* Left: Terminal output & action buttons */}
                      <div className={styles.devControlsCard}>
                        <div className={styles.devTitle}>
                          <Cpu size={18} style={{ color: "var(--brick-primary)" }} />
                          <span>Deployment Hub</span>
                          <span className={styles.networkBadge}>Ethereum Mainnet</span>
                        </div>

                        {/* Select Asset */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem" }}>
                          <label className={styles.formLabel}>Target Registered Property</label>
                          <select
                            value={selectedAssetId}
                            onChange={(e) => {
                              setSelectedAssetId(e.target.value);
                              setTerminalLogs((prev) => [
                                ...prev,
                                `[INFO] Selected target property changed to: ${
                                  tokenizationAssets.find((a) => a.id === e.target.value)?.name
                                }`
                              ]);
                            }}
                            className={styles.formSelect}
                            style={{ background: "var(--background)" }}
                          >
                            {tokenizationAssets.map((asset) => (
                              <option key={asset.id} value={asset.id}>
                                {asset.name} ({asset.location}) — {asset.status}
                              </option>
                            ))}
                          </select>
                        </div>

                        {/* Monospaced Log Output Terminal */}
                        <div className={styles.terminalWrapper}>
                          <div className={styles.terminalHeader}>
                            <div className={styles.terminalTitle}>
                              <Terminal size={14} />
                              <span>SeriesLLCBrickCompiler.sh</span>
                            </div>
                            <div
                              className={`${styles.statusLed} ${
                                isTerminalBusy
                                  ? styles.statusLedBusy
                                  : currentAsset?.status === "Pending Deploy"
                                  ? styles.statusLedIdle
                                  : ""
                              }`}
                            />
                          </div>

                          <div className={styles.terminalBody}>
                            {terminalLogs.map((log, index) => {
                              let logClass = styles.logLineInfo;
                              if (log.includes("[SUCCESS]")) logClass = styles.logLine;
                              else if (log.includes("[COMPILE]")) logClass = styles.logLineAccent;
                              else if (log.includes("[TX]")) logClass = styles.logLineWarning;
                              else if (log.includes(">>>")) logClass = styles.logLine;

                              return (
                                <div key={index} className={logClass}>
                                  {log}
                                </div>
                              );
                            })}
                            <div ref={terminalEndRef} />
                          </div>
                        </div>

                        {/* Web3 Execution Buttons */}
                        <div className={styles.actionPanel}>
                          <button
                            onClick={simulateDeployment}
                            disabled={isTerminalBusy || currentAsset?.status !== "Pending Deploy"}
                            className={styles.consoleBtn}
                          >
                            <Layers size={14} />
                            Deploy Contract
                          </button>

                          <button
                            onClick={simulateMinting}
                            disabled={isTerminalBusy || currentAsset?.status !== "Deployed"}
                            className={styles.consoleBtn}
                          >
                            <Coins size={14} />
                            Mint Bricks
                          </button>

                          <button
                            onClick={simulateEscrow}
                            disabled={isTerminalBusy || currentAsset?.status !== "Minted"}
                            className={styles.consoleBtn}
                          >
                            <Send size={14} />
                            Open Escrow
                          </button>
                        </div>
                      </div>

                      {/* Right: Deployed Contract Status Parameters */}
                      <div className={styles.contractInfoCard}>
                        <div className={styles.devTitle}>
                          <Database size={18} style={{ color: "var(--brick-primary)" }} />
                          <span>Smart Contract Registry</span>
                        </div>

                        <div className={styles.contractStatsGrid}>
                          <div className={styles.contractStatRow}>
                            <span className={styles.contractStatLabel}>Asset Name</span>
                            <span style={{ fontWeight: 700 }}>{currentAsset?.name}</span>
                          </div>

                          <div className={styles.contractStatRow}>
                            <span className={styles.contractStatLabel}>Tokenization State</span>
                            <span style={{
                              fontWeight: 700,
                              color: currentAsset?.status === "Fully Active" ? "var(--accent-green)" : "var(--brick-primary)"
                            }}>
                              {currentAsset?.status}
                            </span>
                          </div>

                          <div className={styles.contractStatRow}>
                            <span className={styles.contractStatLabel}>Series Token Address</span>
                            <span
                              className={styles.contractStatVal}
                              title={currentAsset?.contractAddress || "Not Deployed"}
                            >
                              {currentAsset?.contractAddress || "Not Deployed"}
                            </span>
                          </div>

                          <div className={styles.contractStatRow}>
                            <span className={styles.contractStatLabel}>Deployment Txn Hash</span>
                            <span
                              className={styles.contractStatVal}
                              title={currentAsset?.txHash || "Not Transmitted"}
                            >
                              {currentAsset?.txHash || "Not Transmitted"}
                            </span>
                          </div>

                          <div className={styles.contractStatRow}>
                            <span className={styles.contractStatLabel}>Block Target Network</span>
                            <span style={{ fontWeight: 600 }}>Ethereum Mainnet</span>
                          </div>

                          <div className={styles.contractStatRow}>
                            <span className={styles.contractStatLabel}>Gas Optimization Limits</span>
                            <span style={{ fontWeight: 600 }}>852,910 Limit</span>
                          </div>

                          <div className={styles.contractStatRow}>
                            <span className={styles.contractStatLabel}>Contract ABI Standard</span>
                            <span style={{ fontWeight: 600, color: "var(--brick-primary)", display: "flex", alignItems: "center", gap: "0.25rem", cursor: "pointer" }}>
                              <FileCode size={14} /> View ABI
                            </span>
                          </div>
                        </div>

                        <div style={{ display: "flex", gap: "0.5rem", background: "var(--btn-secondary-bg)", borderRadius: "8px", padding: "0.75rem", fontSize: "0.8rem", color: "var(--muted-text)", alignItems: "flex-start", marginTop: "auto" }}>
                          <Lock size={16} style={{ color: "var(--brick-primary)", flexShrink: 0, marginTop: "0.1rem" }} />
                          <span>
                            Tokens are deployed via concreteBuild's whitelisted ERC-20 Series LLC proxy factory. Direct administrative ownership is revoked post-deployment to guarantee decentralization.
                          </span>
                        </div>
                      </div>

                    </div>
                  </motion.div>
                )}

              </section>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
