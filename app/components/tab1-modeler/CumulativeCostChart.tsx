"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { type MonthlyTCORecord } from "@/data/calculations";

interface Props {
  hybridCosts: MonthlyTCORecord[];
  cloudCosts: MonthlyTCORecord[];
  onPremCosts: MonthlyTCORecord[];
  breakevenMonth: number;
}

export default function CumulativeCostChart({
  hybridCosts,
  cloudCosts,
  onPremCosts,
  breakevenMonth,
}: Props) {
  // Build chart data for months 0-30
  const data = [
    { month: 0, label: "M0", cloudOnly: 0, hybrid: 0, onPrem: 0 },
    ...hybridCosts.map((h, i) => ({
      month: h.month,
      label: `M${h.month}`,
      cloudOnly: cloudCosts[i]?.cumulative ?? 0,
      hybrid: h.cumulative,
      onPrem: onPremCosts[i]?.cumulative ?? 0,
    })),
  ].slice(0, 26); // Show through M25 for visibility

  return (
    <div className="bg-navy-800 border border-navy-700 rounded-xl p-6">
      <h3 className="text-sm font-medium text-slate-300 mb-4">
        Cumulative Cost Comparison ($M)
      </h3>
      <ResponsiveContainer width="100%" height={380}>
        <LineChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="label" tick={{ fontSize: 11 }} interval={2} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1e293b",
              border: "1px solid #334155",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            labelStyle={{ color: "#e2e8f0" }}
            formatter={(value) => [`$${Number(value).toFixed(1)}M`]}
          />
          <Legend wrapperStyle={{ fontSize: "11px" }} />
          {breakevenMonth > 0 && (
            <ReferenceLine
              x={`M${breakevenMonth}`}
              stroke="#fbbf24"
              strokeDasharray="4 4"
              label={{
                value: `Breakeven M${breakevenMonth}`,
                position: "top",
                fill: "#fbbf24",
                fontSize: 11,
              }}
            />
          )}
          <Line
            type="monotone"
            dataKey="cloudOnly"
            name="Cloud-Only"
            stroke="#f87171"
            strokeWidth={2.5}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="hybrid"
            name="Hybrid"
            stroke="#3b82f6"
            strokeWidth={2.5}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="onPrem"
            name="On-Prem Build"
            stroke="#6b7280"
            strokeWidth={2}
            strokeDasharray="5 3"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
