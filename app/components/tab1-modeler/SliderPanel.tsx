"use client";

import { type ModelerParams, type MigrationSpeed } from "@/data/calculations";
import SliderInput from "../shared/SliderInput";

type Action =
  | { type: "SET_GROWTH_RATE"; value: number }
  | { type: "SET_CLOUD_COST"; value: number }
  | { type: "SET_PHASE1_CAPEX"; value: number }
  | { type: "SET_PHASE2_CAPEX"; value: number }
  | { type: "SET_MIGRATION_SPEED"; value: MigrationSpeed }
  | { type: "SET_DISCOUNT_RATE"; value: number }
  | { type: "RESET" };

interface Props {
  params: ModelerParams;
  dispatch: React.ActionDispatch<[action: Action]>;
}

export default function SliderPanel({ params, dispatch }: Props) {
  return (
    <div className="bg-navy-800 border border-navy-700 rounded-xl p-5 space-y-5">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-sm font-semibold text-white">Model Parameters</h3>
        <button
          onClick={() => dispatch({ type: "RESET" })}
          className="text-xs text-slate-400 hover:text-blue-400 transition-colors"
        >
          Reset defaults
        </button>
      </div>

      <SliderInput
        label="QoQ GPU Demand Growth"
        value={params.qoqGrowthRate}
        min={0.10}
        max={0.50}
        step={0.025}
        onChange={(v) => dispatch({ type: "SET_GROWTH_RATE", value: v })}
        formatValue={(v) => `${Math.round(v * 100)}%`}
      />

      <SliderInput
        label="Cloud Cost per GPU (Quarterly)"
        value={params.cloudCostPerGpu}
        min={0.020}
        max={0.045}
        step={0.001}
        onChange={(v) => dispatch({ type: "SET_CLOUD_COST", value: v })}
        formatValue={(v) => `$${(v * 1000).toFixed(1)}K`}
      />

      <SliderInput
        label="Phase 1 CapEx"
        value={params.phase1Capex}
        min={5}
        max={12}
        step={0.5}
        onChange={(v) => dispatch({ type: "SET_PHASE1_CAPEX", value: v })}
        formatValue={(v) => `$${v}M`}
      />

      <SliderInput
        label="Phase 2 CapEx"
        value={params.phase2Capex}
        min={5}
        max={15}
        step={0.5}
        onChange={(v) => dispatch({ type: "SET_PHASE2_CAPEX", value: v })}
        formatValue={(v) => `$${v}M`}
      />

      <SliderInput
        label="NPV Discount Rate"
        value={params.discountRate}
        min={0.08}
        max={0.20}
        step={0.01}
        onChange={(v) => dispatch({ type: "SET_DISCOUNT_RATE", value: v })}
        formatValue={(v) => `${Math.round(v * 100)}%`}
      />

      {/* Migration Speed Dropdown */}
      <div className="space-y-2">
        <label className="text-xs text-slate-400 font-medium">Migration Speed</label>
        <select
          value={params.migrationSpeed}
          onChange={(e) =>
            dispatch({
              type: "SET_MIGRATION_SPEED",
              value: e.target.value as MigrationSpeed,
            })
          }
          className="w-full bg-navy-700 border border-navy-600 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50"
        >
          <option value="conservative">Conservative (70/30 → 45/55)</option>
          <option value="base">Base (65/35 → 40/60)</option>
          <option value="aggressive">Aggressive (50/50 → 30/70)</option>
        </select>
      </div>
    </div>
  );
}
