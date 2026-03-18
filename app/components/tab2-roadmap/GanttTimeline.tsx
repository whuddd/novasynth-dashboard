"use client";

import { type Milestone, type Phase, type DecisionGate as GateType } from "@/data/milestones";

interface Props {
  milestones: Milestone[];
  phases: Phase[];
  decisionGates: GateType[];
  expandedMilestone: string | null;
  onMilestoneClick: (id: string) => void;
  expandedGate: number | null;
  onGateClick: (month: number) => void;
}

const statusColors: Record<string, string> = {
  "not-started": "#6b7280",
  "in-progress": "#3b82f6",
  complete: "#34d399",
  "at-risk": "#f87171",
};

export default function GanttTimeline({
  milestones,
  phases,
  decisionGates,
  expandedMilestone,
  onMilestoneClick,
  expandedGate,
  onGateClick,
}: Props) {
  const totalMonths = 24;
  const monthLabels = Array.from({ length: totalMonths + 1 }, (_, i) => i);

  return (
    <div className="bg-navy-800 border border-navy-700 rounded-xl p-6 overflow-x-auto">
      <h3 className="text-sm font-medium text-slate-300 mb-4">
        24-Month Gantt Timeline
      </h3>

      <div className="min-w-[800px]">
        {/* Month headers */}
        <div className="grid gap-0" style={{ gridTemplateColumns: `180px repeat(${totalMonths + 1}, 1fr)` }}>
          <div className="text-xs text-slate-500 px-2 py-1">Milestone</div>
          {monthLabels.map((m) => (
            <div
              key={m}
              className="text-[10px] text-slate-500 text-center py-1 border-l border-navy-700/50"
            >
              {m % 3 === 0 ? `M${m}` : ""}
            </div>
          ))}
        </div>

        {/* Phase groups */}
        {phases.map((phase) => {
          const phaseMilestones = milestones.filter((m) => m.phase === phase.id);
          return (
            <div key={phase.id}>
              {/* Phase header row */}
              <div
                className="grid gap-0 mt-2"
                style={{ gridTemplateColumns: `180px repeat(${totalMonths + 1}, 1fr)` }}
              >
                <div
                  className="text-xs font-bold px-2 py-1.5 rounded-l"
                  style={{ color: phase.color }}
                >
                  {phase.name}: {phase.title}
                </div>
                {monthLabels.map((m) => (
                  <div
                    key={m}
                    className="py-1.5 border-l border-navy-700/30"
                    style={{
                      backgroundColor:
                        m >= phase.startMonth && m <= phase.endMonth
                          ? phase.bgColor
                          : "transparent",
                    }}
                  />
                ))}
              </div>

              {/* Milestone rows */}
              {phaseMilestones.map((milestone) => (
                <div
                  key={milestone.id}
                  className="grid gap-0"
                  style={{ gridTemplateColumns: `180px repeat(${totalMonths + 1}, 1fr)` }}
                >
                  <button
                    onClick={() => onMilestoneClick(milestone.id)}
                    className={`text-xs text-left px-2 py-1.5 truncate hover:text-white transition-colors ${
                      expandedMilestone === milestone.id
                        ? "text-white font-medium"
                        : "text-slate-400"
                    }`}
                    title={milestone.name}
                  >
                    <span
                      className="inline-block w-2 h-2 rounded-full mr-1.5"
                      style={{ backgroundColor: statusColors[milestone.status] }}
                    />
                    {milestone.name}
                  </button>
                  {monthLabels.map((m) => {
                    const isInRange =
                      m >= milestone.startMonth && m <= milestone.endMonth;
                    const isStart = m === milestone.startMonth;
                    const isEnd = m === milestone.endMonth;
                    return (
                      <div
                        key={m}
                        className="py-1.5 border-l border-navy-700/30 flex items-center"
                      >
                        {isInRange && (
                          <div
                            className="h-4 w-full cursor-pointer hover:opacity-80 transition-opacity"
                            style={{
                              backgroundColor: statusColors[milestone.status],
                              opacity: 0.6,
                              borderRadius: `${isStart ? "4px" : "0"} ${isEnd ? "4px" : "0"} ${isEnd ? "4px" : "0"} ${isStart ? "4px" : "0"}`,
                            }}
                            onClick={() => onMilestoneClick(milestone.id)}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          );
        })}

        {/* Decision Gates */}
        <div
          className="grid gap-0 mt-3 border-t border-navy-700 pt-2"
          style={{ gridTemplateColumns: `180px repeat(${totalMonths + 1}, 1fr)` }}
        >
          <div className="text-xs font-medium text-amber-400 px-2 py-1.5">
            Decision Gates
          </div>
          {monthLabels.map((m) => {
            const gate = decisionGates.find((g) => g.month === m);
            return (
              <div key={m} className="py-1.5 border-l border-navy-700/30 flex justify-center">
                {gate && (
                  <button
                    onClick={() => onGateClick(gate.month)}
                    className={`w-5 h-5 rotate-45 border-2 transition-colors ${
                      expandedGate === gate.month
                        ? "bg-amber-400 border-amber-400"
                        : "bg-amber-400/20 border-amber-400 hover:bg-amber-400/40"
                    }`}
                    title={gate.label}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
