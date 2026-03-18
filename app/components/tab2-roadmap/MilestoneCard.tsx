"use client";

import { motion } from "framer-motion";
import { X, CheckCircle, AlertTriangle, ArrowRight } from "lucide-react";
import { type Milestone } from "@/data/milestones";

interface Props {
  milestone: Milestone;
  onClose: () => void;
}

const statusLabels: Record<string, { label: string; color: string }> = {
  "not-started": { label: "Not Started", color: "text-slate-400 bg-slate-400/10 border-slate-400/20" },
  "in-progress": { label: "In Progress", color: "text-blue-400 bg-blue-400/10 border-blue-400/20" },
  complete: { label: "Complete", color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" },
  "at-risk": { label: "At Risk", color: "text-red-400 bg-red-400/10 border-red-400/20" },
};

export default function MilestoneCard({ milestone, onClose }: Props) {
  const status = statusLabels[milestone.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="bg-navy-800 border border-navy-700 rounded-xl p-6"
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h3 className="text-lg font-semibold text-white">{milestone.name}</h3>
            <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium border ${status.color}`}>
              {status.label}
            </span>
          </div>
          <div className="text-xs text-slate-400">
            Months {milestone.startMonth}–{milestone.endMonth} · Owner: {milestone.owner}
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <p className="text-sm text-slate-300 mb-4 leading-relaxed">{milestone.description}</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Success Criteria */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-semibold text-emerald-400">Success Criteria</span>
          </div>
          <ul className="space-y-1">
            {milestone.successCriteria.map((c, i) => (
              <li key={i} className="text-xs text-slate-400 flex items-start gap-1.5">
                <span className="text-emerald-400 mt-1">-</span>
                {c}
              </li>
            ))}
          </ul>
        </div>

        {/* Dependencies */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <ArrowRight className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-semibold text-blue-400">Dependencies</span>
          </div>
          {milestone.dependencies.length > 0 ? (
            <ul className="space-y-1">
              {milestone.dependencies.map((d, i) => (
                <li key={i} className="text-xs text-slate-400">
                  - Milestone {d}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-slate-500">None — can start immediately</p>
          )}
        </div>

        {/* Risks */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-semibold text-amber-400">Risks</span>
          </div>
          <ul className="space-y-1">
            {milestone.risks.map((r, i) => (
              <li key={i} className="text-xs text-slate-400 flex items-start gap-1.5">
                <span className="text-amber-400 mt-1">-</span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
