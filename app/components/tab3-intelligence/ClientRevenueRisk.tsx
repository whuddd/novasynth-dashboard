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
  Cell,
} from "recharts";

const data = [
  {
    segment: "Financial Services",
    atRisk: 27.9,
    postHybrid: 5.0,
    share: "45%",
    color: "#f87171",
  },
  {
    segment: "Healthcare",
    atRisk: 18.6,
    postHybrid: 3.0,
    share: "30%",
    color: "#fbbf24",
  },
  {
    segment: "Logistics",
    atRisk: 15.5,
    postHybrid: 2.0,
    share: "25%",
    color: "#34d399",
  },
];

export default function ClientRevenueRisk() {
  return (
    <div className="bg-navy-800 border border-navy-700 rounded-xl p-6">
      <h3 className="text-sm font-medium text-slate-300 mb-1">
        Client Revenue Risk Matrix
      </h3>
      <p className="text-xs text-slate-500 mb-4">
        ARR at risk before and after hybrid implementation by client segment
      </p>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" tick={{ fontSize: 11 }} />
          <YAxis
            type="category"
            dataKey="segment"
            tick={{ fontSize: 11 }}
            width={75}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1e293b",
              border: "1px solid #334155",
              borderRadius: "8px",
              fontSize: "12px",
            }}
            labelStyle={{ color: "#e2e8f0" }}
            formatter={(value, name) => [
              `$${value}M`,
              name === "atRisk" ? "Pre-Hybrid Risk" : "Post-Hybrid Risk",
            ]}
          />
          <Legend
            wrapperStyle={{ fontSize: "11px" }}
            formatter={(value) =>
              value === "atRisk" ? "Pre-Hybrid Risk ($M)" : "Post-Hybrid Risk ($M)"
            }
          />
          <Bar dataKey="atRisk" name="atRisk" radius={[0, 4, 4, 0]}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} fillOpacity={0.7} />
            ))}
          </Bar>
          <Bar dataKey="postHybrid" name="postHybrid" radius={[0, 4, 4, 0]}>
            {data.map((entry, i) => (
              <Cell key={i} fill={entry.color} fillOpacity={0.3} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      {/* Insight */}
      <div className="mt-3 text-xs text-slate-400 bg-navy-700/50 rounded-lg p-3">
        <strong className="text-white">Total revenue at risk:</strong> $46.5M (75% of ARR) in
        Financial Services + Healthcare requires data residency guarantees. Hybrid strategy reduces
        data residency risk exposure by 80%+.
      </div>
    </div>
  );
}
