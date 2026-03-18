"use client";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  badge?: string;
  badgeColor?: string;
}

export default function SectionHeader({
  title,
  subtitle,
  badge,
  badgeColor = "text-blue-400 bg-blue-500/10 border-blue-500/20",
}: SectionHeaderProps) {
  return (
    <div className="mb-6">
      {badge && (
        <div
          className={`inline-block px-3 py-1 rounded-full text-xs font-medium mb-3 border ${badgeColor}`}
        >
          {badge}
        </div>
      )}
      <h2 className="text-2xl font-bold text-white mb-2">{title}</h2>
      {subtitle && <p className="text-sm text-slate-400">{subtitle}</p>}
    </div>
  );
}
