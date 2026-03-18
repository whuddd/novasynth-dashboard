"use client";

import { motion } from "framer-motion";

const phases = [
  { name: "Phase 1", title: "Foundation", months: "M1–6", milestone: "200 GPUs procured, colo contract, 6 hires", capex: "$6.5–8.5M", color: "#60a5fa" },
  { name: "Phase 2", title: "First Cluster Live", months: "M7–12", milestone: "30% workloads on owned infra, data residency pilots", capex: "Operational", color: "#22d3ee" },
  { name: "Phase 3", title: "Scale & Migrate", months: "M13–18", milestone: "500+ GPUs, FS/HC clients migrated, GM recovery", capex: "$8–10M", color: "#fbbf24" },
  { name: "Phase 4", title: "Optimize & Lock In", months: "M19–24", milestone: "60/40 owned/cloud, cloud renegotiated, Series D ready", capex: "Optimization", color: "#34d399" },
];

export default function MiniTimeline() {
  return (
    <div>
      <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-4">
        24-Month Roadmap
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {phases.map((phase, i) => (
          <motion.div
            key={phase.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
            className="bg-navy-800 border border-navy-700 rounded-xl p-4 relative overflow-hidden"
          >
            <div
              className="absolute top-0 left-0 right-0 h-1"
              style={{ backgroundColor: phase.color }}
            />
            <div className="text-xs font-bold mt-1" style={{ color: phase.color }}>
              {phase.name} · {phase.months}
            </div>
            <div className="text-sm font-semibold text-white mt-1">{phase.title}</div>
            <div className="text-xs text-slate-400 mt-2">{phase.milestone}</div>
            <div className="text-xs font-medium mt-2" style={{ color: phase.color }}>
              {phase.capex}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
