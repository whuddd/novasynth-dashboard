"use client";

import { motion } from "framer-motion";
import { CheckCircle, Clock, Zap, Rocket } from "lucide-react";

const phases = [
  {
    phase: "Phase 1",
    title: "Planning & Procurement",
    months: "Months 1-3",
    icon: <Clock className="w-5 h-5" />,
    color: "text-blue-400",
    borderColor: "border-blue-400",
    bgColor: "bg-blue-400/10",
    items: [
      "Select colocation vendor (CoreWeave, Equinix, or similar)",
      "Pre-order H100/B100 GPUs — 200 unit initial batch",
      "Hire 2 senior infrastructure engineers",
      "Design hybrid orchestration architecture",
      "Negotiate cloud reserved instance terms for remaining workloads",
    ],
    gate: "Decision Gate: Vendor contracts signed, GPU delivery timeline confirmed",
    investment: "~$2M initial commitment",
  },
  {
    phase: "Phase 2",
    title: "Initial Deployment",
    months: "Months 4-8",
    icon: <Zap className="w-5 h-5" />,
    color: "text-cyan-400",
    borderColor: "border-cyan-400",
    bgColor: "bg-cyan-400/10",
    items: [
      "Deploy 200 GPU cluster in colocation facility",
      "Migrate financial services workloads (data residency priority)",
      "Implement Kubernetes-based GPU orchestration (NVIDIA Triton)",
      "Establish monitoring, alerting, and failover to cloud",
      "Begin parallel run: colo primary, cloud fallback",
    ],
    gate: "Decision Gate: 200 GPU cluster stable, FinServ clients migrated",
    investment: "~$8M cumulative (hardware + setup)",
  },
  {
    phase: "Phase 3",
    title: "Scale & Optimize",
    months: "Months 9-16",
    icon: <Rocket className="w-5 h-5" />,
    color: "text-emerald-400",
    borderColor: "border-emerald-400",
    bgColor: "bg-emerald-400/10",
    items: [
      "Expand to 400-500 GPUs based on demand actuals",
      "Migrate healthcare workloads to owned infrastructure",
      "Optimize inference serving (batching, quantization, caching)",
      "Reduce cloud spend to burst-only and non-sensitive workloads",
      "Hire 2 additional MLOps engineers",
    ],
    gate: "Decision Gate: COGS reduction target of 20%+ validated",
    investment: "~$14M cumulative",
  },
  {
    phase: "Phase 4",
    title: "Full Hybrid Operations",
    months: "Months 17-24",
    icon: <CheckCircle className="w-5 h-5" />,
    color: "text-purple-400",
    borderColor: "border-purple-400",
    bgColor: "bg-purple-400/10",
    items: [
      "500-600 owned GPUs handling ~60% of base inference load",
      "Cloud handles burst capacity and remaining 40%",
      "All data-residency clients on owned infrastructure",
      "Evaluate next-gen GPU refresh cycle (B100/B200)",
      "Present margin improvement metrics to Board for Series D",
    ],
    gate: "Outcome: 8-12 pt gross margin improvement, data residency compliance",
    investment: "~$16M cumulative CapEx",
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">Implementation Roadmap</h2>
          <p className="text-sm text-slate-400">
            Phased 24-month plan with decision gates at each milestone
          </p>
        </div>

        <div className="space-y-6">
          {phases.map((phase, i) => (
            <motion.div
              key={phase.phase}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.4 }}
              className={`bg-navy-800 border border-navy-700 rounded-xl p-6 relative overflow-hidden`}
            >
              {/* Accent bar */}
              <div className={`absolute top-0 left-0 bottom-0 w-1 ${phase.bgColor}`}
                style={{ backgroundColor: phase.color === "text-blue-400" ? "#60a5fa" :
                         phase.color === "text-cyan-400" ? "#22d3ee" :
                         phase.color === "text-emerald-400" ? "#34d399" : "#c084fc" }}
              />

              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                {/* Phase header */}
                <div className="sm:w-48 shrink-0">
                  <div className={`inline-flex items-center gap-2 ${phase.color} mb-1`}>
                    {phase.icon}
                    <span className="text-sm font-bold">{phase.phase}</span>
                  </div>
                  <div className="text-lg font-semibold text-white">{phase.title}</div>
                  <div className="text-xs text-slate-400 mt-1">{phase.months}</div>
                  <div className={`text-xs font-medium mt-2 ${phase.color}`}>{phase.investment}</div>
                </div>

                {/* Items */}
                <div className="flex-1">
                  <ul className="space-y-2">
                    {phase.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                        <div className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${phase.bgColor}`}
                          style={{ backgroundColor: phase.color === "text-blue-400" ? "#60a5fa" :
                                   phase.color === "text-cyan-400" ? "#22d3ee" :
                                   phase.color === "text-emerald-400" ? "#34d399" : "#c084fc" }}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 px-3 py-2 rounded-lg bg-navy-700/50 border border-navy-600 text-xs text-slate-400">
                    {phase.gate}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
