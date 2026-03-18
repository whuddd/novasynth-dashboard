"use client";

import HeroStats from "./HeroStats";
import RecommendationBlock from "./RecommendationBlock";
import DecisiveDataPoints from "./DecisiveDataPoints";
import MiniTimeline from "./MiniTimeline";
import FinancialOutcomes from "./FinancialOutcomes";
import BoardResolution from "./BoardResolution";
import BattleCards from "./BattleCards";
import SectionHeader from "../shared/SectionHeader";

export default function ExecutiveBrief() {
  return (
    <div className="space-y-12">
      <SectionHeader
        title="Executive Decision Brief"
        subtitle="Board-ready summary — designed for 90-second executive read or presentation projection"
        badge="TAB 4: PRESENTATION MODE"
        badgeColor="text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
      />

      {/* Section A: The Situation */}
      <HeroStats />

      {/* Section B: The Recommendation */}
      <RecommendationBlock />

      {/* Section C: Three Decisive Data Points */}
      <DecisiveDataPoints />

      {/* Section D: The 24-Month Roadmap */}
      <MiniTimeline />

      {/* Section E: Financial Outcome */}
      <FinancialOutcomes />

      {/* Section F: The Board Ask */}
      <BoardResolution />

      {/* Q&A Battle Cards */}
      <BattleCards />
    </div>
  );
}
