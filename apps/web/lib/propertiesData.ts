export interface ChartPoint {
  date: string;
  value: number;
}

export interface ChartData {
  price: ChartPoint[];
  yield: ChartPoint[];
}

export interface Property {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  tags: string[];
  beds: number;
  baths: number;
  sqft: number;
  sharePrice: number;
  avgRentalYield: number;
  currentRentalYield: number;
  investorsCount: number;
  fundedPercent: number;
  totalPropertyValue: number;
  equity: number;
  debt: number;
  closingCosts: number;
  llcFormation: number;
  operatingReserve: number;
  valuationStatus: string;
  valuationDetail: string;
  rating: number;
  reviewsCount: number;
  propertyManager: string;
  images: string[];
  history: {
    "1D": ChartData;
    "7D": ChartData;
    "30D": ChartData;
    "90D": ChartData;
    "1Y": ChartData;
    "All": ChartData;
  };
}

export const properties: Property[] = [
  {
    id: "4506-s-fallwood-ct",
    name: "4506 S Fallwood Ct",
    address: "4506 S Fallwood Ct",
    city: "Columbia",
    state: "MO",
    zip: "65203",
    tags: ["Single Family", "Cash Flowing", "Owner Occupied", "Seller Buyback"],
    beds: 5,
    baths: 3,
    sqft: 3095,
    sharePrice: 48.26,
    avgRentalYield: 15.66,
    currentRentalYield: 15.54,
    investorsCount: 132,
    fundedPercent: 92,
    totalPropertyValue: 465150,
    equity: 189800,
    debt: 275350,
    closingCosts: 1450,
    llcFormation: 650,
    operatingReserve: 3343.82,
    valuationStatus: "10% overvalued",
    valuationDetail: "Market $449,010 vs fair value $407,471",
    rating: 0,
    reviewsCount: 0,
    propertyManager: "Tony Thompson",
    images: [
      "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800&auto=format&fit=crop",
    ],
    history: {
      "1D": {
        price: [
          { date: "09:00 AM", value: 48.20 },
          { date: "11:00 AM", value: 48.22 },
          { date: "01:00 PM", value: 48.25 },
          { date: "03:00 PM", value: 48.23 },
          { date: "05:00 PM", value: 48.26 },
        ],
        yield: [
          { date: "09:00 AM", value: 15.50 },
          { date: "11:00 AM", value: 15.52 },
          { date: "01:00 PM", value: 15.55 },
          { date: "03:00 PM", value: 15.53 },
          { date: "05:00 PM", value: 15.54 },
        ],
      },
      "7D": {
        price: [
          { date: "May 25", value: 47.90 },
          { date: "May 26", value: 48.00 },
          { date: "May 27", value: 48.10 },
          { date: "May 28", value: 48.05 },
          { date: "May 29", value: 48.15 },
          { date: "May 30", value: 48.20 },
          { date: "May 31", value: 48.26 },
        ],
        yield: [
          { date: "May 25", value: 15.42 },
          { date: "May 26", value: 15.45 },
          { date: "May 27", value: 15.48 },
          { date: "May 28", value: 15.46 },
          { date: "May 29", value: 15.50 },
          { date: "May 30", value: 15.52 },
          { date: "May 31", value: 15.54 },
        ],
      },
      "30D": {
        price: [
          { date: "Apr 29", value: 48.50 },
          { date: "May 03", value: 49.20 },
          { date: "May 07", value: 50.10 },
          { date: "May 11", value: 46.80 },
          { date: "May 15", value: 47.10 },
          { date: "May 19", value: 47.30 },
          { date: "May 21", value: 46.50 },
          { date: "May 25", value: 47.80 },
          { date: "May 29", value: 48.15 },
          { date: "May 31", value: 48.26 },
        ],
        yield: [
          { date: "Apr 29", value: 15.60 },
          { date: "May 03", value: 15.80 },
          { date: "May 07", value: 16.10 },
          { date: "May 11", value: 15.00 },
          { date: "May 15", value: 15.15 },
          { date: "May 19", value: 15.22 },
          { date: "May 21", value: 14.90 },
          { date: "May 25", value: 15.35 },
          { date: "May 29", value: 15.50 },
          { date: "May 31", value: 15.54 },
        ],
      },
      "90D": {
        price: [
          { date: "Mar 02", value: 46.20 },
          { date: "Mar 16", value: 46.80 },
          { date: "Mar 30", value: 47.50 },
          { date: "Apr 13", value: 48.10 },
          { date: "Apr 27", value: 48.40 },
          { date: "May 11", value: 46.80 },
          { date: "May 25", value: 47.80 },
          { date: "May 31", value: 48.26 },
        ],
        yield: [
          { date: "Mar 02", value: 14.85 },
          { date: "Mar 16", value: 15.00 },
          { date: "Mar 30", value: 15.25 },
          { date: "Apr 13", value: 15.45 },
          { date: "Apr 27", value: 15.55 },
          { date: "May 11", value: 15.00 },
          { date: "May 25", value: 15.35 },
          { date: "May 31", value: 15.54 },
        ],
      },
      "1Y": {
        price: [
          { date: "Jun 2025", value: 42.00 },
          { date: "Aug 2025", value: 43.50 },
          { date: "Oct 2025", value: 44.80 },
          { date: "Dec 2025", value: 45.20 },
          { date: "Feb 2026", value: 46.10 },
          { date: "Apr 2026", value: 48.30 },
          { date: "May 2026", value: 48.26 },
        ],
        yield: [
          { date: "Jun 2025", value: 13.50 },
          { date: "Aug 2025", value: 13.90 },
          { date: "Oct 2025", value: 14.30 },
          { date: "Dec 2025", value: 14.45 },
          { date: "Feb 2026", value: 14.70 },
          { date: "Apr 2026", value: 15.55 },
          { date: "May 2026", value: 15.54 },
        ],
      },
      "All": {
        price: [
          { date: "Jan 2024", value: 38.00 },
          { date: "Jun 2024", value: 40.50 },
          { date: "Jan 2025", value: 44.20 },
          { date: "Jun 2025", value: 42.00 },
          { date: "Jan 2026", value: 45.80 },
          { date: "May 2026", value: 48.26 },
        ],
        yield: [
          { date: "Jan 2024", value: 12.20 },
          { date: "Jun 2024", value: 13.00 },
          { date: "Jan 2025", value: 14.15 },
          { date: "Jun 2025", value: 13.50 },
          { date: "Jan 2026", value: 14.65 },
          { date: "May 2026", value: 15.54 },
        ],
      },
    },
  },
  {
    id: "2440-e-webb-st",
    name: "2440 E Webb St",
    address: "2440 E Webb St",
    city: "Phoenix",
    state: "AZ",
    zip: "85032",
    tags: ["Single Family", "Cash Flowing", "Seller Buyback"],
    beds: 3,
    baths: 2,
    sqft: 1800,
    sharePrice: 50.00,
    avgRentalYield: 12.50,
    currentRentalYield: 12.30,
    investorsCount: 85,
    fundedPercent: 100,
    totalPropertyValue: 250000,
    equity: 100000,
    debt: 150000,
    closingCosts: 1200,
    llcFormation: 650,
    operatingReserve: 2000,
    valuationStatus: "Fair value",
    valuationDetail: "Market value aligns closely with local appraisal data.",
    rating: 4.5,
    reviewsCount: 3,
    propertyManager: "Marcus Vance",
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=800&auto=format&fit=crop",
    ],
    history: {
      "1D": {
        price: [
          { date: "09:00 AM", value: 50.00 },
          { date: "05:00 PM", value: 50.00 },
        ],
        yield: [
          { date: "09:00 AM", value: 12.30 },
          { date: "05:00 PM", value: 12.30 },
        ],
      },
      "7D": {
        price: [
          { date: "May 25", value: 49.80 },
          { date: "May 31", value: 50.00 },
        ],
        yield: [
          { date: "May 25", value: 12.25 },
          { date: "May 31", value: 12.30 },
        ],
      },
      "30D": {
        price: [
          { date: "Apr 29", value: 49.50 },
          { date: "May 10", value: 49.75 },
          { date: "May 20", value: 49.90 },
          { date: "May 31", value: 50.00 },
        ],
        yield: [
          { date: "Apr 29", value: 12.18 },
          { date: "May 10", value: 12.24 },
          { date: "May 20", value: 12.28 },
          { date: "May 31", value: 12.30 },
        ],
      },
      "90D": {
        price: [
          { date: "Mar 02", value: 49.00 },
          { date: "Apr 15", value: 49.50 },
          { date: "May 31", value: 50.00 },
        ],
        yield: [
          { date: "Mar 02", value: 12.05 },
          { date: "Apr 15", value: 12.18 },
          { date: "May 31", value: 12.30 },
        ],
      },
      "1Y": {
        price: [
          { date: "Jun 2025", value: 47.50 },
          { date: "Dec 2025", value: 48.80 },
          { date: "May 2026", value: 50.00 },
        ],
        yield: [
          { date: "Jun 2025", value: 11.68 },
          { date: "Dec 2025", value: 12.00 },
          { date: "May 2026", value: 12.30 },
        ],
      },
      "All": {
        price: [
          { date: "Jan 2024", value: 45.00 },
          { date: "Jun 2024", value: 46.80 },
          { date: "Jan 2025", value: 48.50 },
          { date: "May 2026", value: 50.00 },
        ],
        yield: [
          { date: "Jan 2024", value: 11.00 },
          { date: "Jun 2024", value: 11.50 },
          { date: "Jan 2025", value: 11.93 },
          { date: "May 2026", value: 12.30 },
        ],
      },
    },
  },
  {
    id: "883-n-wood-st",
    name: "883 N Wood St",
    address: "883 N Wood St",
    city: "Chicago",
    state: "IL",
    zip: "60622",
    tags: ["Multi-Family", "Cash Flowing", "Owner Occupied"],
    beds: 8,
    baths: 6,
    sqft: 4200,
    sharePrice: 95.50,
    avgRentalYield: 14.20,
    currentRentalYield: 14.10,
    investorsCount: 210,
    fundedPercent: 78,
    totalPropertyValue: 760000,
    equity: 360000,
    debt: 400000,
    closingCosts: 2500,
    llcFormation: 650,
    operatingReserve: 5500,
    valuationStatus: "5% undervalued",
    valuationDetail: "Recent comparable sales in East Village indicate local growth potential.",
    rating: 4.8,
    reviewsCount: 12,
    propertyManager: "Urban Capital Management",
    images: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1527030280862-64139fbe04ca?q=80&w=800&auto=format&fit=crop",
    ],
    history: {
      "1D": {
        price: [
          { date: "09:00 AM", value: 95.40 },
          { date: "05:00 PM", value: 95.50 },
        ],
        yield: [
          { date: "09:00 AM", value: 14.08 },
          { date: "05:00 PM", value: 14.10 },
        ],
      },
      "7D": {
        price: [
          { date: "May 25", value: 95.00 },
          { date: "May 31", value: 95.50 },
        ],
        yield: [
          { date: "May 25", value: 14.02 },
          { date: "May 31", value: 14.10 },
        ],
      },
      "30D": {
        price: [
          { date: "Apr 29", value: 94.20 },
          { date: "May 10", value: 94.80 },
          { date: "May 20", value: 95.10 },
          { date: "May 31", value: 95.50 },
        ],
        yield: [
          { date: "Apr 29", value: 13.90 },
          { date: "May 10", value: 14.00 },
          { date: "May 20", value: 14.04 },
          { date: "May 31", value: 14.10 },
        ],
      },
      "90D": {
        price: [
          { date: "Mar 02", value: 93.00 },
          { date: "Apr 15", value: 94.20 },
          { date: "May 31", value: 95.50 },
        ],
        yield: [
          { date: "Mar 02", value: 13.73 },
          { date: "Apr 15", value: 13.90 },
          { date: "May 31", value: 14.10 },
        ],
      },
      "1Y": {
        price: [
          { date: "Jun 2025", value: 90.00 },
          { date: "Dec 2025", value: 92.50 },
          { date: "May 2026", value: 95.50 },
        ],
        yield: [
          { date: "Jun 2025", value: 13.29 },
          { date: "Dec 2025", value: 13.66 },
          { date: "May 2026", value: 14.10 },
        ],
      },
      "All": {
        price: [
          { date: "Jan 2024", value: 85.00 },
          { date: "Jun 2024", value: 88.00 },
          { date: "Jan 2025", value: 91.20 },
          { date: "May 2026", value: 95.50 },
        ],
        yield: [
          { date: "Jan 2024", value: 12.55 },
          { date: "Jun 2024", value: 13.00 },
          { date: "Jan 2025", value: 13.47 },
          { date: "May 2026", value: 14.10 },
        ],
      },
    },
  },
  {
    id: "1214-ocean-drive",
    name: "1214 Ocean Drive",
    address: "1214 Ocean Drive",
    city: "Miami",
    state: "FL",
    zip: "33139",
    tags: ["Multi-Family", "Cash Flowing", "Seller Buyback"],
    beds: 12,
    baths: 12,
    sqft: 8500,
    sharePrice: 120.00,
    avgRentalYield: 16.80,
    currentRentalYield: 16.50,
    investorsCount: 340,
    fundedPercent: 100,
    totalPropertyValue: 1850000,
    equity: 850000,
    debt: 1000000,
    closingCosts: 5000,
    llcFormation: 800,
    operatingReserve: 12000,
    valuationStatus: "8% overvalued",
    valuationDetail: "Premium location premium; high demand from seasonal tourists and high occupancy.",
    rating: 4.9,
    reviewsCount: 22,
    propertyManager: "Miami Beach Property Pros",
    images: [
      "https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    ],
    history: {
      "1D": {
        price: [
          { date: "09:00 AM", value: 120.00 },
          { date: "05:00 PM", value: 120.00 },
        ],
        yield: [
          { date: "09:00 AM", value: 16.50 },
          { date: "05:00 PM", value: 16.50 },
        ],
      },
      "7D": {
        price: [
          { date: "May 25", value: 119.50 },
          { date: "May 31", value: 120.00 },
        ],
        yield: [
          { date: "May 25", value: 16.43 },
          { date: "May 31", value: 16.50 },
        ],
      },
      "30D": {
        price: [
          { date: "Apr 29", value: 118.00 },
          { date: "May 10", value: 118.50 },
          { date: "May 20", value: 119.20 },
          { date: "May 31", value: 120.00 },
        ],
        yield: [
          { date: "Apr 29", value: 16.22 },
          { date: "May 10", value: 16.29 },
          { date: "May 20", value: 16.39 },
          { date: "May 31", value: 16.50 },
        ],
      },
      "90D": {
        price: [
          { date: "Mar 02", value: 115.00 },
          { date: "Apr 15", value: 118.00 },
          { date: "May 31", value: 120.00 },
        ],
        yield: [
          { date: "Mar 02", value: 15.81 },
          { date: "Apr 15", value: 16.22 },
          { date: "May 31", value: 16.50 },
        ],
      },
      "1Y": {
        price: [
          { date: "Jun 2025", value: 105.00 },
          { date: "Dec 2025", value: 112.00 },
          { date: "May 2026", value: 120.00 },
        ],
        yield: [
          { date: "Jun 2025", value: 14.44 },
          { date: "Dec 2025", value: 15.40 },
          { date: "May 2026", value: 16.50 },
        ],
      },
      "All": {
        price: [
          { date: "Jan 2024", value: 92.00 },
          { date: "Jun 2024", value: 98.00 },
          { date: "Jan 2025", value: 108.00 },
          { date: "May 2026", value: 120.00 },
        ],
        yield: [
          { date: "Jan 2024", value: 12.65 },
          { date: "Jun 2024", value: 13.48 },
          { date: "Jan 2025", value: 14.85 },
          { date: "May 2026", value: 16.50 },
        ],
      },
    },
  },
  {
    id: "1044-willow-lane",
    name: "1044 Willow Lane",
    address: "1044 Willow Lane",
    city: "Austin",
    state: "TX",
    zip: "78704",
    tags: ["Single Family", "Owner Occupied"],
    beds: 4,
    baths: 3,
    sqft: 2400,
    sharePrice: 65.20,
    avgRentalYield: 11.80,
    currentRentalYield: 11.20,
    investorsCount: 98,
    fundedPercent: 42,
    totalPropertyValue: 380000,
    equity: 180000,
    debt: 200000,
    closingCosts: 1800,
    llcFormation: 650,
    operatingReserve: 3000,
    valuationStatus: "Fair value",
    valuationDetail: "Located in South Congress area with steady appreciation prospects.",
    rating: 0,
    reviewsCount: 0,
    propertyManager: "Austin Premium Management",
    images: [
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=800&auto=format&fit=crop",
    ],
    history: {
      "1D": {
        price: [
          { date: "09:00 AM", value: 65.10 },
          { date: "05:00 PM", value: 65.20 },
        ],
        yield: [
          { date: "09:00 AM", value: 11.18 },
          { date: "05:00 PM", value: 11.20 },
        ],
      },
      "7D": {
        price: [
          { date: "May 25", value: 64.90 },
          { date: "May 31", value: 65.20 },
        ],
        yield: [
          { date: "May 25", value: 11.15 },
          { date: "May 31", value: 11.20 },
        ],
      },
      "30D": {
        price: [
          { date: "Apr 29", value: 64.50 },
          { date: "May 10", value: 64.80 },
          { date: "May 20", value: 65.00 },
          { date: "May 31", value: 65.20 },
        ],
        yield: [
          { date: "Apr 29", value: 11.08 },
          { date: "May 10", value: 11.13 },
          { date: "May 20", value: 11.17 },
          { date: "May 31", value: 11.20 },
        ],
      },
      "90D": {
        price: [
          { date: "Mar 02", value: 63.80 },
          { date: "Apr 15", value: 64.50 },
          { date: "May 31", value: 65.20 },
        ],
        yield: [
          { date: "Mar 02", value: 10.96 },
          { date: "Apr 15", value: 11.08 },
          { date: "May 31", value: 11.20 },
        ],
      },
      "1Y": {
        price: [
          { date: "Jun 2025", value: 61.20 },
          { date: "Dec 2025", value: 63.50 },
          { date: "May 2026", value: 65.20 },
        ],
        yield: [
          { date: "Jun 2025", value: 10.51 },
          { date: "Dec 2025", value: 10.91 },
          { date: "May 2026", value: 11.20 },
        ],
      },
      "All": {
        price: [
          { date: "Jan 2024", value: 55.00 },
          { date: "Jun 2024", value: 58.20 },
          { date: "Jan 2025", value: 62.00 },
          { date: "May 2026", value: 65.20 },
        ],
        yield: [
          { date: "Jan 2024", value: 9.45 },
          { date: "Jun 2024", value: 10.00 },
          { date: "Jan 2025", value: 10.65 },
          { date: "May 2026", value: 11.20 },
        ],
      },
    },
  },
];
