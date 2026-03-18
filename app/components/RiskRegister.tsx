"use client";

import { motion } from "framer-motion";
import { AlertTriangle, ShieldCheck, ArrowRight } from "lucide-react";

const riskLevelColors: Record<string, string> = {
  HIGH: "bg-red-400/10 text-red-400 border-red-400/20",
  MED: "bg-amber-400/10 text-amber-400 border-amber-400/20",
  "LOW-MED": "bg-amber-400/10 text-amber-300 border-amber-300/20",
  LOW: "bg-emerald-400/10 text-emerald-400 border-emerald-400/20",
};

const topRisks = [
  {
    risk: "GPU Supply Chain Delays",
    severity: "HIGH",
    probability: "Medium",
    impact: "3-6 month deployment delay; stuck on expensive cloud",
    mitigation: "Pre-order GPUs in Phase 1, maintain cloud reserved instances as fallback, negotiate priority delivery with 2+ vendors",
  },
  {
    risk: "Operational Complexity",
    severity: "MED",
    probability: "Medium-High",
    impact: "Increased incidents, slower feature velocity, engineer burnout",
    mitigation: "Hire experienced DC ops team (2 FTEs Phase 1), phased migration reduces blast radius, cloud fallback always available",
  },
  {
    risk: "Demand Misforecast",
    severity: "MED",
    probability: "Medium",
    impact: "Over-provisioned hardware (wasted CapEx) or under-provisioned (service disruption)",
    mitigation: "Decision gates at each phase allow course correction; cloud burst handles upside surprises; phased CapEx limits downside exposure",
  },
];

const riskMatrix = [
  { factor: "Time-to-scale", cloud: "LOW", onPrem: "HIGH", hybrid: "MED" },
  { factor: "Supply chain risk", cloud: "LOW", onPrem: "HIGH", hybrid: "MED" },
  { factor: "Data sovereignty", cloud: "HIGH", onPrem: "LOW", hybrid: "LOW-MED" },
  { factor: "Vendor lock-in", cloud: "HIGH", onPrem: "LOW", hybrid: "LOW-MED" },
  { factor: "CapEx commitment", cloud: "LOW", onPrem: "HIGH", hybrid: "MED" },
  { factor: "Staff burden", cloud: "LOW", onPrem: "HIGH", hybrid: "MED" },
  { factor: "Disaster recovery", cloud: "LOW", onPrem: "HIGH", hybrid: "MED" },
  { factor: "Cost predictability", cloud: "MED", onPrem: "LOW", hybrid: "MED" },
];

function RiskBadge({ level }: { level: string }) {
  return (
    <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium border ${riskLevelColors[level] || ""}`}>
      {level}
    </span>
  );
}

export default function RiskRegister() {
  return (
    <section id="risks" className="scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">Risk Register</h2>
          <p className="text-sm text-slate-400">
            Top risks to the hybrid strategy with mitigations
          </p>
        </div>

        {/* Top 3 Risks */}
        <div className="space-y-4 mb-8">
          {topRisks.map((risk, i) => (
            <motion.div
              key={risk.risk}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-navy-800 border border-navy-700 rounded-xl p-5"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                <div className="flex items-center gap-3 sm:w-64 shrink-0">
                  <AlertTriangle className={`w-5 h-5 ${risk.severity === "HIGH" ? "text-red-400" : "text-amber-400"} shrink-0`} />
                  <div>
                    <div className="text-sm font-semibold text-white">{risk.risk}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <RiskBadge level={risk.severity} />
                      <span className="text-xs text-slate-400">P: {risk.probability}</span>
                    </div>
                  </div>
                </div>
                <div className="flex-1 space-y-2">
                  <div className="text-sm text-slate-400">
                    <span className="text-slate-300 font-medium">Impact:</span> {risk.impact}
                  </div>
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                    <div className="text-sm text-emerald-300">
                      <span className="font-medium">Mitigation:</span> {risk.mitigation}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Full Risk Matrix */}
        <div className="bg-navy-800 border border-navy-700 rounded-xl overflow-hidden">
          <div className="px-5 py-3 border-b border-navy-700">
            <h3 className="text-sm font-medium text-slate-300">Full Risk Comparison Matrix</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-navy-700">
                  <th className="text-left px-5 py-3 text-xs font-medium text-slate-400">Risk Factor</th>
                  <th className="text-center px-4 py-3 text-xs font-medium text-slate-400">Cloud-Only</th>
                  <th className="text-center px-4 py-3 text-xs font-medium text-slate-400">On-Prem</th>
                  <th className="text-center px-4 py-3 text-xs font-medium text-slate-400">Hybrid</th>
                </tr>
              </thead>
              <tbody>
                {riskMatrix.map((row) => (
                  <tr key={row.factor} className="border-b border-navy-700/50 hover:bg-navy-700/30 transition-colors">
                    <td className="px-5 py-3 text-slate-300">{row.factor}</td>
                    <td className="px-4 py-3 text-center"><RiskBadge level={row.cloud} /></td>
                    <td className="px-4 py-3 text-center"><RiskBadge level={row.onPrem} /></td>
                    <td className="px-4 py-3 text-center"><RiskBadge level={row.hybrid} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
