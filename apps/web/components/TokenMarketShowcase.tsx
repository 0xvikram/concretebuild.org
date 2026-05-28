"use client";

import { useState } from "react";
import {
  Home,
  BarChart3,
  FileText,
  Mail,
  Settings,
  LogOut,
  MapPin,
  DollarSign,
  TrendingUp,
  Percent,
  Plus,
  Minus,
  CheckCircle,
  X,
  Lock,
  MoreVertical,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./TokenMarketShowcase.module.css";

interface Property {
  id: number;
  name: string;
  location: string;
  tag: string;
  brickPrice: number;
  yield: string;
  dailyRent: number;
  raised: number;
  total: number;
  performanceChart: string; // SVG path
}

export default function TokenMarketShowcase() {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [purchaseQty, setPurchaseQty] = useState(10); // Default 10 bricks ($500)
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const properties: Property[] = [
    {
      id: 1,
      name: "Brooklyn Apartment Complex",
      location: "Brooklyn, NY",
      tag: "TOKENIZATION",
      brickPrice: 50.0,
      yield: "8.92%",
      dailyRent: 0.08,
      raised: 420000,
      total: 538000,
      performanceChart: "M 0 40 Q 25 15 50 45 T 100 20 T 150 50 T 200 10",
    },
    {
      id: 2,
      name: "Austin Office Tower",
      location: "Austin, TX",
      tag: "COMMERCIAL",
      brickPrice: 100.0,
      yield: "12.45%",
      dailyRent: 0.14,
      raised: 1250000,
      total: 2000000,
      performanceChart: "M 0 35 Q 25 50 50 25 T 100 45 T 150 15 T 200 30",
    },
    {
      id: 3,
      name: "Moniton Commercial Center",
      location: "Chicago, IL",
      tag: "COMMERCIAL",
      brickPrice: 75.0,
      yield: "10.15%",
      dailyRent: 0.11,
      raised: 680000,
      total: 850000,
      performanceChart: "M 0 50 Q 25 30 50 40 T 100 20 T 150 35 T 200 15",
    },
    {
      id: 4,
      name: "Angathan Medical Hub",
      location: "Seattle, WA",
      tag: "HEALTHCARE",
      brickPrice: 50.0,
      yield: "11.20%",
      dailyRent: 0.09,
      raised: 920000,
      total: 1000000,
      performanceChart: "M 0 45 Q 25 20 50 35 T 100 15 T 150 40 T 200 5",
    },
    {
      id: 5,
      name: "Phoenix Multi-Family",
      location: "Phoenix, AZ",
      tag: "TOKENIZATION",
      brickPrice: 60.0,
      yield: "9.35%",
      dailyRent: 0.09,
      raised: 370000,
      total: 500000,
      performanceChart: "M 0 30 Q 25 45 50 15 T 100 35 T 150 20 T 200 25",
    },
    {
      id: 6,
      name: "Miami Beach Resort",
      location: "Miami, FL",
      tag: "HOSPITALITY",
      brickPrice: 150.0,
      yield: "14.80%",
      dailyRent: 0.22,
      raised: 2150000,
      total: 2500000,
      performanceChart: "M 0 55 Q 25 35 50 45 T 100 25 T 150 15 T 200 5",
    },
  ];

  const handleOpenBuy = (property: Property) => {
    setSelectedProperty(property);
    setPurchaseQty(10);
    setIsSuccess(false);
  };

  const handleConfirmPurchase = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 1500);
  };

  const calculatedTotal = selectedProperty ? selectedProperty.brickPrice * purchaseQty : 0;
  const estimatedDailyYield = selectedProperty ? selectedProperty.dailyRent * purchaseQty : 0;

  return (
    <section id="marketplace" className={`section ${styles.showcaseSection}`}>
      <div className="radial-glow" style={{ bottom: "-10%", right: "10%" }} />

      <div className="container">
        <div className={styles.sectionHeader}>
          <span className="badge badge-brick">Platform Live Preview</span>
          <h2>Explore Fractional Assets</h2>
          <p>
            Experience the concreteBuild investor dashboard. Select any property
            card to simulate purchasing tokenized shares.
          </p>
        </div>

        {/* Dashboard Frame Mockup matching user image layout */}
        <div className={styles.dashboardFrame}>
          {/* Dashboard Left Sidebar */}
          <div className={styles.sidebar}>
            <div className={styles.sidebarLogo}>
              <svg viewBox="0 0 24 24" width="24" height="24" className={styles.sidebarSvg}>
                <path d="M12 2L2 7l10 5 10-5-10-5z" fill="var(--brick-primary)" />
                <path d="M2 17l10 5 10-5" stroke="var(--brick-primary)" strokeWidth="2" fill="none" />
                <path d="M2 12l10 5 10-5" stroke="var(--brick-primary)" strokeWidth="2" fill="none" />
              </svg>
            </div>
            
            <div className={styles.sidebarNav}>
              <div className={`${styles.sidebarLink} ${styles.sidebarLinkActive}`}>
                <Home size={18} />
              </div>
              <div className={styles.sidebarLink}>
                <BarChart3 size={18} />
              </div>
              <div className={styles.sidebarLink}>
                <FileText size={18} />
              </div>
              <div className={styles.sidebarLink}>
                <Mail size={18} />
              </div>
              <div className={styles.sidebarLink}>
                <Settings size={18} />
              </div>
            </div>

            <div className={styles.sidebarFooter}>
              <div className={styles.sidebarLink}>
                <LogOut size={18} />
              </div>
            </div>
          </div>

          {/* Dashboard Main Workspace */}
          <div className={styles.mainWorkspace}>
            <div className={styles.workspaceHeader}>
              <div className={styles.workspaceTitle}>
                <h3>Token Marketplace</h3>
                <span className={styles.tagline}>Available Properties</span>
              </div>
              
              <div className={styles.userProfile}>
                <div className={styles.notificationBell}>
                  <div className={styles.bellDot} />
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                </div>
                <div className={styles.avatar}>
                  <span>JD</span>
                </div>
              </div>
            </div>

            {/* Dashboard Cards Grid */}
            <div className={styles.cardsGrid}>
              {properties.map((property) => {
                const percentFunded = Math.round((property.raised / property.total) * 100);
                return (
                  <div key={property.id} className={styles.propertyCard}>
                    {/* Subtle Brick Gradient overlay in card background */}
                    <div className={styles.cardGlowOverlay} />

                    <div className={styles.cardTop}>
                      <div>
                        <span className={styles.categoryTag}>{property.tag}</span>
                        <h4 className={styles.propertyName}>{property.name}</h4>
                      </div>
                      <button className={styles.menuBtn}>
                        <MoreVertical size={16} />
                      </button>
                    </div>

                    <div className={styles.cardMiddle}>
                      {/* Performance Sparkline */}
                      <div className={styles.chartWrapper}>
                        <svg className={styles.sparkline} viewBox="0 0 200 60">
                          <defs>
                            <linearGradient id={`sparklineGrad-${property.id}`} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="var(--brick-primary)" stopOpacity="0.4" />
                              <stop offset="100%" stopColor="var(--brick-primary)" stopOpacity="0.0" />
                            </linearGradient>
                          </defs>
                          <path
                            d={`${property.performanceChart} L 200 60 L 0 60 Z`}
                            fill={`url(#sparklineGrad-${property.id})`}
                          />
                          <path
                            d={property.performanceChart}
                            fill="none"
                            stroke="var(--brick-primary)"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>

                      {/* Performance Grid Data */}
                      <div className={styles.gridStats}>
                        <div className={styles.statBox}>
                          <span className={styles.statLabel}>Price</span>
                          <span className={styles.statVal}>${property.brickPrice.toFixed(2)}</span>
                        </div>
                        <div className={styles.statBox}>
                          <span className={styles.statLabel}>IRR</span>
                          <span className={`${styles.statVal} ${styles.statGreen}`}>{property.yield}</span>
                        </div>
                        <div className={styles.statBox}>
                          <span className={styles.statLabel}>Daily Yield</span>
                          <span className={styles.statVal}>${property.dailyRent.toFixed(2)}/T</span>
                        </div>
                        <div className={styles.statBox}>
                          <span className={styles.statLabel}>Location</span>
                          <span className={styles.statVal} title={property.location}>
                            {property.location.split(",")[0]}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className={styles.cardBottom}>
                      <div className={styles.raisedInfo}>
                        <div className={styles.raisedTrack}>
                          <div className={styles.raisedFill} style={{ width: `${percentFunded}%` }} />
                        </div>
                        <div className={styles.raisedText}>
                          <span>{percentFunded}% Funded</span>
                          <span>${(property.raised / 1000).toFixed(0)}k / ${(property.total / 1000).toFixed(0)}k</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleOpenBuy(property)}
                        className={styles.buyBtn}
                      >
                        BUY
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Slide-Up Purchase simulation drawer modal */}
      <AnimatePresence>
        {selectedProperty && (
          <div className={styles.modalOverlay} onClick={() => setSelectedProperty(null)}>
            <motion.div
              initial={{ y: "100%", opacity: 0.5 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0.5 }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className={styles.modalContent}
              onClick={(e) => e.stopPropagation()}
            >
              <button className={styles.closeBtn} onClick={() => setSelectedProperty(null)}>
                <X size={20} />
              </button>

              {!isSuccess ? (
                <>
                  <div className={styles.modalHeader}>
                    <span className={styles.modalSub}>Invest in Assets</span>
                    <h3>Acquire Shares: {selectedProperty.name}</h3>
                    <p className={styles.locationDetail}>
                      <MapPin size={14} style={{ marginRight: "0.25rem" }} />
                      {selectedProperty.location} — Fractional Legal Tokenization
                    </p>
                  </div>

                  <div className={styles.modalBody}>
                    <div className={styles.metricRow}>
                      <div className={styles.metricItem}>
                        <span>Asset Class</span>
                        <h4>{selectedProperty.tag}</h4>
                      </div>
                      <div className={styles.metricItem}>
                        <span>Share (Brick) Price</span>
                        <h4>${selectedProperty.brickPrice.toFixed(2)}</h4>
                      </div>
                      <div className={styles.metricItem}>
                        <span>Target Yield (IRR)</span>
                        <h4 className={styles.textGreen}>{selectedProperty.yield}</h4>
                      </div>
                    </div>

                    <div className={styles.checkoutBox}>
                      <label className={styles.qtyLabel}>Specify Bricks to Purchase</label>
                      <div className={styles.qtySelector}>
                        <button
                          onClick={() => setPurchaseQty(Math.max(1, purchaseQty - 1))}
                          className={styles.qtyBtn}
                        >
                          <Minus size={16} />
                        </button>
                        <input
                          type="number"
                          value={purchaseQty}
                          onChange={(e) => setPurchaseQty(Math.max(1, parseInt(e.target.value) || 1))}
                          className={styles.qtyInput}
                        />
                        <button
                          onClick={() => setPurchaseQty(purchaseQty + 1)}
                          className={styles.qtyBtn}
                        >
                          <Plus size={16} />
                        </button>
                      </div>

                      <div className={styles.costCalculations}>
                        <div className={styles.calcRow}>
                          <span>Gross Capital Invested</span>
                          <span>${calculatedTotal.toLocaleString()}</span>
                        </div>
                        <div className={styles.calcRow}>
                          <span>Estimated Daily Rental Income</span>
                          <span className={styles.textGreen}>+${estimatedDailyYield.toFixed(2)} / day</span>
                        </div>
                        <div className={styles.calcRow}>
                          <span>Estimated Monthly Return</span>
                          <span className={styles.textGreen}>+${(estimatedDailyYield * 30.4).toFixed(2)} / mo</span>
                        </div>
                      </div>
                    </div>

                    <div className={styles.complianceNotice}>
                      <Lock size={12} style={{ marginRight: "0.25rem" }} />
                      Funds securitized via automated smart contract escrow. Exit liquidity guaranteed via secondary markets.
                    </div>
                  </div>

                  <div className={styles.modalFooter}>
                    <button
                      onClick={() => setSelectedProperty(null)}
                      className="btn btn-secondary"
                      disabled={isLoading}
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleConfirmPurchase}
                      className="btn btn-brick"
                      style={{ flex: 1 }}
                      disabled={isLoading}
                    >
                      {isLoading ? "Escrowing Assets..." : `Authorize Escrow - $${calculatedTotal.toLocaleString()}`}
                    </button>
                  </div>
                </>
              ) : (
                <div className={styles.successScreen}>
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.4 }}
                    className={styles.successIconWrapper}
                  >
                    <CheckCircle size={64} className={styles.successIcon} />
                  </motion.div>
                  <h3>Token Acquisition Authorized!</h3>
                  <p>
                    You have successfully allocated <strong>{purchaseQty} Bricks</strong> in the{" "}
                    <strong>{selectedProperty.name}</strong>.
                  </p>
                  <div className={styles.successReceipt}>
                    <div className={styles.receiptLine}>
                      <span>Transaction ID:</span>
                      <code>cb_tx_9210a58e</code>
                    </div>
                    <div className={styles.receiptLine}>
                      <span>Total Allocation:</span>
                      <span>${calculatedTotal.toLocaleString()} USD</span>
                    </div>
                    <div className={styles.receiptLine}>
                      <span>Daily Returns Start:</span>
                      <span>In 24 Hours (Estimated)</span>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedProperty(null)}
                    className="btn btn-brick"
                    style={{ width: "100%", marginTop: "1rem" }}
                  >
                    Return to Marketplace
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
