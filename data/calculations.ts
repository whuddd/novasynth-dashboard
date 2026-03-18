// ============================================================
// NovaSynth AI — Month-by-Month TCO Computation Engine
// All constants anchored to case data (Exhibits A-D)
// ============================================================

// --- Case Data Constants ---
export const BASE_GPUS = 349; // Q4 2024 actual
export const BASE_CLOUD_SPEND_QUARTER = 10.4; // $M, Q4 2024
export const COST_PER_GPU_QUARTER = BASE_CLOUD_SPEND_QUARTER / BASE_GPUS; // ~$0.0298M = $29,800
export const COST_PER_GPU_MONTH = COST_PER_GPU_QUARTER / 3; // ~$9,933

// Hardware CapEx per GPU — derived from Exhibit B: $31M midpoint / ~535 avg GPUs
export const CAPEX_PER_GPU = 0.058; // $M per GPU (~$58K)

// FTE costs (monthly, fully-loaded, Austin TX market)
export const MLOPS_FTE_MONTHLY = 0.0167; // ~$200K/yr / 12
export const DCOPS_FTE_MONTHLY = 0.0125; // ~$150K/yr / 12
export const SECURITY_FTE_MONTHLY = 0.0146; // ~$175K/yr / 12

// Hosting/power/cooling per owned GPU per month (derived from Exhibit B: $3.2M / 24mo / ~500 GPUs)
export const HOSTING_PER_GPU_MONTH = 0.000267; // $M

// Cloud overhead ratio (egress, storage) — from Exhibit B: ~$9.5M / $59M cloud compute
export const CLOUD_OVERHEAD_RATIO = 0.155;

// Company financials
export const FY2024_ARR = 62; // $M
export const FY2024_GROWTH = 1.10; // 110% YoY
export const CURRENT_GROSS_MARGIN = 0.58;
export const PRIOR_GROSS_MARGIN = 0.67;
export const COMPUTE_COGS_FY2024 = 26.7; // $M

// --- Types ---
export type MigrationSpeed = "conservative" | "base" | "aggressive";

export interface ModelerParams {
  qoqGrowthRate: number;     // 0.10 - 0.50
  cloudCostPerGpu: number;   // quarterly cost per GPU in $M (default ~0.0298)
  phase1Capex: number;       // $M (default 7.5)
  phase2Capex: number;       // $M (default 9)
  migrationSpeed: MigrationSpeed;
  discountRate: number;      // annual, 0.08 - 0.20
}

export interface MonthlyTCORecord {
  month: number;
  totalGpus: number;
  ownedGpus: number;
  cloudGpus: number;
  cloudCost: number;       // $M
  cloudOverhead: number;   // $M
  capex: number;           // $M (one-time in specific months)
  hostingCost: number;     // $M
  fteCost: number;         // $M
  complianceCost: number;  // $M
  depreciation: number;    // $M
  totalMonthly: number;    // $M
  cumulative: number;      // $M
}

export const DEFAULT_PARAMS: ModelerParams = {
  qoqGrowthRate: 0.275,
  cloudCostPerGpu: COST_PER_GPU_QUARTER,
  phase1Capex: 7.5,
  phase2Capex: 9,
  migrationSpeed: "base",
  discountRate: 0.12,
};

// --- Migration Schedules ---
// Returns the fraction of workload on CLOUD for each month range
interface MigrationSchedule {
  cloudFraction: (month: number) => number;
}

const migrationSchedules: Record<MigrationSpeed, MigrationSchedule> = {
  conservative: {
    cloudFraction: (month: number) => {
      if (month <= 6) return 1.0;
      if (month <= 12) return 0.70;
      if (month <= 18) return 0.55;
      return 0.45;
    },
  },
  base: {
    cloudFraction: (month: number) => {
      if (month <= 6) return 1.0;
      if (month <= 12) return 0.65;
      if (month <= 18) return 0.50;
      return 0.40;
    },
  },
  aggressive: {
    cloudFraction: (month: number) => {
      if (month <= 6) return 1.0;
      if (month <= 12) return 0.50;
      if (month <= 18) return 0.35;
      return 0.30;
    },
  },
};

// --- Core Computation Functions ---

/** Project monthly GPU demand from Q4 2024 baseline */
export function computeMonthlyGPUDemand(
  baseGpus: number,
  qoqGrowthRate: number,
  months: number
): number[] {
  const monthlyGrowth = Math.pow(1 + qoqGrowthRate, 1 / 3) - 1;
  const result: number[] = [];
  let gpus = baseGpus;
  for (let m = 1; m <= months; m++) {
    gpus = Math.round(gpus * (1 + monthlyGrowth));
    result.push(gpus);
  }
  return result;
}

/** Compute month-by-month Hybrid TCO */
export function computeHybridTCO(params: ModelerParams): MonthlyTCORecord[] {
  const {
    qoqGrowthRate,
    cloudCostPerGpu,
    phase1Capex,
    phase2Capex,
    migrationSpeed,
    discountRate: _discountRate,
  } = params;

  const gpuDemand = computeMonthlyGPUDemand(BASE_GPUS, qoqGrowthRate, 30);
  const schedule = migrationSchedules[migrationSpeed];
  const monthlyCostPerGpu = cloudCostPerGpu / 3; // quarterly → monthly

  // FTE costs by phase
  // Phase 1 (M1-12): 4 MLOps + 2 DC ops + 1 Security = 7 FTEs
  // Phase 2+ (M13+): +1 Security + 1 Platform = 9 FTEs
  const fteCostPhase1 = 4 * MLOPS_FTE_MONTHLY + 2 * DCOPS_FTE_MONTHLY + 1 * SECURITY_FTE_MONTHLY;
  const fteCostPhase2 = fteCostPhase1 + 1 * SECURITY_FTE_MONTHLY + 1 * MLOPS_FTE_MONTHLY;

  // Compliance cost (monthly) — $1.8M over 24 months from Exhibit B
  const complianceMonthly = 1.8 / 24;

  // Track cumulative owned GPUs for depreciation
  let cumulativeCapex = 0;
  let cumulative = 0;

  const records: MonthlyTCORecord[] = [];

  for (let m = 1; m <= 30; m++) {
    const totalGpus = gpuDemand[m - 1];
    const cloudFrac = schedule.cloudFraction(m);
    const cloudGpus = Math.round(totalGpus * cloudFrac);
    const ownedGpus = totalGpus - cloudGpus;

    // Cloud costs
    const cloudCost = cloudGpus * monthlyCostPerGpu;
    const cloudOverhead = cloudCost * CLOUD_OVERHEAD_RATIO;

    // CapEx (lumpy — Phase 1 at M2, Phase 2 at M14)
    let capex = 0;
    if (m === 2) capex = phase1Capex;
    if (m === 14) capex = phase2Capex;
    cumulativeCapex += capex;

    // Hosting costs (starts when owned GPUs come online, M7+)
    const hostingCost = m >= 7 ? ownedGpus * HOSTING_PER_GPU_MONTH : 0;

    // FTE cost
    const fteCost = m <= 12 ? fteCostPhase1 : fteCostPhase2;

    // Compliance
    const complianceCost = complianceMonthly;

    // Depreciation (3-year straight-line on cumulative CapEx, starts M7)
    const depreciation = m >= 7 ? cumulativeCapex / 36 : 0;

    const totalMonthly = cloudCost + cloudOverhead + capex + hostingCost + fteCost + complianceCost + depreciation;
    cumulative += totalMonthly;

    records.push({
      month: m,
      totalGpus,
      ownedGpus,
      cloudGpus,
      cloudCost: round(cloudCost),
      cloudOverhead: round(cloudOverhead),
      capex: round(capex),
      hostingCost: round(hostingCost),
      fteCost: round(fteCost),
      complianceCost: round(complianceCost),
      depreciation: round(depreciation),
      totalMonthly: round(totalMonthly),
      cumulative: round(cumulative),
    });
  }

  return records;
}

/** Compute month-by-month Cloud-Only TCO (counterfactual) */
export function computeCloudOnlyTCO(params: ModelerParams): MonthlyTCORecord[] {
  const { qoqGrowthRate, cloudCostPerGpu } = params;

  const gpuDemand = computeMonthlyGPUDemand(BASE_GPUS, qoqGrowthRate, 30);
  const monthlyCostPerGpu = cloudCostPerGpu / 3;

  // Cloud-only FTE cost: 2 MLOps + 0 DC + 1 Security (lighter team)
  const fteCost = 2 * MLOPS_FTE_MONTHLY + 1 * SECURITY_FTE_MONTHLY;
  const complianceMonthly = 1.1 / 24; // $1.1M over 24mo from Exhibit B

  let cumulative = 0;
  const records: MonthlyTCORecord[] = [];

  for (let m = 1; m <= 30; m++) {
    const totalGpus = gpuDemand[m - 1];
    const cloudCost = totalGpus * monthlyCostPerGpu;
    const cloudOverhead = cloudCost * CLOUD_OVERHEAD_RATIO;

    const totalMonthly = cloudCost + cloudOverhead + fteCost + complianceMonthly;
    cumulative += totalMonthly;

    records.push({
      month: m,
      totalGpus,
      ownedGpus: 0,
      cloudGpus: totalGpus,
      cloudCost: round(cloudCost),
      cloudOverhead: round(cloudOverhead),
      capex: 0,
      hostingCost: 0,
      fteCost: round(fteCost),
      complianceCost: round(complianceMonthly),
      depreciation: 0,
      totalMonthly: round(totalMonthly),
      cumulative: round(cumulative),
    });
  }

  return records;
}

/** Compute month-by-month On-Prem Full Build TCO */
export function computeOnPremTCO(params: ModelerParams): MonthlyTCORecord[] {
  const { qoqGrowthRate } = params;

  const gpuDemand = computeMonthlyGPUDemand(BASE_GPUS, qoqGrowthRate, 30);

  // Full on-prem: all CapEx upfront at M1 (~$31M midpoint from Exhibit B)
  const totalCapex = 31;
  const fteCost = 4 * MLOPS_FTE_MONTHLY + 3 * DCOPS_FTE_MONTHLY + 2 * SECURITY_FTE_MONTHLY;
  const complianceMonthly = 2.4 / 24;

  let cumulative = 0;
  const records: MonthlyTCORecord[] = [];

  for (let m = 1; m <= 30; m++) {
    const totalGpus = gpuDemand[m - 1];
    const capex = m === 1 ? totalCapex : 0;
    const hostingCost = totalGpus * HOSTING_PER_GPU_MONTH;
    const depreciation = totalCapex / 36;
    const cloudOverhead = m <= 6 ? 0.05 : 0; // minimal egress during transition

    const totalMonthly = capex + hostingCost + fteCost + complianceMonthly + depreciation + cloudOverhead;
    cumulative += totalMonthly;

    records.push({
      month: m,
      totalGpus,
      ownedGpus: totalGpus,
      cloudGpus: 0,
      cloudCost: 0,
      cloudOverhead: round(cloudOverhead),
      capex: round(capex),
      hostingCost: round(hostingCost),
      fteCost: round(fteCost),
      complianceCost: round(complianceMonthly),
      depreciation: round(depreciation),
      totalMonthly: round(totalMonthly),
      cumulative: round(cumulative),
    });
  }

  return records;
}

/** Find the month when hybrid cumulative cost drops below cloud-only */
export function computeBreakevenMonth(
  hybridCosts: MonthlyTCORecord[],
  cloudCosts: MonthlyTCORecord[]
): number {
  for (let i = 0; i < Math.min(hybridCosts.length, cloudCosts.length); i++) {
    if (hybridCosts[i].cumulative < cloudCosts[i].cumulative) {
      return hybridCosts[i].month;
    }
  }
  return -1; // no breakeven within horizon
}

/** Standard NPV calculation */
export function computeNPV(
  monthlyCashflows: number[],
  annualDiscountRate: number
): number {
  const monthlyRate = Math.pow(1 + annualDiscountRate, 1 / 12) - 1;
  let npv = 0;
  for (let t = 0; t < monthlyCashflows.length; t++) {
    npv += monthlyCashflows[t] / Math.pow(1 + monthlyRate, t + 1);
  }
  return round(npv);
}

/** Compute NPV of hybrid savings vs cloud-only */
export function computeNPVSavings(
  hybridCosts: MonthlyTCORecord[],
  cloudCosts: MonthlyTCORecord[],
  annualDiscountRate: number,
  months: number = 24
): number {
  const savingsCashflows = [];
  for (let i = 0; i < months; i++) {
    savingsCashflows.push(cloudCosts[i].totalMonthly - hybridCosts[i].totalMonthly);
  }
  return computeNPV(savingsCashflows, annualDiscountRate);
}

/** Project GPU demand quarterly (for display) */
export function projectGPUDemandQuarterly(
  baseGpus: number,
  qoqGrowthRate: number,
  quarters: number
): { quarter: string; gpus: number; cloudSpend: number }[] {
  const labels = [
    "Q1 '25", "Q2 '25", "Q3 '25", "Q4 '25",
    "Q1 '26", "Q2 '26", "Q3 '26", "Q4 '26",
  ];
  const result = [];
  let gpus = baseGpus;
  for (let q = 0; q < quarters && q < labels.length; q++) {
    gpus = Math.round(gpus * (1 + qoqGrowthRate));
    result.push({
      quarter: labels[q],
      gpus,
      cloudSpend: round(gpus * COST_PER_GPU_QUARTER),
    });
  }
  return result;
}

/** Estimate gross margin at a given month under hybrid vs cloud-only */
export function estimateGrossMargin(
  month: number,
  hybridCosts: MonthlyTCORecord[],
  cloudCosts: MonthlyTCORecord[],
  qoqGrowthRate: number
): { hybrid: number; cloudOnly: number } {
  // Project ARR: FY2024 $62M growing 110% YoY → monthly
  const monthlyRevenueGrowth = Math.pow(1 + FY2024_GROWTH, 1 / 12) - 1;
  const monthlyRevenue = (FY2024_ARR / 12) * Math.pow(1 + monthlyRevenueGrowth, month);

  const idx = month - 1;
  if (idx < 0 || idx >= hybridCosts.length || idx >= cloudCosts.length) {
    return { hybrid: CURRENT_GROSS_MARGIN, cloudOnly: CURRENT_GROSS_MARGIN };
  }

  // Compute COGS as total infra cost (excluding CapEx and depreciation for GM calc)
  const hybridCOGS = hybridCosts[idx].cloudCost + hybridCosts[idx].cloudOverhead +
    hybridCosts[idx].hostingCost + hybridCosts[idx].fteCost + hybridCosts[idx].complianceCost;
  const cloudCOGS = cloudCosts[idx].cloudCost + cloudCosts[idx].cloudOverhead +
    cloudCosts[idx].fteCost + cloudCosts[idx].complianceCost;

  const hybridGM = Math.max(0, (monthlyRevenue - hybridCOGS) / monthlyRevenue);
  const cloudGM = Math.max(0, (monthlyRevenue - cloudCOGS) / monthlyRevenue);

  return {
    hybrid: round(hybridGM * 100) / 100,
    cloudOnly: round(cloudGM * 100) / 100,
  };
}

/** Build sensitivity grid: NPV advantage across growth rates and hardware costs */
export function buildSensitivityGrid(
  baseParams: ModelerParams
): { growthRate: number; label: string; npvAdvantage: number }[] {
  const growthRates = [0.10, 0.15, 0.20, 0.25, 0.30, 0.35, 0.40, 0.45];
  const results = [];

  for (const rate of growthRates) {
    const p = { ...baseParams, qoqGrowthRate: rate };
    const hybrid = computeHybridTCO(p);
    const cloud = computeCloudOnlyTCO(p);
    const npv = computeNPVSavings(hybrid, cloud, p.discountRate, 24);
    results.push({
      growthRate: rate,
      label: `${Math.round(rate * 100)}%`,
      npvAdvantage: npv,
    });
  }

  return results;
}

// --- Utility ---
function round(n: number, decimals: number = 2): number {
  const factor = Math.pow(10, decimals);
  return Math.round(n * factor) / factor;
}

/** Format currency for display */
export function formatCurrency(value: number, compact: boolean = false): string {
  if (compact) {
    if (Math.abs(value) >= 1) {
      return `$${value.toFixed(1)}M`;
    }
    return `$${(value * 1000).toFixed(0)}K`;
  }
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 1,
    notation: "compact",
  }).format(value * 1_000_000);
}
