// ============================================================
// NovaSynth AI — Case Data (Exhibits A-D)
// All numbers sourced directly from case materials.
// DO NOT modify without cross-checking the case PDF.
// ============================================================

export interface GpuDemandRow {
  period: string;
  quarter: string; // for chart labels
  gpus: number;
  yoyGrowth: string;
  peakUtil: string;
  cloudSpend: number; // in millions
  projected: boolean;
}

export const gpuDemandData: GpuDemandRow[] = [
  { period: "Q1 2023", quarter: "Q1 '23", gpus: 48, yoyGrowth: "-", peakUtil: "62%", cloudSpend: 1.4, projected: false },
  { period: "Q2 2023", quarter: "Q2 '23", gpus: 61, yoyGrowth: "+27%", peakUtil: "71%", cloudSpend: 1.8, projected: false },
  { period: "Q3 2023", quarter: "Q3 '23", gpus: 84, yoyGrowth: "+38%", peakUtil: "79%", cloudSpend: 2.5, projected: false },
  { period: "Q4 2023", quarter: "Q4 '23", gpus: 112, yoyGrowth: "+33%", peakUtil: "88%", cloudSpend: 3.3, projected: false },
  { period: "Q1 2024", quarter: "Q1 '24", gpus: 158, yoyGrowth: "+41%", peakUtil: "91%", cloudSpend: 4.7, projected: false },
  { period: "Q2 2024", quarter: "Q2 '24", gpus: 204, yoyGrowth: "+29%", peakUtil: "93%", cloudSpend: 6.1, projected: false },
  { period: "Q3 2024", quarter: "Q3 '24", gpus: 271, yoyGrowth: "+33%", peakUtil: "96%", cloudSpend: 8.2, projected: false },
  { period: "Q4 2024", quarter: "Q4 '24", gpus: 349, yoyGrowth: "+29%", peakUtil: "97%", cloudSpend: 10.4, projected: false },
  { period: "Q1 2025", quarter: "Q1 '25", gpus: 430, yoyGrowth: "+23%", peakUtil: "98%+", cloudSpend: 13.1, projected: true },
  { period: "Q4 2026", quarter: "Q4 '26", gpus: 1000, yoyGrowth: "~160% cumul.", peakUtil: "N/A", cloudSpend: 29.5, projected: true },
];

// Exhibit B: 24-Month TCO Comparison
export interface CostCategory {
  category: string;
  cloudOnly: { low: number; high: number };
  onPrem: { low: number; high: number };
  hybrid: { low: number; high: number };
}

export const costStructure: CostCategory[] = [
  { category: "Hardware CapEx (GPUs, networking)", cloudOnly: { low: 0, high: 0 }, onPrem: { low: 28, high: 34 }, hybrid: { low: 14, high: 17 } },
  { category: "Hosting / Power / Cooling", cloudOnly: { low: 0, high: 0 }, onPrem: { low: 3.2, high: 3.2 }, hybrid: { low: 1.6, high: 1.6 } },
  { category: "Cloud Compute (inference)", cloudOnly: { low: 52, high: 66 }, onPrem: { low: 0, high: 0 }, hybrid: { low: 26, high: 33 } },
  { category: "Cloud Overhead (egress, storage)", cloudOnly: { low: 8, high: 11 }, onPrem: { low: 1.2, high: 1.2 }, hybrid: { low: 4.5, high: 6 } },
  { category: "MLOps / Infra Engineering FTEs", cloudOnly: { low: 2.4, high: 2.4 }, onPrem: { low: 6.8, high: 6.8 }, hybrid: { low: 4.9, high: 4.9 } },
  { category: "Security & Compliance (SOC 2, HIPAA)", cloudOnly: { low: 1.1, high: 1.1 }, onPrem: { low: 2.4, high: 2.4 }, hybrid: { low: 1.8, high: 1.8 } },
  { category: "Depreciation (hardware, 3-yr)", cloudOnly: { low: 0, high: 0 }, onPrem: { low: 10.3, high: 10.3 }, hybrid: { low: 5.2, high: 5.2 } },
];

export const tcoTotals = {
  cloudOnly: { low: 63.5, high: 79 },
  onPrem: { low: 51.9, high: 57.7 },
  hybrid: { low: 58, high: 67.5 },
};

export const grossMarginImpact = {
  cloudOnly: { low: -22, high: -18 },
  onPrem: { low: -11, high: -8 },
  hybrid: { low: -16, high: -13 },
};

// Exhibit C: Risk Assessment
export type RiskLevel = "LOW" | "LOW-MED" | "MED" | "HIGH";

export interface RiskRow {
  factor: string;
  cloudOnly: RiskLevel;
  onPrem: RiskLevel;
  hybrid: RiskLevel;
  cloudDetail: string;
  onPremDetail: string;
  hybridDetail: string;
}

export const riskAssessment: RiskRow[] = [
  { factor: "Time-to-scale", cloudOnly: "LOW", onPrem: "HIGH", hybrid: "MED", cloudDetail: "Hours - Days", onPremDetail: "3-9 Months", hybridDetail: "Mixed" },
  { factor: "Supply chain / GPU availability", cloudOnly: "LOW", onPrem: "HIGH", hybrid: "MED", cloudDetail: "Managed by vendor", onPremDetail: "High exposure", hybridDetail: "Partial exposure" },
  { factor: "Data sovereignty compliance", cloudOnly: "HIGH", onPrem: "LOW", hybrid: "LOW-MED", cloudDetail: "Complex workarounds", onPremDetail: "Fully controlled", hybridDetail: "Controlled for sensitive" },
  { factor: "Single-vendor lock-in", cloudOnly: "HIGH", onPrem: "LOW", hybrid: "LOW-MED", cloudDetail: "AWS/GCP", onPremDetail: "Low", hybridDetail: "Low-Med" },
  { factor: "Upfront capital commitment", cloudOnly: "LOW", onPrem: "HIGH", hybrid: "MED", cloudDetail: "None", onPremDetail: "$30M+", hybridDetail: "$15M+" },
  { factor: "Staff operational burden", cloudOnly: "LOW", onPrem: "HIGH", hybrid: "MED", cloudDetail: "Managed infra", onPremDetail: "DC ops team needed", hybridDetail: "Moderate" },
  { factor: "Disaster recovery / redundancy", cloudOnly: "LOW", onPrem: "HIGH", hybrid: "MED", cloudDetail: "Strong SLAs", onPremDetail: "Self-managed", hybridDetail: "Partial" },
  { factor: "Cost predictability", cloudOnly: "MED", onPrem: "LOW", hybrid: "MED", cloudDetail: "Variable / volatile", onPremDetail: "Highly predictable", hybridDetail: "Moderate" },
];

// Exhibit D: Competitive Benchmarks
export interface CompetitorRow {
  company: string;
  stage: string;
  approach: string;
  outcome: string;
}

export const competitorBenchmarks: CompetitorRow[] = [
  { company: "Scale AI", stage: "$1B+ ARR", approach: "Hybrid — owned clusters + AWS burst", outcome: "Margin improvement of ~12 pts over 24 months" },
  { company: "Cohere", stage: "Series C / ~$270M", approach: "Colo-first with cloud overflow", outcome: "Reduced compute COGS by 34% in 18 months" },
  { company: "Hugging Face", stage: "Series C / ~$235M", approach: "Cloud-native (GCP Strategic Partner)", outcome: "Maintained flexibility; higher cost structure" },
  { company: "Mistral AI", stage: "Series A / $113M", approach: "On-prem GPU cluster (owned)", outcome: "Strong margin; scaling bottleneck in Year 2" },
  { company: "Inflection AI", stage: "Series B / $225M", approach: "Full build (22,000 H100s)", outcome: "Achieved cost leadership; high CapEx risk" },
];

// Company profile constants
export const companyProfile = {
  name: "NovaSynth AI",
  founded: "2020, Austin TX",
  funding: "Series C — $180M raised",
  valuation: "$420M",
  headcount: 340,
  revenue: "$62M ARR",
  revenueGrowth: "110% YoY",
  grossMargin: "58%",
  priorGrossMargin: "67%",
  computeCOGS: "$26.7M",
  markets: [
    { name: "Financial Services", share: 45 },
    { name: "Healthcare", share: 30 },
    { name: "Logistics", share: 25 },
  ],
  products: ["SynthCore (LLM inference API)", "SynthOps (workflow automation)"],
  currentInfra: "100% cloud — AWS + GCP multi-cloud",
  dataResidencyClients: 3, // of 5 largest
};
