"use client";

import SectionHeader from "../shared/SectionHeader";
import CompetitiveScatter from "./CompetitiveScatter";
import RiskHeatMap from "./RiskHeatMap";
import ClientRevenueRisk from "./ClientRevenueRisk";
import GpuCostEfficiency from "./GpuCostEfficiency";

export default function MarketIntelligence() {
  return (
    <div className="space-y-8">
      <SectionHeader
        title="Competitive & Market Intelligence"
        subtitle="Competitive benchmarks, risk assessment, revenue exposure, and GPU cost analysis"
        badge="TAB 3: MARKET INTEL"
        badgeColor="text-amber-400 bg-amber-500/10 border-amber-500/20"
      />

      {/* Row 1: Scatter + Risk Heat Map */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CompetitiveScatter />
        <RiskHeatMap />
      </div>

      {/* Row 2: Client Revenue + GPU Cost */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ClientRevenueRisk />
        <GpuCostEfficiency />
      </div>
    </div>
  );
}
