import React from 'react';
import type { Vehicle } from '../types';

interface FleetDistributionBarProps {
  vehicles: Vehicle[];
  selectedFilter: string;
  onFilterChange: (filter: string) => void;
}

export const FleetDistributionBar: React.FC<FleetDistributionBarProps> = ({
  vehicles,
  selectedFilter,
  onFilterChange,
}) => {
  const total = vehicles.length || 1;

  const overheatingCount = vehicles.filter(
    (v) => v.riskLevel === 'overheating' || v.riskLevel === 'danger'
  ).length;
  const warningCount = vehicles.filter((v) => v.riskLevel === 'warning').length;
  const fullyChargedCount = vehicles.filter((v) => v.riskLevel === 'fully_charged').length;
  const safeCount = vehicles.filter((v) => v.riskLevel === 'safe').length;

  const overheatingPct = Math.round((overheatingCount / total) * 100);
  const warningPct = Math.round((warningCount / total) * 100);
  const fullyChargedPct = Math.round((fullyChargedCount / total) * 100);
  const safePct = 100 - (overheatingPct + warningPct + fullyChargedPct);

  return (
    <div className="card-elevation-lg p-5 bg-[#111827] rounded-2xl border border-slate-800 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-extrabold text-white sentence-case tracking-tight">
            Fleet Thermal & Operational Health Distribution
          </h3>
          <p className="text-xs text-slate-400 sentence-case font-medium">
            Real-time percentage breakdown across active connected vehicles
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 bg-[#162032] p-1 rounded-full border border-slate-700 text-xs">
          <button
            onClick={() => onFilterChange('all')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
              selectedFilter === 'all'
                ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All ({total})
          </button>

          <button
            onClick={() => onFilterChange('attention')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
              selectedFilter === 'attention'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Attention ({overheatingCount + warningCount})
          </button>

          <button
            onClick={() => onFilterChange('safe')}
            className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
              selectedFilter === 'safe'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Safe ({safeCount})
          </button>
        </div>
      </div>

      {/* Segmented Distribution Bar */}
      <div className="space-y-2">
        <div className="h-3 w-full bg-slate-900 rounded-full flex overflow-hidden p-0.5 border border-slate-800 shadow-inner">
          {overheatingCount > 0 && (
            <div
              style={{ width: `${overheatingPct}%` }}
              className="bg-rose-500 h-full rounded-l-full transition-all duration-500 relative group cursor-pointer"
              title={`Overheating/Danger: ${overheatingCount} (${overheatingPct}%)`}
            />
          )}

          {warningCount > 0 && (
            <div
              style={{ width: `${warningPct}%` }}
              className="bg-amber-400 h-full transition-all duration-500 relative group cursor-pointer"
              title={`Warning/Warm: ${warningCount} (${warningPct}%)`}
            />
          )}

          {fullyChargedCount > 0 && (
            <div
              style={{ width: `${fullyChargedPct}%` }}
              className="bg-cyan-500 h-full transition-all duration-500 relative group cursor-pointer"
              title={`Fully Charged: ${fullyChargedCount} (${fullyChargedPct}%)`}
            />
          )}

          {safeCount > 0 && (
            <div
              style={{ width: `${safePct}%` }}
              className="bg-emerald-500 h-full rounded-r-full transition-all duration-500 relative group cursor-pointer"
              title={`Safe: ${safeCount} (${safePct}%)`}
            />
          )}
        </div>

        {/* Legend Row */}
        <div className="flex flex-wrap items-center justify-between text-xs text-slate-300 pt-1 font-bold">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
            <span>Overheating ({overheatingCount})</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
            <span>Getting Warm ({warningCount})</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-500" />
            <span>Fully Charged ({fullyChargedCount})</span>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span>Safe ({safeCount})</span>
          </div>
        </div>
      </div>
    </div>
  );
};
