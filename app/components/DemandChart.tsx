"use client";

import { motion } from "framer-motion";
import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
} from "recharts";
import { gpuDemandData } from "@/data/exhibits";
import { projectDemand, type Scenario } from "@/data/scenarios";

interface Props {
  scenario: Scenario;
}

export default function DemandChart({ scenario }: Props) {
  // Combine historical + projected data
  const projected = projectDemand(scenario, 8);
  const historical = gpuDemandData.filter((d) => !d.projected).map((d) => ({
    quarter: d.quarter,
    gpus: d.gpus,
    cloudSpend: d.cloudSpend,
    type: "historical" as const,
  }));

  const future = projected.map((d) => ({
    quarter: d.quarter,
    gpus: d.gpus,
    cloudSpend: d.cloudSpend,
    type: "projected" as const,
  }));

  const data = [...historical, ...future];

  return (
    <section id="demand" className="scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">GPU Demand & Cloud Spend</h2>
          <p className="text-sm text-slate-400">
            Historical actuals (solid) and projected demand (dashed) — H100 GPU equivalents
          </p>
        </div>

        <div className="bg-navy-800 border border-navy-700 rounded-xl p-6">
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={data} margin={{ top: 10, right: 30, left: 10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" tick={{ fontSize: 12 }} />
              <YAxis
                yAxisId="left"
                tick={{ fontSize: 12 }}
                label={{ value: "GPUs", angle: -90, position: "insideLeft", style: { fill: "#94a3b8", fontSize: 12 } }}
              />
              <YAxis
                yAxisId="right"
                orientation="right"
                tick={{ fontSize: 12 }}
                label={{ value: "Cloud Spend ($M)", angle: 90, position: "insideRight", style: { fill: "#94a3b8", fontSize: 12 } }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#1e293b",
                  border: "1px solid #334155",
                  borderRadius: "8px",
                  fontSize: "13px",
                }}
                labelStyle={{ color: "#e2e8f0" }}
              />
              <Legend />
              <Area
                yAxisId="right"
                type="monotone"
                dataKey="cloudSpend"
                name="Cloud Spend ($M)"
                fill="#3b82f6"
                fillOpacity={0.1}
                stroke="#3b82f6"
                strokeWidth={2}
                strokeDasharray="5 5"
              />
              <Bar
                yAxisId="left"
                dataKey="gpus"
                name="GPU Demand"
                fill="#22d3ee"
                fillOpacity={0.7}
                radius={[4, 4, 0, 0]}
              />
              <Line
                yAxisId="left"
                type="monotone"
                dataKey="gpus"
                name="GPU Trend"
                stroke="#34d399"
                strokeWidth={2}
                dot={false}
              />
            </ComposedChart>
          </ResponsiveContainer>

          {/* Insight callout */}
          <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
            <div className="w-2 h-2 rounded-full bg-cyan-400" />
            <span>
              Peak utilization hit 97% in Q4 2024 — NovaSynth is running out of cloud headroom
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
