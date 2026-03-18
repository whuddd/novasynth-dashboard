"use client";

import { motion } from "framer-motion";
import { type Phase } from "@/data/milestones";

interface Props {
  phase: Phase;
  totalMilestones: number;
  completedMilestones: number;
}

export default function PhaseProgressCard({
  phase,
  totalMilestones,
  completedMilestones,
}: Props) {
  const progress = totalMilestones > 0 ? (completedMilestones / totalMilestones) * 100 : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-navy-800 border border-navy-700 rounded-xl p-4 relative overflow-hidden"
    >
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{ backgroundColor: phase.color }}
      />
      <div className="text-xs font-bold mt-1" style={{ color: phase.color }}>
        {phase.name}
      </div>
      <div className="text-sm font-semibold text-white">{phase.title}</div>
      <div className="text-xs text-slate-400 mt-1">
        Months {phase.startMonth}–{phase.endMonth}
      </div>
      <div className="mt-3">
        <div className="flex justify-between text-xs text-slate-400 mb-1">
          <span>
            {completedMilestones}/{totalMilestones} milestones
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 bg-navy-700 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${progress}%`,
              backgroundColor: phase.color,
            }}
          />
        </div>
      </div>
      <div className="text-xs font-medium mt-2" style={{ color: phase.color }}>
        {phase.capex}
      </div>
    </motion.div>
  );
}
