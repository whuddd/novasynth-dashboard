"use client";

import { motion } from "framer-motion";

const points = [
  {
    number: "01",
    text: "Cloud spend exceeds on-prem TCO in 16–19 months",
    detail: "At current growth rates, cloud-only costs $63.5–79M over 24 months vs $51.9–57.7M for on-prem. The crossover point is approaching fast.",
  },
  {
    number: "02",
    text: "75% of ARR requires data residency guarantees",
    detail: "Financial Services (45%) + Healthcare (30%) = $46.5M ARR. Three of five largest clients have issued RFPs requiring data residency that public cloud cannot satisfy.",
  },
  {
    number: "03",
    text: "Hybrid saves $5.5–11.5M vs cloud-only over 24 months",
    detail: "While preserving cloud burst capacity and limiting upfront CapEx exposure to ~$16.5M phased across two tranches with decision gates.",
  },
];

export default function DecisiveDataPoints() {
  return (
    <div>
      <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-4">
        Three Decisive Data Points
      </div>
      <div className="space-y-4">
        {points.map((point, i) => (
          <motion.div
            key={point.number}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + i * 0.15, duration: 0.4 }}
            className="flex gap-5 bg-navy-800 border border-navy-700 rounded-xl p-5"
          >
            <div className="text-4xl font-bold text-blue-400/30 shrink-0 w-14 text-right">
              {point.number}
            </div>
            <div>
              <div className="text-lg font-semibold text-white mb-1">{point.text}</div>
              <div className="text-sm text-slate-400">{point.detail}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
