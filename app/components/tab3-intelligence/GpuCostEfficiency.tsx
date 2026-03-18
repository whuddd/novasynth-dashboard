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

// Historical cost per GPU per quarter (derived from Exhibit A: spend / GPUs)
const historicalData = [
  { period: "Q1'23", cloud: 29.2, owned: null, blended: null },
  { period: "Q2'23", cloud: 29.5, owned: null, blended: null },
  { period: "Q3'23", cloud: 29.8, owned: null, blended: null },
  { period: "Q4'23", cloud: 29.5, owned: null, blended: null },
  { period: "Q1'24", cloud: 29.7, owned: null, blended: null },
  { period: "Q2'24", cloud: 29.9, owned: null, blended: null },
  { period: "Q3'24", cloud: 30.3, owned: null, blended: null },
  { period: "Q4'24", cloud: 29.8, owned: null, blended: null },
];

// Projected under hybrid
const projectedData = [
  { period: "Q1'25", cloud: 30.4, owned: null, blended: 30.4 },   // Phase 1 - all cloud
  { period: "Q2'25", cloud: 30.8, owned: null, blended: 30.8 },   // Phase 1 - all cloud
  { period: "Q3'25", cloud: 31.2, owned: 18.0, blended: 27.2 },   // Phase 2 - 30% owned
  { period: "Q4'25", cloud: 31.5, owned: 17.5, blended: 25.8 },   // Phase 2 - 35% owned
  { period: "Q1'26", cloud: 31.8, owned: 17.0, blended: 24.4 },   // Phase 3 - 50% owned
  { period: "Q2'26", cloud: 32.2, owned: 16.5, blended: 23.5 },   // Phase 3 - 50% owned
  { period: "Q3'26", cloud: 32.5, owned: 16.0, blended: 22.6 },   // Phase 4 - 60% owned
  { period: "Q4'26", cloud: 33.0, owned: 15.5, blended: 22.0 },   // Phase 4 - 60% owned
];

const allData = [
  ...historicalData.map((d) => ({ ...d, owned: d.owned as number | null, blended: d.blended as number | null })),
  ...projectedData,
];

export default function GpuCostEfficiency() {
  return (
    <div className="bg-navy-800 border border-navy-700 rounded-xl p-6">
      <h3 className="text-sm font-medium text-slate-300 mb-1">
        GPU Cost Efficiency Analysis
      </h3>
      <p className="text-xs text-slate-500 mb-4">
        Cost per GPU-equivalent per quarter ($K) — historical cloud vs projected hybrid
      </p>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={allData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="period" tick={{ fontSize: 10 }} interval={1} />
          <YAxis tick={{ fontSize: 11 }} domain={[12, 36]} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1e293b",
              border: "1px solid #334155",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            labelStyle={{ color: "#e2e8f0" }}
            formatter={(value) =>
              value !== null && value !== undefined ? [`$${Number(value).toFixed(1)}K`] : ["N/A"]
            }
          />
          <Legend wrapperStyle={{ fontSize: "11px" }} />
          <ReferenceLine
            x="Q1'25"
            stroke="#60a5fa"
            strokeDasharray="4 4"
            label={{ value: "Phase 1", position: "top", fill: "#60a5fa", fontSize: 10 }}
          />
          <ReferenceLine
            x="Q3'25"
            stroke="#22d3ee"
            strokeDasharray="4 4"
            label={{ value: "Phase 2", position: "top", fill: "#22d3ee", fontSize: 10 }}
          />
          <ReferenceLine
            x="Q1'26"
            stroke="#fbbf24"
            strokeDasharray="4 4"
            label={{ value: "Phase 3", position: "top", fill: "#fbbf24", fontSize: 10 }}
          />
          <Line
            type="monotone"
            dataKey="cloud"
            name="Cloud (trend)"
            stroke="#f87171"
            strokeWidth={2}
            dot={{ r: 3 }}
            connectNulls={false}
          />
          <Line
            type="monotone"
            dataKey="owned"
            name="Owned/Colo"
            stroke="#34d399"
            strokeWidth={2}
            dot={{ r: 3 }}
            connectNulls={false}
          />
          <Line
            type="monotone"
            dataKey="blended"
            name="Blended Hybrid"
            stroke="#3b82f6"
            strokeWidth={2.5}
            strokeDasharray="5 3"
            dot={{ r: 3 }}
            connectNulls={false}
          />
        </LineChart>
      </ResponsiveContainer>

      <div className="mt-3 text-xs text-slate-400 bg-navy-700/50 rounded-lg p-3">
        <strong className="text-white">Key insight:</strong> Cloud cost per GPU trends upward
        ($29.2K → $33.0K) while owned GPU cost drops to ~$15.5K/quarter at scale. Blended hybrid
        cost converges to $22K/quarter by Q4 2026 — a 26% reduction vs cloud-only.
      </div>
    </div>
  );
}
