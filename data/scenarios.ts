// ============================================================
// Scenario Modeling: Bear / Base / Bull projections
// ============================================================

export type Scenario = "bear" | "base" | "bull";

export interface ScenarioConfig {
  label: string;
  qoqGrowth: number; // decimal (e.g. 0.15 = 15%)
  description: string;
}

export const scenarioConfigs: Record<Scenario, ScenarioConfig> = {
  bear: { label: "Bear Case", qoqGrowth: 0.15, description: "15% QoQ growth — slower pipeline conversion" },
  base: { label: "Base Case", qoqGrowth: 0.28, description: "28% QoQ growth — current trajectory" },
  bull: { label: "Bull Case", qoqGrowth: 0.45, description: "45% QoQ growth — accelerated enterprise adoption" },
};

// Starting from Q4 2024 actuals: 349 GPUs, $10.4M cloud spend
const BASE_GPUS = 349;
const BASE_SPEND = 10.4; // $M per quarter
const COST_PER_GPU_QUARTER = BASE_SPEND / BASE_GPUS; // ~$29.8K per GPU per quarter

// Project GPU demand and cloud spend by quarter
export interface QuarterProjection {
  quarter: string;
  gpus: number;
  cloudSpend: number; // $M
}

export function projectDemand(scenario: Scenario, quarters: number = 8): QuarterProjection[] {
  const { qoqGrowth } = scenarioConfigs[scenario];
  const projections: QuarterProjection[] = [];
  let gpus = BASE_GPUS;

  const quarterLabels = [
    "Q1 '25", "Q2 '25", "Q3 '25", "Q4 '25",
    "Q1 '26", "Q2 '26", "Q3 '26", "Q4 '26",
  ];

  for (let i = 0; i < quarters; i++) {
    gpus = Math.round(gpus * (1 + qoqGrowth));
    const cloudSpend = parseFloat((gpus * COST_PER_GPU_QUARTER).toFixed(1));
    projections.push({
      quarter: quarterLabels[i],
      gpus,
      cloudSpend,
    });
  }

  return projections;
}

// Calculate 24-month TCO for each strategy under a given scenario
export interface StrategyTCO {
  strategy: string;
  total: number; // $M
  breakdown: {
    hardware: number;
    hosting: number;
    cloudCompute: number;
    cloudOverhead: number;
    mlops: number;
    security: number;
    depreciation: number;
  };
  grossMarginImpact: number; // percentage points
}

export function calculateTCO(scenario: Scenario): StrategyTCO[] {
  const projections = projectDemand(scenario, 8);
  const totalCloudSpend = projections.reduce((sum, q) => sum + q.cloudSpend, 0);
  const peakGpus = projections[projections.length - 1].gpus;

  // Scale factors relative to base case
  // Base case cloud spend over 24mo ≈ $52-66M (from exhibit)
  // We use the projection to scale the exhibit numbers
  const baseCloudSpend24Mo = 59; // midpoint of $52-66M
  const scaleFactor = totalCloudSpend / baseCloudSpend24Mo;

  // Cloud-Only
  const cloudOverheadRatio = 0.155; // ~$9.5M / $59M from exhibits
  const cloudOnly: StrategyTCO = {
    strategy: "Cloud-Only",
    total: 0,
    breakdown: {
      hardware: 0,
      hosting: 0,
      cloudCompute: parseFloat(totalCloudSpend.toFixed(1)),
      cloudOverhead: parseFloat((totalCloudSpend * cloudOverheadRatio).toFixed(1)),
      mlops: 2.4,
      security: 1.1,
      depreciation: 0,
    },
    grossMarginImpact: 0,
  };
  cloudOnly.total = parseFloat(Object.values(cloudOnly.breakdown).reduce((a, b) => a + b, 0).toFixed(1));
  // Margin impact scales with spend
  cloudOnly.grossMarginImpact = parseFloat((-20 * scaleFactor).toFixed(1));

  // On-Prem / Colo Build
  const hardwarePerGpu = 0.058; // ~$31M / 535 avg GPUs (midpoint estimate)
  const onPremHardware = parseFloat((peakGpus * hardwarePerGpu).toFixed(1));
  const onPrem: StrategyTCO = {
    strategy: "On-Prem / Colo",
    total: 0,
    breakdown: {
      hardware: Math.min(onPremHardware, 40), // cap for reasonability
      hosting: parseFloat((3.2 * scaleFactor).toFixed(1)),
      cloudCompute: 0,
      cloudOverhead: 1.2,
      mlops: 6.8,
      security: 2.4,
      depreciation: parseFloat((onPremHardware / 3).toFixed(1)),
    },
    grossMarginImpact: parseFloat((-9.5 * scaleFactor).toFixed(1)),
  };
  onPrem.total = parseFloat(Object.values(onPrem.breakdown).reduce((a, b) => a + b, 0).toFixed(1));

  // Hybrid (50/50 split)
  const hybrid: StrategyTCO = {
    strategy: "Hybrid (50/50)",
    total: 0,
    breakdown: {
      hardware: parseFloat((onPremHardware * 0.5).toFixed(1)),
      hosting: parseFloat((1.6 * scaleFactor).toFixed(1)),
      cloudCompute: parseFloat((totalCloudSpend * 0.5).toFixed(1)),
      cloudOverhead: parseFloat((totalCloudSpend * 0.5 * cloudOverheadRatio).toFixed(1)),
      mlops: 4.9,
      security: 1.8,
      depreciation: parseFloat((onPremHardware * 0.5 / 3).toFixed(1)),
    },
    grossMarginImpact: parseFloat((-14.5 * scaleFactor).toFixed(1)),
  };
  hybrid.total = parseFloat(Object.values(hybrid.breakdown).reduce((a, b) => a + b, 0).toFixed(1));

  return [cloudOnly, onPrem, hybrid];
}

// Breakeven analysis: month at which cumulative on-prem cost < cumulative cloud cost
export function calculateBreakevenMonth(scenario: Scenario): number {
  const { qoqGrowth } = scenarioConfigs[scenario];
  let gpus = BASE_GPUS;
  let cumulativeCloud = 0;
  let cumulativeOnPrem = 0;

  // Monthly approximation
  const monthlyGrowth = Math.pow(1 + qoqGrowth, 1 / 3) - 1;
  const upfrontCapex = 15; // $M initial hardware investment (hybrid phase 1)

  cumulativeOnPrem += upfrontCapex;

  for (let month = 1; month <= 24; month++) {
    gpus = Math.round(gpus * (1 + monthlyGrowth));
    const monthlyCloudCost = gpus * COST_PER_GPU_QUARTER / 3;
    const monthlyOnPremOps = 0.5; // hosting + ops per month

    cumulativeCloud += monthlyCloudCost;
    cumulativeOnPrem += monthlyOnPremOps;

    if (cumulativeOnPrem < cumulativeCloud) {
      return month;
    }
  }

  return 24; // doesn't break even within horizon
}

// Generate monthly cumulative cost data for breakeven chart
export interface MonthlyBreakeven {
  month: number;
  label: string;
  cumulativeCloud: number;
  cumulativeOnPrem: number;
  cumulativeHybrid: number;
}

export function generateBreakevenData(scenario: Scenario): MonthlyBreakeven[] {
  const { qoqGrowth } = scenarioConfigs[scenario];
  let gpus = BASE_GPUS;
  const monthlyGrowth = Math.pow(1 + qoqGrowth, 1 / 3) - 1;

  let cumulativeCloud = 0;
  let cumulativeOnPrem = 15.5; // upfront CapEx for on-prem
  let cumulativeHybrid = 7.75; // half the CapEx

  const data: MonthlyBreakeven[] = [{
    month: 0,
    label: "M0",
    cumulativeCloud: 0,
    cumulativeOnPrem: 15.5,
    cumulativeHybrid: 7.75,
  }];

  for (let month = 1; month <= 24; month++) {
    gpus = Math.round(gpus * (1 + monthlyGrowth));
    const monthlyCloudCost = gpus * COST_PER_GPU_QUARTER / 3;

    cumulativeCloud += monthlyCloudCost;
    cumulativeOnPrem += 0.52; // monthly ops cost
    cumulativeHybrid += monthlyCloudCost * 0.5 + 0.26; // half cloud + half ops

    data.push({
      month,
      label: `M${month}`,
      cumulativeCloud: parseFloat(cumulativeCloud.toFixed(1)),
      cumulativeOnPrem: parseFloat(cumulativeOnPrem.toFixed(1)),
      cumulativeHybrid: parseFloat(cumulativeHybrid.toFixed(1)),
    });
  }

  return data;
}

// Summary stats for a scenario
export interface ScenarioSummary {
  scenario: Scenario;
  q4_2026_gpus: number;
  q4_2026_cloudSpend: number;
  total24moCloudSpend: number;
  breakevenMonth: number;
  hybridSavings: number; // vs cloud-only over 24mo
}

export function getScenarioSummary(scenario: Scenario): ScenarioSummary {
  const projections = projectDemand(scenario, 8);
  const last = projections[projections.length - 1];
  const totalCloud = projections.reduce((s, q) => s + q.cloudSpend, 0);
  const tcos = calculateTCO(scenario);
  const cloudTCO = tcos[0].total;
  const hybridTCO = tcos[2].total;

  return {
    scenario,
    q4_2026_gpus: last.gpus,
    q4_2026_cloudSpend: last.cloudSpend,
    total24moCloudSpend: parseFloat(totalCloud.toFixed(1)),
    breakevenMonth: calculateBreakevenMonth(scenario),
    hybridSavings: parseFloat((cloudTCO - hybridTCO).toFixed(1)),
  };
}
