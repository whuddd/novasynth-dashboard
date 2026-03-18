"use client";

import StatCard from "../shared/StatCard";
import { DollarSign, TrendingDown, Target, Clock, Cpu, BarChart3, PieChart, Percent } from "lucide-react";

interface Props {
  totalHybrid24: number;
  totalCloud24: number;
  totalSavings: number;
  npvSavings: number;
  breakevenMonth: number;
  q4_2026_gpus: number;
  q4_2026_cloudSpend: number;
  gmHybrid: number;
  gmCloud: number;
}

export default function OutputMetrics({
  totalHybrid24,
  totalCloud24,
  totalSavings,
  npvSavings,
  breakevenMonth,
  q4_2026_gpus,
  q4_2026_cloudSpend,
  gmHybrid,
  gmCloud,
}: Props) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      <StatCard
        icon={<DollarSign className="w-4 h-4 text-blue-400" />}
        label="24-Mo Hybrid TCO"
        value={`$${totalHybrid24.toFixed(1)}M`}
        color="text-blue-400"
        compact
      />
      <StatCard
        icon={<TrendingDown className="w-4 h-4 text-red-400" />}
        label="24-Mo Cloud-Only TCO"
        value={`$${totalCloud24.toFixed(1)}M`}
        color="text-red-400"
        compact
      />
      <StatCard
        icon={<DollarSign className="w-4 h-4 text-emerald-400" />}
        label="Hybrid Savings"
        value={`$${totalSavings.toFixed(1)}M`}
        sub="vs. cloud-only"
        color={totalSavings > 0 ? "text-emerald-400" : "text-red-400"}
        highlight={totalSavings > 0}
        compact
      />
      <StatCard
        icon={<BarChart3 className="w-4 h-4 text-purple-400" />}
        label="NPV of Savings"
        value={`$${npvSavings.toFixed(1)}M`}
        sub={`at ${12}% discount`}
        color={npvSavings > 0 ? "text-emerald-400" : "text-red-400"}
        compact
      />
      <StatCard
        icon={<Clock className="w-4 h-4 text-amber-400" />}
        label="Breakeven Month"
        value={breakevenMonth > 0 ? `Month ${breakevenMonth}` : "N/A"}
        sub="hybrid beats cloud"
        color="text-amber-400"
        compact
      />
      <StatCard
        icon={<Cpu className="w-4 h-4 text-cyan-400" />}
        label="Q4 2026 GPU Demand"
        value={q4_2026_gpus.toLocaleString()}
        sub="H100 equivalents"
        color="text-cyan-400"
        compact
      />
      <StatCard
        icon={<PieChart className="w-4 h-4 text-red-400" />}
        label="Q4 2026 Monthly Cloud"
        value={`$${q4_2026_cloudSpend.toFixed(1)}M`}
        sub="cloud-only scenario"
        color="text-red-400"
        compact
      />
      <StatCard
        icon={<Percent className="w-4 h-4 text-emerald-400" />}
        label="Gross Margin (M24)"
        value={`${(gmHybrid * 100).toFixed(0)}% vs ${(gmCloud * 100).toFixed(0)}%`}
        sub="hybrid vs cloud"
        color="text-emerald-400"
        compact
      />
    </div>
  );
}
