"use client";

import { motion } from "framer-motion";
import { X, CheckSquare } from "lucide-react";
import { type DecisionGate as GateType } from "@/data/milestones";

interface Props {
  gate: GateType;
  onClose: () => void;
}

export default function DecisionGate({ gate, onClose }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      className="bg-amber-400/5 border border-amber-400/20 rounded-xl p-6"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rotate-45 bg-amber-400 rounded-sm" />
          <div>
            <h3 className="text-lg font-semibold text-amber-400">{gate.label}</h3>
            <div className="text-xs text-slate-400">Month {gate.month} — Go/No-Go Decision</div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="text-xs font-semibold text-amber-400 mb-2">
        Pass/Fail Criteria — ALL must be met to proceed:
      </div>
      <div className="space-y-2">
        {gate.criteria.map((criterion, i) => (
          <div key={i} className="flex items-start gap-2">
            <CheckSquare className="w-4 h-4 text-amber-400/60 mt-0.5 shrink-0" />
            <span className="text-sm text-slate-300">{criterion}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 text-xs text-slate-400 bg-navy-800 rounded-lg p-3">
        <strong className="text-slate-300">If any gate fails:</strong> Hold at current phase, extend
        cloud contracts 6 months, re-evaluate. Downstream milestones defer until gate criteria are
        satisfied.
      </div>
    </motion.div>
  );
}
