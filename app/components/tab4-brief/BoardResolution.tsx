"use client";

import { motion } from "framer-motion";
import { Gavel } from "lucide-react";

export default function BoardResolution() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5 }}
    >
      <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-4">
        The Board Ask
      </div>
      <div className="bg-gradient-to-r from-blue-500/5 to-purple-500/5 border border-blue-500/20 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
            <Gavel className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <div className="text-sm font-semibold text-blue-400 mb-3">RESOLVED:</div>
            <p className="text-sm text-slate-300 leading-relaxed">
              That the Board authorize{" "}
              <span className="text-white font-semibold">(1)</span> Phase 1 CapEx of up to $8.5M
              for GPU procurement and colocation infrastructure;{" "}
              <span className="text-white font-semibold">(2)</span> hiring authorization for 6
              infrastructure engineering FTEs at a fully-loaded annual cost of $1.8–2.2M;{" "}
              <span className="text-white font-semibold">(3)</span> initiation of colocation
              facility RFP process with contract execution authority; and{" "}
              <span className="text-white font-semibold">(4)</span> Phase 3 CapEx of $8–10M,
              contingent on Phase 2 decision gate criteria being met at Month 12.
            </p>
          </div>
        </div>
      </div>

      {/* Counterargument */}
      <div className="mt-4 bg-navy-800 border border-navy-700 rounded-xl p-5">
        <div className="text-xs font-semibold text-amber-400 mb-2">
          The Counterargument, Addressed
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          The strongest objection is that full on-prem saves more money — $51.9–57.7M vs $58–67.5M
          for hybrid. This is true on paper. But full on-prem requires $30M+ in upfront CapEx (17%
          of total capital raised), creates 3–9 month scaling bottlenecks, and locks NovaSynth into
          current-generation hardware. Mistral AI followed this path and hit a scaling wall in Year
          2. The hybrid approach trades $5–11M in theoretical TCO savings for dramatically lower
          execution risk, access to next-gen cloud hardware, and the operational flexibility that a
          Series C company needs to navigate uncertain demand. The phased decision gates ensure we
          never commit more capital than the data supports.
        </p>
      </div>
    </motion.div>
  );
}
