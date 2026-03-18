"use client";

import { motion } from "framer-motion";
import { Building2, TrendingUp, ArrowRight } from "lucide-react";
import { competitorBenchmarks } from "@/data/exhibits";

const highlightCompany = "Cohere"; // Most comparable analog

const outcomeColors: Record<string, string> = {
  "Scale AI": "text-emerald-400",
  "Cohere": "text-emerald-400",
  "Hugging Face": "text-amber-400",
  "Mistral AI": "text-amber-400",
  "Inflection AI": "text-red-400",
};

export default function CompBenchmarks() {
  return (
    <section id="benchmarks" className="scroll-mt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-2">Competitive Benchmarks</h2>
          <p className="text-sm text-slate-400">
            How comparable AI companies approached the build vs. buy decision
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {competitorBenchmarks.map((comp, i) => {
            const isHighlight = comp.company === highlightCompany;
            return (
              <motion.div
                key={comp.company}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-navy-800 border rounded-xl p-5 ${
                  isHighlight
                    ? "border-emerald-400/40 ring-2 ring-emerald-400/10"
                    : "border-navy-700"
                }`}
              >
                {isHighlight && (
                  <div className="inline-block px-2 py-0.5 rounded-full bg-emerald-400/10 text-emerald-400 text-xs font-medium mb-3">
                    Most Comparable
                  </div>
                )}
                <div className="flex items-center gap-2 mb-3">
                  <Building2 className="w-4 h-4 text-slate-400" />
                  <span className="text-base font-semibold text-white">{comp.company}</span>
                </div>
                <div className="text-xs text-slate-400 mb-2">{comp.stage}</div>
                <div className="text-sm text-slate-300 mb-3">{comp.approach}</div>
                <div className="flex items-start gap-2">
                  <TrendingUp className={`w-4 h-4 mt-0.5 shrink-0 ${outcomeColors[comp.company] || "text-slate-400"}`} />
                  <span className={`text-sm font-medium ${outcomeColors[comp.company] || "text-slate-300"}`}>
                    {comp.outcome}
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Insight */}
        <div className="mt-6 bg-emerald-400/5 border border-emerald-400/20 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <ArrowRight className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
            <div className="text-sm text-slate-300">
              <strong className="text-emerald-400">Key takeaway:</strong> Cohere, at a comparable
              stage (Series C, ~$270M), adopted a colo-first strategy with cloud overflow and
              reduced compute COGS by 34% in 18 months. NovaSynth&apos;s hybrid approach follows
              this proven playbook while maintaining more cloud flexibility.
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
