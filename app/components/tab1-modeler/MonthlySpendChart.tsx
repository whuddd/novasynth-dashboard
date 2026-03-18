"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { type MonthlyTCORecord } from "@/data/calculations";

interface Props {
  hybridCosts: MonthlyTCORecord[];
}

export default function MonthlySpendChart({ hybridCosts }: Props) {
  // Show every 3rd month for readability
  const data = hybridCosts
    .filter((_, i) => i % 3 === 2 || i === 0) // M3, M6, M9... + M1
    .slice(0, 8) // M1 through M24
    .map((r) => ({
      label: `M${r.month}`,
      "Cloud Compute": r.cloudCost,
      "Cloud Overhead": r.cloudOverhead,
      CapEx: r.capex,
      "FTE Cost": r.fteCost,
      "Hosting/Power": r.hostingCost,
      Compliance: r.complianceCost,
    }));

  const colors = ["#f97316", "#fbbf24", "#3b82f6", "#a78bfa", "#22d3ee", "#6b7280"];
  const categories = [
    "Cloud Compute",
    "Cloud Overhead",
    "CapEx",
    "FTE Cost",
    "Hosting/Power",
    "Compliance",
  ];

  return (
    <div className="bg-navy-800 border border-navy-700 rounded-xl p-6">
      <h3 className="text-sm font-medium text-slate-300 mb-4">
        Monthly Spend Breakdown — Hybrid ($M)
      </h3>
      <ResponsiveContainer width="100%" height={380}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1e293b",
              border: "1px solid #334155",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            labelStyle={{ color: "#e2e8f0" }}
            formatter={(value) => [`$${Number(value).toFixed(2)}M`]}
          />
          <Legend wrapperStyle={{ fontSize: "11px" }} />
          {categories.map((cat, i) => (
            <Bar
              key={cat}
              dataKey={cat}
              stackId="a"
              fill={colors[i]}
              radius={i === categories.length - 1 ? [4, 4, 0, 0] : [0, 0, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
