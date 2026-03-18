"use client";

import { useMemo } from "react";
import {
  type ModelerParams,
  computeHybridTCO,
  computeCloudOnlyTCO,
  computeBreakevenMonth,
  computeNPVSavings,
  computeMonthlyGPUDemand,
  BASE_GPUS,
} from "@/data/calculations";

interface Props {
  baseParams: ModelerParams;
}

interface ScenarioRow {
  label: string;
  growth: string;
  q4_2026_gpus: string;
  cloudOnlyTCO: string;
  hybridTCO: string;
  savings: string;
  npvSavings: string;
  breakevenMonth: string;
}

export default function ScenarioComparisonTable({ baseParams }: Props) {
  const scenarios = useMemo(() => {
    const rates = [
      { label: "Bear Case", rate: 0.15 },
      { label: "Base Case", rate: 0.275 },
      { label: "Bull Case", rate: 0.425 },
    ];

    return rates.map(({ label, rate }): ScenarioRow => {
      const p = { ...baseParams, qoqGrowthRate: rate };
      const hybrid = computeHybridTCO(p);
      const cloud = computeCloudOnlyTCO(p);
      const be = computeBreakevenMonth(hybrid, cloud);
      const npv = computeNPVSavings(hybrid, cloud, p.discountRate, 24);
      const gpus = computeMonthlyGPUDemand(BASE_GPUS, rate, 24);
      const hybridTotal = hybrid[23]?.cumulative ?? 0;
      const cloudTotal = cloud[23]?.cumulative ?? 0;

      return {
        label,
        growth: `${Math.round(rate * 100)}% QoQ`,
        q4_2026_gpus: (gpus[23] ?? 0).toLocaleString(),
        cloudOnlyTCO: `$${cloudTotal.toFixed(1)}M`,
        hybridTCO: `$${hybridTotal.toFixed(1)}M`,
        savings: `$${(cloudTotal - hybridTotal).toFixed(1)}M`,
        npvSavings: `$${npv.toFixed(1)}M`,
        breakevenMonth: be > 0 ? `Month ${be}` : "N/A",
      };
    });
  }, [baseParams]);

  return (
    <div className="bg-navy-800 border border-navy-700 rounded-xl overflow-hidden">
      <div className="px-5 py-3 border-b border-navy-700">
        <h3 className="text-sm font-medium text-slate-300">
          Scenario Comparison — Bear / Base / Bull
        </h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-navy-700">
              <th className="text-left px-5 py-3 text-xs font-medium text-slate-400">Metric</th>
              {scenarios.map((s) => (
                <th key={s.label} className="text-center px-4 py-3 text-xs font-medium text-slate-400">
                  {s.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {[
              { label: "Growth Rate", key: "growth" as const },
              { label: "Q4 2026 GPU Demand", key: "q4_2026_gpus" as const },
              { label: "24-Mo Cloud-Only TCO", key: "cloudOnlyTCO" as const },
              { label: "24-Mo Hybrid TCO", key: "hybridTCO" as const },
              { label: "Hybrid Savings", key: "savings" as const },
              { label: "NPV of Savings", key: "npvSavings" as const },
              { label: "Breakeven Month", key: "breakevenMonth" as const },
            ].map((row) => (
              <tr key={row.label} className="border-b border-navy-700/50 hover:bg-navy-700/30 transition-colors">
                <td className="px-5 py-3 text-slate-300 font-medium">{row.label}</td>
                {scenarios.map((s) => (
                  <td key={s.label} className="px-4 py-3 text-center text-slate-300">
                    {s[row.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
