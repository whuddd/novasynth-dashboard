"use client";

import { motion } from "framer-motion";

const metrics = [
  { label: "24-Month TCO", cloudOnly: "$63.5–79M", hybrid: "$58–67.5M", diff: "$5.5–11.5M saved", diffColor: "text-emerald-400" },
  { label: "Gross Margin Impact", cloudOnly: "-18 to -22 pts", hybrid: "-13 to -16 pts", diff: "5–6 pts better", diffColor: "text-emerald-400" },
  { label: "CapEx Required", cloudOnly: "$0", hybrid: "$14–17M (phased)", diff: "Phased with gates", diffColor: "text-blue-400" },
  { label: "Payback Period", cloudOnly: "N/A", hybrid: "16–19 months", diff: "Self-funding by M19", diffColor: "text-emerald-400" },
];

export default function FinancialOutcomes() {
  return (
    <div>
      <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-4">
        Financial Outcome Comparison
      </div>
      <div className="bg-navy-800 border border-navy-700 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-navy-700">
                <th className="text-left px-5 py-3 text-xs font-medium text-slate-400">Metric</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-red-400">Cloud-Only</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-emerald-400">Hybrid</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-slate-400">Difference</th>
              </tr>
            </thead>
            <tbody>
              {metrics.map((m, i) => (
                <motion.tr
                  key={m.label}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="border-b border-navy-700/50 hover:bg-navy-700/30 transition-colors"
                >
                  <td className="px-5 py-4 text-slate-300 font-medium">{m.label}</td>
                  <td className="px-4 py-4 text-center text-slate-400">{m.cloudOnly}</td>
                  <td className="px-4 py-4 text-center text-white font-semibold">{m.hybrid}</td>
                  <td className={`px-4 py-4 text-center font-medium ${m.diffColor}`}>{m.diff}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
