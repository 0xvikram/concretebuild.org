"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, MapPin, BedDouble, Bath, Square, Users, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { properties, Property } from "../../lib/propertiesData";
import styles from "./marketplace.module.css";

// Helper to render sparkline points into SVG path string
const generateSparklinePoints = (points: { value: number }[]) => {
  if (points.length === 0) return "";
  const min = Math.min(...points.map((p) => p.value));
  const max = Math.max(...points.map((p) => p.value));
  const range = max - min || 1;
  const height = 40; // max SVG height inside canvas
  const width = 180; // max SVG width
  const step = width / (points.length - 1 || 1);

  return points
    .map((pt, i) => {
      const x = i * step;
      // invert Y coordinate for SVG standard coordinate space (0,0 is top-left)
      const y = height - ((pt.value - min) / range) * (height - 10) - 5;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
};

export default function MarketplacePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [sortBy, setSortBy] = useState("yield-desc");

  // Filters setup
  const filters = ["All", "Single Family", "Multi-Family", "Cash Flowing", "Owner Occupied", "Seller Buyback"];

  // Filtered and sorted properties
  const filteredProperties = useMemo(() => {
    return properties
      .filter((property) => {
        // Search query check
        const matchSearch =
          property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          property.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
          property.state.toLowerCase().includes(searchQuery.toLowerCase()) ||
          property.zip.includes(searchQuery);

        // Category filter check
        const matchCategory =
          activeFilter === "All" || property.tags.includes(activeFilter);

        return matchSearch && matchCategory;
      })
      .sort((a, b) => {
        if (sortBy === "yield-desc") {
          return b.currentRentalYield - a.currentRentalYield;
        }
        if (sortBy === "price-asc") {
          return a.sharePrice - b.sharePrice;
        }
        if (sortBy === "price-desc") {
          return b.sharePrice - a.sharePrice;
        }
        if (sortBy === "investors-desc") {
          return b.investorsCount - a.investorsCount;
        }
        return 0;
      });
  }, [searchQuery, activeFilter, sortBy]);

  return (
    <div className={styles.marketplacePage}>
      {/* Navbar: Since we are in client, we let it fetch session if it needs or default to standard */}
      <Navbar />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className="container">
          <div className={styles.heroContent}>
            <span className="badge badge-brick styles.heroBadge">Live Tokenized Listings</span>
            <h1 className={styles.heroTitle}>
              Co-own High-Yield <span>Real Estate</span>
            </h1>
            <p className={styles.heroDesc}>
              Browse through institutional-grade, fractionally tokenized properties.
              Invest starting at just $50, track historical charts, and earn daily passive rental yields.
            </p>
          </div>
        </div>
      </section>

      {/* Controls Bar */}
      <section className={styles.controlsSection}>
        <div className="container">
          <div className={styles.controlsContainer}>
            {/* Filter Tabs */}
            <div className={styles.filterTabs}>
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`${styles.tabButton} ${
                    activeFilter === filter ? styles.tabButtonActive : ""
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>

            {/* Search and Sort Group */}
            <div className={styles.searchSortGroup}>
              <div className={styles.searchWrapper}>
                <Search size={18} className={styles.searchIcon} />
                <input
                  type="text"
                  placeholder="Search by city, state, zip..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={styles.searchInput}
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={styles.sortSelect}
              >
                <option value="yield-desc">Yield (Highest first)</option>
                <option value="price-asc">Price (Lowest first)</option>
                <option value="price-desc">Price (Highest first)</option>
                <option value="investors-desc">Most Popular</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Grid Section */}
      <section className={styles.gridSection}>
        <div className="container">
          <AnimatePresence mode="popLayout">
            {filteredProperties.length > 0 ? (
              <motion.div layout className={styles.cardsGrid}>
                {filteredProperties.map((property) => {
                  const sparklinePath = generateSparklinePoints(property.history["30D"].price);
                  const isValOver = property.valuationStatus.toLowerCase().includes("overvalued");
                  const isValUnder = property.valuationStatus.toLowerCase().includes("undervalued");
                  const valClass = isValOver
                    ? styles.valOvervalued
                    : isValUnder
                    ? styles.valUndervalued
                    : styles.valFair;

                  return (
                    <motion.div
                      layout
                      key={property.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3 }}
                      className={styles.propertyCard}
                    >
                      <Link href={`/properties/${property.id}`} className="flex flex-col h-full w-full">
                        {/* Image overlay with tags */}
                        <div className={styles.imageSection}>
                          <img
                            src={property.images[0]}
                            alt={property.name}
                            className={styles.propertyImage}
                            loading="lazy"
                          />
                          <div className={styles.tagOverlay}>
                            {property.tags.slice(0, 2).map((t) => {
                              let tagStyle = "";
                              if (t === "Single Family") tagStyle = styles.tagSingleFamily || "";
                              else if (t === "Multi-Family") tagStyle = styles.tagMultiFamily || "";
                              else if (t === "Cash Flowing") tagStyle = styles.tagCashFlowing || "";
                              else if (t === "Owner Occupied") tagStyle = styles.tagOwnerOccupied || "";
                              else if (t === "Seller Buyback") tagStyle = styles.tagSellerBuyback || "";

                              return (
                                <span key={t} className={`${styles.overlayBadge} ${tagStyle}`}>
                                  {t}
                                </span>
                              );
                            })}
                          </div>
                          <div className={`${styles.valuationOverlay} ${valClass}`}>
                            {property.valuationStatus}
                          </div>
                        </div>

                        {/* Card details */}
                        <div className={styles.cardContent}>
                          {/* Specs */}
                          <div className={styles.specsRow}>
                            <div className={styles.specItem}>
                              <BedDouble size={14} />
                              <span>{property.beds} Beds</span>
                            </div>
                            <div className={styles.specItem}>
                              <Bath size={14} />
                              <span>{property.baths} Baths</span>
                            </div>
                            <div className={styles.specItem}>
                              <Square size={12} />
                              <span>{property.sqft.toLocaleString()} Sqft</span>
                            </div>
                          </div>

                          {/* Name & Location */}
                          <h3 className={styles.propertyName}>{property.name}</h3>
                          <div className={styles.propertyLocation}>
                            <MapPin size={14} />
                            <span>
                              {property.city}, {property.state} {property.zip}
                            </span>
                          </div>

                          {/* 30D Performance Sparkline */}
                          <div className={styles.sparklineWrapper}>
                            <svg className={styles.sparklineSvg} viewBox="0 0 180 50">
                              <defs>
                                <linearGradient id={`cardGrad-${property.id}`} x1="0" y1="0" x2="0" y2="1">
                                  <stop offset="0%" stopColor="var(--brick-primary)" stopOpacity="0.3" />
                                  <stop offset="100%" stopColor="var(--brick-primary)" stopOpacity="0.0" />
                                </linearGradient>
                              </defs>
                              {sparklinePath && (
                                <>
                                  <path
                                    d={`${sparklinePath} L 180 50 L 0 50 Z`}
                                    fill={`url(#cardGrad-${property.id})`}
                                  />
                                  <path
                                    d={sparklinePath}
                                    fill="none"
                                    stroke="var(--brick-primary)"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                  />
                                </>
                              )}
                            </svg>
                          </div>

                          {/* Metrics Grid */}
                          <div className={styles.metricsGrid}>
                            <div className={styles.metricBox}>
                              <span className={styles.metricLabel}>Brick Price</span>
                              <span className={styles.metricValue}>
                                ${property.sharePrice.toFixed(2)}
                              </span>
                            </div>
                            <div className={styles.metricBox}>
                              <span className={styles.metricLabel}>Rental Yield</span>
                              <span className={`${styles.metricValue} ${styles.metricGreen}`}>
                                {property.currentRentalYield.toFixed(2)}%
                              </span>
                            </div>
                            <div className={styles.metricBox}>
                              <span className={styles.metricLabel}>Investors</span>
                              <span className={styles.metricValue}>
                                <Users size={12} style={{ display: "inline", marginRight: "0.2rem" }} />
                                {property.investorsCount}
                              </span>
                            </div>
                            <div className={styles.metricBox}>
                              <span className={styles.metricLabel}>Projected Yield</span>
                              <span className={styles.metricValue}>
                                {property.avgRentalYield.toFixed(2)}%
                              </span>
                            </div>
                          </div>

                          {/* Funding details */}
                          <div className={styles.fundingWrapper}>
                            <div className={styles.fundingBarTrack}>
                              <div
                                className={styles.fundingBarFill}
                                style={{ width: `${property.fundedPercent}%` }}
                              />
                            </div>
                            <div className={styles.fundingText}>
                              <span className={styles.fundingPercent}>
                                {property.fundedPercent}% funded
                              </span>
                              <span className={styles.fundingAmt}>
                                ${(
                                  (property.fundedPercent / 100) *
                                  property.totalPropertyValue
                                ).toLocaleString(undefined, { maximumFractionDigits: 0 })}{" "}
                                / ${property.totalPropertyValue.toLocaleString()}
                              </span>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  );
                })}
              </motion.div>
            ) : (
              <div className={styles.emptyState}>
                <h3 className={styles.emptyTitle}>No Properties Found</h3>
                <p>Try refining your search keyword or selecting a different filter option.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <Footer />
    </div>
  );
}
