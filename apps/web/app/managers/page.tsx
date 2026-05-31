"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building,
  ClipboardList,
  Users,
  LineChart,
  ChevronLeft,
  ArrowRight,
  TrendingUp,
  Plus,
  Home,
  CheckCircle,
  Clock,
  LogOut,
  MapPin
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import ThemeToggle from "../../components/ThemeToggle";
import Footer from "../../components/Footer";
import styles from "./managers.module.css";

interface ManagedProperty {
  id: string;
  name: string;
  location: string;
  sharePrice: number;
  totalPropertyValue: number;
  fundedPercent: number;
  rentalYield: number;
  status: "Funding" | "Tokenized" | "Pending Approval";
  image: string;
}

export default function ManagersPortal() {
  const [view, setView] = useState<"info" | "pending" | "dashboard" | "create-listing">("info");
  
  // Manager profile mock state
  const [managerProfile, setManagerProfile] = useState({
    companyName: "",
    contactName: "",
    email: "",
    phone: "",
    portfolioSize: "1-5",
    region: "",
  });

  // State to hold the listings portfolio
  const [managedProperties, setManagedProperties] = useState<ManagedProperty[]>([
    {
      id: "4506-s-fallwood-ct",
      name: "4506 S Fallwood Ct",
      location: "Columbia, MO",
      sharePrice: 48.26,
      totalPropertyValue: 465150,
      fundedPercent: 92,
      rentalYield: 15.54,
      status: "Funding",
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=200&auto=format&fit=crop",
    },
    {
      id: "2440-e-webb-st",
      name: "2440 E Webb St",
      location: "Phoenix, AZ",
      sharePrice: 50.00,
      totalPropertyValue: 250000,
      fundedPercent: 100,
      rentalYield: 12.30,
      status: "Tokenized",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=200&auto=format&fit=crop",
    }
  ]);

  // Form submission state
  const [newProperty, setNewProperty] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    beds: "3",
    baths: "2",
    sqft: "1500",
    sharePrice: "50.00",
    totalValue: "300000",
    equity: "120000",
    debt: "180000",
    closingCosts: "1500",
    operatingReserve: "3000",
    rentalYield: "12.5"
  });

  const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setManagerProfile({
      ...managerProfile,
      [e.target.name]: e.target.value,
    });
  };

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call to save application
    setView("pending");
  };

  const handlePropertyChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setNewProperty({
      ...newProperty,
      [e.target.name]: e.target.value,
    });
  };

  const handlePropertySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct new property listing
    const newlyAdded: ManagedProperty = {
      id: `prop-${Date.now()}`,
      name: newProperty.name || newProperty.address || "New Listed Asset",
      location: `${newProperty.city}, ${newProperty.state}`,
      sharePrice: parseFloat(newProperty.sharePrice) || 50.00,
      totalPropertyValue: parseFloat(newProperty.totalValue) || 250000,
      fundedPercent: 0, // Starts at 0% funded
      rentalYield: parseFloat(newProperty.rentalYield) || 10.0,
      status: "Pending Approval", // Needs admin verification/tokenization
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=200&auto=format&fit=crop",
    };

    // Add to manager listings
    setManagedProperties([newlyAdded, ...managedProperties]);
    
    // Reset listing form state
    setNewProperty({
      name: "",
      address: "",
      city: "",
      state: "",
      zip: "",
      beds: "3",
      baths: "2",
      sqft: "1500",
      sharePrice: "50.00",
      totalValue: "300000",
      equity: "120000",
      debt: "180000",
      closingCosts: "1500",
      operatingReserve: "3000",
      rentalYield: "12.5"
    });

    setView("dashboard");
  };

  return (
    <div className={styles.managersPage}>
      {/* Custom Manager Header (replaces standard Navbar) */}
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
            concrete<span style={{ color: "var(--brick-primary)" }}>Build</span> <span style={{ fontSize: "0.8rem", color: "var(--muted-text)", fontWeight: 500 }}>| Manager Portal</span>
          </span>
        </Link>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <ThemeToggle />

          {(view === "dashboard" || view === "create-listing" || view === "pending") && (
            <button
              onClick={() => setView("info")}
              className="btn btn-secondary btn-sm"
              style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}
            >
              <LogOut size={14} />
              Exit Portal
            </button>
          )}
        </div>
      </header>

      <main style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <AnimatePresence mode="wait">
          
          {/* VIEW 1: Information and Signup Onboarding */}
          {view === "info" && (
            <motion.div
              key="info"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col"
            >
              {/* Hero Section */}
              <section className={styles.hero}>
                <div className="container">
                  <h1 className={styles.heroTitle}>
                    List Assets. Co-Manage <span>Liquidity</span>
                  </h1>
                  <p className={styles.heroDesc}>
                    Scale your real estate portfolio, unlock upfront equity, and distribute daily lease distributions via physical-backed asset tokenization.
                  </p>
                </div>
              </section>

              {/* Onboarding grid */}
              <section className="container">
                <div className={styles.infoGrid}>
                  {/* Left Column: Benefits */}
                  <div className={styles.benefitsList}>
                    <div className={styles.benefitItem}>
                      <div className={styles.benefitIcon}>
                        <Building size={20} />
                      </div>
                      <div className={styles.benefitContent}>
                        <h3>Fractional Equity Release</h3>
                        <p>Unlock cash reserves on physical real estate by tokenizing up to 100% of your ownership equity to concreteBuild retail investors.</p>
                      </div>
                    </div>

                    <div className={styles.benefitItem}>
                      <div className={styles.benefitIcon}>
                        <Users size={20} />
                      </div>
                      <div className={styles.benefitContent}>
                        <h3>Institutional Exposure</h3>
                        <p>Connect with a global retail investment audience seeking fractional real estate yields, guaranteeing fast subscription escrow fills.</p>
                      </div>
                    </div>

                    <div className={styles.benefitItem}>
                      <div className={styles.benefitIcon}>
                        <ClipboardList size={20} />
                      </div>
                      <div className={styles.benefitContent}>
                        <h3>Automated Daily Payouts</h3>
                        <p>Distribute rental distributions programmatically. Tenant rent collections are converted and disbursed automatically through smart contracts.</p>
                      </div>
                    </div>

                    <div className={styles.benefitItem}>
                      <div className={styles.benefitIcon}>
                        <LineChart size={20} />
                      </div>
                      <div className={styles.benefitContent}>
                        <h3>Systemized Portfolio Metrics</h3>
                        <p>Track occupancy trends, rent collections, secondary market transactions, and CBLD token reserves on a unified dashboard console.</p>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Sign-up Form */}
                  <div className={styles.formCard}>
                    <h2>Register as a Manager</h2>
                    <p>Submit your property management credentials to join the concreteBuild onboarding queue.</p>
                    <form onSubmit={handleProfileSubmit} className={styles.formGrid}>
                      <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Company / Manager Name</label>
                        <input
                          type="text"
                          name="companyName"
                          value={managerProfile.companyName}
                          onChange={handleProfileChange}
                          required
                          placeholder="e.g. Thompson Realty Group"
                          className={styles.formInput}
                        />
                      </div>

                      <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Contact Person</label>
                        <input
                          type="text"
                          name="contactName"
                          value={managerProfile.contactName}
                          onChange={handleProfileChange}
                          required
                          placeholder="e.g. Tony Thompson"
                          className={styles.formInput}
                        />
                      </div>

                      <div className={styles.formGridTwoCol}>
                        <div className={styles.formGroup}>
                          <label className={styles.formLabel}>Email Address</label>
                          <input
                            type="email"
                            name="email"
                            value={managerProfile.email}
                            onChange={handleProfileChange}
                            required
                            placeholder="tony@thompsonrealty.com"
                            className={styles.formInput}
                          />
                        </div>
                        <div className={styles.formGroup}>
                          <label className={styles.formLabel}>Phone Number</label>
                          <input
                            type="text"
                            name="phone"
                            value={managerProfile.phone}
                            onChange={handleProfileChange}
                            required
                            placeholder="+1 (555) 921-0819"
                            className={styles.formInput}
                          />
                        </div>
                      </div>

                      <div className={styles.formGridTwoCol}>
                        <div className={styles.formGroup}>
                          <label className={styles.formLabel}>Portfolio Size (Units)</label>
                          <select
                            name="portfolioSize"
                            value={managerProfile.portfolioSize}
                            onChange={handleProfileChange}
                            className={styles.formSelect}
                          >
                            <option value="1-5">1 - 5 units</option>
                            <option value="6-20">6 - 20 units</option>
                            <option value="21-100">21 - 100 units</option>
                            <option value="100+">100+ units</option>
                          </select>
                        </div>
                        <div className={styles.formGroup}>
                          <label className={styles.formLabel}>Region of Operation</label>
                          <input
                            type="text"
                            name="region"
                            value={managerProfile.region}
                            onChange={handleProfileChange}
                            required
                            placeholder="e.g. Midwest USA"
                            className={styles.formInput}
                          />
                        </div>
                      </div>

                      <button type="submit" className="btn btn-brick" style={{ width: "100%", marginTop: "1rem" }}>
                        Submit Application
                        <ArrowRight size={16} />
                      </button>
                    </form>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* VIEW 2: Pending Waiting List Screen */}
          {view === "pending" && (
            <motion.div
              key="pending"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3 }}
              className={styles.pendingContainer}
            >
              <div className={styles.waitingCard}>
                <div className={styles.waitingIconWrapper}>
                  <div className={styles.loaderRing} />
                  <Clock size={36} />
                </div>
                <h2>Application Pending</h2>
                <p>
                  Thank you for applying, <strong>{managerProfile.contactName || "Tony Thompson"}</strong>! 
                  Your credentials for <strong>{managerProfile.companyName || "Thompson Realty Group"}</strong> are under review by the concreteBuild compliance committee.
                </p>
                <div style={{ fontSize: "0.85rem", color: "var(--muted-text)", padding: "0.5rem", background: "var(--btn-secondary-bg)", borderRadius: "6px", width: "100%" }}>
                  Queue Position: <strong>#14</strong> | Estimated Review Time: <strong>24 Hours</strong>
                </div>
                <p style={{ fontSize: "0.8rem", color: "var(--muted-text)", fontStyle: "italic" }}>
                  A verification email will be dispatched once tokenization privileges are whitelisted.
                </p>

                {/* Simulated approval button for UI testing */}
                <button
                  onClick={() => setView("dashboard")}
                  className={styles.simBypassBtn}
                >
                  [Simulate Admin Verification Approval]
                </button>
              </div>
            </motion.div>
          )}

          {/* VIEW 3: Manager Dashboard Console */}
          {view === "dashboard" && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className={styles.dashboardContainer}
            >
              <div className="container">
                <div className={styles.dashboardHeader}>
                  <div className={styles.dashboardHeaderTitle}>
                    <h2>Manager Portfolio Console</h2>
                    <p>Control panels for {managerProfile.companyName || "Thompson Realty Group"}</p>
                  </div>

                  <div style={{ display: "flex", gap: "0.75rem" }}>
                    <button
                      onClick={() => setView("create-listing")}
                      className="btn btn-brick btn-sm"
                    >
                      <Plus size={16} />
                      List Property
                    </button>
                    <button
                      onClick={() => setView("info")}
                      className="btn btn-secondary btn-sm"
                      title="Log Out Manager"
                    >
                      <LogOut size={16} />
                    </button>
                  </div>
                </div>

                {/* Dashboard statistics */}
                <div className={styles.metricGrid}>
                  <div className={styles.metricCard}>
                    <div className={styles.metricTop}>
                      <span className={styles.metricTitle}>Active Assets</span>
                      <Building size={16} />
                    </div>
                    <span className={styles.metricVal}>
                      {managedProperties.filter(p => p.status === "Tokenized").length}
                    </span>
                  </div>

                  <div className={styles.metricCard}>
                    <div className={styles.metricTop}>
                      <span className={styles.metricTitle}>Total TVL Managed</span>
                      <TrendingUp size={16} />
                    </div>
                    <span className={styles.metricVal}>
                      ${managedProperties
                        .reduce((acc, curr) => acc + curr.totalPropertyValue, 0)
                        .toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                  </div>

                  <div className={styles.metricCard}>
                    <div className={styles.metricTop}>
                      <span className={styles.metricTitle}>Monthly rent payout</span>
                      <Home size={16} />
                    </div>
                    <span className={styles.metricVal}>$9,820</span>
                  </div>

                  <div className={styles.metricCard}>
                    <div className={styles.metricTop}>
                      <span className={styles.metricTitle}>Avg Yield Paid</span>
                      <TrendingUp size={16} style={{ color: "var(--accent-green)" }} />
                    </div>
                    <span className={`${styles.metricVal} text-accent-green`}>14.15%</span>
                  </div>
                </div>

                {/* Table Portfolio list */}
                <div className={styles.sectionTitleRow}>
                  <h3>Managed Portfolios</h3>
                  <span style={{ fontSize: "0.85rem", color: "var(--muted-text)" }}>
                    Total: {managedProperties.length} Properties
                  </span>
                </div>

                <div className={styles.tableCard}>
                  <div className={styles.tableWrapper}>
                    <table className={styles.propertyTable}>
                      <thead>
                        <tr>
                          <th>Asset Name</th>
                          <th>Total Value</th>
                          <th>Brick Price</th>
                          <th>Current Yield</th>
                          <th>Funding Status</th>
                          <th>Blockchain State</th>
                        </tr>
                      </thead>
                      <tbody>
                        {managedProperties.map((p) => (
                          <tr key={p.id}>
                            <td>
                              <div className={styles.tableNameCol}>
                                <img src={p.image} alt={p.name} className={styles.tablePropThumb} />
                                <div>
                                  <span className={styles.tablePropName}>{p.name}</span>
                                  <div className={styles.tablePropLoc}>
                                    <MapPin size={10} style={{ display: "inline", marginRight: "0.2rem" }} />
                                    {p.location}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td>
                              <span style={{ fontWeight: 600 }}>
                                ${p.totalPropertyValue.toLocaleString()}
                              </span>
                            </td>
                            <td>${p.sharePrice.toFixed(2)}</td>
                            <td style={{ color: "var(--accent-green)", fontWeight: 600 }}>
                              {p.rentalYield.toFixed(2)}%
                            </td>
                            <td>
                              <span style={{ fontWeight: 600 }}>{p.fundedPercent}%</span>
                              <div style={{ width: "100px", height: "4px", background: "var(--btn-secondary-bg)", borderRadius: "100px", overflow: "hidden", marginTop: "0.25rem" }}>
                                <div style={{ height: "100%", width: `${p.fundedPercent}%`, background: "var(--brick-gradient)" }} />
                              </div>
                            </td>
                            <td>
                              {p.status === "Tokenized" && (
                                <span className={`${styles.statusPill} ${styles.statusTokenized}`}>Tokenized</span>
                              )}
                              {p.status === "Funding" && (
                                <span className={`${styles.statusPill} ${styles.statusFunding}`}>Escrow Cap</span>
                              )}
                              {p.status === "Pending Approval" && (
                                <span className={`${styles.statusPill} ${styles.statusPending}`}>Compliance</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* VIEW 4: List New Property form wizard */}
          {view === "create-listing" && (
            <motion.div
              key="create-listing"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className={styles.listingFormSection}
            >
              <div className="container">
                <div className={styles.formHeader}>
                  <button onClick={() => setView("dashboard")} className={styles.backBtn}>
                    <ChevronLeft size={16} />
                    Back to Dashboard
                  </button>
                </div>

                <div className={styles.formWrapper}>
                  <div>
                    <h2 style={{ fontSize: "1.75rem", fontWeight: 800 }}>List Real Estate Asset</h2>
                    <p style={{ color: "var(--muted-text)", fontSize: "0.95rem" }}>
                      Fill in the details to submit a new series property. Submitted properties require admin verification and blockchain deployment.
                    </p>
                  </div>

                  <form onSubmit={handlePropertySubmit} style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}>
                    
                    {/* General section */}
                    <div>
                      <h3 className={styles.formSectionTitle}>1. Property Specifications</h3>
                      <div className={styles.formGrid}>
                        <div className={styles.formGroup}>
                          <label className={styles.formLabel}>Custom Asset Name / Headline</label>
                          <input
                            type="text"
                            name="name"
                            value={newProperty.name}
                            onChange={handlePropertyChange}
                            required
                            placeholder="e.g. 4506 S Fallwood Ct"
                            className={styles.formInput}
                          />
                        </div>

                        <div className={styles.formGroup}>
                          <label className={styles.formLabel}>Street Address</label>
                          <input
                            type="text"
                            name="address"
                            value={newProperty.address}
                            onChange={handlePropertyChange}
                            required
                            placeholder="e.g. 4506 S Fallwood Ct"
                            className={styles.formInput}
                          />
                        </div>

                        <div className={styles.formGridTwoCol}>
                          <div className={styles.formGroup}>
                            <label className={styles.formLabel}>City</label>
                            <input
                              type="text"
                              name="city"
                              value={newProperty.city}
                              onChange={handlePropertyChange}
                              required
                              placeholder="Columbia"
                              className={styles.formInput}
                            />
                          </div>
                          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "0.75rem" }}>
                            <div className={styles.formGroup}>
                              <label className={styles.formLabel}>State</label>
                              <input
                                type="text"
                                name="state"
                                value={newProperty.state}
                                onChange={handlePropertyChange}
                                required
                                placeholder="MO"
                                className={styles.formInput}
                              />
                            </div>
                            <div className={styles.formGroup}>
                              <label className={styles.formLabel}>Zip Code</label>
                              <input
                                type="text"
                                name="zip"
                                value={newProperty.zip}
                                onChange={handlePropertyChange}
                                required
                                placeholder="65203"
                                className={styles.formInput}
                              />
                            </div>
                          </div>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.2fr", gap: "0.75rem" }}>
                          <div className={styles.formGroup}>
                            <label className={styles.formLabel}>Bedrooms</label>
                            <input
                              type="number"
                              name="beds"
                              value={newProperty.beds}
                              onChange={handlePropertyChange}
                              required
                              min="0"
                              className={styles.formInput}
                            />
                          </div>
                          <div className={styles.formGroup}>
                            <label className={styles.formLabel}>Bathrooms</label>
                            <input
                              type="number"
                              name="baths"
                              value={newProperty.baths}
                              onChange={handlePropertyChange}
                              required
                              min="0"
                              className={styles.formInput}
                            />
                          </div>
                          <div className={styles.formGroup}>
                            <label className={styles.formLabel}>Total Sqft</label>
                            <input
                              type="number"
                              name="sqft"
                              value={newProperty.sqft}
                              onChange={handlePropertyChange}
                              required
                              min="1"
                              className={styles.formInput}
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Financial setup */}
                    <div>
                      <h3 className={styles.formSectionTitle}>2. Offering Structure & Financials</h3>
                      <div className={styles.formGrid}>
                        <div className={styles.formGridTwoCol}>
                          <div className={styles.formGroup}>
                            <label className={styles.formLabel}>Total Property Value ($)</label>
                            <input
                              type="number"
                              name="totalValue"
                              value={newProperty.totalValue}
                              onChange={handlePropertyChange}
                              required
                              min="1"
                              className={styles.formInput}
                            />
                          </div>
                          <div className={styles.formGroup}>
                            <label className={styles.formLabel}>Share (Brick) Price ($)</label>
                            <input
                              type="number"
                              name="sharePrice"
                              value={newProperty.sharePrice}
                              onChange={handlePropertyChange}
                              required
                              min="1.00"
                              step="0.01"
                              className={styles.formInput}
                            />
                          </div>
                        </div>

                        <div className={styles.formGridTwoCol}>
                          <div className={styles.formGroup}>
                            <label className={styles.formLabel}>Equity Amount ($)</label>
                            <input
                              type="number"
                              name="equity"
                              value={newProperty.equity}
                              onChange={handlePropertyChange}
                              required
                              className={styles.formInput}
                            />
                          </div>
                          <div className={styles.formGroup}>
                            <label className={styles.formLabel}>Debt Amount ($)</label>
                            <input
                              type="number"
                              name="debt"
                              value={newProperty.debt}
                              onChange={handlePropertyChange}
                              required
                              className={styles.formInput}
                            />
                          </div>
                        </div>

                        <div className={styles.formGridTwoCol}>
                          <div className={styles.formGroup}>
                            <label className={styles.formLabel}>Operating Reserve ($)</label>
                            <input
                              type="number"
                              name="operatingReserve"
                              value={newProperty.operatingReserve}
                              onChange={handlePropertyChange}
                              required
                              className={styles.formInput}
                            />
                          </div>
                          <div className={styles.formGroup}>
                            <label className={styles.formLabel}>Closing Costs ($)</label>
                            <input
                              type="number"
                              name="closingCosts"
                              value={newProperty.closingCosts}
                              onChange={handlePropertyChange}
                              required
                              className={styles.formInput}
                            />
                          </div>
                        </div>

                        <div className={styles.formGroup}>
                          <label className={styles.formLabel}>Projected Rental Yield (%)</label>
                          <input
                            type="number"
                            name="rentalYield"
                            value={newProperty.rentalYield}
                            onChange={handlePropertyChange}
                            required
                            min="0"
                            step="0.01"
                            placeholder="e.g. 15.54"
                            className={styles.formInput}
                          />
                        </div>
                      </div>
                    </div>

                    {/* Image placeholder */}
                    <div>
                      <h3 className={styles.formSectionTitle}>3. Visual Assets</h3>
                      <div className={styles.formGroup}>
                        <label className={styles.formLabel}>Property Image Uploads</label>
                        <div style={{
                          border: "2px dashed var(--card-border)",
                          borderRadius: "8px",
                          padding: "2rem",
                          textAlign: "center",
                          cursor: "pointer",
                          background: "var(--background)",
                          color: "var(--muted-text)",
                          fontSize: "0.85rem"
                        }}>
                          <Plus size={24} style={{ margin: "0 auto 0.5rem" }} />
                          <span>Drag and drop high-res property photos here or click to select files.</span>
                        </div>
                      </div>
                    </div>

                    {/* Form actions */}
                    <div className={styles.formFooter}>
                      <button
                        type="button"
                        onClick={() => setView("dashboard")}
                        className="btn btn-secondary"
                      >
                        Cancel
                      </button>
                      <button type="submit" className="btn btn-brick">
                        Submit Listing
                      </button>
                    </div>

                  </form>
                </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}
