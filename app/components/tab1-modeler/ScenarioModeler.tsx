"use client";

import { useReducer, useMemo } from "react";
import {
  type ModelerParams,
  type MigrationSpeed,
  DEFAULT_PARAMS,
  computeHybridTCO,
  computeCloudOnlyTCO,
  computeOnPremTCO,
  computeBreakevenMonth,
  computeNPVSavings,
  computeMonthlyGPUDemand,
  estimateGrossMargin,
  BASE_GPUS,
} from "@/data/calculations";
import SliderPanel from "./SliderPanel";
import OutputMetrics from "./OutputMetrics";
import CumulativeCostChart from "./CumulativeCostChart";
import MonthlySpendChart from "./MonthlySpendChart";
import ScenarioComparisonTable from "./ScenarioComparisonTable";
import SectionHeader from "../shared/SectionHeader";

type Action =
  | { type: "SET_GROWTH_RATE"; value: number }
  | { type: "SET_CLOUD_COST"; value: number }
  | { type: "SET_PHASE1_CAPEX"; value: number }
  | { type: "SET_PHASE2_CAPEX"; value: number }
  | { type: "SET_MIGRATION_SPEED"; value: MigrationSpeed }
  | { type: "SET_DISCOUNT_RATE"; value: number }
  | { type: "RESET" };

function reducer(state: ModelerParams, action: Action): ModelerParams {
  switch (action.type) {
    case "SET_GROWTH_RATE":
      return { ...state, qoqGrowthRate: action.value };
    case "SET_CLOUD_COST":
      return { ...state, cloudCostPerGpu: action.value };
    case "SET_PHASE1_CAPEX":
      return { ...state, phase1Capex: action.value };
    case "SET_PHASE2_CAPEX":
      return { ...state, phase2Capex: action.value };
    case "SET_MIGRATION_SPEED":
      return { ...state, migrationSpeed: action.value };
    case "SET_DISCOUNT_RATE":
      return { ...state, discountRate: action.value };
    case "RESET":
      return DEFAULT_PARAMS;
    default:
      return state;
  }
}

export default function ScenarioModeler() {
  const [params, dispatch] = useReducer(reducer, DEFAULT_PARAMS);

  const hybridCosts = useMemo(() => computeHybridTCO(params), [params]);
  const cloudCosts = useMemo(() => computeCloudOnlyTCO(params), [params]);
  const onPremCosts = useMemo(() => computeOnPremTCO(params), [params]);

  const breakevenMonth = useMemo(
    () => computeBreakevenMonth(hybridCosts, cloudCosts),
    [hybridCosts, cloudCosts]
  );

  const npvSavings = useMemo(
    () => computeNPVSavings(hybridCosts, cloudCosts, params.discountRate, 24),
    [hybridCosts, cloudCosts, params.discountRate]
  );

  const gpuDemand = useMemo(
    () => computeMonthlyGPUDemand(BASE_GPUS, params.qoqGrowthRate, 24),
    [params.qoqGrowthRate]
  );

  const gm24 = useMemo(
    () => estimateGrossMargin(24, hybridCosts, cloudCosts, params.qoqGrowthRate),
    [hybridCosts, cloudCosts, params.qoqGrowthRate]
  );

  // Summary metrics
  const totalHybrid24 = hybridCosts[23]?.cumulative ?? 0;
  const totalCloud24 = cloudCosts[23]?.cumulative ?? 0;
  const totalSavings = totalCloud24 - totalHybrid24;
  const q4_2026_gpus = gpuDemand[23] ?? 0;
  const q4_2026_cloudSpend = cloudCosts[23]?.cloudCost ?? 0;

  return (
    <div className="space-y-8">
      <SectionHeader
        title="Interactive Scenario Modeler"
        subtitle="Adjust parameters to see real-time impact on TCO, savings, and breakeven timing"
        badge="TAB 1: TCO CALCULATOR"
      />

      {/* Sliders + Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <SliderPanel params={params} dispatch={dispatch} />
        </div>
        <div className="lg:col-span-2">
          <OutputMetrics
            totalHybrid24={totalHybrid24}
            totalCloud24={totalCloud24}
            totalSavings={totalSavings}
            npvSavings={npvSavings}
            breakevenMonth={breakevenMonth}
            q4_2026_gpus={q4_2026_gpus}
            q4_2026_cloudSpend={q4_2026_cloudSpend}
            gmHybrid={gm24.hybrid}
            gmCloud={gm24.cloudOnly}
          />
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CumulativeCostChart
          hybridCosts={hybridCosts}
          cloudCosts={cloudCosts}
          onPremCosts={onPremCosts}
          breakevenMonth={breakevenMonth}
        />
        <MonthlySpendChart hybridCosts={hybridCosts} />
      </div>

      {/* Scenario Comparison Table */}
      <ScenarioComparisonTable baseParams={params} />
    </div>
  );
}
