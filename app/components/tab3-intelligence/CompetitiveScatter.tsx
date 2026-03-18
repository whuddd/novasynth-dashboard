"use client";

import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ZAxis,
  Cell,
} from "recharts";

// Competitive benchmarks mapped to chart coordinates
const companies = [
  { name: "Scale AI", arr: 500, gmChange: 12, funding: 1000, approach: "Hybrid", color: "#34d399" },
  { name: "Cohere", arr: 80, gmChange: 10, funding: 270, approach: "Colo-first", color: "#34d399" },
  { name: "Hugging Face", arr: 70, gmChange: -2, funding: 235, approach: "Cloud-native", color: "#fbbf24" },
  { name: "Mistral AI", arr: 30, gmChange: 8, funding: 113, approach: "On-prem", color: "#fbbf24" },
  { name: "Inflection AI", arr: 50, gmChange: 5, funding: 225, approach: "Full build", color: "#f87171" },
  { name: "NovaSynth", arr: 62, gmChange: 0, funding: 420, approach: "Proposed Hybrid", color: "#3b82f6" },
];

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ payload: typeof companies[0] }>;
}

function CustomTooltip({ active, payload }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-navy-700 border border-navy-600 rounded-lg p-3 text-xs">
      <div className="font-semibold text-white mb-1">{d.name}</div>
      <div className="text-slate-300">ARR: ${d.arr}M</div>
      <div className="text-slate-300">GM Change: {d.gmChange > 0 ? "+" : ""}{d.gmChange} pts</div>
      <div className="text-slate-300">Funding: ${d.funding}M</div>
      <div className="text-slate-400">{d.approach}</div>
    </div>
  );
}

export default function CompetitiveScatter() {
  return (
    <div className="bg-navy-800 border border-navy-700 rounded-xl p-6">
      <h3 className="text-sm font-medium text-slate-300 mb-1">
        Competitive Analog Map
      </h3>
      <p className="text-xs text-slate-500 mb-4">
        ARR at infrastructure decision vs. 24-month gross margin change. Bubble size = funding raised.
      </p>
      <ResponsiveContainer width="100%" height={350}>
        <ScatterChart margin={{ top: 10, right: 30, left: 10, bottom: 10 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis
            type="number"
            dataKey="arr"
            name="ARR"
            tick={{ fontSize: 11 }}
            label={{
              value: "ARR at Decision ($M)",
              position: "insideBottom",
              offset: -5,
              style: { fill: "#94a3b8", fontSize: 11 },
            }}
            domain={[0, 600]}
          />
          <YAxis
            type="number"
            dataKey="gmChange"
            name="GM Change"
            tick={{ fontSize: 11 }}
            label={{
              value: "GM Change (pts)",
              angle: -90,
              position: "insideLeft",
              style: { fill: "#94a3b8", fontSize: 11 },
            }}
            domain={[-5, 15]}
          />
          <ZAxis type="number" dataKey="funding" range={[100, 600]} />
          <Tooltip content={<CustomTooltip />} />
          <Scatter data={companies}>
            {companies.map((entry, i) => (
              <Cell key={i} fill={entry.color} fillOpacity={entry.name === "NovaSynth" ? 1 : 0.7} />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-3 text-xs">
        {companies.map((c) => (
          <div key={c.name} className="flex items-center gap-1.5">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: c.color, opacity: c.name === "NovaSynth" ? 1 : 0.7 }}
            />
            <span className={c.name === "NovaSynth" ? "text-white font-medium" : "text-slate-400"}>
              {c.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
