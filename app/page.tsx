"use client";

import { useState } from "react";
import Navbar, { type TabId } from "./components/Navbar";
import ScenarioModeler from "./components/tab1-modeler/ScenarioModeler";
import RoadmapTracker from "./components/tab2-roadmap/RoadmapTracker";
import MarketIntelligence from "./components/tab3-intelligence/MarketIntelligence";
import ExecutiveBrief from "./components/tab4-brief/ExecutiveBrief";

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabId>("modeler");

  return (
    <div className="min-h-screen bg-navy-900">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Hero */}
      <header className="pt-24 pb-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Infrastructure Strategy Command Center
          </h1>
          <p className="text-sm text-slate-400">
            NovaSynth AI — 24-Month Hybrid Infrastructure Roadmap
          </p>
        </div>
      </header>

      {/* Tab Content — use display:none to preserve state */}
      <main className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-24">
        <div style={{ display: activeTab === "modeler" ? "block" : "none" }}>
          <ScenarioModeler />
        </div>
        <div style={{ display: activeTab === "roadmap" ? "block" : "none" }}>
          <RoadmapTracker />
        </div>
        <div style={{ display: activeTab === "intelligence" ? "block" : "none" }}>
          <MarketIntelligence />
        </div>
        <div style={{ display: activeTab === "brief" ? "block" : "none" }}>
          <ExecutiveBrief />
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-navy-700 py-6 px-4 text-center text-xs text-slate-400">
        NovaSynth AI Infrastructure Strategy — ABG &amp; KTP Applied Tech Strategy Case Competition
      </footer>
    </div>
  );
}
