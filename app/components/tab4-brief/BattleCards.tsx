"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, MessageSquare, Zap } from "lucide-react";
import { battleCards } from "@/data/battlecards";

export default function BattleCards() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <div>
      <div className="text-xs text-slate-400 font-medium uppercase tracking-wider mb-4">
        Q&A Battle Card — 15 Toughest Questions
      </div>
      <div className="space-y-3">
        {battleCards.map((card) => {
          const isExpanded = expandedId === card.id;
          return (
            <div
              key={card.id}
              className="bg-navy-800 border border-navy-700 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setExpandedId(isExpanded ? null : card.id)}
                className="w-full px-5 py-4 flex items-start gap-3 text-left hover:bg-navy-700/30 transition-colors"
              >
                <MessageSquare className="w-4 h-4 text-blue-400 mt-0.5 shrink-0" />
                <div className="flex-1">
                  <div className="text-sm font-medium text-white leading-snug">
                    Q{card.id}: {card.question}
                  </div>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 space-y-3 border-t border-navy-700 pt-3">
                      <div>
                        <div className="text-xs text-amber-400 font-medium mb-1">
                          Why they&apos;re asking:
                        </div>
                        <p className="text-xs text-slate-400">{card.whyAsked}</p>
                      </div>
                      <div>
                        <div className="text-xs text-blue-400 font-medium mb-1">
                          The Answer:
                        </div>
                        <p className="text-sm text-slate-300 leading-relaxed">
                          {card.answer}
                        </p>
                      </div>
                      <div className="flex items-start gap-2 bg-emerald-400/5 border border-emerald-400/20 rounded-lg p-3">
                        <Zap className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs text-emerald-400 font-medium mb-1">
                            Killer stat:
                          </div>
                          <p className="text-xs text-emerald-300">{card.killerStat}</p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
