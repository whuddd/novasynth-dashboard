"use client";

import { motion } from "framer-motion";
import { Target, DollarSign, Shield, AlertTriangle } from "lucide-react";
import { type Scenario } from "@/data/scenarios";
import { getScenarioSummary } from "@/data/scenarios";

interface Props {
  scenario: Scenario;
}

export default function ExecSummary({ scenario }: Props) {
  const summary = getScenarioSummary(scenario);

  const stats = [
    {
      icon: <Target className="w-5 h-5 text-blue-400" />,
      label: "Q4 2026 GPU Demand",
      value: `${summary.q4_2026_gpus.toLocaleString()} GPUs`,
      sub: "H100 equivalents",
    },
    {
      icon: <DollarSign className="w-5 h-5 text-emerald-400" />,
      label: "Hybrid Savings vs Cloud",
      value: `$${summary.hybridSavings}M`,
      sub: "Over 24 months",
    },
    {
      icon: <Shield className="w-5 h-5 text-purple-400" />,
      label: "Data Residency",
      value: "3 of 5",
      sub: "Largest clients require it",
    },
    {
      icon: <AlertTriangle className="w-5 h-5 text-amber-400" />,
      label: "Breakeven Month",
      value: `Month ${summary.breakevenMonth}`,
      sub: "On-prem beats cloud",
    },
  ];

  return (
    <section id="exec-summary" className="scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        {/* Headline */}
        <div className="mb-10">
          <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium mb-4">
            BOARD RECOMMENDATION
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">
            Adopt a Phased Hybrid Infrastructure Strategy
          </h2>
          <p className="text-lg text-slate-300 max-w-3xl leading-relaxed">
            Deploy owned GPU clusters for predictable base-load inference while retaining
            cloud capacity for burst scaling — <span className="text-emerald-400 font-semibold">saving
            ${summary.hybridSavings}M over 24 months</span> vs. cloud-only, while solving
            data residency requirements for enterprise clients.
          </p>
        </div>

        {/* Key stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-navy-800 border border-navy-700 rounded-xl p-5"
            >
              <div className="flex items-center gap-2 mb-3">
                {stat.icon}
                <span className="text-xs text-slate-400 font-medium">{stat.label}</span>
              </div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <div className="text-xs text-slate-400 mt-1">{stat.sub}</div>
            </motion.div>
          ))}
        </div>

        {/* Counterargument */}
        <div className="mt-8 bg-amber-400/5 border border-amber-400/20 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
            <div>
              <div className="text-sm font-semibold text-amber-400 mb-1">Counterargument & Rebuttal</div>
              <p className="text-sm text-slate-300">
                <strong className="text-white">Risk:</strong> CapEx commitment of $15M+ ties up Series C capital.
                <strong className="text-white"> Rebuttal:</strong> Phased approach limits initial exposure to ~$7M.
                Cloud-only margin erosion of -18 to -22 pts threatens the next funding round far more than
                a disciplined infrastructure investment. Cohere achieved 34% COGS reduction with this exact strategy.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
