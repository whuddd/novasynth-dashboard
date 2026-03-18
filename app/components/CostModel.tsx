"use client";

import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { calculateTCO, generateBreakevenData, type Scenario } from "@/data/scenarios";
import { grossMarginImpact } from "@/data/exhibits";

interface Props {
  scenario: Scenario;
}

export default function CostModel({ scenario }: Props) {
  const tcos = calculateTCO(scenario);
  const breakevenData = generateBreakevenData(scenario);

  // TCO bar chart data
  const barData = tcos.map((t) => ({
    strategy: t.strategy,
    Hardware: t.breakdown.hardware,
    Hosting: t.breakdown.hosting,
    "Cloud Compute": t.breakdown.cloudCompute,
    "Cloud Overhead": t.breakdown.cloudOverhead,
    MLOps: t.breakdown.mlops,
    Security: t.breakdown.security,
    Depreciation: t.breakdown.depreciation,
    total: t.total,
  }));

  const colors = ["#3b82f6", "#22d3ee", "#f97316", "#fbbf24", "#a78bfa", "#f87171", "#6b7280"];
  const categories = ["Hardware", "Hosting", "Cloud Compute", "Cloud Overhead", "MLOps", "Security", "Depreciation"];

  return (
    <section id="cost-model" className="scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">24-Month Total Cost of Ownership</h2>
          <p className="text-sm text-slate-400">
            Stacked cost breakdown across infrastructure strategies
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* TCO Stacked Bar Chart */}
          <div className="bg-navy-800 border border-navy-700 rounded-xl p-6">
            <h3 className="text-sm font-medium text-slate-300 mb-4">TCO Comparison ($M)</h3>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={barData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="strategy" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  labelStyle={{ color: "#e2e8f0" }}
                  formatter={(value) => [`$${value}M`]}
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

          {/* Breakeven Chart */}
          <div className="bg-navy-800 border border-navy-700 rounded-xl p-6">
            <h3 className="text-sm font-medium text-slate-300 mb-4">Cumulative Cost Breakeven ($M)</h3>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={breakevenData} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} interval={3} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#1e293b",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    fontSize: "12px",
                  }}
                  labelStyle={{ color: "#e2e8f0" }}
                  formatter={(value) => [`$${value}M`]}
                />
                <Legend wrapperStyle={{ fontSize: "11px" }} />
                <Line type="monotone" dataKey="cumulativeCloud" name="Cloud-Only" stroke="#f97316" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="cumulativeOnPrem" name="On-Prem" stroke="#3b82f6" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="cumulativeHybrid" name="Hybrid" stroke="#34d399" strokeWidth={2.5} dot={false} strokeDasharray="5 3" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Gross Margin Impact Cards */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          {tcos.map((t, i) => {
            const isHybrid = t.strategy.includes("Hybrid");
            const borderColor = isHybrid ? "border-emerald-400/40" : "border-navy-700";
            const highlight = isHybrid ? "ring-2 ring-emerald-400/20" : "";
            return (
              <motion.div
                key={t.strategy}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-navy-800 border ${borderColor} ${highlight} rounded-xl p-5 text-center`}
              >
                <div className="text-xs text-slate-400 mb-2">{t.strategy}</div>
                <div className={`text-3xl font-bold ${isHybrid ? "text-emerald-400" : "text-white"}`}>
                  ${t.total}M
                </div>
                <div className="text-xs text-slate-400 mt-1">24-month TCO</div>
                <div className={`text-sm font-medium mt-3 ${
                  t.grossMarginImpact < -15 ? "text-red-400" :
                  t.grossMarginImpact < -12 ? "text-amber-400" : "text-emerald-400"
                }`}>
                  {t.grossMarginImpact > 0 ? "+" : ""}{t.grossMarginImpact} pts margin
                </div>
                {isHybrid && (
                  <div className="mt-2 inline-block px-2 py-0.5 rounded-full bg-emerald-400/10 text-emerald-400 text-xs font-medium">
                    Recommended
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
