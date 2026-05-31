"use client";

import { useState, useRef, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Heart,
  Bell,
  MapPin,
  BedDouble,
  Bath,
  Square,
  FileText,
  HelpCircle,
  Users,
  Plus,
  Minus,
  CheckCircle,
  X,
  ChevronLeft,
  ChevronRight,
  Maximize2
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Property, ChartPoint } from "../../../lib/propertiesData";
import styles from "./property.module.css";

interface PropertyDetailsClientProps {
  property: Property;
  isLoggedIn: boolean;
}

export default function PropertyDetailsClient({ property, isLoggedIn }: PropertyDetailsClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"price" | "yield">("price");
  const [activeTimeframe, setActiveTimeframe] = useState<"1D" | "7D" | "30D" | "90D" | "1Y" | "All">("30D");
  const [purchaseQty, setPurchaseQty] = useState(10);
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [currentGalleryIndex, setCurrentGalleryIndex] = useState(0);
  const [isBuying, setIsBuying] = useState(false);
  const [txSuccess, setTxSuccess] = useState(false);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

  // Chart hover interaction states
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const chartRef = useRef<SVGSVGElement | null>(null);

  // Active chart data based on Tab & Timeframe
  const currentChartPoints = useMemo(() => {
    const data = property.history[activeTimeframe];
    return activeTab === "price" ? data.price : data.yield;
  }, [property, activeTab, activeTimeframe]);

  // SVG Chart rendering dimensions
  const chartWidth = 500;
  const chartHeight = 200;
  const paddingX = 20;
  const paddingY = 20;

  // Compute SVG scale mapping
  const pointsMetadata = useMemo(() => {
    if (currentChartPoints.length === 0) return { path: "", coords: [], areaPath: "" };
    
    const minVal = Math.min(...currentChartPoints.map((p) => p.value));
    const maxVal = Math.max(...currentChartPoints.map((p) => p.value));
    const valRange = maxVal - minVal || 1;
    
    const minX = 0;
    const maxX = currentChartPoints.length - 1;
    const xStep = (chartWidth - paddingX * 2) / (maxX || 1);

    const coords = currentChartPoints.map((pt, i) => {
      const x = paddingX + i * xStep;
      // Invert Y axis: higher value maps to lower Y coordinate
      const y = chartHeight - paddingY - ((pt.value - minVal) / valRange) * (chartHeight - paddingY * 2);
      return { x, y, value: pt.value, date: pt.date };
    });

    const path = coords.map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`).join(" ");
    
    // Path for filling the gradient area below line
    const firstCoord = coords[0];
    const lastCoord = coords[coords.length - 1];
    const areaPath = (coords.length > 0 && firstCoord && lastCoord)
      ? `${path} L ${lastCoord.x} ${chartHeight - paddingY} L ${firstCoord.x} ${chartHeight - paddingY} Z`
      : "";

    return { path, coords, areaPath };
  }, [currentChartPoints, chartWidth, chartHeight, paddingX, paddingY]);

  // Handle hover position mapping
  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    if (!chartRef.current || pointsMetadata.coords.length === 0) return;
    const rect = chartRef.current.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    // Convert mouseX to proportional coordinate relative to SVG container width
    const svgMouseX = (mouseX / rect.width) * chartWidth;
    const svgMouseY = (mouseY / rect.height) * chartHeight;

    // Find closest point on X coordinate
    let closestIndex = 0;
    let minDiff = Infinity;
    pointsMetadata.coords.forEach((coord, index) => {
      const diff = Math.abs(coord.x - svgMouseX);
      if (diff < minDiff) {
        minDiff = diff;
        closestIndex = index;
      }
    });

    const activeCoord = pointsMetadata.coords[closestIndex];
    if (!activeCoord) return;

    setHoverIndex(closestIndex);
    // Position tooltip relative to actual mouse position within container
    setMousePos({
      x: (activeCoord.x / chartWidth) * 100,
      y: (activeCoord.y / chartHeight) * 100
    });
  };

  const handleMouseLeave = () => {
    setHoverIndex(null);
  };

  // Transaction Calculations
  const calculatedTotal = property.sharePrice * purchaseQty;
  // Let's estimate daily rent payout: sharePrice * yield / 365 days
  const dailyPayout = (calculatedTotal * (property.currentRentalYield / 100)) / 365;
  const monthlyPayout = dailyPayout * 30.4;

  const handleAction = (type: "buy" | "sell") => {
    if (!isLoggedIn) {
      // Redirect to login page and preserve callbackUrl to return
      router.push(`/login?callbackUrl=/properties/${property.id}`);
      return;
    }
    setIsBuying(true);
    setTimeout(() => {
      setIsBuying(false);
      setTxSuccess(true);
    }, 1500);
  };

  const handleCloseSuccess = () => {
    setTxSuccess(false);
    setPurchaseQty(1);
  };

  return (
    <>
      <div className={styles.breadcrumb}>
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/marketplace">Marketplace</Link>
        <span>/</span>
        <span style={{ color: "var(--foreground)", fontWeight: 600 }}>{property.name}</span>
      </div>

      <div className={styles.titleHeader}>
        <div className={styles.badgeRow}>
          {property.tags.map((tag) => (
            <span key={tag} className={styles.detailBadge}>{tag}</span>
          ))}
        </div>
        <div className={styles.titleRow}>
          <h1 className={styles.titleText}>{property.name}</h1>
          <div className={styles.actionIcons}>
            <button className={styles.iconButton} aria-label="Favorite">
              <Heart size={18} />
            </button>
            <button className={styles.iconButton} aria-label="Alert">
              <Bell size={18} />
            </button>
          </div>
        </div>
        <div className={styles.ratingRow}>
          <div className={styles.ratingStars}>
            {Array.from({ length: 5 }).map((_, i) => (
              <span key={i} style={{ fontSize: "1.1rem" }}>
                {i < Math.floor(property.rating) ? "★" : "☆"}
              </span>
            ))}
          </div>
          <span>
            {property.rating > 0 ? (
              <>
                {property.rating} / 5 (
                <span className={styles.reviewsLink}>{property.reviewsCount} reviews</span>)
              </>
            ) : (
              "Investor Reviews: N/A (0 reviews)"
            )}
          </span>
        </div>
      </div>

      {/* Image Gallery */}
      <div className={styles.galleryWrapper}>
        <div className={styles.galleryGrid}>
          <div className={styles.mainImageWrapper} onClick={() => { setCurrentGalleryIndex(0); setShowGalleryModal(true); }}>
            <img src={property.images[0]} alt={property.name} className={styles.galleryImage} style={{ cursor: "zoom-in" }} />
          </div>
          <div className={styles.sideImagesWrapper}>
            {property.images.slice(1, 3).map((img, i) => (
              <div key={i} className={styles.sideImageInner} onClick={() => { setCurrentGalleryIndex(i + 1); setShowGalleryModal(true); }}>
                <img src={img} alt={`${property.name} interior`} className={styles.galleryImage} style={{ cursor: "zoom-in" }} />
              </div>
            ))}
          </div>
        </div>
        <button className={styles.viewAllBtn} onClick={() => setShowGalleryModal(true)}>
          <Maximize2 size={14} />
          View all photos
        </button>
      </div>

      {/* Grid Layout */}
      <div className={styles.mainGrid}>
        {/* Left column */}
        <div className={styles.leftCol}>
          {/* Spec strip */}
          <div className={styles.specsStrip}>
            <div className={styles.specBlock}>
              <BedDouble size={20} className={styles.specIcon} />
              <span className={styles.specLabel}>Bedrooms</span>
              <span className={styles.specValue}>{property.beds} Beds</span>
            </div>
            <div className={styles.specBlock}>
              <Bath size={20} className={styles.specIcon} />
              <span className={styles.specLabel}>Bathrooms</span>
              <span className={styles.specValue}>{property.baths} Baths</span>
            </div>
            <div className={styles.specBlock}>
              <Square size={18} className={styles.specIcon} />
              <span className={styles.specLabel}>Property Size</span>
              <span className={styles.specValue}>{property.sqft.toLocaleString()} Sqft</span>
            </div>
          </div>

          {/* Interactive Chart */}
          <div className={styles.chartCard}>
            <div className={styles.chartHeader}>
              <div className={styles.typeSelector}>
                <button
                  onClick={() => setActiveTab("price")}
                  className={`${styles.typeBtn} ${activeTab === "price" ? styles.typeBtnActive : ""}`}
                >
                  Price
                </button>
                <button
                  onClick={() => setActiveTab("yield")}
                  className={`${styles.typeBtn} ${activeTab === "yield" ? styles.typeBtnActive : ""}`}
                >
                  Yield
                </button>
              </div>

              <div className={styles.timeframeSelector}>
                {(["1D", "7D", "30D", "90D", "1Y", "All"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setActiveTimeframe(t)}
                    className={`${styles.timeBtn} ${activeTimeframe === t ? styles.timeBtnActive : ""}`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom SVG interactive chart canvas */}
            <div className={styles.chartContent}>
              <svg
                ref={chartRef}
                className={styles.svgChart}
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
              >
                <defs>
                  {/* Glowing background gradient for line area */}
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--brick-primary)" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="var(--brick-primary)" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* X axis grid line */}
                <line
                  x1={paddingX}
                  y1={chartHeight - paddingY}
                  x2={chartWidth - paddingX}
                  y2={chartHeight - paddingY}
                  stroke="var(--card-border)"
                  strokeWidth="1.5"
                />

                {/* Draw area filled with gradient */}
                {pointsMetadata.areaPath && (
                  <path d={pointsMetadata.areaPath} fill="url(#chartGrad)" />
                )}

                {/* Draw line */}
                {pointsMetadata.path && (
                  <path
                    d={pointsMetadata.path}
                    fill="none"
                    stroke="var(--brick-primary)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                )}

                {/* Hover line and dot guideline */}
                {hoverIndex !== null && pointsMetadata.coords[hoverIndex] && (
                  <>
                    <line
                      x1={pointsMetadata.coords[hoverIndex].x}
                      y1={paddingY}
                      x2={pointsMetadata.coords[hoverIndex].x}
                      y2={chartHeight - paddingY}
                      className={styles.chartGuideline}
                    />
                    <circle
                      cx={pointsMetadata.coords[hoverIndex].x}
                      cy={pointsMetadata.coords[hoverIndex].y}
                      r="6"
                      className={styles.chartIndicatorPoint}
                    />
                  </>
                )}
              </svg>

              {/* Dynamic floating HTML tooltip inside relative container */}
              {hoverIndex !== null && pointsMetadata.coords[hoverIndex] && (
                <div
                  className={styles.chartTooltip}
                  style={{
                    left: `${mousePos.x}%`,
                    transform: `translateX(-50%) translateY(-110%)`,
                    top: `${mousePos.y}%`,
                  }}
                >
                  <span className={styles.tooltipDate}>{pointsMetadata.coords[hoverIndex].date}</span>
                  <span className={styles.tooltipValue}>
                    {activeTab === "price"
                      ? `$${pointsMetadata.coords[hoverIndex].value.toFixed(2)}`
                      : `${pointsMetadata.coords[hoverIndex].value.toFixed(2)}%`}
                  </span>
                </div>
              )}
            </div>

            {/* X Axis Labels */}
            <div className={styles.xAxisLabels}>
              <span>{currentChartPoints[0]?.date}</span>
              <span>{currentChartPoints[Math.floor(currentChartPoints.length / 2)]?.date}</span>
              <span>{currentChartPoints[currentChartPoints.length - 1]?.date}</span>
            </div>
          </div>

          {/* Offering Details table */}
          <div className={styles.offeringCard}>
            <div className={styles.offeringTitleRow}>
              <FileText size={18} className={styles.offeringTitleIcon} />
              <h3>Offering Details</h3>
            </div>
            <div className={styles.offeringTable}>
              <div className={styles.offeringRow}>
                <span className={styles.offeringLabel}>Total Property Value</span>
                <span className={styles.offeringValue}>${property.totalPropertyValue.toLocaleString()}</span>
              </div>
              <div className={styles.offeringRow}>
                <span className={styles.offeringLabel}>
                  Equity
                  <span
                    className={styles.helpTrigger}
                    onMouseEnter={() => setActiveTooltip("equity")}
                    onMouseLeave={() => setActiveTooltip(null)}
                    onClick={() => setActiveTooltip(activeTooltip === "equity" ? null : "equity")}
                  >
                    <HelpCircle size={14} />
                    {activeTooltip === "equity" && (
                      <span className={styles.popoverTooltip}>
                        The total amount of investor capital allocated into property ownership shares.
                      </span>
                    )}
                  </span>
                </span>
                <span className={styles.offeringValue}>${property.equity.toLocaleString()}</span>
              </div>
              <div className={styles.offeringRow}>
                <span className={styles.offeringLabel}>
                  Debt
                  <span
                    className={styles.helpTrigger}
                    onMouseEnter={() => setActiveTooltip("debt")}
                    onMouseLeave={() => setActiveTooltip(null)}
                    onClick={() => setActiveTooltip(activeTooltip === "debt" ? null : "debt")}
                  >
                    <HelpCircle size={14} />
                    {activeTooltip === "debt" && (
                      <span className={styles.popoverTooltip}>
                        Physical bank mortgage/loans secured against the property asset.
                      </span>
                    )}
                  </span>
                </span>
                <span className={styles.offeringValue}>${property.debt.toLocaleString()}</span>
              </div>
              <div className={styles.offeringRow}>
                <span className={styles.offeringLabel}>Closing Costs (incl. inspection & appraisal)</span>
                <span className={styles.offeringValue}>${property.closingCosts.toLocaleString()}</span>
              </div>
              <div className={styles.offeringRow}>
                <span className={styles.offeringLabel}>LLC Formation</span>
                <span className={styles.offeringValue}>${property.llcFormation.toLocaleString()}</span>
              </div>
              <div className={styles.offeringRow}>
                <span className={styles.offeringLabel}>
                  Operating Reserve
                  <span
                    className={styles.helpTrigger}
                    onMouseEnter={() => setActiveTooltip("reserve")}
                    onMouseLeave={() => setActiveTooltip(null)}
                    onClick={() => setActiveTooltip(activeTooltip === "reserve" ? null : "reserve")}
                  >
                    <HelpCircle size={14} />
                    {activeTooltip === "reserve" && (
                      <span className={styles.popoverTooltip}>
                        Cash reserves kept in escrow to cover maintenance, vacancies, and repairs.
                      </span>
                    )}
                  </span>
                </span>
                <span className={styles.offeringValue}>${property.operatingReserve.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Property Manager Card */}
          <div className={styles.managerCard}>
            <div className={styles.managerAvatar}>
              {property.propertyManager.split(" ").map((n) => n[0]).join("")}
            </div>
            <div className={styles.managerInfo}>
              <span className={styles.managerLabel}>Property Management Provider</span>
              <span className={styles.managerName}>Managed by {property.propertyManager}</span>
            </div>
          </div>
        </div>

        {/* Right column (Widget) */}
        <div className={styles.rightCol}>
          <div className={styles.stickyWidget}>
            <div className={styles.widgetCard}>
              <div className={styles.widgetHeaderRow}>
                <div>
                  <span className={styles.widgetPriceText}>${property.sharePrice.toFixed(2)}</span>
                  <span className={styles.widgetPriceLabel}> / share</span>
                </div>
                <div className={styles.widgetInvestors}>
                  <Users size={14} />
                  <span>{property.investorsCount}</span>
                </div>
              </div>

              <div className={styles.widgetYieldList}>
                <div className={styles.widgetYieldRow}>
                  <span className={styles.widgetYieldLabel}>Avg Rental Yield</span>
                  <span className={styles.widgetYieldVal}>{property.avgRentalYield.toFixed(2)}%</span>
                </div>
                <div className={styles.widgetYieldRow}>
                  <span className={styles.widgetYieldLabel}>Current Rental Yield</span>
                  <span className={styles.widgetYieldVal}>{property.currentRentalYield.toFixed(2)}%</span>
                </div>
              </div>

              {/* Valuation block */}
              {(() => {
                const isValOver = property.valuationStatus.toLowerCase().includes("overvalued");
                const isValUnder = property.valuationStatus.toLowerCase().includes("undervalued");
                const valBoxStyle = isValOver
                  ? styles.boxOvervalued
                  : isValUnder
                  ? styles.boxUndervalued
                  : styles.boxFair;

                return (
                  <div className={`${styles.widgetValuationBox} ${valBoxStyle}`}>
                    <span className={styles.boxHeader}>{property.valuationStatus}</span>
                    <span className={styles.boxDetail}>{property.valuationDetail}</span>
                  </div>
                );
              })()}

              <div className={styles.calcDivider} />

              {/* Payout Calculator */}
              <div className={styles.calcInputs}>
                <div className={styles.qtyLabelRow}>
                  <span className={styles.qtyLabel}>Quantity of shares</span>
                  {dailyPayout > 0 && (
                    <span className={styles.payoutBadge}>
                      +${dailyPayout.toFixed(2)}/day
                    </span>
                  )}
                </div>

                <div className={styles.qtySelector}>
                  <button
                    onClick={() => setPurchaseQty(Math.max(1, purchaseQty - 1))}
                    className={styles.qtyBtn}
                    aria-label="Decrease Quantity"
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
                    aria-label="Increase Quantity"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                {purchaseQty > 0 && (
                  <div className={styles.widgetYieldList} style={{ marginTop: "0.25rem" }}>
                    <div className={styles.widgetYieldRow} style={{ borderBottom: "none", fontSize: "0.85rem" }}>
                      <span className={styles.widgetYieldLabel}>Projected Monthly Return</span>
                      <span className={styles.widgetYieldVal} style={{ color: "var(--accent-green)" }}>
                        +${monthlyPayout.toFixed(2)} / mo
                      </span>
                    </div>
                  </div>
                )}

                <div className={styles.costPreviewRow}>
                  <span className={styles.costPreviewLabel}>Total Capital Required</span>
                  <span className={styles.costPreviewVal}>${calculatedTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>

              {/* Actions */}
              <div className={styles.widgetActions}>
                <button
                  onClick={() => handleAction("buy")}
                  disabled={isBuying}
                  className="btn btn-brick btnFull"
                >
                  {isBuying ? "Escrowing Funds..." : "Buy"}
                </button>
                <button
                  onClick={() => handleAction("sell")}
                  disabled={isBuying}
                  className="btn btn-secondary btnFull"
                >
                  Sell
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide-Up Purchase Success Modal */}
      <AnimatePresence>
        {txSuccess && (
          <div className={styles.widgetCard} style={{
            position: "fixed",
            bottom: "2rem",
            right: "2rem",
            width: "360px",
            zIndex: 100,
            border: "1px solid var(--brick-primary)",
            boxShadow: "0 10px 40px var(--brick-glow)"
          }}>
            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button onClick={handleCloseSuccess} style={{ background: "transparent", border: "none", cursor: "pointer", color: "var(--muted-text)" }}>
                <X size={18} />
              </button>
            </div>
            <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: "0.75rem", alignItems: "center" }}>
              <CheckCircle size={48} style={{ color: "var(--accent-green)" }} />
              <h4 style={{ fontSize: "1.25rem", fontWeight: 700 }}>Shares Purchased Successfully!</h4>
              <p style={{ fontSize: "0.85rem", color: "var(--muted-text)" }}>
                You co-owned <strong>{purchaseQty} shares</strong> of {property.name}. Your daily payout yields start in 24 hours.
              </p>
              <button onClick={handleCloseSuccess} className="btn btn-brick btnFull" style={{ marginTop: "0.5rem" }}>
                Done
              </button>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* Image Gallery Lightbox Modal */}
      <AnimatePresence>
        {showGalleryModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(8, 8, 9, 0.98)",
              zIndex: 999,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
            onClick={() => setShowGalleryModal(false)}
          >
            <button
              onClick={() => setShowGalleryModal(false)}
              style={{
                position: "absolute",
                top: "1.5rem",
                right: "1.5rem",
                background: "rgba(255, 255, 255, 0.1)",
                border: "none",
                borderRadius: "50%",
                padding: "0.5rem",
                color: "#ffffff",
                cursor: "pointer",
              }}
              aria-label="Close Gallery"
            >
              <X size={24} />
            </button>

            <div
              style={{
                position: "relative",
                width: "90%",
                maxWidth: "1000px",
                height: "70vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Prev Button */}
              <button
                onClick={() => setCurrentGalleryIndex((prev) => (prev === 0 ? property.images.length - 1 : prev - 1))}
                style={{
                  position: "absolute",
                  left: "-3rem",
                  background: "rgba(255, 255, 255, 0.1)",
                  border: "none",
                  borderRadius: "50%",
                  padding: "0.5rem",
                  color: "#ffffff",
                  cursor: "pointer",
                }}
                aria-label="Previous Image"
              >
                <ChevronLeft size={30} />
              </button>

              <img
                src={property.images[currentGalleryIndex]}
                alt={`Property gallery view ${currentGalleryIndex + 1}`}
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  objectFit: "contain",
                  borderRadius: "8px",
                  boxShadow: "0 10px 40px rgba(0,0,0,0.5)",
                }}
              />

              {/* Next Button */}
              <button
                onClick={() => setCurrentGalleryIndex((prev) => (prev === property.images.length - 1 ? 0 : prev + 1))}
                style={{
                  position: "absolute",
                  right: "-3rem",
                  background: "rgba(255, 255, 255, 0.1)",
                  border: "none",
                  borderRadius: "50%",
                  padding: "0.5rem",
                  color: "#ffffff",
                  cursor: "pointer",
                }}
                aria-label="Next Image"
              >
                <ChevronRight size={30} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
