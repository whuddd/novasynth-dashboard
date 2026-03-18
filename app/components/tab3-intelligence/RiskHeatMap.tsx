"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { risks } from "@/data/risks";

export default function RiskHeatMap() {
  const [showPostMitigation, setShowPostMitigation] = useState(false);

  // Build 5x5 grid
  const gridSize = 5;

  // Map risks to grid positions
  const riskDots = risks.map((risk) => ({
    name: risk.name.split(" ").slice(0, 2).join(" "),
    fullName: risk.name,
    likelihood: showPostMitigation ? risk.postMitigationLikelihood : risk.likelihood,
    impact: showPostMitigation ? risk.postMitigationImpact : risk.impact,
    score: showPostMitigation
      ? risk.postMitigationLikelihood * risk.postMitigationImpact
      : risk.score,
  }));

  const getZoneColor = (likelihood: number, impact: number) => {
    const score = likelihood * impact;
    if (score >= 13) return "bg-red-400/20";
    if (score >= 7) return "bg-amber-400/15";
    return "bg-emerald-400/10";
  };

  return (
    <div className="bg-navy-800 border border-navy-700 rounded-xl p-6">
      <div className="flex items-center justify-between mb-1">
        <h3 className="text-sm font-medium text-slate-300">Risk Heat Map</h3>
        <button
          onClick={() => setShowPostMitigation(!showPostMitigation)}
          className={`text-xs px-3 py-1 rounded-full border transition-colors ${
            showPostMitigation
              ? "bg-emerald-400/10 border-emerald-400/30 text-emerald-400"
              : "bg-red-400/10 border-red-400/30 text-red-400"
          }`}
        >
          {showPostMitigation ? "Post-Mitigation" : "Pre-Mitigation"}
        </button>
      </div>
      <p className="text-xs text-slate-500 mb-4">
        5x5 grid — Likelihood vs Impact. Click toggle to see mitigation effect.
      </p>

      {/* Grid */}
      <div className="relative">
        {/* Y-axis label */}
        <div className="absolute -left-1 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] text-slate-500 whitespace-nowrap">
          Likelihood →
        </div>

        <div className="ml-4">
          <div
            className="grid gap-1"
            style={{
              gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
              gridTemplateRows: `repeat(${gridSize}, 1fr)`,
            }}
          >
            {/* Render grid cells — y=5 (top) to y=1 (bottom), x=1 to x=5 */}
            {Array.from({ length: gridSize }, (_, row) => {
              const likelihood = gridSize - row; // 5 at top, 1 at bottom
              return Array.from({ length: gridSize }, (_, col) => {
                const impact = col + 1;
                const dotsInCell = riskDots.filter(
                  (d) => d.likelihood === likelihood && d.impact === impact
                );

                return (
                  <div
                    key={`${likelihood}-${impact}`}
                    className={`aspect-square rounded-md flex flex-col items-center justify-center relative ${getZoneColor(likelihood, impact)} border border-navy-700/30`}
                  >
                    {dotsInCell.map((dot, i) => (
                      <motion.div
                        key={dot.fullName}
                        layout
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                        className="group relative"
                      >
                        <div className="w-3 h-3 rounded-full bg-white/80 border border-navy-900" />
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block z-10">
                          <div className="bg-navy-700 border border-navy-600 rounded px-2 py-1 text-[10px] text-white whitespace-nowrap">
                            {dot.fullName} ({dot.score})
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                );
              });
            }).flat()}
          </div>

          {/* X-axis label */}
          <div className="text-center text-[10px] text-slate-500 mt-2">
            Impact →
          </div>

          {/* Axis numbers */}
          <div className="flex justify-between px-1 mt-1">
            {[1, 2, 3, 4, 5].map((n) => (
              <span key={n} className="text-[10px] text-slate-500 w-[20%] text-center">{n}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Risk Legend */}
      <div className="mt-4 flex flex-wrap gap-2">
        {riskDots.map((dot) => (
          <div
            key={dot.fullName}
            className="text-[10px] text-slate-400 bg-navy-700 rounded px-2 py-1"
          >
            {dot.name} <span className="text-slate-500">({dot.score})</span>
          </div>
        ))}
      </div>
    </div>
  );
}
