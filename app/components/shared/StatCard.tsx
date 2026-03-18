"use client";

import { motion } from "framer-motion";
import { type ReactNode } from "react";

interface StatCardProps {
  icon?: ReactNode;
  label: string;
  value: string;
  sub?: string;
  color?: string;       // text color class for the value
  highlight?: boolean;  // adds ring/border highlight
  delay?: number;
  compact?: boolean;
}

export default function StatCard({
  icon,
  label,
  value,
  sub,
  color = "text-white",
  highlight = false,
  delay = 0,
  compact = false,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className={`bg-navy-800 border rounded-xl ${compact ? "p-4" : "p-5"} ${
        highlight
          ? "border-emerald-400/40 ring-2 ring-emerald-400/20"
          : "border-navy-700"
      }`}
    >
      {icon && (
        <div className="flex items-center gap-2 mb-3">
          {icon}
          <span className="text-xs text-slate-400 font-medium">{label}</span>
        </div>
      )}
      {!icon && (
        <div className="text-xs text-slate-400 font-medium mb-2">{label}</div>
      )}
      <div className={`${compact ? "text-xl" : "text-2xl"} font-bold ${color}`}>
        {value}
      </div>
      {sub && <div className="text-xs text-slate-400 mt-1">{sub}</div>}
    </motion.div>
  );
}
