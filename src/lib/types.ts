export type PerformanceMetrics = {
  equityGrowth: number;
  rentalYield: number;
  developmentPotential: number;
  demandVsSupply: number;
  vacancyRisk: number;
};

export type PropertyBasic = {
  id: string;
  url: string;
  address: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  carSpaces: number;
  landSizeSqm: number;
};

export type Property = PropertyBasic & {
  metrics: PerformanceMetrics;
  overallScore: number;
  aiInsight: string;
};

export type Comparison = {
  id: string;
  title: string;
  createdAt: string;
  urls: string[];
  properties: Property[];
};
