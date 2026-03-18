"use client";

import { scenarioConfigs, type Scenario } from "@/data/scenarios";
import { TrendingDown, TrendingUp, Minus } from "lucide-react";

interface Props {
  selected: Scenario;
  onChange: (s: Scenario) => void;
}

const icons: Record<Scenario, React.ReactNode> = {
  bear: <TrendingDown className="w-4 h-4" />,
  base: <Minus className="w-4 h-4" />,
  bull: <TrendingUp className="w-4 h-4" />,
};

const colors: Record<Scenario, string> = {
  bear: "border-amber-400 bg-amber-400/10 text-amber-400",
  base: "border-blue-400 bg-blue-400/10 text-blue-400",
  bull: "border-emerald-400 bg-emerald-400/10 text-emerald-400",
};

const inactiveStyle = "border-navy-600 bg-navy-800 text-slate-400 hover:border-slate-400 hover:text-slate-300";

export default function ScenarioToggle({ selected, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-3">
      {(Object.keys(scenarioConfigs) as Scenario[]).map((key) => {
        const active = selected === key;
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-sm font-medium transition-all cursor-pointer ${
              active ? colors[key] : inactiveStyle
            }`}
          >
            {icons[key]}
            <span>{scenarioConfigs[key].label}</span>
            <span className="text-xs opacity-70">({scenarioConfigs[key].qoqGrowth * 100}% QoQ)</span>
          </button>
        );
      })}
    </div>
  );
}
