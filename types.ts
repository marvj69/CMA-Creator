export interface PropertyInput {
  address: string;
  beds: number;
  baths: number;
  sqft: number;
  propertyType: 'Single Family' | 'Condo' | 'Townhouse' | 'Multi-Family';
  notes?: string;
}

export interface Comparable {
  address: string;
  price: number;
  soldDate: string;
  beds: number;
  baths: number;
  sqft: number;
  distance: string;
  similarityScore: number; // 0-100
  imageUrl?: string;
}

export interface MarketTrend {
  month: string;
  averagePrice: number;
  inventoryLevel: 'Low' | 'Medium' | 'High';
}

export interface CMAData {
  subjectProperty: PropertyInput;
  estimatedValueLow: number;
  estimatedValueHigh: number;
  pricePerSqFt: number;
  marketSummary: string;
  neighborhoodVibe: string;
  comparables: Comparable[];
  marketTrends: MarketTrend[];
  sources: { title: string; url: string }[];
  fullReportMarkdown: string; // New field for the detailed text report
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}