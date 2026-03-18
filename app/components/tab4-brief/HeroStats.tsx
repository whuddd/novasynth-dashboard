"use client";

import { motion } from "framer-motion";
import { TrendingDown, DollarSign, Shield, Clock } from "lucide-react";

const stats = [
  {
    icon: <TrendingDown className="w-6 h-6 text-red-400" />,
    label: "Gross Margin Decline",
    value: "-9 pts",
    sub: "From 67% to 58% in 2 years",
    color: "text-red-400",
    borderColor: "border-red-400/30",
  },
  {
    icon: <DollarSign className="w-6 h-6 text-amber-400" />,
    label: "Compute COGS (FY2024)",
    value: "$26.7M",
    sub: "43% of ARR consumed by cloud",
    color: "text-amber-400",
    borderColor: "border-amber-400/30",
  },
  {
    icon: <Shield className="w-6 h-6 text-red-400" />,
    label: "Revenue at Data Residency Risk",
    value: "$46.5M",
    sub: "75% of ARR (FS + Healthcare)",
    color: "text-red-400",
    borderColor: "border-red-400/30",
  },
  {
    icon: <Clock className="w-6 h-6 text-amber-400" />,
    label: "Cloud-Only Breakeven",
    value: "~17 Mo",
    sub: "Cloud TCO exceeds on-prem",
    color: "text-amber-400",
    borderColor: "border-amber-400/30",
  },
];

export default function HeroStats() {
  return (
    <div>
      <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-4">
        The Situation
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1, duration: 0.4 }}
            className={`bg-navy-800 border ${stat.borderColor} rounded-xl p-5 text-center`}
          >
            <div className="flex justify-center mb-3">{stat.icon}</div>
            <div className={`text-3xl font-bold ${stat.color} mb-1`}>{stat.value}</div>
            <div className="text-xs text-slate-400 font-medium mb-1">{stat.label}</div>
            <div className="text-[11px] text-slate-500">{stat.sub}</div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
