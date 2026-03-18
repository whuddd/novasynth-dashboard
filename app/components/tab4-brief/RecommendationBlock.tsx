"use client";

import { motion } from "framer-motion";

export default function RecommendationBlock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
      className="bg-gradient-to-r from-blue-500/10 to-emerald-500/10 border border-blue-500/20 rounded-2xl p-8 text-center"
    >
      <div className="text-xs text-blue-400 font-medium uppercase tracking-wider mb-4">
        The Recommendation
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight">
        Adopt a Phased Hybrid Infrastructure Strategy
      </h2>
      <p className="text-lg text-slate-300 max-w-2xl mx-auto">
        Own the base load. Burst to cloud. Solve data residency. Protect margin.
      </p>
    </motion.div>
  );
}
