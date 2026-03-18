"use client";

import { useState } from "react";
import { milestones, phases, decisionGates } from "@/data/milestones";
import SectionHeader from "../shared/SectionHeader";
import PhaseProgressCard from "./PhaseProgressCard";
import GanttTimeline from "./GanttTimeline";
import MilestoneCard from "./MilestoneCard";
import DecisionGate from "./DecisionGate";

export default function RoadmapTracker() {
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>(null);
  const [expandedGate, setExpandedGate] = useState<number | null>(null);

  return (
    <div className="space-y-8">
      <SectionHeader
        title="24-Month Implementation Roadmap"
        subtitle="Interactive Gantt-style timeline with expandable milestones and decision gates"
        badge="TAB 2: MILESTONE TRACKER"
        badgeColor="text-cyan-400 bg-cyan-500/10 border-cyan-500/20"
      />

      {/* Phase Progress Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {phases.map((phase) => {
          const phaseMilestones = milestones.filter((m) => m.phase === phase.id);
          const complete = phaseMilestones.filter((m) => m.status === "complete").length;
          return (
            <PhaseProgressCard
              key={phase.id}
              phase={phase}
              totalMilestones={phaseMilestones.length}
              completedMilestones={complete}
            />
          );
        })}
      </div>

      {/* Gantt Timeline */}
      <GanttTimeline
        milestones={milestones}
        phases={phases}
        decisionGates={decisionGates}
        expandedMilestone={expandedMilestone}
        onMilestoneClick={(id) =>
          setExpandedMilestone(expandedMilestone === id ? null : id)
        }
        expandedGate={expandedGate}
        onGateClick={(month) =>
          setExpandedGate(expandedGate === month ? null : month)
        }
      />

      {/* Expanded Milestone Detail */}
      {expandedMilestone && (
        <MilestoneCard
          milestone={milestones.find((m) => m.id === expandedMilestone)!}
          onClose={() => setExpandedMilestone(null)}
        />
      )}

      {/* Expanded Gate Detail */}
      {expandedGate !== null && (
        <DecisionGate
          gate={decisionGates.find((g) => g.month === expandedGate)!}
          onClose={() => setExpandedGate(null)}
        />
      )}
    </div>
  );
}
